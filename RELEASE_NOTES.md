# QuantumShield Wallet Mainnet v0.1.0-mainnet.4

Дата: 27 декабря 2026.

Обновление Windows node и Mainnet validators. Chain ID, genesis, wallet, CLI, worker и Docker images не изменились.

## Что скачать

- `QuantumShield-Wallet-v0.1.0-mainnet.4-win-x64.zip` — wallet, CLI, исправленный node/worker bundle и public genesis.
- `QuantumShield-Wallet-Source-v0.1.0-mainnet.4.zip` — исходный код с pinned dependency manifests.
- `SHA256SUMS.txt` — hashes двух новых ZIP.

Docker images загружать повторно не нужно. Используйте assets из [v0.1.0-mainnet.1](https://github.com/VoodooCor/QuantumShield-Wallet/releases/tag/v0.1.0-mainnet.1).

## Исправление Mainnet liveness

- Устранён дефект, из-за которого пустой `Propose` без mempool transactions, proposals и votes не имел работающего deadline.
- Пустые blocks разрешены только для v3/v4 и обязательно проходят `execute_block_for_proposal`: `begin_block(height)` и `state_root` теперь совпадают у proposer и остальных validators.
- После пропущенного proposal validators выпускают nil-prevote/nil-precommit и переходят к следующему scheduled proposer.
- Подписи, кворумы, canonical serialization, genesis и state-transition rules не изменены.
- Добавлен regression `empty_propose_round_times_out_without_mempool_or_votes` с проверкой durable WAL.

## Проверки

- Полный node suite, crash/recovery, четырёхнодовые v3/v4, storage и wire tests — PASS.
- `mainnet_v4_finalizes_empty_blocks_without_actions`: два пустых block финализированы всеми validators с одинаковыми state roots — PASS.
- Native wallet UI и Docker/pinned-images preflight v4 — PASS.
- Production manifest — 87/87 SHA-256 PASS.
- Node Clippy и rustfmt — PASS.
- Linux hotfix запущен через `--help`; SHA-256 совпал на всех четырёх VPS.
- Rolling upgrade выполнен с резервной копией прежнего binary и без изменения chain data или ключей.

## Хеши

- Wallet EXE: `2745d04c5c50829f212193b3a2d76daf1ca04029972bec4acdc731e3b2825ec8`
- CLI EXE: `1e8405746f78190982260d25dcf8a8669e4c59dc2bbe36fd102ed2d6e6fb76fa`
- Windows node EXE: `b3613e3326800df0d751a986d03b4132645ce0e8934ede6d96cbb9997892ed83`
- Worker EXE: `e9af9fd51e245ae2aafcfaa307852c4ec757f3a11b06aa99e4a5de87e6971336`
- Linux node: `6d299bc7dd3814d949ac99155f9ba04696352c4ef3f6c47675d746db658bff83`

## Совместимость

- Chain ID: `1628e963bc5955a0503a7620f1a102184799b77f3ac198da55d379f6e08dc468`.
- Vault, model digest и три pinned Docker image IDs не изменены.
- `observer = true` нужно отключить после epoch activation и перезапустить node для подписания.
- Текущий production ONNX model `qsh-linear-v1` продолжает выполняться на CPU.

Приватные ключи, seed-фразы, vault и access tokens в assets не входят. Доходность не гарантируется.
