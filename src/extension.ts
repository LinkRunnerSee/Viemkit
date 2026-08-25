import * as vscode from 'vscode';

function getConfig() {
  const config = vscode.workspace.getConfiguration('viemkit');
  const chain = config.get<string>('defaultChain', 'mainnet');
  const rpcUrl = config.get<string>('defaultRpcUrl', '');
  return { chain, rpcUrl };
}

async function insertText(text: string) {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showWarningMessage('ViemKit: open a file first to insert code.');
    return;
  }
  await editor.insertSnippet(new vscode.SnippetString(text));
}

function publicClientSnippet(): string {
  const { chain, rpcUrl } = getConfig();
  const transport = rpcUrl ? `http('${rpcUrl}')` : `http()`;
  return [
    `import { createPublicClient, http } from 'viem'`,
    `import { ${chain} } from 'viem/chains'`,
    ``,
    `const publicClient = createPublicClient({`,
    `  chain: ${chain},`,
    `  transport: ${transport},`,
    `})`,
    ``,
  ].join('\n');
}

function walletClientSnippet(): string {
  const { chain, rpcUrl } = getConfig();
  const transport = rpcUrl ? `http('${rpcUrl}')` : `http()`;
  return [
    `import { createWalletClient, http } from 'viem'`,
    `import { privateKeyToAccount } from 'viem/accounts'`,
    `import { ${chain} } from 'viem/chains'`,
    ``,
    `const account = privateKeyToAccount('\${1:0xYOUR_PRIVATE_KEY}')`,
    ``,
    `const walletClient = createWalletClient({`,
    `  account,`,
    `  chain: ${chain},`,
    `  transport: ${transport},`,
    `})`,
    ``,
  ].join('\n');
}

function testClientSnippet(): string {
  return [
    `import { createTestClient, http, publicActions, walletActions } from 'viem'`,
    `import { foundry } from 'viem/chains'`,
    ``,
    `const testClient = createTestClient({`,
    `  chain: foundry,`,
    `  mode: 'anvil',`,
    `  transport: http('http://127.0.0.1:8545'),`,
    `})`,
    `  .extend(publicActions)`,
    `  .extend(walletActions)`,
    ``,
  ].join('\n');
}

function readContractSnippet(): string {
  return [
    `const result = await publicClient.readContract({`,
    `  address: '\${1:0xCONTRACT_ADDRESS}',`,
    `  abi: \${2:abi},`,
    `  functionName: '\${3:balanceOf}',`,
    `  args: [\${4:}],`,
    `})`,
    ``,
  ].join('\n');
}

function writeContractSnippet(): string {
  return [
    `const { request } = await publicClient.simulateContract({`,
    `  account,`,
    `  address: '\${1:0xCONTRACT_ADDRESS}',`,
    `  abi: \${2:abi},`,
    `  functionName: '\${3:mint}',`,
    `  args: [\${4:}],`,
    `})`,
    ``,
    `const hash = await walletClient.writeContract(request)`,
    `const receipt = await publicClient.waitForTransactionReceipt({ hash })`,
    ``,
  ].join('\n');
}

function watchContractEventSnippet(): string {
  return [
    `const unwatch = publicClient.watchContractEvent({`,
    `  address: '\${1:0xCONTRACT_ADDRESS}',`,
    `  abi: \${2:abi},`,
    `  eventName: '\${3:Transfer}',`,
    `  onLogs: (logs) => {`,
    `    console.log(logs)`,
    `    \$0`,
    `  },`,
    `})`,
    ``,
  ].join('\n');
}

function customChainSnippet(): string {
  return [
    `import { defineChain } from 'viem'`,
    ``,
    `export const myChain = defineChain({`,
    `  id: \${1:1234},`,
    `  name: '\${2:My Chain}',`,
    `  nativeCurrency: { decimals: 18, name: '\${3:Ether}', symbol: '\${4:ETH}' },`,
    `  rpcUrls: {`,
    `    default: { http: ['\${5:https://rpc.my-chain.example}'] },`,
    `  },`,
    `  blockExplorers: {`,
    `    default: { name: '\${6:Explorer}', url: '\${7:https://explorer.my-chain.example}' },`,
    `  },`,
    `})`,
    ``,
  ].join('\n');
}

function deployContractSnippet(): string {
  return [
    `const hash = await walletClient.deployContract({`,
    `  abi: \${1:abi},`,
    `  bytecode: '\${2:0xBYTECODE}',`,
    `  args: [\${3:}],`,
    `})`,
    ``,
    `const receipt = await publicClient.waitForTransactionReceipt({ hash })`,
    `const deployedAddress = receipt.contractAddress`,
    ``,
  ].join('\n');
}

function multicallSnippet(): string {
  return [
    `const results = await publicClient.multicall({`,
    `  contracts: [`,
    `    {`,
    `      address: '\${1:0xCONTRACT_ADDRESS}',`,
    `      abi: \${2:abi},`,
    `      functionName: '\${3:balanceOf}',`,
    `      args: [\${4:}],`,
    `    },`,
    `  ],`,
    `  allowFailure: \${5:true},`,
    `})`,
    ``,
  ].join('\n');
}

export function activate(context: vscode.ExtensionContext) {
  const commands: [string, () => Promise<void> | void][] = [
    ['viemkit.insertPublicClient', () => insertText(publicClientSnippet())],
    ['viemkit.insertWalletClient', () => insertText(walletClientSnippet())],
    ['viemkit.insertTestClient', () => insertText(testClientSnippet())],
    ['viemkit.insertReadContract', () => insertText(readContractSnippet())],
    ['viemkit.insertWriteContract', () => insertText(writeContractSnippet())],
    ['viemkit.insertWatchContractEvent', () => insertText(watchContractEventSnippet())],
    ['viemkit.insertCustomChain', () => insertText(customChainSnippet())],
    ['viemkit.insertDeployContract', () => insertText(deployContractSnippet())],
    ['viemkit.insertMulticall', () => insertText(multicallSnippet())],
    [
      'viemkit.installViem',
      async () => {
        const folders = vscode.workspace.workspaceFolders;
        if (!folders || folders.length === 0) {
          vscode.window.showWarningMessage('ViemKit: open a workspace folder first.');
          return;
        }
        const terminal = vscode.window.createTerminal('ViemKit');
        terminal.show();
        terminal.sendText('npm install viem');
      },
    ],
    [
      'viemkit.openDocs',
      () => {
        vscode.env.openExternal(vscode.Uri.parse('https://viem.sh'));
      },
    ],
  ];

  for (const [id, handler] of commands) {
    context.subscriptions.push(vscode.commands.registerCommand(id, handler));
  }

  const status = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
  status.text = '$(zap) viem';
  status.tooltip = 'ViemKit: open viem documentation';
  status.command = 'viemkit.openDocs';
  status.show();
  context.subscriptions.push(status);
}

export function deactivate() {}
