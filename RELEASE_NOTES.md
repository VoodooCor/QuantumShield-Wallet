# QuantumShield Wallet Mainnet v0.1.0-mainnet.1

Дата: 26 декабря 2026.

Первый публичный Windows bundle с кошельком, стейкингом, compute jobs и домашним Mainnet worker.

## Загрузки

- Windows x64 wallet + CLI + node/worker + public genesis.
- Source ZIP с pinned Rust/Node dependency manifests.
- Три pinned production Docker images для worker.
- `SHA256SUMS.txt` для проверки всех assets.

Перед установкой прочитайте [docs/DEPENDENCIES.md](docs/DEPENDENCIES.md). Для обычного wallet требуется WebView2 Runtime. Docker нужен только домашнему worker.

## Основные изменения

- Start/Pause/Resume домашних Mainnet node/worker через desktop wallet.
- Idle-only, background и farm режимы.
- Exclusive manager lock и non-secret process logs.
- Graceful cancellation активного Docker execution без подписи результата.
- Раздельные owner/consensus/selection/libp2p identities и `register-validator` CLI.
- Hardware telemetry, on-chain jobs и Docker/CPU preflight.

## Проверки

- Полный Rust workspace/fuzz regression — PASS.
- Frontend — 79/79 PASS.
- Native Mainnet UI, Docker preflight и реальный home node/worker Start/Pause — PASS.
- Production — 87/87 SHA-256 checks PASS.

## Network status

Chain ID и genesis candidate 2 не изменены. Домашний self-stake 100 000 QSH finalized на height 15. Validator registration `a4c7a71ee682518be3d43cf14ed639378d6fa6ef2d8091d84a14b585271eb3a6` отправлена без duplicate; её текущее on-chain состояние проверяется отдельно. Домашний compute job после epoch transition в этот релиз не включён как подтверждённый результат.

Приватные ключи, seed-фразы, vault, access tokens и runtime logs в assets не входят. Доходность не гарантируется.
