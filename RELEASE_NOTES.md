# QuantumShield Wallet Mainnet v0.1.0-mainnet.2

Дата: 26 декабря 2026.

Обновление Windows wallet с исправленной GPU telemetry. Mainnet chain ID, genesis и Docker images не изменились.

## Что скачать

- `QuantumShield-Wallet-v0.1.0-mainnet.2-win-x64.zip` — новый wallet, CLI, node/worker и public genesis.
- `QuantumShield-Wallet-Source-v0.1.0-mainnet.2.zip` — исходный код с pinned dependency manifests.
- `SHA256SUMS.txt` — hashes двух новых ZIP.

Docker images загружать повторно не нужно. Используйте assets из [v0.1.0-mainnet.1](https://github.com/VoodooCor/QuantumShield-Wallet/releases/tag/v0.1.0-mainnet.1).

## Исправления

- GPU utilization и used VRAM получаются через `nvidia-smi`, если Windows `sysinfo` probe возвращает `None`.
- Добавлена температура GPU.
- Для систем без NVIDIA сохранён прежний telemetry fallback.
- Mainnet wallet EXE SHA-256: `14569cff8b7c2e5f5ae3a1f207112554d35413e9e66aee95c9b22520305ab345`.

## Проверки

- NVIDIA parser tests и wallet Clippy — PASS.
- Frontend compute regression — 4/4 PASS.
- Native Mainnet UI и Docker/pinned-image preflight — PASS.
- На реальной RTX 5050 подтверждены utilization и температура.

## Совместимость

- Chain ID: `1628e963bc5955a0503a7620f1a102184799b77f3ac198da55d379f6e08dc468`.
- Формат vault, model digest и три pinned Docker image IDs не изменены.
- Текущий production ONNX model `qsh-linear-v1` продолжает выполняться на CPU; GPU telemetry не означает CUDA execution.

Приватные ключи, seed-фразы, vault и access tokens в assets не входят. Доходность не гарантируется.
