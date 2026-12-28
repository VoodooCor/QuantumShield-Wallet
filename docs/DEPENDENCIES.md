# Зависимости QuantumShield Wallet

## Для кошелька и переводов

| Зависимость | Зачем нужна | Ссылка |
|---|---|---|
| Windows 10/11 x64 | Платформа release binaries | https://www.microsoft.com/windows |
| Edge WebView2 Runtime | Отображение desktop UI | https://developer.microsoft.com/microsoft-edge/webview2/#download-section |
| Доступ к HTTPS RPC | Balance, history, transfers, jobs | https://rpc.quantumshieldai.online |

Проверенное окружение: Windows 10 Pro 22H2 x64 и WebView2 `158.0.4370.45`. PowerShell нужен только для проверки hashes и операторских команд, не для обычного запуска wallet.

## Дополнительно для домашнего worker

| Зависимость | Проверенная версия / назначение | Ссылка |
|---|---|---|
| Docker Desktop | `4.101.0`; Docker Engine `29.10.1` | https://www.docker.com/products/docker-desktop/ |
| WSL 2 | Backend Docker с Linux containers | https://learn.microsoft.com/windows/wsl/install |
| Docker WSL integration | Запуск Linux containers из Windows | https://docs.docker.com/desktop/features/wsl/ |
| Inference image | Pinned ONNX execution | https://github.com/VoodooCor/QuantumShield-Wallet/releases/download/v0.1.0-mainnet.1/QuantumShield-Inference-2026-12-19.tar.gz |
| Jupyter image | Jupyter-mode jobs | https://github.com/VoodooCor/QuantumShield-Wallet/releases/download/v0.1.0-mainnet.1/QuantumShield-Jupyter-2026-12-19.tar.gz |
| Jupyter gateway image | Authenticated HTTP/WebSocket access | https://github.com/VoodooCor/QuantumShield-Wallet/releases/download/v0.1.0-mainnet.1/QuantumShield-Jupyter-Gateway-2026-12-19.tar.gz |
| TinyLlama multi-CUDA image | NVIDIA Pascal–RTX 50 и CPU inference | https://rpc.quantumshieldai.online/models/tinyllama-multicuda.tar.gz |
| TinyLlama GGUF | Модель для воспроизводимой пересборки image | https://rpc.quantumshieldai.online/models/tinyllama-1.1b-chat-v1.0.Q4_K_M.gguf |

Все три image archive необходимы worker для прохождения preflight. Загрузка выполняется локально через `docker load`, затем `docker image inspect` должен подтвердить exact IDs из `docs/WORKER.md`.

## Для сборки из исходников

- Rust `1.100.1` через https://rust-lang.org/tools/install/ — версия закреплена в `rust-toolchain.toml`.
- Node.js `26.13.1` и npm `11.20.0`: https://nodejs.org/
- Visual Studio Build Tools 2022 с MSVC x64 и Windows SDK: https://visualstudio.microsoft.com/downloads/
- CMake `4.5.1`: https://cmake.org/download/
- Ninja `1.13.2`: https://github.com/ninja-build/ninja/releases
- Git: https://git-scm.com/downloads

Системные установки зависимостей для запуска готового wallet не нужны. Docker нужен только worker и Docker-based integration tests.
