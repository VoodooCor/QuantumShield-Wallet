# Changelog

## v0.1.0-mainnet.1 — 2026-12-26

### Added

- Mainnet wallet с обычным запуском двойным щелчком и отдельным encrypted vault.
- Домашний node/worker с Start/Pause/Resume и exclusive manager lock.
- Режимы idle-only, background и farm с фактическими resource limits.
- Hardware telemetry, Docker/pinned-image preflight и SHA3-256 benchmark.
- `register-validator` CLI с раздельными owner/consensus/selection keys.
- Graceful `shutdown_file`, включая cancellation активного Docker execution.
- Публичный release bundle, Source ZIP, dependency links и update instructions.

### Verified

- Полный Rust workspace/fuzz regression.
- Frontend 79/79.
- Native Mainnet UI и реальный home node/worker Start/Pause.
- Active Docker cancellation без подписи результата.
- Production 87/87 SHA-256 checks.

### Network

- Mainnet candidate 2 и chain ID не изменены.
- Первые 100 000 QSH домашнего self-stake finalized на height 15.
- Validator registration отправлена отдельным action; состояние на момент release package описано в `RELEASE_NOTES.md`.
