# QuantumShield Wallet Mainnet v0.1.0-mainnet.5

Дата: 27 декабря 2026.

Обновление Windows node и Mainnet validators после первой epoch activation. Chain ID, genesis, wallet, CLI, worker и Docker images не изменились.

## Что скачать

- `QuantumShield-Wallet-v0.1.0-mainnet.5-win-x64.zip` — wallet, CLI, исправленный node/worker bundle и public genesis.
- `QuantumShield-Wallet-Source-v0.1.0-mainnet.5.zip` — исходный код с pinned dependency manifests.
- `SHA256SUMS.txt` — hashes двух новых ZIP.

Docker images загружать повторно не нужно. Используйте assets из [v0.1.0-mainnet.1](https://github.com/VoodooCor/QuantumShield-Wallet/releases/tag/v0.1.0-mainnet.1).

## Исправления epoch activation

- Runtime, proposal authentication и future-vote verification используют текущий `active_validators()` после epoch boundary; parent certificate продолжает использовать `last_block_validators()`.
- Gossip prefilter принимает подписи validators, добавленных после genesis, вместо отклонения `wrong consensus chain or validator`.
- Подписи, кворумы, canonical serialization, genesis и правила активации не изменены.
- Добавлен regression с пятым validator: current set, parent set, restart и ML-DSA vote verification.

## Проверки

- Полный node suite и Clippy — PASS.
- Домашний validator 4 запущен и остановлен через production shutdown files.
- Активный домашний node/worker подключён к Mainnet peers.
- Production manifest — 87/87 SHA-256 PASS.

## Хеши

- Wallet EXE: `2745d04c5c50829f212193b3a2d76daf1ca04029972bec4acdc731e3b2825ec8`
- CLI EXE: `1e8405746f78190982260d25dcf8a8669e4c59dc2bbe36fd102ed2d6e6fb76fa`
- Windows node EXE: `1aa3a9c6c64ee4843215faff8deec80cf302865e5c693871202d72ce2e73eeea`
- Worker EXE: `e9af9fd51e245ae2aafcfaa307852c4ec757f3a11b06aa99e4a5de87e6971336`
- Linux node: `73b563a5e2136c11cc0ca7a69c66a021ec83d6967253dd39d4219c7d6e255160`

## Совместимость

- Chain ID: `1628e963bc5955a0503a7620f1a102184799b77f3ac198da55d379f6e08dc468`.
- Vault, model digest и три pinned Docker image IDs не изменены.
- После epoch activation `observer = false` требуется только после синхронизации локального state до boundary.
- Текущий production ONNX model `qsh-linear-v1` продолжает выполняться на CPU.

Приватные ключи, seed-фразы, vault и access tokens в assets не входят. Доходность не гарантируется.
