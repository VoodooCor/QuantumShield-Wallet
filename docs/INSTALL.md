# Установка и использование кошелька

## 1. Установка

1. Установите WebView2 Runtime: https://developer.microsoft.com/microsoft-edge/webview2/#download-section.
2. Откройте релиз: https://github.com/VoodooCor/QuantumShield-Wallet/releases/tag/v0.1.0-mainnet.4.
3. Скачайте `QuantumShield-Wallet-v0.1.0-mainnet.4-win-x64.zip` и `SHA256SUMS.txt`.
4. В PowerShell выполните:

```powershell
Get-FileHash -Algorithm SHA256 ".\QuantumShield-Wallet-v0.1.0-mainnet.4-win-x64.zip"
```

Сверьте результат с hash ZIP из `SHA256SUMS.txt`.

5. Распакуйте ZIP. Каталог должен содержать `quantumshield-wallet-mainnet.exe`, `quantumshield-cli.exe`, `home-worker/` и документацию.
6. Запустите `quantumshield-wallet-mainnet.exe` двойным щелчком. В заголовке должно быть `QuantumShield Wallet · mainnet`.

## 2. Создание кошелька

1. Выберите **«Создать новый кошелёк»**.
2. Запишите 24 слова на бумаге в правильном порядке.
3. Подтвердите запись и пройдите проверку слов.
4. Задайте пароль vault длиной не менее 12 символов.
5. Сохраните публичный `qsh1…` address.

Seed-фраза — единственный способ восстановить доступ. Не загружайте её в GitHub, облако, мессенджеры или текстовые файлы.

## 3. Восстановление

Выберите **«Восстановить из seed-фразы»**, введите 24 слова и новый пароль vault. Проверьте восстановленный address. Существующий Mainnet vault автоматически не заменяется.

## 4. Получение и отправка QSH

- **Получить:** откройте «Кошелёк» → «Получить» и передайте QR/address отправителю.
- **Отправить:** укажите полный recipient, сумму и expiry height, проверьте chain ID и подпишите паролем vault. Дождитесь `finalized`.

Действие отправляется один раз. При сетевой ошибке сначала проверьте pending/finalized state, не создавайте дубликат.

## 5. Стейкинг

Откройте **«Майнинг»**, выберите validator и сумму не менее 100 QSH. После undelegate действует 10080 блоков unbonding. Награда зависит от протокола и не является гарантированной доходностью.

## 6. Compute jobs

Для **builtin:qsh-linear-v1** используйте:

```text
model reference: builtin:qsh-linear-v1
model digest:    496080cab067025d9a1f4bca4b3359b96cc597bedb1ebfae7d5a42096768a129
```

Пример input:

```json
{"features":[1,2,3,4]}
```

Его input digest:

```text
fc1bcff8e330b511e762f0e9f0df9154ea37dc9a1aec99268951237c2f88dc0d
```

Access token показывается один раз и не должен попадать в логи или GitHub. После трёх совпавших submissions и dispute window можно распределить escrow.

## 7. Если wallet не запускается

- Проверьте WebView2 Runtime и перезагрузите ПК после его установки.
- Проверьте, что ZIP распакован полностью и EXE находится в корне bundle.
- Проверьте доступ к https://rpc.quantumshieldai.online.
- Не удаляйте существующий vault и не переносите его в общедоступный каталог.
- Сверьте SHA-256 EXE с `SHA256SUMS.txt` внутри bundle.

Домашний worker настраивается отдельно: [WORKER.md](WORKER.md).
