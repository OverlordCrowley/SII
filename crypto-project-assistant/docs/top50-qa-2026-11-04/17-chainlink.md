# Анализ проекта: Chainlink

Дата анализа (UTC): 2026-11-03T20:40:54.524332+00:00

«Chainlink»: есть основа для углублённого сравнения. По известным фактам проблемные правила не сработали. Известны 26 из 26 применимых критериев.

Проработанность анализа: **100–100 / 100**. Полнота сведений: **100%**.

Анализ основан на сведениях профиля и учебных правилах. Загрузка данных не подтверждает их достоверность независимой проверкой. Балл отражает проработанность анализа; он не оценивает доходность и не предсказывает цену токена.

## Идентификация проекта

Тип: crypto\_project. Тикер: LINK.
Сеть: ethereum, monad, bittensor, xdc-network, hydration, mantle, moonriver, merlin-chain, metal-l2, metis-andromeda, ronin, fantom, moonbeam, tac, base, lens, henesys, mode, arc, huobi-token, near-protocol, klay-token, taiko, bob-network, pharos, bittenso. Контракт / нативный актив: ethereum: 0x514910771af9ca656af840dff83e8264ecf986ca; monad: 0x76f257b1dda5cc71bee4ef637fbdde4c801310a9; bittensor: 0xf09afe78d3c7d359b334d7cb88995751f7ec5e13; xdc-network: 0xe27dd9bf01b55ce6803c0d81386a04212c718b95; hydration: asset\_registry%2F10007.

## Описание

> Автоматический профиль CoinGecko: https://www.coingecko.com/en/coins/chainlink
> Рыночное обновление: 2026-11-03T20:39:50+00:00
> Официальный сайт по данным агрегатора: https://chain.link/
> 
> Описание источника (требует проверки):
> Chainlink is the industry-standard decentralized oracle network that solves the "oracle problem" by connecting smart contracts with real-world data. Blockchains cannot access external information on their own, so Chainlink acts as a secure bridge, enabling smart contracts to react to real-world events using verified, tamper-proof data. It is widely considered one of the first decentralized oracle networks and is the market leader in bringing off-chain data on-chain.
> 
> The platform operates through a decentralized network of nodes that fetch, validate, and deliver data to smart contracts. When a contract requests information like a stock price, a committee of independent nodes retrieves and aggregates the data to reach consensus, then delivers a single trustworthy answer. Chainlink offers a suite of services including Data Feeds for asset prices, CCIP for cross-chain token transfers and messaging, Automation for triggering smart contract functions, and Proof of Reserve for verifying asset collateralization.
> 
> Chainlink has established itself as critical infrastructure for both DeFi and institutional adoption, with partnerships including Swift, Euroclear, Mastercard, UBS, ANZ, Fidelity International, and J.P. Morgan. Its institutional products include the Chainlink Runtime Environment for tokenized asset workflows, Confidential Compute for privacy-preserving computation, and the Automated Compliance Engine for embedding regulatory rules into smart contracts.
> 
> The LINK token is the native asset used to pay node operators for services, fund subscription accounts, and incentivize network security through staking. Node operators stake LINK as collateral, which can be slashed if they provide inaccurate data. Chainlink was co-founded in 2017 by Sergey Nazarov and Steve Ellis, who co-authored the white paper with Ari Juels, and raised $32 million in its September 2017 ICO.
> 
> 
> Исследование без API-ключей: рассмотрены все 26 критериев.
> Прочитано источников: 48; локальных выписок с проверенными цитатами: 0.
> Дата получения страницы не означает, что все сведения на ней актуальны. Машинная выписка требует смысловой проверки.
> https://api.github.com/repos/smartcontractkit/chainlink · получено 2026-11-03T20:40:41.033309+00:00
> https://github.com/smartcontractkit/chainlink/blob/develop/README.md · получено 2026-11-03T20:40:41.668519+00:00
> https://github.com/smartcontractkit/chainlink/releases/tag/v2.71.0 · получено 2026-11-03T20:40:42.217160+00:00
> https://api.github.com/repos/smartcontractkit/chainlink/git/trees/develop?recursive=1 · получено 2026-11-03T20:40:43.561779+00:00
> https://api.exchange.coinbase.com/products/LINK-USD/book?level=2 · получено 2026-11-03T20:40:41.970181+00:00
> https://api.llama.fi/protocols · получено 2026-11-03T20:40:40.788747+00:00
> https://api.llama.fi/summary/fees/chainlink-staking?dataType=dailyRevenue · получено 2026-11-03T20:40:41.147427+00:00
> https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=oracle&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false · получено 2026-11-03T20:40:40.862712+00:00
> https://eth.blockscout.com/api/v2/tokens/0x514910771af9ca656af840dff83e8264ecf986ca/holders · получено 2026-11-03T20:40:42.014431+00:00
> https://eth.blockscout.com/api/v2/tokens/0x514910771af9ca656af840dff83e8264ecf986ca · получено 2026-11-03T20:40:42.014431+00:00
> https://tokenomist.ai/chainlink · получено 2026-11-03T20:40:42.130880+00:00
> https://chain.link/ · получено 2026-11-03T20:40:40.960498+00:00
> https://research.chain.link/Chainlink-Whitepaper-Next-Steps-in-the-Evolution-of-Decentralized-Oracle-Networks.pdf · получено 2026-11-03T20:40:42.458863+00:00
> https://etherscan.io/token/0x514910771af9ca656af840dff83e8264ecf986ca · получено 2026-11-03T20:40:41.687126+00:00
> https://docs.chain.link/resources/link-token-contracts · получено 2026-11-03T20:40:43.802837+00:00
> https://chain.link/blog/introducing-ccip-2-0 · получено 2026-11-03T20:40:43.178286+00:00
> https://docs.chain.link/ · получено 2026-11-03T20:40:43.511299+00:00
> https://docs.chain.link/cre/network-upgrades · получено 2026-11-03T20:40:44.374815+00:00
> https://docs.chain.link/ace/concepts/reporting · получено 2026-11-03T20:40:44.778566+00:00
> https://docs.chain.link/crec/concepts/operations · получено 2026-11-03T20:40:44.690436+00:00
> https://docs.chain.link/crec/guides/operations/signing-transparency · получено 2026-11-03T20:40:44.556577+00:00
> https://chain.link/blog/chainlink-defi-announcements · получено 2026-11-03T20:40:48.897682+00:00
> https://chain.link/blog/oracle-platform-powering-institutional-tokenization · получено 2026-11-03T20:40:49.018001+00:00
> https://chain.link/economics/staking · получено 2026-11-03T20:40:48.955919+00:00
> https://chain.link/circulating-supply · получено 2026-11-03T20:40:48.920618+00:00
> https://raw.githubusercontent.com/smartcontractkit/audits/master/reports/SigmaPrime%20-%20Chainlink%20Smart%20Contract%20Security%20Review.pdf · получено 2026-11-03T20:40:49.431606+00:00
> https://chain.link/article/onchain-governance · получено 2026-11-03T20:40:48.879613+00:00
> https://chain.link/blog/improving-and-decentralizing-chainlinks-feature-release-and-network-upgrade-process · получено 2026-11-03T20:40:49.275224+00:00
> https://docs.chain.link/chainlink-automation/overview/supported-networks · получено 2026-11-03T20:40:50.913593+00:00
> https://ccip.chain.link/ · получено 2026-11-03T20:40:50.999693+00:00
> https://chain.link/article/governance-tokens-dao-voting · получено 2026-11-03T20:40:50.748074+00:00
> https://chain.link/article/stablecoin-issuance · получено 2026-11-03T20:40:50.747656+00:00
> https://chain.link/article/real-time-reserve-audits · получено 2026-11-03T20:40:50.839752+00:00
> https://chain.link/article/ai-governance-and-trust · получено 2026-11-03T20:40:50.826589+00:00
> https://chain.link/security · получено 2026-11-03T20:40:51.156021+00:00
> https://docs.chain.link/changelog/ccip-expands-to-arc-network-mainnet-a7d55 · получено 2026-11-03T20:40:52.372354+00:00
> https://metrics.chain.link/ · получено 2026-11-03T20:40:52.333737+00:00
> https://chain.link/article/delegated-proof-of-stake · получено 2026-11-03T20:40:52.405551+00:00
> https://chain.link/article/onchain-bond-issuance · получено 2026-11-03T20:40:52.465486+00:00
> https://docs.chain.link/cre-templates/ai-audit-firewall · получено 2026-11-03T20:40:52.623789+00:00
> https://chain.link/blog/how-chainlink-powers-decentralized-governance · получено 2026-11-03T20:40:52.280310+00:00
> https://docs.chain.link/vrf/v2/security · получено 2026-11-03T20:40:52.827141+00:00
> https://metrics.chain.link/reserve · получено 2026-11-03T20:40:53.678196+00:00
> https://chain.link/article/tokenized-water-rights-credits · получено 2026-11-03T20:40:53.775241+00:00
> https://chain.link/article/burn-and-mint-transfer · получено 2026-11-03T20:40:53.796796+00:00
> https://chain.link/education-hub/how-to-audit-smart-contract · получено 2026-11-03T20:40:53.865431+00:00
> https://chain.link/consensus-2026 · получено 2026-11-03T20:40:53.827046+00:00
> https://docs.chain.link/vrf/v1/security · получено 2026-11-03T20:40:53.985975+00:00
> Не удалось прочитать: https://docs.chain.link/docs · Страница не содержит достаточно открытого текста (возможно, нужен JavaScript).
> Не удалось прочитать: https://research.chain.link/sitemap.xml · Карта сайта: Источник недоступен: HTTP 404.
> Не удалось прочитать: https://docs.chain.link/ccip/directory/mainnet/chain/arc-mainnet · Источник превышает лимит размера.
> 
> Данные загружены автоматически. Агрегатор не заменяет независимую проверку проекта.
> Биржевой объём не подтверждает реальных пользователей, глубину рынка, аудит или безопасность.
> FDV рассчитывается по max supply, когда оно известно, иначе по total supply. Unlock не подставляется без датированного источника.
> Целевой поиск по 7 пробелам: найдено документов 27, ссылок в индексах 5282.
> Текстовые критерии уже заполнены по источникам; дополнительные выписки Qwen не понадобились.

## Рекомендации

Сравните проект с аналогами на одну дату и проверьте введённые основания по первичным источникам.

## Числа и токеномика

Валюта: USD. Дата снимка: 2026-11-03. Источник: https://www.coingecko.com/en/coins/chainlink; last\_updated=2026-11-03T20:39:50+00:00; vesting: https://tokenomist.ai/chainlink.

- Капитализация USD: 8.4874594e+09
- FDV USD: 1.107e+10
- Капитализация по формуле USD: 8.4890292e+09
- FDV по формуле USD: 1.107e+10
- FDV / капитализация: 1.3042772
- Доля обращения %: 76.684997
- Unlock / обращение %: 0
- Объём 24ч / капитализация %: 3.0825349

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

### Есть материалы для проверки безопасности (R04)

```text
Есть материалы для проверки безопасности: ДА [R04]
  Код доступен для изучения: ДА [исходное утверждение]
  Аудит доступен для изучения: ДА [исходное утверждение]
  Права администраторов разобраны: ДА [исходное утверждение]
  История инцидентов проверена: ДА [исходное утверждение]
```

### Источники и идентификация актива описаны (R05)

```text
Источники и идентификация актива описаны: ДА [R05]
  Источники актуальны: ДА [исходное утверждение]
  Числа имеют даты и источники: ДА [исходное утверждение]
  Сеть и актив однозначно определены: ДА [исходное утверждение]
```

### Есть основа для углублённого сравнения (R06)

```text
Есть основа для углублённого сравнения: ДА [R06]
  Есть сведения об использовании продукта: ДА [R01]
    Есть работающий продукт: ДА [исходное утверждение]
    Есть реальные пользователи: ДА [исходное утверждение]
    Спрос подтверждён метриками: ДА [исходное утверждение]
  Роль токена и права держателя описаны: ДА [R02]
    Роль токена описана: ДА [исходное утверждение]
    Связь продукта с ценностью токена разобрана: ДА [исходное утверждение]
    Права держателя описаны: ДА [исходное утверждение]
  Основные условия предложения раскрыты: ДА [R03]
    Предложение токена раскрыто: ДА [исходное утверждение]
    Эмиссия и сжигание разобраны: ДА [исходное утверждение]
    Распределение и vesting раскрыты: ДА [исходное утверждение]
    График разблокировок известен: ДА [исходное утверждение]
    Концентрация владения разобрана: ДА [исходное утверждение]
  Есть материалы для проверки безопасности: ДА [R04]
    Код доступен для изучения: ДА [исходное утверждение]
    Аудит доступен для изучения: ДА [исходное утверждение]
    Права администраторов разобраны: ДА [исходное утверждение]
    История инцидентов проверена: ДА [исходное утверждение]
  Источники и идентификация актива описаны: ДА [R05]
    Источники актуальны: ДА [исходное утверждение]
    Числа имеют даты и источники: ДА [исходное утверждение]
    Сеть и актив однозначно определены: ДА [исходное утверждение]
  Ликвидность исследована: ДА [исходное утверждение]
  Оценка сопоставлена с аналогами: ДА [исходное утверждение]
  Команда и её история разобраны: ДА [исходное утверждение]
  Выполнение roadmap проверено: ДА [исходное утверждение]
```


## Вопросы для уточнения


## Введённые утверждения и основания

| Критерий | Значение | Основание | Источник | Дата |
|---|---|---|---|---|
| Есть работающий продукт | Да | Источник описывает состоявшуюся обработку операций продуктом. Датированная метрика фактического использования, цитата: «Through August 2026, the Chainlink platform has securely enabled over $34 trillion in transaction value across 80+ blockchains.». Период измерения указан источником; получение сегодня его не обновляет. Агрегированный объём операций не равен выручке или числу людей, методика и цифры заявлены самим проектом. | https://chain.link/blog/oracle-platform-powering-institutional-tokenization | 2026-11-03 |
| Описана решаемая проблема | Да | Явное описание в документе проекта. Цитата: «The Chainlink Platform: unlock onchain finance at scale Chainlink is the only all-in-one oracle platform for creating advanced blockchain applications that interoperate across blockchains and existing systems while embedding critical data, compliance, and privacy capabilities.». Сведения источника требуют проверки. | https://chain.link/ | 2026-11-03 |
| Есть реальные пользователи | Да | Явное описание в документе проекта. Цитата: «Many of the world’s largest financial services institutions and DeFi protocols have also adopted Chainlink’s standards and infrastructure, including Swift, Euroclear, Mastercard, Fidelity International, UBS, ANZ, Aave, GMX, Lido, and many others.». Сведения источника требуют проверки. | https://chain.link/ | 2026-11-03 |
| Спрос подтверждён метриками | Да | Датированная метрика фактического использования, цитата: «Through August 2026, the Chainlink platform has securely enabled over $34 trillion in transaction value across 80+ blockchains.». Период измерения указан источником; получение сегодня его не обновляет. Агрегированный объём операций не равен выручке или числу людей, методика и цифры заявлены самим проектом. | https://chain.link/blog/oracle-platform-powering-institutional-tokenization | 2026-11-03 |
| Экономика продукта раскрыта | Да | DefiLlama dailyRevenue за последние 24 часа: 0.00 USD. Доход протокола в определении агрегатора; это не автоматические выплаты владельцам токена. Методика: {"Fees": "All the tokens received by the fee aggregator contract", "Revenue": "All the LINK tokens transferred from the PaymentAbstractionLayer to the Reserve contract", "HoldersRevenue": "LINK token buybacks funded via revenue from various offchain and onchain sources"} | https://api.llama.fi/summary/fees/chainlink-staking?dataType=dailyRevenue | 2026-11-03 |
| Есть сравнение с конкурентами | Да | Проведено количественное сравнение проектов одной функциональной категории по капитализации и раскрытому FDV на одну дату. Группа сравнения: Oracle; дата 2026-11-03; все денежные значения в USD. Chainlink: капитализация=8487459390, FDV=11070000000.0, база=max supply. Pyth Network: капитализация=514614304, FDV источника=653481897, обновление=2026-11-03T20:39:50.000Z. RedStone: капитализация=78830775, FDV источника=139735932, обновление=2026-11-03T20:39:50.000Z. WINkLink: капитализация=62035635, FDV источника=62035636, обновление=2026-11-03T20:39:50.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. Это экономическое сравнение; технологическое превосходство и одинаковый риск проектов этим не установлены. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=oracle&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Команда и её история разобраны | Да | Явное описание в документе проекта. Цитата: «The Oracle Platform Powering Institutional Tokenization Announcement Chainlink Co-Founder Sergey Nazarov Appointed to CFTC Innovation Advisory Committee». Сведения источника требуют проверки. | https://chain.link/ | 2026-11-03 |
| Выполнение roadmap проверено | Да | В репозитории опубликован релиз v2.71.0 от 2026-11-02T16:40:46Z. Это подтверждение поставки ПО, а не всего roadmap; архивированность репозитория: False. | https://github.com/smartcontractkit/chainlink/releases/tag/v2.71.0 | 2026-11-03 |
| У проекта есть или планируется токен | Да | Источник идентифицирует собственный торгуемый актив LINK. | https://www.coingecko.com/en/coins/chainlink | 2026-11-03 |
| Роль токена описана | Да | Явное описание в документе проекта. Цитата: «Staking, i.e., requiring nodes to provide deposits of LINK and slashing». Сведения источника требуют проверки. | https://research.chain.link/Chainlink-Whitepaper-Next-Steps-in-the-Evolution-of-Decentralized-Oracle-Networks.pdf | 2026-11-03 |
| Связь продукта с ценностью токена разобрана | Да | Явное описание в документе проекта. Цитата: «Payment for oracle services The LINK token is used by developers and organizations to pay fees to access Chainlink services, similar to how the native coins of blockchain networks are used to pay for transaction gas fees (e.g., ETH on Ethereum).». Сведения источника требуют проверки. | https://docs.chain.link/resources/link-token-contracts | 2026-11-03 |
| Права держателя описаны | Да | Явное описание в документе проекта. Цитата: «Liquid Staking & Restaking Liquid staking and restaking enable users to earn rewards while maintaining token ownership for use in DeFi, with Chainlink providing the tamper-proof exchange rates necessary to safely value and utilize these receipt tokens as collateral across the ecosystem.». Сведения источника требуют проверки. | https://chain.link/blog/chainlink-defi-announcements | 2026-11-03 |
| Предложение токена раскрыто | Да | Предложение по агрегатору: circulating\_supply=766849970.424884; total\_supply=1000000000.0; max\_supply=1000000000.0. Отсутствующий максимум не подставляется. Потерянные монеты отдельно не определены. | https://www.coingecko.com/en/coins/chainlink | 2026-11-03 |
| Эмиссия и сжигание разобраны | Да | Источник раскрывает выпуск ранее созданных токенов в обращение: «Token release schedule is currently 7% of the total supply per year.». «The total supply is capped at 1,000,000,000 LINK». Этот release-rate не означает mint новых токенов, не гарантирует равномерный график или точную дату следующего перевода; механизм сжигания этой цитатой не установлен. | https://chain.link/circulating-supply | 2026-11-03 |
| Распределение и vesting раскрыты | Да | Tokenomist, обновление 2026-11-03T20:35:00+00:00. Распределение: «The Chainlink allocation includes Team Managed Wallets at 65.00% and Public Token Sale at 35.00%.». Описание vesting: «Chainlink followed a vesting schedule with allocations to the Team Managed Wallets and Public Token Sale. Most allocations were released through a cliff mechanism. The unlock schedule ended in 2024.». Это данные агрегатора; первичные договоры отдельно не проверены. | https://tokenomist.ai/chainlink | 2026-11-03 |
| График разблокировок известен | Да | Tokenomist, обновление 2026-11-03T20:35:00+00:00. Статус планового vesting, цитата: «Chainlink is fully unlocked.». В рамках опубликованного графика агрегатор не указывает следующего vesting-unlock. Это не прекращение эмиссии, не отсутствие заблокированного стейка и не прогноз выходов валидаторов. Частные договоры и все блокировки on-chain этим не проверены. | https://tokenomist.ai/chainlink | 2026-11-03 |
| Концентрация владения разобрана | Да | Blockscout, снимок получен 2026-11-03T20:40:42.014431+00:00: рассмотрено 50 крупных адресов Chainlink. 0xBc10f2E862ED4502144c7d632a3459F49DFCDB5e — Chainlink: Community Staking Pool (контракт): 4.0876%; 0x5a52E96BAcdaBb82fd05763E25335261B270Efcb — Binance: Hot Wallet (адрес): 3.2694%; 0x9BBb46637A1Df7CADec2AFcA19C2920CdDCc8Db8 — GnosisSafeProxy (контракт): 3.0000%; 0x8652Fb672253607c0061677bDCaFb77a324DE081 — GnosisSafeProxy (контракт): 3.0000%; 0x76287e0F7b107d1C9f8f01D5aFac314Ea8461a04 — GnosisSafeProxy (контракт): 3.0000%. Доли вычислены по балансу и предложению одного источника. Это распределение адресов, не конечных владельцев. Биржи хранят активы клиентов, мосты и wrapped-контракты — обеспечение. Beacon Deposit Contract отражает накопленные депозиты, не долю одного владельца или текущую долю стейкинга. Метки третьей стороны не доказывают принадлежность; неразмеченные адреса не атрибутированы. API не гарантирует один общий блок всех балансов; дата получения не является датой измерения. | https://eth.blockscout.com/api/v2/tokens/0x514910771af9ca656af840dff83e8264ecf986ca/holders | 2026-11-03 |
| Ликвидность исследована | Да | Coinbase LINK-USD, время 2026-11-03T20:40:40.927284832Z: bid=11.071 USD, ask=11.074 USD; спред=0.0271%; глубина ±2% от средней цены: bids=639,295.20 USD, asks=673,822.09 USD. Проверена одна площадка; это изменяемые лимитные заявки, не гарантия исполнения или доступности для конкретного пользователя. | https://api.exchange.coinbase.com/products/LINK-USD/book?level=2 | 2026-11-03 |
| Оценка сопоставлена с аналогами | Да | Группа сравнения: Oracle; дата 2026-11-03; все денежные значения в USD. Chainlink: капитализация=8487459390, FDV=11070000000.0, база=max supply. Pyth Network: капитализация=514614304, FDV источника=653481897, обновление=2026-11-03T20:39:50.000Z. RedStone: капитализация=78830775, FDV источника=139735932, обновление=2026-11-03T20:39:50.000Z. WINkLink: капитализация=62035635, FDV источника=62035636, обновление=2026-11-03T20:39:50.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=oracle&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Код доступен для изучения | Да | Проверен публичный репозиторий smartcontractkit/chainlink; лицензия: NOASSERTION; архивирован: False. Соответствие кода развёрнутой версии не установлено. | https://api.github.com/repos/smartcontractkit/chainlink | 2026-11-03 |
| Аудит доступен для изучения | Да | Прочитан PDF-аудит. Аудитор: Sigma Prime; год в отчёте: 2018. Область проверки, цитата: «This review focuses on two library-like contracts ( Chainlinked and ChainlinkLib )». Проверка относится только к области и версии, указанным в этом отчёте; не подтверждает аудит всей сети или текущего кода. Статус исправлений следует сверять с разделом findings/remediation отчёта. | https://raw.githubusercontent.com/smartcontractkit/audits/master/reports/SigmaPrime%20-%20Chainlink%20Smart%20Contract%20Security%20Review.pdf | 2026-11-03 |
| Права администраторов разобраны | Да | Ограничения управления конкретным staking-продуктом: «As an additional security measure, all onchain security-critical configuration changes and upgrades to Chainlink Staking v0.2 must pass through a timelock smart contract featuring a time delay of up to a few weeks, with critical configuration changes taking the longest (longer than the unbonding period).». Исключения: «Only emergency functions that are designed to protect stakers and certain ministerial functions, such as adding rewards, can be called without a time delay.». Контроль выхода: «Unstaking LINK can only be initiated by signing an onchain transaction using the original private key used to stake.». Состав подписантов и текущие параметры деплоя отдельно не проверены; это не отсутствие административных прав у всей сети. | https://chain.link/economics/staking | 2026-11-03 |
| История инцидентов проверена | Да | Исторический операционный/безопасностный инцидент, год публикации 2020: «This pricing anomaly caused a few minutes of downtime for the single affected user on this price pair and affected less than forty thousand dollars.». Реакция: «In the spirit of transparency, we wanted to alert our community to a pricing anomaly that has been corrected, with only a small overall effect, and assure you that we are continually working to improve our processes.». Это один описанный случай, не полный реестр и не гарантия отсутствия новых инцидентов. | https://chain.link/blog/improving-and-decentralizing-chainlinks-feature-release-and-network-upgrade-process | 2026-11-03 |
| Сеть и актив однозначно определены | Да | Blockscout: точный контракт 0x514910771af9ca656af840dff83e8264ecf986ca в сети ethereum, тип ERC-20 и тикер link совпали с данными CoinGecko. Это идентификация контракта, не аудит его безопасности; другие сети и мосты этим не проверены. | https://eth.blockscout.com/api/v2/tokens/0x514910771af9ca656af840dff83e8264ecf986ca | 2026-11-03 |
| Источники актуальны | Да | Дата получения: 2026-11-03T20:40:40.301983+00:00. Свежесть рыночного снимка проверена отдельно от даты получения. | https://www.coingecko.com/en/coins/chainlink | 2026-11-03 |
| Числа имеют даты и источники | Да | Рыночный снимок источника: 2026-11-03T20:39:50+00:00. | https://www.coingecko.com/en/coins/chainlink | 2026-11-03 |

## Обученные модели

Синтетические примеры с метками экспертных правил. Точность показывает воспроизведение этих правил, а не качество реальных монет. Решение и объяснение задаёт экспертная система.

- bayes: Основа для сравнения (совпадает с экспертным выводом). Точность на синтетической тестовой выборке: 81.1%, macro-F1: 0.821.
- neural: Основа для сравнения (совпадает с экспертным выводом). Точность на синтетической тестовой выборке: 99.0%, macro-F1: 0.988.

## Метод оценки

У каждого применимого критерия есть фиксированный вес в базе знаний. Нижняя граница = сумма весов известных положительных критериев / сумма применимых весов. Верхняя граница допускает положительные ответы по неизвестным критериям. Токеномика исключается из оценки при явном ответе, что собственного токена нет. Численные пороги учебные, независимо от балла показываются отдельные сигналы.
