# ViemKit

VS Code расширение со сниппетами и командами для быстрой работы с [viem](https://viem.sh) — TypeScript-интерфейсом для Ethereum и других EVM-совместимых сетей.

## Возможности

**Сниппеты** (работают в `.ts`, `.tsx`, `.js` — начните печатать префикс и нажмите Tab):

| Префикс | Что вставляет |
|---|---|
| `viem-public-client` | `createPublicClient` |
| `viem-wallet-client-pk` | `createWalletClient` с приватным ключом |
| `viem-wallet-client-browser` | `createWalletClient` через `window.ethereum` |
| `viem-test-client` | `createTestClient` для Anvil/Hardhat |
| `viem-read-contract` | `readContract` |
| `viem-write-contract` | `simulateContract` + `writeContract` |
| `viem-get-contract` | Типизированный `getContract` инстанс |
| `viem-watch-event` | `watchContractEvent` |
| `viem-deploy-contract` | `deployContract` |
| `viem-send-tx` | `sendTransaction` |
| `viem-multicall` | `multicall` |
| `viem-get-balance` | `getBalance` |
| `viem-define-chain` | Кастомная сеть через `defineChain` |
| `viem-units` | `parseEther` / `formatEther` / `parseUnits` / `formatUnits` |
| `viem-wait-receipt` | `waitForTransactionReceipt` |
| `viem-sign-message` | `signMessage` |
| `viem-verify-message` | `verifyMessage` |

**Команды** (`Ctrl/Cmd+Shift+P` → «ViemKit: ...»):

- ViemKit: Insert Public Client / Wallet Client / Test Client
- ViemKit: Insert readContract / writeContract / watchContractEvent Call
- ViemKit: Insert Custom Chain (defineChain)
- ViemKit: Insert deployContract / multicall
- ViemKit: Install viem in current workspace — выполняет `npm install viem` во встроенном терминале
- ViemKit: Open viem Documentation — открывает [viem.sh](https://viem.sh)

Команды используют настройки `viemkit.defaultChain` и `viemkit.defaultRpcUrl`, чтобы подставлять вашу сеть/RPC по умолчанию.

## Настройки

```jsonc
{
  // Идентификатор сети из viem/chains, например mainnet, sepolia, base, polygon
  "viemkit.defaultChain": "mainnet",
  // Опциональный RPC URL для http() транспорта
  "viemkit.defaultRpcUrl": ""
}
```

## Установка из .vsix

1. Откройте VS Code → вкладка Extensions (`Ctrl/Cmd+Shift+X`)
2. Меню «...» → **Install from VSIX...**
3. Выберите файл `viemkit-0.1.0.vsix`

Либо из терминала:

```bash
code --install-extension viemkit-0.1.0.vsix
```

## Разработка

```bash
npm install
npm run compile      # или npm run watch
```

Затем нажмите `F5` в VS Code, чтобы запустить Extension Development Host.

### Сборка .vsix

```bash
npx @vscode/vsce package --no-dependencies
```

## Идея развития

- Автодополнение адресов/ABI из проектных файлов (Hardhat/Foundry artifacts)
- Панель со списком последних транзакций через подключённый RPC
- Генерация типов из ABI прямо в редакторе

## Лицензия

MIT
