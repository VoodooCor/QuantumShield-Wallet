# CoinGecko readiness — QuantumShield (QSH)

Документ описывает фактическую готовность проекта и недостающие элементы заявки. Он не обещает листинг, цену, объём торгов или доходность.

## 1. Текущие публичные данные

| Поле | Значение |
|---|---|
| Project | QuantumShield |
| Asset | Native Mainnet coin `QSH` |
| Website | https://www.quantumshieldai.online (после активации GitHub Pages/DNS) |
| Mainnet RPC | https://rpc.quantumshieldai.online |
| Explorer | https://explorer.quantumshieldai.online |
| Wallet release | https://github.com/VoodooCor/QuantumShield-Wallet/releases/tag/v0.1.0-mainnet.2 |
| Source | https://github.com/VoodooCor/quantumshield |
| Chain ID | `1628e963bc5955a0503a7620f1a102184799b77f3ac198da55d379f6e08dc468` |
| Genesis hash | `e289d39f06eaa49dde12351d98464749fd91769f77b01cf8c7d9b5b613c9823f` |
| Genesis block | `8e77b1591ab78e2d7d5a424e1eba6d45da0d93456ce99bdb4cac396cd8f7940f` |
| Total supply | 1 000 000 000 QSH |
| Compute model | Deterministic ONNX execution, 3 workers, dispute window и slashing |
| First confirmed compute | Job `0a29bf4dfef5a6be20b9666af55c55006e2f548c8a2c1a84e0d0d1a30b154b7b`, height 8, 3/3 submissions |
| Home validator | Validator 4, registration finalized на height 16 |

## 2. Supply methodology

`mainnet-genesis.json` содержит общий supply `100000000000000000` base units. Применяется `1 QSH = 100 000 000` base units.

| Компонент | Состояние | QSH |
|---|---|---:|
| Compute rewards reserve | Заблокированы до принятой работы | 450 000 000 |
| Staking rewards reserve | Заблокированы до наград epochs | 100 000 000 |
| Team vesting | 1 год cliff, 4 года vesting | 120 000 000 |
| Investor vesting | Линейно 2 года | 100 000 000 |
| Initial self-stake | Заблокированный stake | 400 000 |
| Ecosystem treasury | Unlocked multisig, зарезервировано DAO | 149 600 000 |
| Liquidity treasury | Unlocked multisig, зарезервировано рынок | 80 000 000 |

После height 16 ecosystem treasury имеет `149 499 998.99 QSH`: были выполнены переводы 1 QSH и 0.01 QSH, затем 100 000 QSH домашнего self-stake. Дополнительные 100 000 QSH validator 4 находятся в locked stake, поэтому unlocked non-reserve баланс составляет:

**229 499 998.99 QSH = ecosystem 149 499 998.99 + liquidity 80 000 000.**

Unlocked multisig не следует автоматически считать ликвидным рыночным float. Для заявки нужно отдельно показать:

- **Unlocked non-reserve:** 229 499 998.99 QSH;
- **Initial market allocation:** 80 000 000 QSH;
- **Публичные переводы вне treasury:** 1.01 QSH;
- **Начальный market float по консервативной методике:** 80 000 000.01 QSH.

Окончательную circulating supply определяет CoinGecko после проверки locked addresses и назначения treasury. Никаких расчётных цен или market cap в публичных материалах нет.

## 3. Маршруты заявки

### Preview Mode до активных торгов

CoinGecko поддерживает upcoming tokens в Preview Mode: https://support.coingecko.com/articles/2654097937-how-to-list-an-upcoming-token-preview-mode

Подходит для периода до первого реального рынка. Нужны дата запуска, сайт, team evidence, tokenomics и liquidity plan.

### Обычная заявка после открытия рынка

Подавать после появления активной пары на интегрированной CoinGecko бирже и проверяемого объёма. Официальная методология: https://www.coingecko.com/en/methodology

CoinGecko предупреждает, что недостаточные liquidity, team presence, project maturity и self-service-only trading могут привести к отказу: https://support.coingecko.com/articles/5547344066-why-is-my-token-not-listed-on-Coingecko

Базовая подача заявки бесплатна. Повторные заявки с неполными данными или спам ухудшают рассмотрение.

## 4. Готовность

| Область | Статус |
|---|---|
| Mainnet chain/genesis | Готово |
| Public RPC/explorer | Работают |
| Windows wallet и обновления | `v0.1.0-mainnet.1`, `v0.1.0-mainnet.2` опубликованы |
| Real compute lifecycle | Подтверждён на Mainnet |
| Home validator registration | Finalized на height 16 |
| Public website | Требуется включить GitHub Pages и DNS |
| Clean-machine public ZIP acceptance | Ожидает включения ноутбука |
| Active exchange/liquidity | Пока отсутствует |
| Price/volume API | Пока отсутствует реальный рынок |
| Social/community links | Требуются официальные каналы |
| Listing application | Не отправлена |

## 5. Evidence для заявки

- Website, GitHub release history и Source ZIP.
- Genesis fingerprints и supply methodology из `PROJECT_METADATA.json`.
- Public treasury addresses и описание multisig/vesting.
- Confirmed compute job и release acceptance evidence.
- Security report `INTERNAL_SECURITY_AUDIT.md`, residual risks ADR 0016 и отсутствие независимого external verdict.
- Liquidity addresses, LP-token custody/lock evidence и exchange links после запуска рынка.
- Официальная контактная роль владельца проекта и ссылки на социальные каналы.

## 6. Что остаётся сделать владельцу

1. Включить сайт и проверить его из приватного окна.
2. Проверить публичный ZIP на чистой машине.
3. Выбрать биржу/chain для первой пары и утвердить counter-asset budget.
4. Утвердить `LIQUIDITY_BOOTSTRAP.md` или изменить его отдельным решением.
5. Запустить реальную пару, опубликовать custody/LP-lock и начать органическое использование.
6. Создать официальные контактные и community links.
7. Подать Preview Listing до торгов либо обычную заявку после появления устойчивого рынка.
