# QuantumShield Wallet Mainnet v0.1.0-mainnet.6

Дата: 27 декабря 2026.

## Исправления

- Onboarding больше не блокируется фоновой проверкой staking history: staking status запрашивается только для разблокированного vault на вкладке «Майнинг».
- Домашняя worker-панель и Docker preflight доступны во время проверки finalized compute history.
- Повторные compute refresh больше не накапливаются, если предыдущая проверка ещё выполняется.
- Native acceptance дополнен mouse-click fallback и сохранением несекретных diagnostic logs.
- IA-018: после finalized v3/v4 block dynamic engine обновляет active validators и epoch seed, устраняя остановку `invalid round-robin proposer` на следующих epoch boundaries.

## Совместимость

- Mainnet chain ID, genesis artifacts, CLI, node, worker и pinned Docker images не изменились.
- Формат vault и приватные ключи не изменились. Обновление распаковывается в новый каталог; vault остаётся на устройстве.

## Проверки

- Frontend: 79/79 PASS.
- Wallet Clippy, rustfmt и `git diff --check`: PASS.
- Полный node suite и workspace regression: PASS.
- Native Mainnet preflight на основном ПК и независимая clean-laptop acceptance: PASS.
- Wallet EXE SHA-256: `b5b65ec8f34046ac9d6b621c070d2ef8725242650f3a42a0370d0281d0147775`.
- Production file manifest: 87/87 SHA-256 PASS.
