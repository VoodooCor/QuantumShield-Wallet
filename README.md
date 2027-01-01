# QuantumShield Wallet

Официальный Windows-кошелёк QuantumShield (QSH) для Mainnet: переводы, стейкинг, compute jobs и домашний worker в Docker.

Текущий релиз: **v0.1.0-mainnet.8** · 29 декабря 2026.

## Скачать

| Файл | Назначение |
|---|---|
| [QuantumShield Wallet Windows x64 ZIP](https://github.com/VoodooCor/QuantumShield-Wallet/releases/download/v0.1.0-mainnet.8/QuantumShield-Wallet-v0.1.0-mainnet.8-win-x64.zip) | Wallet, CLI, node/worker binaries, public genesis и инструкции |
| [SHA256SUMS.txt](https://github.com/VoodooCor/QuantumShield-Wallet/releases/download/v0.1.0-mainnet.8/SHA256SUMS.txt) | Контрольные суммы всех release assets |
| [Source ZIP](https://github.com/VoodooCor/QuantumShield-Wallet/releases/download/v0.1.0-mainnet.8/QuantumShield-Wallet-Source-v0.1.0-mainnet.8.zip) | Исходный код для воспроизводимой сборки |

[Все релизы](https://github.com/VoodooCor/QuantumShield-Wallet/releases) · [История изменений](CHANGELOG.md) · [Инструкция обновления](docs/UPDATE.md)

## Быстрый запуск кошелька

1. Установите [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/#download-section). Он нужен для отображения интерфейса.
2. Скачайте Windows ZIP и `SHA256SUMS.txt` из релиза.
3. Проверьте ZIP через `Get-FileHash -Algorithm SHA256` и сверьте с manifest.
4. Распакуйте ZIP в отдельный каталог и дважды щёлкните `quantumshield-wallet-mainnet.exe`.
5. Создайте новый кошелёк или восстановите существующий из seed-фразы.

Подробная установка: [docs/INSTALL.md](docs/INSTALL.md). Полный список зависимостей: [docs/DEPENDENCIES.md](docs/DEPENDENCIES.md).

## Возможности

- Создание и восстановление 24-word seed, encrypted Mainnet vault и qsh addresses.
- Переводы QSH с локальной ML-DSA-подписью и проверкой finalized history.
- Делегирование, undelegate/withdraw и validator registration через CLI.
- Compute funding, API/Jupyter jobs и on-chain state.
- Домашний Mainnet node/worker с Start/Pause/Resume и режимами idle/background/farm.
- TinyLlama 1.1B Chat на NVIDIA Pascal–RTX 50 или CPU через изолированный multi-CUDA Docker image.
- Несколько compute actions в одном block и batch history до 128 blocks с authenticated checkpoint.
- Docker sandbox с pinned images, resource limits и graceful cancellation текущего execution.

## Что нужно для домашнего worker

Для обычного кошелька Docker не требуется. Для вычислений на своём ПК дополнительно необходимы:

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) с WSL 2 и Linux containers;
- три pinned production images из [релиза v0.1.0-mainnet.1](https://github.com/VoodooCor/QuantumShield-Wallet/releases/tag/v0.1.0-mainnet.1);
- для TinyLlama — [multi-CUDA image](https://rpc.quantumshieldai.online/models/tinyllama-multicuda.tar.gz) с SHA-256 `d00227038ef1845e27173102d61162ff26a0f183ed1bc0a4dbdefec5f3700f9e`;
- отдельные owner/consensus/selection/libp2p keys;
- активная validator registration и минимум **100 000 QSH self-stake**;
- свободные P2P/RPC ports и доступ к Mainnet.

Инструкция: [docs/WORKER.md](docs/WORKER.md). Приватные ключи и seed-фразы нельзя загружать в GitHub или передавать в RPC.

## Сеть

- Mainnet RPC: https://rpc.quantumshieldai.online
- Explorer: https://explorer.quantumshieldai.online
- Chain ID: `1628e963bc5955a0503a7620f1a102184799b77f3ac198da55d379f6e08dc468`
- Проверенная модель: https://rpc.quantumshieldai.online/models/qsh-linear-v1.onnx

## Официальное сообщество

- Telegram-канал: [QuantumShield AI](https://t.me/QuantumShieldAI)

## Обновления

Проверяйте новую версию на [странице Releases](https://github.com/VoodooCor/QuantumShield-Wallet/releases), скачивайте ZIP только из неё и сверяйте SHA-256. Новый ZIP распаковывается в новый каталог; vault и приватные ключи в него не входят и остаются у вас.

[Как обновиться](docs/UPDATE.md) · [Как выпускаются версии](docs/GITHUB_RELEASE.md)

## Исходный код и лицензия

Основной проект: https://github.com/VoodooCor/quantumshield

Release Source ZIP содержит workspace с pinned `rust-toolchain.toml`, `Cargo.lock` и `package-lock.json`. [Инструкция сборки](docs/BUILD.md). Лицензия: **Apache-2.0 OR MIT**, см. [LICENSE.md](LICENSE.md). Награды и доходность не гарантируются.
