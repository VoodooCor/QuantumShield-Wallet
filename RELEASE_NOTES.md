# QuantumShield Wallet Mainnet v0.1.0-mainnet.8

Дата: 29 декабря 2026.

## Hotfix: точный баланс и public RPC

- Backend возвращает `base_units`, а исходное RPC-поле `balance` принимается через alias. Общий баланс и доступно отображают точные значения, включая `0.00 QSH`.
- Исправлены network labels для Mainnet и текст пустого кошелька.
- Восстановлен единый Nginx virtual host для RPC, `/health`, `/public-status` и model downloads; explorer возвращён в строй.

## Основные изменения

- Добавлена операторская команда `--reset-consensus`: сбрасывает только consensus WAL к round 0 после durable finalized tip, сохраняя blocks, state, indices и ключи.
- Production-конфигурация использует `min_block_interval_ms = 360000` (6 минут) между finalized blocks.
- Добавлен authenticated `qsh_getFinalityCheckpoint` и bounded `qsh_getBlocks`: wallet проверяет BFT certificate, parent linkage и canonical state root, загружая до 128 blocks за запрос.
- Wallet status и receive QR не ждут завершения длительной finalized-history проверки.
- Исправлен candidate builder: несколько transfers/stake/compute/vesting/treasury actions могут входить в один block без `parent state root mismatch` и повторного применения предыдущих действий.
- Добавлен canonical TinyLlama manifest и opt-in GPU Docker sandbox с сохранением read-only rootfs, network isolation, resource limits и cleanup.
- Добавлен multi-CUDA TinyLlama profile для NVIDIA Pascal, Turing, Ampere, Ada, Hopper и RTX 50 (`60;61;70;75;80;86;89;90;100;120`). CPU fallback использует тот же image и canonical output.

## Совместимость

- Chain ID, genesis artifacts и формат vault не изменились.
- CLI не изменился. Node, wallet и worker обновлены; загрузите новые binaries из этого ZIP.
- Прежние ONNX/Jupyter images остаются поддерживаемыми. TinyLlama images и модель распространяются отдельно через HTTPS из-за размера.
- Обновление распаковывается в новый каталог; vault и приватные ключи остаются на устройстве.

## TinyLlama downloads

- Модель GGUF: https://rpc.quantumshieldai.online/models/tinyllama-1.1b-chat-v1.0.Q4_K_M.gguf
  SHA-256: `9fecc3b3cd76bba89d504f29b616eedf7da85b96540e490ca5824d3f7d2776a0`
- Slim image archive: https://rpc.quantumshieldai.online/models/tinyllama-gpu-slim.tar.gz
  SHA-256: `061552c8c0b565ed56d997f665ac93dfa7b96482488d891ac33222d671b2d218`
- Multi-CUDA image archive: https://rpc.quantumshieldai.online/models/tinyllama-multicuda.tar.gz
  SHA-256: `d00227038ef1845e27173102d61162ff26a0f183ed1bc0a4dbdefec5f3700f9e`
- Multi-CUDA image ID: `sha256:5c30554dee5173412348355da4c91d8adf69bb2c06f4f83ea9dd75a0ff55428e`

Инструкция загрузки: `docs/WORKER.md`.

## Проверки

- Полный Rust workspace, doc-tests, real-process fault recovery и Clippy `-D warnings`: PASS.
- Regression подтверждает несколько compute actions в одном block, одинаковый state root и валидный commit.
- Frontend: 79/79 PASS. Wallet: 43 PASS и 1 environment-dependent test пропущен.
- Native Mainnet acceptance нового wallet EXE: long-history compute form, QR, worker panel, Docker preflight и cleanup — PASS. На реальном профиле подтверждены `0.00 QSH` в общем балансе и доступно, а также `mainnet QSH` в тексте пустого кошелька.
- Mainnet TinyLlama job `b89b3259cba06a7338ade6b0671872b8a276520d9a55e4fb05504e42d1866ae8`: 3/3 submissions, confirmed height 37650, client output `The capital of France is Paris.`
- Rolling update четырёх VPS и домашней node завершён с `ready/caught_up`. Job `c4f6a2eb7e95eff95d48e5038bd5b228c27bb046b9d119b0f172ddb783d34f71` с домашним worker в тройке получил 3/3 и `confirmed` на height 37656.
- GPU и CPU inference возвращают идентичные canonical bytes. Multi-CUDA archive прошёл повторный `docker load` с ожидаемым image ID.

При 6-минутном block interval finality compute job занимает несколько blocks. Прежний критерий «от Funded до API за 5 минут» в этот release не заявляется как выполненный.

## SHA-256

- Wallet EXE: `3e599ca74d3fce563a4fda2d2324ae42f701d0125d4fe323959c144901856ed6`
- CLI EXE: `1e8405746f78190982260d25dcf8a8669e4c59dc2bbe36fd102ed2d6e6fb76fa`
- Worker EXE: `3200a0a87c9f0a5c7888a0f231da9764f5a919628e351ca43e5d6bde0dcccef0`
- Windows node EXE: `d406cc01aab9cacd49f511741e4d75fbed4b7ed9d1775ec09066d95d685611c6`
- Linux node: `110a20cfcaf397f18780918a8281552e92067944f5d1ea84e7c26960743c88f4`
