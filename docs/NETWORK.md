# Разрешённые внешние источники

Этот реестр фиксирует внешние источники, используемые при подготовке окружения и получении закреплённых зависимостей. Доступ к источникам установки разрешён владельцем проекта от 2026-11-29. В тот же день владелец разрешил Cargo обращаться к официальному crates.io для ML-DSA, libp2p, Tokio и необходимых утилит. Версии зависимостей фиксируются в манифестах и `Cargo.lock`. Для обязательных по ADR NIST/FIPS 204 KAT используются официальные файлы NIST ACVP-Server, закреплённые по commit SHA и SHA-256 в test fixtures; новые внешние данные не скачиваются во время обычного `cargo test`.

| Назначение | Официальный источник |
|---|---|
| rustup для Windows x86_64 MSVC | `https://static.rust-lang.org/rustup/dist/x86_64-pc-windows-msvc/rustup-init.exe` |
| Метаданные стабильного Rust | `https://static.rust-lang.org/dist/channel-rust-stable.toml` |
| Индекс и установщики Node.js | `https://nodejs.org/dist/index.json`, `https://nodejs.org/dist/` |
| Visual Studio 2022 Build Tools | `https://aka.ms/vs/17/release/vs_BuildTools.exe` |
| WebView2 Runtime bootstrapper для clean-machine wallet acceptance — разрешён владельцем при предоставлении ноутбука | `https://go.microsoft.com/` |
| WebView2 Runtime signed binaries для clean-machine wallet acceptance | `https://msedge.sf.dl.delivery.mp.microsoft.com/` |
| Манифесты и установщики CMake | `https://cmake.org/files/LatestRelease/`, `https://cmake.org/files/` |
| llama.cpp Windows CPU runtime b13718 — разрешён владельцем для локального AI на ноутбуке | `https://github.com/ggml-org/llama.cpp/releases/download/b13718/llama-b13718-bin-win-cpu-x64.zip` |
| TinyLlama 1.1B Chat Q4_K_M GGUF — разрешён владельцем для локального AI на ноутбуке | `https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF/resolve/main/tinyllama-1.1b-chat-v1.0.Q4_K_M.gguf` и официальный Hugging Face CDN |
| Метаданные и архивы Ninja | `https://api.github.com/repos/ninja-build/ninja/releases/latest`, `https://github.com/ninja-build/ninja/releases/download/` |
| Rust crate index и метаданные | `https://index.crates.io/`, `https://crates.io/` |
| Скачивание Rust crate архивов | `https://static.crates.io/` |
| Метаданные официальных NIST ACVP vectors | `https://api.github.com/repos/usnistgov/ACVP-Server/` |
| Официальные NIST ACVP ML-DSA vectors | `https://raw.githubusercontent.com/usnistgov/ACVP-Server/` |
| GitHub Actions checkout source и pinned release metadata | `https://github.com/actions/checkout`, `https://api.github.com/repos/actions/checkout/` |
| RustSec advisory database для cargo-audit/cargo-deny | `https://github.com/rustsec/advisory-db` |
| npm packages для Tauri/TypeScript/Vite/Preact и локальных шрифтов | `https://registry.npmjs.org/` |
| Playwright Chromium для visual/E2E tests | `https://cdn.playwright.dev/`, `https://playwright.azureedge.net/` |
| Docker Desktop release notes и versioned Windows installer — разрешены владельцем 2026-12-04 для локального Linux fault-test окружения | `https://docs.docker.com/desktop/`, `https://desktop.docker.com/win/main/amd64/` |
| Pinned Linux container image metadata и blobs для Docker fault-test и v3 worker sandbox | `https://hub.docker.com/`, `https://registry-1.docker.io/`, `https://auth.docker.io/`, `https://production.cloudflare.docker.com/` |
| Mainnet production Python/Jupyter dependencies — разрешены владельцем 2026-12-19; только pinned versions и SHA-256 hashes | `https://pypi.org/`, `https://files.pythonhosted.org/` |
| Mainnet production Jupyter container metadata и blobs — разрешены владельцем 2026-12-19; только immutable image digest | `https://quay.io/` |
| Reference v3 worker image — deterministic staging execution, immutable manifest | `busybox@sha256:5b0da975d434fb4475a57a353c505122dffbe8b066b7414a3a4391e20bc41028` |
| Mainnet JupyterLab base — x86_64 JupyterLab 4.7.0 / Notebook 7.7.0, immutable image | `quay.io/jupyter/scipy-notebook:x86_64-2026-12-15@sha256:11d5fc07138cef7f3dbbd99b25967d66b52ed107eec80ad22147391d60c62be6` |
| Официальные Microsoft WSL release metadata и versioned MSI — разрешены владельцем 2026-12-04 как Docker Desktop prerequisite | `https://api.github.com/repos/microsoft/WSL/releases`, `https://github.com/microsoft/WSL/releases/download/` |
| Debian package metadata и packages для pinned `iproute2` в Docker fault-test image | `https://deb.debian.org/debian/`, `https://deb.debian.org/debian-security/` |
| Ubuntu package metadata и packages для GTK/WebKit build dependencies на GitHub-hosted Linux CI | `https://archive.ubuntu.com/ubuntu/`, `https://security.ubuntu.com/ubuntu/`, `https://azure.archive.ubuntu.com/ubuntu/` |
| Активный canary Testnet bootstrap — только после DNS-проверки и genesis deployment | `testnet-bootstrap.quantumshieldai.online:4100` |
| Активный canary Testnet RPC — Let's Encrypt и ограниченный public profile | `https://testnet-rpc.quantumshieldai.online` |
| Параллельный Block v2 operator-canary P2P — новый chain ID, без замены v1 | `82.47.41.252:4200`, `191.101.206.43:4200`, `151.243.181.100:4200`, `82.22.129.35:4200` |
| Публичный Block v2 RPC — только после создания A-записи и выпуска Let's Encrypt certificate | `https://v2-testnet-rpc.quantumshieldai.online` |
| Активный Block v3 staging RPC — отдельный genesis, валидный HTTPS и публичный transfer подтверждены 2026-12-16 | `https://v3-testnet-rpc.quantumshieldai.online` |
| Block v3 staging P2P — четыре независимых validators, отдельные identity и chain data | `82.47.41.252:4300`, `191.101.206.43:4300`, `151.243.181.100:4300`, `82.22.129.35:4300` |
| Активный Block v3 read-only explorer — backend, HTTPS, public transaction/compute UI проверены 2026-12-17 | `https://explorer-testnet.quantumshieldai.online` |
| Block v3 staging worker HTTPS gateways — A-записи подтверждены 2026-12-16; активация после worker sandbox и TLS checks | `https://worker-01.compute-testnet.quantumshieldai.online`, `https://worker-02.compute-testnet.quantumshieldai.online`, `https://worker-03.compute-testnet.quantumshieldai.online`, `https://worker-04.compute-testnet.quantumshieldai.online` |
| Mainnet RPC/explorer активированы владельцем 2026-12-23 по ADR 0016; HTTPS health и genesis identity проверены; bootstrap P2P работает на четырёх validators | `https://rpc.quantumshieldai.online`, `https://explorer.quantumshieldai.online`, `bootstrap.quantumshieldai.online:4400` |
| Mainnet worker HTTPS gateways активированы по ADR 0016; TLS certificates действительны до 2027-03-22, worker services запущены, real compute confirmed на height 8; backend listener `127.0.0.1:18180` | `https://worker-01.compute.quantumshieldai.online`, `https://worker-02.compute.quantumshieldai.online`, `https://worker-03.compute.quantumshieldai.online`, `https://worker-04.compute.quantumshieldai.online` |
| Mainnet public immutable ONNX model — активен static GET/HEAD endpoint; RPC methods и nodes активированы отдельно по ADR 0016 | `https://rpc.quantumshieldai.online/models/qsh-linear-v1.onnx` |
| Mainnet website и read-only status для browser telemetry — публикуется через GitHub Pages; `/public-status` принимает только `qsh_getStatus`, остальные RPC methods отклоняются | `https://www.quantumshieldai.online`, `https://voodoocor.github.io/QuantumShield-Wallet/`, `https://rpc.quantumshieldai.online/public-status` |

Правила:

- Загрузки выполняются только по HTTPS.
- Версии и SHA-256 установленных компонентов фиксируются в `docs/ENVIRONMENT.md`.
- Для Node.js, CMake и Ninja используются конкретные версии, выбранные из официальных манифестов; проект не закрепляет плавающие `latest`-ссылки.
- Любой новый источник требует отдельного разрешения владельца и добавления в этот реестр до обращения.
- Canary Testnet endpoints активированы владельцем 2026-12-05 после DNS-проверки и используются четырьмя независимыми validators, canary CLI и wallet. Их наличие не разрешает Mainnet, Faucet или дополнительные внешние сервисы.
- Block v2 operator-canary активируется владельцем 2026-12-11 для отдельного chain ID и проверок через SSH loopback RPC. Отдельный `v2-testnet-rpc.quantumshieldai.online` разрешён владельцем 2026-12-12 только после A-записи и HTTPS certificate; v1 endpoints и database сохраняются без миграции.
