# QuantumShield Wallet Mainnet v0.1.0-mainnet.3

Дата: 26 декабря 2026.

Обновление Windows wallet, node и worker. Mainnet chain ID, genesis и Docker images не изменились.

## Что скачать

- `QuantumShield-Wallet-v0.1.0-mainnet.3-win-x64.zip` — wallet, CLI, node/worker и public genesis.
- `QuantumShield-Wallet-Source-v0.1.0-mainnet.3.zip` — исходный код с pinned dependency manifests.
- `SHA256SUMS.txt` — hashes двух новых ZIP.

Docker images загружать повторно не нужно. Используйте assets из [v0.1.0-mainnet.1](https://github.com/VoodooCor/QuantumShield-Wallet/releases/tag/v0.1.0-mainnet.1).

## Исправления

- Устранено периодическое CMD flashing на странице «Отдать мощность»: `nvidia-smi`, Docker, PowerShell idle probe и node/worker запускаются скрыто.
- Validator, которого не было в genesis set, может запускать ноду после регистрации.
- До epoch activation поддерживается `observer = true`: синхронизация и проверка блоков без собственных proposals/votes.
- Публичный website получил безопасный read-only `/public-status` для height и peers.

## Проверки

- Hidden-process regression и Clippy — PASS.
- Non-genesis validator storage tests — PASS.
- Observer consensus tests без собственных подписей — PASS.
- GPU telemetry native UI — PASS.
- Read-only CORS: 200 для `qsh_getStatus`, 403 для других методов.

## Хеши

- Wallet EXE: `2745d04c5c50829f212193b3a2d76daf1ca04029972bec4acdc731e3b2825ec8`
- Node EXE: `0dde8b33a9d3340ab9933ed762b078dd162f3d8d04f42779ddb30c6af419cbf3`
- Worker EXE: `e9af9fd51e245ae2aafcfaa307852c4ec757f3a11b06aa99e4a5de87e6971336`

## Совместимость

- Chain ID: `1628e963bc5955a0503a7620f1a102184799b77f3ac198da55d379f6e08dc468`.
- Vault, model digest и три pinned Docker image IDs не изменены.
- `observer = true` нужно отключить после epoch activation и перезапустить node для подписания.
- Текущий production ONNX model `qsh-linear-v1` продолжает выполняться на CPU.

Приватные ключи, seed-фразы, vault и access tokens в assets не входят. Доходность не гарантируется.
