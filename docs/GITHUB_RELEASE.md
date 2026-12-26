# Публикация QuantumShield-Wallet на GitHub

## 1. Создать репозиторий

Рекомендуемое имя: **QuantumShield-Wallet**.

Создайте пустой репозиторий на https://github.com/new в аккаунте `VoodooCor`:

- Visibility: Public.
- Не добавляйте README, `.gitignore` или license через сайт — подготовленные файлы уже есть.
- Description: `QuantumShield Mainnet wallet, staking and Docker compute worker for Windows`.
- Website: `https://quantumshieldai.online`.
- Topics: `quantumshield`, `qsh`, `mainnet`, `wallet`, `tauri`, `docker`, `ai-compute`.

В локальную папку пакета входят только `.gitignore`, `LICENSE.md`, `README.md`, `CHANGELOG.md`, `VERSION.json` и `docs/`. Каталоги `release-assets/` и `staging/` игнорируются Git.

## 2. Первый upload

Из каталога пакета:

```bash
git init
git add .gitignore LICENSE.md README.md CHANGELOG.md RELEASE_NOTES.md VERSION.json docs
git commit -m "docs: prepare Mainnet wallet v0.1.0-mainnet.4"
git branch -M main
git remote add origin https://github.com/VoodooCor/QuantumShield-Wallet.git
git push -u origin main
```

Коммит и push выполняет владелец после проверки пакета. Не добавляйте `release-assets`, `staging`, `.key`, vault или runtime data в Git.

## 3. Создать GitHub Release

Откройте https://github.com/VoodooCor/QuantumShield-Wallet/releases/new и укажите:

- Tag: `v0.1.0-mainnet.4`.
- Target: `main`.
- Release title: `QuantumShield Wallet Mainnet v0.1.0-mainnet.4`.
- Description: содержимое `RELEASE_NOTES.md`.

Загрузите из `release-assets-v0.1.0-mainnet.4/`:

- `QuantumShield-Wallet-v0.1.0-mainnet.4-win-x64.zip`;
- `QuantumShield-Wallet-Source-v0.1.0-mainnet.4.zip`;
- `SHA256SUMS.txt`.

Docker images не изменились и повторно не загружаются: в описании и dependency links используются assets из `v0.1.0-mainnet.1`. Большие archives остаются только в Release assets и не попадают в Git tree.

## 4. После публикации

1. Откройте публичные download links из README в приватном окне браузера.
2. Скачайте ZIP и проверьте SHA-256 на чистой машине.
3. Выполните установку по `docs/INSTALL.md`.
4. Для worker загрузите все три images и проверьте preflight.
5. Прикрепите результаты clean-machine acceptance к новому issue или discussion, не публикуя seed/keys/tokens.

Для следующего улучшения создайте новый tag, обновите `VERSION.json`, `CHANGELOG.md`, `RELEASE_NOTES.md` и все hashes. Не заменяйте assets уже опубликованного релиза.
