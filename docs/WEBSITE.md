# Публикация сайта через GitHub Pages

Сайт находится в `docs/` этого репозитория и не требует отдельного VPS или сборки. Данные сети загружаются только из public Mainnet RPC; выдуманные height/price/volume не используются.

## 1. Включить Pages

1. Откройте https://github.com/VoodooCor/QuantumShield-Wallet/settings/pages.
2. В **Build and deployment** выберите **Deploy from a branch**.
3. Выберите `main` и каталог `/docs`.
4. Сохраните и дождитесь первого deploy.
5. Проверьте адрес `https://voodoocor.github.io/QuantumShield-Wallet/`.

## 2. Подключить домен

В настройках Pages укажите `www.quantumshieldai.online` и после проверки DNS включите **Enforce HTTPS**.

В REG.RU измените записи:

| Тип | Имя | Значение |
|---|---|---|
| CNAME | `www` | `VoodooCor.github.io` |

Не создавайте одновременно A-запись `www` на прежний сервер. Для корня `@` включите в REG.RU перенаправление **301** на `https://www.quantumshieldai.online`. Текущий A-record корня на `95.163.244.138` не должен использоваться, если этот сервер выключен.

Файл `docs/CNAME` уже содержит `www.quantumshieldai.online`. GitHub выпустит TLS certificate после подтверждения DNS. Распространение DNS и выпуск сертификата требуют времени.

## 3. Проверка

- `https://voodoocor.github.io/QuantumShield-Wallet/` открывается без предупреждений.
- `https://www.quantumshieldai.online` открывает сайт по HTTPS.
- Корень `https://quantumshieldai.online` перенаправляет на `www`.
- Finalized height и peers загружаются из RPC либо отображается `Temporarily unavailable`.
- Wallet, Source, Worker, CoinGecko и Liquidity links ведут на GitHub.
- Цена отсутствует до реального рынка; заглушек `$0.00` или прогнозов нет.

## 4. Обновление сайта

Изменяйте `docs/index.html`, `docs/styles.css` и `docs/app.js`, проверяйте локально и публикуйте через commit/push. Для новых данных сначала разместите их в репозитории, затем добавьте ссылку на сайт. Приватные ключи, tokens, vault и личные контакты без отдельного согласования не добавляйте.
