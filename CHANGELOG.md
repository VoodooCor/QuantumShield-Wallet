# Changelog

## v0.1.0-mainnet.8 — 2026-12-29

### Fixed

- Исправлена сериализация баланса: backend теперь возвращает `base_units`, а RPC-поле `balance` принимается через alias. Общий баланс и доступно показывают точные значения, включая `0.00 QSH`.
- Надписи network errors и пустого кошелька используют фактический `mainnet` профиль.
- Добавлена операторская команда `--reset-consensus` для recovery несовпадающих rounds без изменения finalized history.
- Mainnet node config поддерживает `min_block_interval_ms = 360000` (6 минут); ожидание между finalized blocks не отменяет штатные propose timeouts и regossip.
- Добавлен authenticated `qsh_getFinalityCheckpoint`: wallet проверяет BFT certificate, parent linkage и canonical state root свежего snapshot вместо обязательной загрузки всей истории. Старые транзакции по требованию используют полный replay от genesis.
- Добавлен bounded `qsh_getBlocks`: до 128 blocks на запрос и ограниченный размер ответа; wallet сохраняет проверку каждого certificate и state transition.
- Wallet status и receive QR больше не ждут длительную finalized-history проверку. Во время синхронизации отображается отдельное состояние в боковой панели.
- Интервал применяется только в `Propose`: recovery replay для Prevote/Precommit и штатный regossip не задерживаются; `start_consensus` не вызывается на каждом tick.
- IA-020: candidate builder исполняет каждый полный candidate от parent state; несколько native actions теперь включаются в один block без parent-root mismatch или повторного применения предыдущих действий.
- Добавлен canonical TinyLlama manifest и opt-in GPU sandbox с прежними Docker isolation/resource limits.
- Добавлен multi-CUDA TinyLlama image для NVIDIA Pascal–RTX 50 и CPU fallback с одинаковым canonical output.

### Verified

- Полный node suite, real-process fault recovery и wallet regression — PASS.
- Frontend 79/79 PASS; Clippy `-D warnings` и rustfmt — PASS.
- RPC batch bounds/response budget, empty-round timeout, block interval и nonblocking status/QR regression — PASS.
- Mainnet TinyLlama jobs `b89…ae8` и `c4f6…34f71`: 3/3 submissions, confirmed heights 37650 и 37656; клиент получил `The capital of France is Paris.`

## v0.1.0-mainnet.6 — 2026-12-27

### Fixed

- Устранена блокировка создания vault фоновым запросом staking history.
- Staking status запрашивается только на вкладке «Майнинг» после разблокировки vault.
- Worker panel и Docker preflight доступны во время finalized compute verification.
- Запрещены overlapping compute refresh calls.
- Native test harness сохраняет несекретные stdout/stderr и использует mouse-click fallback для WebView2.
- IA-018: dynamic validator set и epoch seed обновляются после finalized block, предотвращая остановку validators на следующих epoch boundaries.

### Verified

- Frontend 79/79 PASS.
- Полный node suite и workspace regression PASS.
- Native Mainnet preflight на основном ПК и clean-laptop acceptance PASS.
- Wallet Clippy, rustfmt и production manifest 87/87 PASS.

## v0.1.0-mainnet.5 — 2026-12-27

### Fixed

- После epoch boundary runtime, proposal authentication и future-vote verification используют текущий `active_validators()`; parent certificate продолжает использовать `last_block_validators()`.
- Gossip prefilter принимает подписи validators, добавленных после genesis, вместо отклонения `wrong consensus chain or validator`.
- Добавлен regression с пятым validator: current set, parent set, restart и ML-DSA vote verification.

### Verified

- Полный node suite и Clippy — PASS.
- Домашний validator 4 запущен и остановлен через production shutdown files; активный worker подключён к Mainnet peers.

## v0.1.0-mainnet.4 — 2026-12-27

### Fixed

- Исправлен Mainnet liveness: пустой `Propose` после catch-up теперь всегда имеет deadline, включая отсутствие mempool transactions, proposals и votes.
- Пустые v3/v4 blocks проходят `execute_block_for_proposal`, поэтому `begin_block(height)` и `state_root` совпадают у proposer и остальных validators; legacy/v2 поведение сохранено.
- После пропущенного proposal validators выпускают nil-prevote/nil-precommit и переходят к следующему scheduled proposer вместо бесконечного ожидания.
- Добавлен regression `empty_propose_round_times_out_without_mempool_or_votes` с проверкой durable WAL.

### Verified

- Полный node suite, crash/recovery, четырёхнодовые v3/v4, storage и wire tests — PASS.
- Два пустых Mainnet v4 block финализированы всеми validators с одинаковыми state roots; native UI и Docker preflight — PASS.
- Node Clippy и rustfmt — PASS.
- Четыре Mainnet VPS обновлены rolling upgrade с сохранением прежнего binary и без изменения genesis, chain data или ключей.

## v0.1.0-mainnet.3 — 2026-12-26

### Fixed

- `nvidia-smi`, Docker, PowerShell idle probe и node/worker запускаются скрыто: периодические CMD windows больше не мигают.
- Новый validator больше не отклоняется из-за отсутствия в genesis set.
- До epoch activation поддерживается `observer = true`: синхронизация и проверка блоков без собственных proposals/votes.
- Добавлен read-only `/public-status` gateway для безопасной загрузки network status на сайте.

### Verified

- Hidden-process regression и Clippy.
- Non-genesis validator storage tests.
- Observer consensus tests без собственных подписей.
- GPU telemetry native UI.
- Read-only CORS 200 для `qsh_getStatus` и 403 для других методов.

## v0.1.0-mainnet.2 — 2026-12-26

### Fixed

- GPU utilization и used VRAM теперь получаются напрямую через `nvidia-smi`, когда Windows `sysinfo` probe возвращает `None`.
- Добавлена температура GPU и fallback на прежний backend для систем без NVIDIA.
- Подтверждены реальные RTX 5050 metrics и обновлён Mainnet wallet.

### Release assets

- Обновляются только Windows ZIP, Source ZIP и `SHA256SUMS.txt`.
- Docker images не изменились и используются из `v0.1.0-mainnet.1`.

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
