# Анализ проекта: Uniswap

Дата анализа (UTC): 2026-11-03T20:51:01.320458+00:00

«Uniswap»: нужно уточнить проект. По известным фактам проблемные правила не сработали. Известны 24 из 26 применимых критериев. Первый вопрос: Есть ли отчёт аудита, его дата, область проверки и исправления?

Проработанность анализа: **93–100 / 100**. Полнота сведений: **92%**.

Анализ основан на сведениях профиля и учебных правилах. Загрузка данных не подтверждает их достоверность независимой проверкой. Балл отражает проработанность анализа; он не оценивает доходность и не предсказывает цену токена.

## Идентификация проекта

Тип: crypto\_project. Тикер: UNI.
Сеть: ethereum, huobi-token, unichain, near-protocol, harmony-shard-0, energi, sora, polygon-pos, binance-smart-chain, arbitrum-one, optimistic-ethereum, avalanche, xdai. Контракт / нативный актив: ethereum: 0x1f9840a85d5af5bf1d1762f925bdaddc4201f984; huobi-token: 0x22c54ce8321a4015740ee1109d9cbc25815c46e6; unichain: 0x8f187aa05619a017077f5308904739877ce9ea21; near-protocol: 1f9840a85d5af5bf1d1762f925bdaddc4201f984.factory.bridge.near; harmony-.

## Описание

> Автоматический профиль CoinGecko: https://www.coingecko.com/en/coins/uniswap
> Рыночное обновление: 2026-11-03T20:49:55+00:00
> Официальный сайт по данным агрегатора: https://uniswap.org/
> 
> Описание источника (требует проверки):
> UNI is the governance token for Uniswap, an Automated Market Marker DEX on the Ethereum blockchain. The UNI token allows token holders to participate in the governance of the protocol. Key decisions such as usage of the treasury or future upgrades can be decided through a governance vote.
> 
> 
> Исследование без API-ключей: рассмотрены все 26 критериев.
> Прочитано источников: 26; локальных выписок с проверенными цитатами: 2.
> Дата получения страницы не означает, что все сведения на ней актуальны. Машинная выписка требует смысловой проверки.
> https://github.com/Uniswap/v3-core · получено 2026-11-03T20:50:27.596117+00:00
> https://api.exchange.coinbase.com/products/UNI-USD/book?level=2 · получено 2026-11-03T20:50:26.527101+00:00
> https://api.llama.fi/protocols · получено 2026-11-03T20:50:26.523706+00:00
> https://api.llama.fi/summary/fees/uniswap-v3?dataType=dailyRevenue · получено 2026-11-03T20:50:27.024382+00:00
> https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=exchange-based-tokens&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false · получено 2026-11-03T20:50:25.939858+00:00
> https://eth.blockscout.com/api/v2/tokens/0x1f9840a85d5af5bf1d1762f925bdaddc4201f984/holders · получено 2026-11-03T20:50:26.630603+00:00
> https://eth.blockscout.com/api/v2/tokens/0x1f9840a85d5af5bf1d1762f925bdaddc4201f984 · получено 2026-11-03T20:50:26.630603+00:00
> https://tokenomist.ai/uniswap · получено 2026-11-03T20:50:27.138504+00:00
> https://blog.uniswap.org/uni · получено 2026-11-03T20:50:26.205348+00:00
> https://etherscan.io/token/0x1f9840a85d5af5bf1d1762f925bdaddc4201f984 · получено 2026-11-03T20:50:26.149125+00:00
> https://developers.uniswap.org/docs · получено 2026-11-03T20:50:33.932123+00:00
> https://blog.uniswap.org/tjar-onchain-fee-conversion-for-any-app · получено 2026-11-03T20:50:31.283966+00:00
> https://blog.uniswap.org/aggregator-hooks-are-now-live · получено 2026-11-03T20:50:31.483022+00:00
> https://blog.uniswap.org/uniswap-developer-analytics-are-live · получено 2026-11-03T20:50:36.507958+00:00
> https://gov.uniswap.org/ · получено 2026-11-03T20:50:37.551927+00:00
> https://blog.uniswap.org/warden-case-study · получено 2026-11-03T20:50:44.663249+00:00
> https://about.uniswap.org/ · получено 2026-11-03T20:50:44.407492+00:00
> https://blog.uniswap.org/ledger-case-study · получено 2026-11-03T20:50:45.534778+00:00
> https://gov.uniswap.org/t/uniswap-foundation-security-fund-ufsf-announcement-thread/24878 · получено 2026-11-03T20:50:46.499390+00:00
> https://blog.uniswap.org/porto-by-anchorage-digital-case-study · получено 2026-11-03T20:50:47.437701+00:00
> https://gov.uniswap.org/t/uniswap-foundation-security-fund-launch/24754 · получено 2026-11-03T20:50:48.033101+00:00
> https://blog.uniswap.org/uniswap-history · получено 2026-11-03T20:50:47.418683+00:00
> https://gov.uniswap.org/t/rfc-tokenomics-overhaul-hard-capping-supply-via-auto-burn-pivoting-unification-to-staking-distribution-and-staking-dao-treasury-reserves/26132 · получено 2026-11-03T20:50:48.034251+00:00
> https://github.com/Uniswap/v3-core/tree/main/audits · получено 2026-11-03T20:50:47.636742+00:00
> https://blog.uniswap.org/guidestar-joins-uniswap-labs · получено 2026-11-03T20:50:49.054708+00:00
> https://github.com/Uniswap/v3-core/commits/main/audits · получено 2026-11-03T20:50:49.427893+00:00
> Не удалось прочитать: https://uniswap.org/ · Не удалось прочитать публичный источник по HTTP(S).
> Не удалось прочитать: https://app.uniswap.org/ · Не удалось прочитать публичный источник по HTTP(S).
> Не удалось прочитать: https://developers.uniswap.org/docs/liquidity/overview · Источник перенаправляет на незащищённый адрес.
> Не удалось прочитать: https://uniswap.org/blog/uniswap-history/ · Не удалось прочитать публичный источник по HTTP(S).
> Не удалось прочитать: https://uniswap.org/sitemap.xml · Карта сайта: Не удалось прочитать публичный источник по HTTP(S).
> Не удалось прочитать: https://developers.uniswap.org/docs/changelog/completed-notifications/critical-upgrade-for-unichain-sepolia-nodes · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/ecosystem/governance/guide-to-voting · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/protocols/v4/guides/managing-liquidity/burn-liquidity · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/protocols/v3/audits · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/ecosystem/governance/uni · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/protocols/v4/security · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/changelog/completed-notifications/upgrade-13-opcm-and-incident-response-improvements · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/ecosystem/governance/faqs · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/liquidity/liquidity-launchpad/guides/buyback-and-burn · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/protocols/v2/audits · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/ecosystem/governance/overview · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/ecosystem/builder-support/security-resources · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/ecosystem/governance/glossary · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/ecosystem/governance/governance-process · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://developers.uniswap.org/docs/protocols/uniswap-labs-hooks/stable-pair/security · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://hub.uniswap.org/?utm\_medium=blog&utm\_source=blog&utm\_campaign=ledger-case-study&utm\_content=trading-api-home · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://uniswap.org/blog/uniswap-history/ · Не удалось прочитать публичный источник по HTTP(S).
> Не удалось прочитать: https://developers.uniswap.org/docs/ecosystem/governance/technical-reference · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://app.uniswap.org/ · Не удалось прочитать публичный источник по HTTP(S).
> 
> Данные загружены автоматически. Агрегатор не заменяет независимую проверку проекта.
> Биржевой объём не подтверждает реальных пользователей, глубину рынка, аудит или безопасность.
> FDV рассчитывается по max supply, когда оно известно, иначе по total supply. Unlock не подставляется без датированного источника.
> GitHub API недоступен: доступность кода проверена через публичную страницу репозитория.
> Целевой поиск по 8 пробелам: найдено документов 11, ссылок в индексах 928.
> Локальная Qwen: принято 2 выписок с дословными цитатами.

## Рекомендации

1. Есть ли отчёт аудита, его дата, область проверки и исправления?
2. Какие инциденты были и как команда их объяснила и исправила?

## Числа и токеномика

Валюта: USD. Дата снимка: 2026-11-03. Источник: https://www.coingecko.com/en/coins/uniswap; last\_updated=2026-11-03T20:49:55+00:00; vesting: https://tokenomist.ai/uniswap.

- Капитализация USD: 4.3951914e+09
- FDV USD: 7.25e+09
- Капитализация по формуле USD: 4.3974142e+09
- FDV по формуле USD: 7.25e+09
- FDV / капитализация: 1.64953
- Доля обращения %: 60.65399
- Unlock / обращение %: 0
- Объём 24ч / капитализация %: 10.377469

База FDV: max supply. Дата unlock: не указана.
Учебные пороги: FDV/капитализация ≥3; обращение <25% базы FDV; будущий unlock ≥10% обращения.


## Вывод и объяснения

### Есть сведения об использовании продукта (R01)

```text
Есть сведения об использовании продукта: ДА [R01]
  Есть работающий продукт: ДА [исходное утверждение]
  Есть реальные пользователи: ДА [исходное утверждение]
  Спрос подтверждён метриками: ДА [исходное утверждение]
```

### Роль токена и права держателя описаны (R02)

```text
Роль токена и права держателя описаны: ДА [R02]
  Роль токена описана: ДА [исходное утверждение]
  Связь продукта с ценностью токена разобрана: ДА [исходное утверждение]
  Права держателя описаны: ДА [исходное утверждение]
```

### Основные условия предложения раскрыты (R03)

```text
Основные условия предложения раскрыты: ДА [R03]
  Предложение токена раскрыто: ДА [исходное утверждение]
  Эмиссия и сжигание разобраны: ДА [исходное утверждение]
  Распределение и vesting раскрыты: ДА [исходное утверждение]
  График разблокировок известен: ДА [исходное утверждение]
  Концентрация владения разобрана: ДА [исходное утверждение]
```

### Источники и идентификация актива описаны (R05)

```text
Источники и идентификация актива описаны: ДА [R05]
  Источники актуальны: ДА [исходное утверждение]
  Числа имеют даты и источники: ДА [исходное утверждение]
  Сеть и актив однозначно определены: ДА [исходное утверждение]
```


## Вопросы для уточнения

- Есть ли отчёт аудита, его дата, область проверки и исправления?
- Какие инциденты были и как команда их объяснила и исправила?

## Введённые утверждения и основания

| Критерий | Значение | Основание | Источник | Дата |
|---|---|---|---|---|
| Есть работающий продукт | Да | Агрегатор отслеживает положительный TVL работающей сети/версии протокола. DefiLlama: Uniswap V3; TVL=1,542,440,676.05 USD. Совпали parentProtocol, тикер и официальный домен; метрика относится к указанной версии протокола, не сумме всех версий. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. Это наблюдение агрегатора, не независимый аудит работы всех функций. | https://api.llama.fi/protocols | 2026-11-03 |
| Описана решаемая проблема | Да | Явное описание в документе проекта. Цитата: «To start, UNI is available through four liquidity mining pools: UNI holders may vote to add more pools after an initial 30-day governance grace period Community-led Growth Since its inception, the Uniswap Protocol (Uniswap) has served as trustless and highly decentralized financial infrastructure.». Сведения источника требуют проверки. | https://blog.uniswap.org/uni | 2026-11-03 |
| Есть реальные пользователи | Да | Явное описание в документе проекта. Цитата: «#Products Ledger, the global leader in digital asset security for consumers and enterprises, integrated the Uniswap API to offer decentralized, permissionless swaps directly inside Ledger Wallet.». Сведения источника требуют проверки. | https://blog.uniswap.org/ledger-case-study | 2026-11-03 |
| Спрос подтверждён метриками | Да | DefiLlama: Uniswap V3; TVL=1,542,440,676.05 USD. Совпали parentProtocol, тикер и официальный домен; метрика относится к указанной версии протокола, не сумме всех версий. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. | https://api.llama.fi/protocols | 2026-11-03 |
| Экономика продукта раскрыта | Да | DefiLlama dailyRevenue за последние 24 часа: 158,509.00 USD. Доход протокола в определении агрегатора; это не автоматические выплаты владельцам токена. Методика: {"UserFees": "User pays fees on each swap.", "Fees": "Swap fees from paid by users.", "Revenue": "From 28 Dec 2025, a portion of fees a collected to buy back and burn UNI on Ethereum, From 8 Mar 2026, on Optimism, Arbitrum, Base, WC, Zora, XLayer, From 2 Jun 2026, on Polygon, BSC, Celo, From 27 Jul 2026, on Robinhood", "ProtocolRevenue": "Protocol make no revenue.", "HoldersRevenue": "From 28 Dec 2025, a portion of fees a collected to buy back and burn UNI on Ethereum, From 8 Mar 2026, on Optimism, Arbitrum, Base, WC, Zora, XLayer, From 2 Jun 2026, on Polygon, BSC, Celo, From 27 Jul 2026, on Robinhood", "SupplySideRevenue": "Fees distributed to LPs post protocol fee collection", "Volume": "Swap volume, excluding wash trading: pools whose daily trades come from too few distinct addresses to be organic, unless every pool token is a core asset or CoinGecko-listed."} | https://api.llama.fi/summary/fees/uniswap-v3?dataType=dailyRevenue | 2026-11-03 |
| Есть сравнение с конкурентами | Да | Проведено количественное сравнение проектов одной функциональной категории по капитализации и раскрытому FDV на одну дату. Группа сравнения: Exchange-based Tokens; дата 2026-11-03; все денежные значения в USD. Uniswap: капитализация=4395191444, FDV=7250000000.0, база=max supply. BNB: капитализация=91925514624, FDV источника=91925514624, обновление=2026-11-03T20:49:55.000Z. Hyperliquid: капитализация=20512895030, FDV источника=81529862718, обновление=2026-11-03T20:49:55.000Z. WhiteBIT Coin: капитализация=8871379856, FDV источника=21919609492, обновление=2026-11-03T20:49:55.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. Это экономическое сравнение; технологическое превосходство и одинаковый риск проектов этим не установлены. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=exchange-based-tokens&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Команда и её история разобраны | Да | Явное описание в документе проекта. Цитата: «— David Pinger, CEO & Co-Founder, Warden Labs By the Numbers A quick snapshot of scale, speed, and reliability Warden unlocked with the Uniswap API:». Сведения источника требуют проверки. | https://blog.uniswap.org/warden-case-study | 2026-11-03 |
| Выполнение roadmap проверено | Да | Автовыписка локальной Qwen. Цитата: «A Short History of Uniswap February 11, 2019 A Short History of Uniswap». Смысл вывода проверьте по первоисточнику. | https://blog.uniswap.org/uniswap-history | 2026-11-03 |
| У проекта есть или планируется токен | Да | Источник идентифицирует собственный торгуемый актив UNI. | https://www.coingecko.com/en/coins/uniswap | 2026-11-03 |
| Роль токена описана | Да | Явное описание в документе проекта. Цитата: «UNI tokens can be delegated and used to vote through the governance portal.». Сведения источника требуют проверки. | https://blog.uniswap.org/uni | 2026-11-03 |
| Связь продукта с ценностью токена разобрана | Да | Явное описание в документе проекта. Цитата: «Outside sources become v4 pools, and swaps routed through them pay protocol fees, contributing to UNI burn.». Сведения источника требуют проверки. | https://blog.uniswap.org/aggregator-hooks-are-now-live | 2026-11-03 |
| Права держателя описаны | Да | Явное описание в документе проекта. Цитата: «Pivoting UNIfication to Real Yield: Keep the highly effective UNIfication programmatic market-buyback mechanism exactly as it is, but change the final destination: instead of burning the bought-back UNI tokens, route 100% of them directly to the Uniswap Staking Contract as rewards for stakers.». Сведения источника требуют проверки. | https://gov.uniswap.org/t/rfc-tokenomics-overhaul-hard-capping-supply-via-auto-burn-pivoting-unification-to-staking-distribution-and-staking-dao-treasury-reserves/26132 | 2026-11-03 |
| Предложение токена раскрыто | Да | Предложение по агрегатору: circulating\_supply=606539895.880229; total\_supply=886300418.7861971; max\_supply=1000000000.0. Отсутствующий максимум не подставляется. Потерянные монеты отдельно не определены. | https://www.coingecko.com/en/coins/uniswap | 2026-11-03 |
| Эмиссия и сжигание разобраны | Да | Явное описание в документе проекта. Цитата: «Pivoting UNIfication to Real Yield: Keep the highly effective UNIfication programmatic market-buyback mechanism exactly as it is, but change the final destination: instead of burning the bought-back UNI tokens, route 100% of them directly to the Uniswap Staking Contract as rewards for stakers.». Сведения источника требуют проверки. | https://gov.uniswap.org/t/rfc-tokenomics-overhaul-hard-capping-supply-via-auto-burn-pivoting-unification-to-staking-distribution-and-staking-dao-treasury-reserves/26132 | 2026-11-03 |
| Распределение и vesting раскрыты | Да | Tokenomist, обновление 2026-11-03T20:38:00+00:00. Распределение: «The Uniswap allocation includes Community Treasury at 43.00%, Team / Investors / Advisors at 40.00%, Early Airdrop at 15.00% and LP Staking Reward at 2.00%.». Описание vesting: «Uniswap followed a vesting schedule with allocations to the Community Treasury, Team / Investors / Advisors, Early Airdrop and LP Staking Reward. Most allocations were released through a cliff mechanism. The unlock schedule ended in 2024.». Это данные агрегатора; первичные договоры отдельно не проверены. | https://tokenomist.ai/uniswap | 2026-11-03 |
| График разблокировок известен | Да | Tokenomist, обновление 2026-11-03T20:38:00+00:00. Статус планового vesting, цитата: «Uniswap is fully unlocked.». В рамках опубликованного графика агрегатор не указывает следующего vesting-unlock. Это не прекращение эмиссии, не отсутствие заблокированного стейка и не прогноз выходов валидаторов. Частные договоры и все блокировки on-chain этим не проверены. | https://tokenomist.ai/uniswap | 2026-11-03 |
| Концентрация владения разобрана | Да | Blockscout, снимок получен 2026-11-03T20:50:26.630603+00:00: рассмотрено 50 крупных адресов Uniswap. 0x1a9C8182C09F50C8318d769245beA52c32BE35BC — Uniswap V2: UNI Timelock (контракт): 26.2248%; 0x000000000000000000000000000000000000dEaD — Null: 0x00...dEaD (адрес): 11.3704%; 0x5a52E96BAcdaBb82fd05763E25335261B270Efcb — Binance: Hot Wallet (адрес): 3.4506%; 0xF977814e90dA44bFA03b6295A0616a897441aceC — Binance: Hot Wallet 20 (адрес): 2.3976%; 0x61CB39BecE033c5bdA281747db1c15CceD2096eB — Без публичной метки (адрес): 2.3047%. Доли вычислены по балансу и предложению одного источника. Это распределение адресов, не конечных владельцев. Биржи хранят активы клиентов, мосты и wrapped-контракты — обеспечение. Beacon Deposit Contract отражает накопленные депозиты, не долю одного владельца или текущую долю стейкинга. Метки третьей стороны не доказывают принадлежность; неразмеченные адреса не атрибутированы. API не гарантирует один общий блок всех балансов; дата получения не является датой измерения. | https://eth.blockscout.com/api/v2/tokens/0x1f9840a85d5af5bf1d1762f925bdaddc4201f984/holders | 2026-11-03 |
| Ликвидность исследована | Да | Coinbase UNI-USD, время 2026-11-03T20:50:25.915292579Z: bid=7.2326 USD, ask=7.2345 USD; спред=0.0263%; глубина ±2% от средней цены: bids=707,933.96 USD, asks=400,102.31 USD. Проверена одна площадка; это изменяемые лимитные заявки, не гарантия исполнения или доступности для конкретного пользователя. | https://api.exchange.coinbase.com/products/UNI-USD/book?level=2 | 2026-11-03 |
| Оценка сопоставлена с аналогами | Да | Группа сравнения: Exchange-based Tokens; дата 2026-11-03; все денежные значения в USD. Uniswap: капитализация=4395191444, FDV=7250000000.0, база=max supply. BNB: капитализация=91925514624, FDV источника=91925514624, обновление=2026-11-03T20:49:55.000Z. Hyperliquid: капитализация=20512895030, FDV источника=81529862718, обновление=2026-11-03T20:49:55.000Z. WhiteBIT Coin: капитализация=8871379856, FDV источника=21919609492, обновление=2026-11-03T20:49:55.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=exchange-based-tokens&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Код доступен для изучения | Да | Без авторизации прочитана публичная страница репозитория Uniswap/v3-core со ссылками на исходники, например https://github.com/Uniswap/v3-core/tree/main/contracts. GitHub API недоступен; лицензия, даты релизов и соответствие кода развёрнутой версии этой проверкой не установлены. | https://github.com/Uniswap/v3-core | 2026-11-03 |
| Аудит доступен для изучения | Неизвестно | Проверены открытые источники (26). Для критерия «Аудит доступен для изучения» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «v3-core/audits at main · Uniswap/v3-core · GitHub v3-core/audits at main · Uniswap/v3-core · GitHub Skip to content v3-core/audits at main · Uniswap/v3-core · GitHub Skip to content You signed in with another tab or window. / audits/Copy path Directory actions». | https://github.com/Uniswap/v3-core/tree/main/audits | 2026-11-03 |
| Права администраторов разобраны | Да | Автовыписка локальной Qwen. Цитата: «This proposal aims to upgrade Uniswap’s tokenomics by transforming the existing UNIfication mechanism into a direct reward engine for active participants and turning the DAO Treasury into a self-sustaining operation:». Смысл вывода проверьте по первоисточнику. | https://gov.uniswap.org/t/rfc-tokenomics-overhaul-hard-capping-supply-via-auto-burn-pivoting-unification-to-staking-distribution-and-staking-dao-treasury-reserves/26132 | 2026-11-03 |
| История инцидентов проверена | Неизвестно | Проверены открытые источники (26). Для критерия «История инцидентов проверена» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Response Rules: If questions is on code review, vulnerability, security audit or issues, end answer with this sentence '''It's important to note that while this answer may provide valuable insights, it is not a substitute for thorough code review, security audits, or professional advice. If questions is on code review, vulnerability, security audit or issues, end answer with this sentence '''It's important to note that while this answer may provide valuable insights, it is not a substitute for t». | https://etherscan.io/token/0x1f9840a85d5af5bf1d1762f925bdaddc4201f984 | 2026-11-03 |
| Сеть и актив однозначно определены | Да | Blockscout: точный контракт 0x1f9840a85d5af5bf1d1762f925bdaddc4201f984 в сети ethereum, тип ERC-20 и тикер uni совпали с данными CoinGecko. Это идентификация контракта, не аудит его безопасности; другие сети и мосты этим не проверены. | https://eth.blockscout.com/api/v2/tokens/0x1f9840a85d5af5bf1d1762f925bdaddc4201f984 | 2026-11-03 |
| Источники актуальны | Да | Дата получения: 2026-11-03T20:50:25.492942+00:00. Свежесть рыночного снимка проверена отдельно от даты получения. | https://www.coingecko.com/en/coins/uniswap | 2026-11-03 |
| Числа имеют даты и источники | Да | Рыночный снимок источника: 2026-11-03T20:49:55+00:00. | https://www.coingecko.com/en/coins/uniswap | 2026-11-03 |

## Обученные модели

Синтетические примеры с метками экспертных правил. Точность показывает воспроизведение этих правил, а не качество реальных монет. Решение и объяснение задаёт экспертная система.

- bayes: Основа для сравнения (расходится с экспертным выводом; используйте объяснение правил). Точность на синтетической тестовой выборке: 81.1%, macro-F1: 0.821.
- neural: Нужны уточнения (совпадает с экспертным выводом). Точность на синтетической тестовой выборке: 99.0%, macro-F1: 0.988.

## Метод оценки

У каждого применимого критерия есть фиксированный вес в базе знаний. Нижняя граница = сумма весов известных положительных критериев / сумма применимых весов. Верхняя граница допускает положительные ответы по неизвестным критериям. Токеномика исключается из оценки при явном ответе, что собственного токена нет. Численные пороги учебные, независимо от балла показываются отдельные сигналы.
