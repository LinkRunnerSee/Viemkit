# ViemKit

A VS Code extension with snippets and commands for building quickly with [viem](https://viem.sh) — the TypeScript interface for Ethereum and other EVM-compatible chains.

## Features

**Snippets** (work in `.ts`, `.tsx`, `.js` — type the prefix and press Tab):

| Prefix | Inserts |
|---|---|
| `viem-public-client` | `createPublicClient` |
| `viem-wallet-client-pk` | `createWalletClient` with a private key |
| `viem-wallet-client-browser` | `createWalletClient` via `window.ethereum` |
| `viem-test-client` | `createTestClient` for Anvil/Hardhat |
| `viem-read-contract` | `readContract` |
| `viem-write-contract` | `simulateContract` + `writeContract` |
| `viem-get-contract` | A typed `getContract` instance |
| `viem-watch-event` | `watchContractEvent` |
| `viem-deploy-contract` | `deployContract` |
| `viem-send-tx` | `sendTransaction` |
| `viem-multicall` | `multicall` |
| `viem-get-balance` | `getBalance` |
| `viem-define-chain` | A custom chain via `defineChain` |
| `viem-units` | `parseEther` / `formatEther` / `parseUnits` / `formatUnits` |
| `viem-wait-receipt` | `waitForTransactionReceipt` |
| `viem-sign-message` | `signMessage` |
| `viem-verify-message` | `verifyMessage` |

**Commands** (`Ctrl/Cmd+Shift+P` → "ViemKit: ..."):

- ViemKit: Insert Public Client / Wallet Client / Test Client
- ViemKit: Insert readContract / writeContract / watchContractEvent Call
- ViemKit: Insert Custom Chain (defineChain)
- ViemKit: Insert deployContract / multicall
- ViemKit: Install viem in current workspace — runs `npm install viem` in the integrated terminal
- ViemKit: Open viem Documentation — opens [viem.sh](https://viem.sh)

Commands use the `viemkit.defaultChain` and `viemkit.defaultRpcUrl` settings to fill in your chain/RPC by default.

## Settings

```jsonc
{
  // Chain identifier from viem/chains, e.g. mainnet, sepolia, base, polygon
  "viemkit.defaultChain": "mainnet",
  // Optional RPC URL used by the http() transport
  "viemkit.defaultRpcUrl": ""
}
```

## Install from .vsix

1. Open VS Code → the Extensions tab (`Ctrl/Cmd+Shift+X`)
2. "..." menu → **Install from VSIX...**
3. Select the `viemkit-0.1.0.vsix` file

Or from the terminal:

```bash
code --install-extension viemkit-0.1.0.vsix
```

## Development

```bash
npm install
npm run compile      # or npm run watch
```

Then press `F5` in VS Code to launch the Extension Development Host.

### Building the .vsix

```bash
npx @vscode/vsce package --no-dependencies
```

## Roadmap ideas

- Autocomplete for addresses/ABIs pulled from project files (Hardhat/Foundry artifacts)
- A sidebar panel listing recent transactions from a connected RPC
- Generating types from an ABI directly in the editor

## License

MIT
