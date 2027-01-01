# CoinGecko readiness — QuantumShield (QSH)

**Статус: Preview Listing заявка отправлена 2026-12-29. Request ID `CL2912260020`, pending review.** Официальное verification announcement: https://github.com/VoodooCor/QuantumShield-Wallet/issues/1

Документ описывает фактическую готовность проекта и недостающие элементы заявки. Он не обещает листинг, цену, объём торгов или доходность.

## 1. Текущие публичные данные

| Поле | Значение |
|---|---|
| Project | QuantumShield |
| Asset | Native Mainnet coin `QSH` |
| Website | https://www.quantumshieldai.online |
| Mainnet RPC | https://rpc.quantumshieldai.online |
| Explorer | https://explorer.quantumshieldai.online |
| Wallet release | https://github.com/VoodooCor/QuantumShield-Wallet/releases/tag/v0.1.0-mainnet.8 |
| Source | https://github.com/VoodooCor/quantumshield |
| Chain ID | `1628e963bc5955a0503a7620f1a102184799b77f3ac198da55d379f6e08dc468` |
| Genesis hash | `e289d39f06eaa49dde12351d98464749fd91769f77b01cf8c7d9b5b613c9823f` |
| Genesis block | `8e77b1591ab78e2d7d5a424e1eba6d45da0d93456ce99bdb4cac396cd8f7940f` |
| Total supply | 1 000 000 000 QSH |
| Compute model | TinyLlama 1.1B и deterministic ONNX, 3 workers, GPU/CPU, dispute window и slashing |
| First confirmed compute | Job `0a29bf4dfef5a6be20b9666af55c55006e2f548c8a2c1a84e0d0d1a30b154b7b`, height 8, 3/3 submissions |
| TinyLlama AI compute | Jobs `b89b3259cba06a7338ade6b0671872b8a276520d9a55e4fb05504e42d1866ae8` и `c4f6a2eb7e95eff95d48e5038bd5b228c27bb046b9d119b0f172ddb783d34f71`, heights 37650/37656, 3/3, ответ `The capital of France is Paris.` |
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

## 4. Черновик Preview Listing

Официальная форма: https://partner.coingecko.com/request-form/new. Выбрать **Preview Listing**. Правила подтверждают возможность отметить TGE как **Yet to be Confirmed** и выбрать exchange placeholder, если подтверждённой биржи ещё нет: https://support.coingecko.com/articles/8781880141-how-to-preview-list-tokens-on-Coingecko.

| Поле | Подготовленное значение |
|---|---|
| Project / Ticker | QuantumShield / QSH |
| Asset type | Native Mainnet coin, contract address отсутствует |
| Chain | QuantumShield Mainnet, chain ID из раздела 1; если сети нет в форме, нужен отдельный Asset Platform & Chains request |
| Website | https://www.quantumshieldai.online |
| Explorer | https://explorer.quantumshieldai.online |
| Source / releases | https://github.com/VoodooCor/QuantumShield-Wallet и https://github.com/VoodooCor/QuantumShield-Wallet/releases/tag/v0.1.0-mainnet.8 |
| TGE date/time | **Yet to be Confirmed** для первого exchange market; Mainnet уже работает |
| Exchange | Подтверждённой биржи нет; placeholder по официальной инструкции |
| Supply | Total 1 000 000 000 QSH; conservative market float 80 000 000.01 QSH, окончательная методика на проверке CoinGecko |
| Verification links | Website, v0.1.0-mainnet.8 release, Source ZIP, `PROJECT_METADATA.json`, Mainnet TinyLlama jobs на heights 37650/37656 |
| Owner contact/community | Контактные данные владельца в форме; официальный канал: https://t.me/QuantumShieldAI |

Текст **Additional Information**:

> Kindly PREVIEW-LIST QuantumShield (QSH), a native Mainnet coin for verifiable AI compute. Mainnet is live, while the first exchange market and TGE date are yet to be confirmed. No exchange is confirmed at this stage; a placeholder is selected as permitted by the Preview Listing guide. Public evidence includes our official website, v0.1.0-mainnet.8 release and reproducible Source ZIP. Mainnet TinyLlama jobs b89b3259cba06a7338ade6b0671872b8a276520d9a55e4fb05504e42d1866ae8 and c4f6a2eb7e95eff95d48e5038bd5b228c27bb046b9d119b0f172ddb783d34f71 reached 3/3 matching submissions at heights 37650 and 37656. Total genesis supply is 1,000,000,000 QSH; our conservative market float methodology is published in PROJECT_METADATA.json. Official links: https://www.quantumshieldai.online and https://github.com/VoodooCor/QuantumShield-Wallet/releases/tag/v0.1.0-mainnet.8

Заявка отправлена: Request ID `CL2912260020`, статус pending review. Контактные данные и community links заполнены владельцем в официальной форме; verification announcement опубликовано в https://github.com/VoodooCor/QuantumShield-Wallet/issues/1.

Шаблон announcement для публикации **только после фактической отправки**:

> QuantumShield has submitted a Preview Listing request to CoinGecko. The first exchange market and TGE date are yet to be confirmed. Official project evidence: https://www.quantumshieldai.online and https://github.com/VoodooCor/QuantumShield-Wallet/releases/tag/v0.1.0-mainnet.8

## 5. Готовность

| Область | Статус |
|---|---|
| Mainnet chain/genesis | Готово |
| Public RPC/explorer | Работают |
| Windows wallet и обновления | `v0.1.0-mainnet.8` опубликован и проверен повторным download |
| Real compute lifecycle | Подтверждён на Mainnet, включая TinyLlama 3/3 и домашний GPU worker |
| Home validator registration | Finalized на height 16 |
| Public website | Работает по HTTPS, release/TinyLlama evidence обновлены |
| Clean-machine public ZIP acceptance | Проверено на ноутбуке и изолированном native Mainnet profile |
| Active exchange/liquidity | Пока отсутствует |
| Price/volume API | Пока отсутствует реальный рынок |
| Social/community links | Официальный Telegram: https://t.me/QuantumShieldAI |
| Listing application | Preview Listing отправлена: `CL2912260020`, pending review |

## 6. Evidence для заявки

- Website, GitHub release history и Source ZIP.
- Genesis fingerprints и supply methodology из `PROJECT_METADATA.json`.
- Public treasury addresses и описание multisig/vesting.
- Confirmed compute job и release acceptance evidence.
- Security report `INTERNAL_SECURITY_AUDIT.md`, residual risks ADR 0016 и отсутствие независимого external verdict.
- Liquidity addresses, LP-token custody/lock evidence и exchange links после запуска рынка.
- Официальная контактная роль владельца проекта и ссылки на социальные каналы.

## 7. Что остаётся сделать владельцу

1. Выбрать биржу/chain для первой пары и утвердить counter-asset budget.
2. Утвердить `LIQUIDITY_BOOTSTRAP.md` или изменить его отдельным решением.
3. Запустить реальную пару, опубликовать custody/LP-lock и начать органическое использование.
4. Создать официальные контактные и community links: https://t.me/QuantumShieldAI.
5. Preview Listing отправлена: `CL2912260020`; после появления устойчивого рынка подать обычную заявку.
