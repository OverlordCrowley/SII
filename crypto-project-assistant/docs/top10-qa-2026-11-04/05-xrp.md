# Анализ проекта: XRP

Дата анализа (UTC): 2026-11-03T20:16:47.490972+00:00

«XRP»: нужно уточнить проект. По известным фактам проблемные правила не сработали. Известны 18 из 26 применимых критериев. Первый вопрос: Есть ли отчёт аудита, его дата, область проверки и исправления?

Проработанность анализа: **68–100 / 100**. Полнота сведений: **69%**.

Анализ основан на сведениях профиля и учебных правилах. Загрузка данных не подтверждает их достоверность независимой проверкой. Балл отражает проработанность анализа; он не оценивает доходность и не предсказывает цену токена.

## Идентификация проекта

Тип: layer1. Тикер: XRP.
Сеть: XRP. Контракт / нативный актив: Нативный актив; адрес контракта не применяется.

## Описание

> Автоматический профиль CoinGecko: https://www.coingecko.com/en/coins/ripple
> Рыночное обновление: 2026-11-03T20:14:48+00:00
> Официальный сайт по данным агрегатора: https://ripple.com/currency/
> 
> Описание источника (требует проверки):
> XRP is a decentralized digital asset and the native token of the XRP Ledger, a Layer 1 blockchain designed for high-performance global payments. Its primary value proposition is offering a fast, cost-effective alternative to traditional banking systems by enabling near-instant cross-border settlements that finalize in three to five seconds. By serving as a neutral bridge asset between different fiat currencies, it helps financial institutions lower liquidity costs and eliminates the need for pre-funded accounts.
> 
> The network is unique because it utilizes a federated consensus protocol instead of energy-intensive mining or staking. This system achieves deterministic finality through a Unique Node List of trusted validators who must reach an eighty percent agreement threshold to permanently record transactions. This infrastructure supports a sustained throughput of 1,500 transactions per second and includes a built-in decentralized exchange that allows for the automated trading of any tokenized asset without intermediaries.
> 
> The project traces its origins back to 2004 with Ryan Fugger before being co-founded in its modern form by Jed McCaleb and Chris Larsen. The company, now known as Ripple, works with major financial institutions as partners and investors to build global payment solutions. To protect the network from spam, a small amount of XRP is burned during every transaction, and the token is further utilized by institutions as collateral to access traditional markets and manage digital asset infrastructure.
> 
> Institutional adoption of the asset reached a major milestone in November 2025 when the SEC approved the first wave of spot XRP ETFs. These products, offered by major issuers including Bitwise, Grayscale, 21Shares, Canary Capital, and Franklin Templeton, are now listed on prominent exchanges like the NYSE Arca, Nasdaq, and Cboe BZX. While Ripple remains a key contributor to the ecosystem, the underlying XRP Ledger continues to operate as an open-source and decentralized network.
> 
> 
> Исследование без API-ключей: рассмотрены все 26 критериев.
> Прочитано источников: 47; локальных выписок с проверенными цитатами: 1.
> Дата получения страницы не означает, что все сведения на ней актуальны. Машинная выписка требует смысловой проверки.
> https://api.github.com/repos/XRPLF/rippled · получено 2026-11-03T20:16:06.127147+00:00
> https://github.com/XRPLF/rippled/blob/develop/README.md · получено 2026-11-03T20:16:06.723473+00:00
> https://github.com/XRPLF/rippled/releases/tag/3.4.1 · получено 2026-11-03T20:16:07.215890+00:00
> https://api.github.com/repos/XRPLF/rippled/git/trees/develop?recursive=1 · получено 2026-11-03T20:16:08.308099+00:00
> https://api.llama.fi/v2/chains · получено 2026-11-03T20:16:05.000874+00:00
> https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=layer-1&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false · получено 2026-11-03T20:16:05.000346+00:00
> https://explorer.xrplevm.org/api/v2/addresses · получено 2026-11-03T20:16:07.232610+00:00
> https://ripple.com/products/cross-border-payments/ · получено 2026-11-03T20:16:06.395401+00:00
> https://xrpl.org/docs · получено 2026-11-03T20:16:06.178965+00:00
> https://ripple.com/insights/the-rise-of-global-stablecoins-on-the-xrpl/ · получено 2026-11-03T20:16:07.932987+00:00
> https://docs.ripple.com/ · получено 2026-11-03T20:16:08.182521+00:00
> https://ripple.com/press-releases/ · получено 2026-11-03T20:16:07.671811+00:00
> https://xrpl.org/docs/concepts/tokens/decentralized-exchange · получено 2026-11-03T20:16:07.477973+00:00
> https://docs.ripple.com/products/payments-odl · получено 2026-11-03T20:16:09.135054+00:00
> https://xrpl.org/docs/concepts/transactions/fees · получено 2026-11-03T20:16:08.775817+00:00
> https://docs.rail.io/ · получено 2026-11-03T20:16:09.243096+00:00
> https://docs.ripple.com/products/collections · получено 2026-11-03T20:16:09.189542+00:00
> https://xrpl.org/docs/introduction/what-is-xrp · получено 2026-11-03T20:16:18.083849+00:00
> https://docs.rail.io/guides/managementui\_revenue.md · получено 2026-11-03T20:16:18.207720+00:00
> https://xrpl.org/blog/2025/move-to-the-new-xrpl-foundation-commences.md · получено 2026-11-03T20:16:18.176372+00:00
> https://xrpl.org/docs/concepts/consensus-protocol/fee-voting · получено 2026-11-03T20:16:18.186555+00:00
> https://xrpl.org/docs/references/protocol/ledger-data/ledger-entry-types/mptoken.md · получено 2026-11-03T20:16:18.183476+00:00
> https://ripple.com/products/stablecoin/transparency/ · получено 2026-11-03T20:16:18.350477+00:00
> https://xrpl.org/blog/2024/deep-dive-into-amm-integration.md · получено 2026-11-03T20:16:18.479240+00:00
> https://ripple.com/ripple-press/xrp-liquidity-increase-listings-six-new-exchanges/ · получено 2026-11-03T20:16:20.103210+00:00
> https://xrpl.org/docs/agents/track-agent-behavior.md · получено 2026-11-03T20:16:18.507574+00:00
> https://docs.ripple.com/products/wallet/governance-and-controls · получено 2026-11-03T20:16:19.183640+00:00
> https://xrpl.org/docs/concepts/accounts/multi-signing.md · получено 2026-11-03T20:16:18.515014+00:00
> https://xrpl.org/docs/introduction/what-is-xrp.md · получено 2026-11-03T20:16:23.924002+00:00
> https://xrpl.org/docs/concepts/accounts/sponsored-fees-and-reserves.md · получено 2026-11-03T20:16:23.818175+00:00
> https://ripple.com/ripple-press/ripple-teams-up-with-mastercard-webbank-and-gemini/ · получено 2026-11-03T20:16:24.267282+00:00
> https://xrpl.org/docs/concepts/consensus-protocol/fee-voting.md · получено 2026-11-03T20:16:23.916469+00:00
> https://xrpl.org/docs/references/protocol/ledger-data/ledger-entry-types/mptokenissuance.md · получено 2026-11-03T20:16:23.841028+00:00
> https://docs.ripple.com/products/custody/devbox/event-distribution-service · получено 2026-11-03T20:16:24.695036+00:00
> https://xrpl.org/blog/2025/fortstock-xrpl-case-study-mpt-standard.md · получено 2026-11-03T20:16:24.126830+00:00
> https://docs.ripple.com/products/payments-odl/api-docs/report\_service/report\_service.md · получено 2026-11-03T20:16:24.442380+00:00
> https://docs.ripple.com/products/wallet/changelogs/audit-logging-via-firehose · получено 2026-11-03T20:16:24.825313+00:00
> https://docs.ripple.com/products/wallet/governance-and-controls.md · получено 2026-11-03T20:16:24.437738+00:00
> https://xrpl.org/docs/concepts/transactions/batch-transactions.md · получено 2026-11-03T20:16:24.456614+00:00
> https://xrpl.org/docs/introduction/what-is-the-xrp-ledger · получено 2026-11-03T20:16:28.717455+00:00
> https://docs.ripple.com/products/wallet/changelogs/estimating-transaction-fees · получено 2026-11-03T20:16:29.359141+00:00
> https://ripple.com/ripple-press/fleetcor-ripple-team-up-to-modernize-payments-using-blockchain/ · получено 2026-11-03T20:16:29.105355+00:00
> https://xrpl.org/docs/use-cases/defi/institutional-credit-facilities · получено 2026-11-03T20:16:28.617260+00:00
> https://xrpl.org/docs/references/http-websocket-apis/public-api-methods/clio-methods/mpt\_holders.md · получено 2026-11-03T20:16:28.612838+00:00
> https://docs.ripple.com/products/custody/devbox/event-distribution-service.md · получено 2026-11-03T20:16:28.859657+00:00
> https://docs.ripple.com/products/wallet/get-started/console/unlock-outgoing-transactions · получено 2026-11-03T20:16:29.544427+00:00
> https://docs.ripple.com/products/payments-odl/api-docs/report\_service/reference/openapi.md · получено 2026-11-03T20:16:29.248954+00:00
> Не удалось прочитать: https://xrpcharts.ripple.com/ · Страница не содержит достаточно открытого текста (возможно, нужен JavaScript).
> 
> Данные загружены автоматически. Агрегатор не заменяет независимую проверку проекта.
> Биржевой объём не подтверждает реальных пользователей, глубину рынка, аудит или безопасность.
> FDV рассчитывается по max supply, когда оно известно, иначе по total supply. Unlock не подставляется без датированного источника.
> Не найден подтверждённый CoinGecko рынок Coinbase/USD или OKX/USD, USDT, USDC.
> tokenomist\_unlocks: Страница не содержит достаточно открытого текста (возможно, нужен JavaScript).
> llama\_unlocks: Источник недоступен: HTTP 403.
> Целевой поиск по 11 пробелам: найдено документов 30, ссылок в индексах 18647.
> Локальная Qwen: принято 1 выписок с дословными цитатами.

## Рекомендации

1. Есть ли отчёт аудита, его дата, область проверки и исправления?
2. Какие объёмы и кому разблокируются по датам?
3. Как распределены токены команды, инвесторов и сообщества?

## Числа и токеномика

Валюта: USD. Дата снимка: 2026-11-03. Источник: https://www.coingecko.com/en/coins/ripple; last\_updated=2026-11-03T20:14:48+00:00.

- Капитализация USD: 8.0644011e+10
- FDV USD: 1.27e+11
- Капитализация по формуле USD: 8.0456021e+10
- FDV по формуле USD: 1.27e+11
- FDV / капитализация: 1.5748225
- Доля обращения %: 63.351198
- Unlock / обращение %: неизвестно
- Объём 24ч / капитализация %: 1.9521063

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

### Источники и идентификация актива описаны (R05)

```text
Источники и идентификация актива описаны: ДА [R05]
  Источники актуальны: ДА [исходное утверждение]
  Числа имеют даты и источники: ДА [исходное утверждение]
  Сеть и актив однозначно определены: ДА [исходное утверждение]
```


## Вопросы для уточнения

- Есть ли отчёт аудита, его дата, область проверки и исправления?
- Какие объёмы и кому разблокируются по датам?
- Как распределены токены команды, инвесторов и сообщества?
- Кто может менять контракты, выпускать токены или останавливать работу?
- Кто может выпускать новые токены и как меняется предложение?
- Что именно получает держатель: права, выплаты или только голосование?
- Известны глубина рынков, спреды и доступность площадок?
- Какие инциденты были и как команда их объяснила и исправила?

## Введённые утверждения и основания

| Критерий | Значение | Основание | Источник | Дата |
|---|---|---|---|---|
| Есть работающий продукт | Да | Агрегатор отслеживает положительный TVL работающей сети/версии протокола. DefiLlama: XRPL; TVL=38,496,060.26 USD. Идентификатор gecko\_id=ripple. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. Это наблюдение агрегатора, не независимый аудит работы всех функций. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Описана решаемая проблема | Да | Явное описание в документе проекта. Цитата: «Mike Belshe, Co-founder & CEO of BitGo, added: “Ripple's momentum in making cross-border payments a reality with XRP is palpable.». Сведения источника требуют проверки. | https://ripple.com/ripple-press/xrp-liquidity-increase-listings-six-new-exchanges/ | 2026-11-03 |
| Есть реальные пользователи | Да | Явное описание в документе проекта. Цитата: «- \*\*\[Secure, Adaptable Cryptography\]\[\]:\*\* The XRP Ledger relies on industry standard digital signature systems like ECDSA (the same scheme used by Bitcoin) but also supports modern, efficient algorithms like Ed25519.». Сведения источника требуют проверки. | https://github.com/XRPLF/rippled/blob/develop/README.md | 2026-11-03 |
| Спрос подтверждён метриками | Да | DefiLlama: XRPL; TVL=38,496,060.26 USD. Идентификатор gecko\_id=ripple. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Экономика продукта раскрыта | Да | Автовыписка локальной Qwen. Цитата: «The Revenue section in the Management UI allows you to configure developer fees and manage the accounts where those fees are collected.». Смысл вывода проверьте по первоисточнику. | https://docs.rail.io/guides/managementui\_revenue.md | 2026-11-03 |
| Есть сравнение с конкурентами | Да | Проведено количественное сравнение проектов одной функциональной категории по капитализации и раскрытому FDV на одну дату. Группа сравнения: Layer 1 (L1); дата 2026-11-03; все денежные значения в USD. XRP: капитализация=80644010746, FDV=127000000000.0, база=max supply. Bitcoin: капитализация=1559704228436, FDV источника=1559704228436, обновление=2026-11-03T20:14:48.000Z. Ethereum: капитализация=278878737913, FDV источника=278878737913, обновление=2026-11-03T20:14:48.000Z. BNB: капитализация=91588877139, FDV источника=91588877139, обновление=2026-11-03T20:14:48.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. Это экономическое сравнение; технологическое превосходство и одинаковый риск проектов этим не установлены. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=layer-1&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Команда и её история разобраны | Да | Явное описание в документе проекта. Цитата: «Mike Belshe, Co-founder & CEO of BitGo, added: “Ripple's momentum in making cross-border payments a reality with XRP is palpable.». Исторический источник (2017); текущие должности отдельно не подтверждены. Сведения источника требуют проверки. | https://ripple.com/ripple-press/xrp-liquidity-increase-listings-six-new-exchanges/ | 2026-11-03 |
| Выполнение roadmap проверено | Да | В репозитории опубликован релиз 3.4.1 от 2026-10-10T00:04:48Z. Это подтверждение поставки ПО, а не всего roadmap; архивированность репозитория: False. | https://github.com/XRPLF/rippled/releases/tag/3.4.1 | 2026-11-03 |
| У проекта есть или планируется токен | Да | Источник идентифицирует собственный торгуемый актив XRP. | https://www.coingecko.com/en/coins/ripple | 2026-11-03 |
| Роль токена описана | Да | Явное описание в документе проекта. Цитата: «The available supply of XRP decreases slowly over time as small amounts are destroyed to pay transaction fees.». Сведения источника требуют проверки. | https://github.com/XRPLF/rippled/blob/develop/README.md | 2026-11-03 |
| Связь продукта с ценностью токена разобрана | Да | Явное описание в документе проекта. Цитата: «The available supply of XRP decreases slowly over time as small amounts are destroyed to pay transaction fees.». Сведения источника требуют проверки. | https://github.com/XRPLF/rippled/blob/develop/README.md | 2026-11-03 |
| Права держателя описаны | Неизвестно | Проверены открытые источники (47). Для критерия «Права держателя описаны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Fee Voting Skip to content Develop Direct XRP PaymentsCross-currency PaymentsEscrowChecksTokenization StablecoinNFTCredit Lending (Open for Voting)Trading StablecoinNFTCredit Lending (Open for Voting)Trading StablecoinNFTCredit Lending (Open for Voting)Trading DEXPermissioned TradingAMMCommunity». | https://xrpl.org/docs/concepts/consensus-protocol/fee-voting | 2026-11-03 |
| Предложение токена раскрыто | Да | Предложение по агрегатору: circulating\_supply=63351197653.0; total\_supply=99985589443.0; max\_supply=100000000000.0. Отсутствующий максимум не подставляется. Потерянные монеты отдельно не определены. | https://www.coingecko.com/en/coins/ripple | 2026-11-03 |
| Эмиссия и сжигание разобраны | Неизвестно | Проверены открытые источники (47). Для критерия «Эмиссия и сжигание разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «- The \`MPTokenIssuanceID\` for the issuance being held.». | https://xrpl.org/docs/references/protocol/ledger-data/ledger-entry-types/mptoken.md | 2026-11-03 |
| Распределение и vesting раскрыты | Неизвестно | Проверены открытые источники (47). Для критерия «Распределение и vesting раскрыты» недостаточно подтверждений. Найдены исторические материалы; они не подтверждают текущие оставшиеся обязательства и будущие разблокировки. Связанный фрагмент, который ещё не доказывает ответ: «Transparency \| Ripple Ripple USD Transparency Reports Transparency \| Ripple Ripple USD Transparency Reports Deep relationships. Ripple USD Transparency Reports Ripple USD Transparency Reports Deep relationships.». | https://ripple.com/products/stablecoin/transparency/ | 2026-11-03 |
| График разблокировок известен | Неизвестно | Проверены открытые источники (47). Для критерия «График разблокировок известен» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «# How XRP Ledger’s MPT Standard Helps FortStock Unlock Trillions in Idle Inventory # How XRP Ledger’s MPT Standard Helps FortStock Unlock Trillions in Idle Inventory Learn how FortStock is using the XRP Ledger’s Multi-Purpose Token (MPT) standard to turn idle warehouse inventory into usable collateral.». | https://xrpl.org/blog/2025/fortstock-xrpl-case-study-mpt-standard.md | 2026-11-03 |
| Концентрация владения разобрана | Да | Сеть xrpl-evm, chain\_id=1440000; Blockscout, снимок получен 2026-11-03T20:16:07.232610+00:00: рассмотрено 50 крупных адресов XRP. 0x89C7A289a1b0D56fe69919C83e28Ccdb18fE8BEc — Без публичной метки (адрес): 0.0007%; 0xDaC1b058cE42b67Ba33DbfDBA972d76C83C085D6 — Без публичной метки (контракт): 0.0006%; 0x695ef336F8514f50875BFb191e15ddFDcCbf95d1 — Без публичной метки (адрес): 0.0001%; 0x05a00B4d721b9841aCDB5Fdb96542CF32BBdbF4b — Без публичной метки (контракт): 0.0001%; 0xc1B29EaAc938462aAfa0c907e79651AdCd4cF9B6 — Без публичной метки (адрес): 0.0000%. Доли вычислены по балансу и предложению одного источника. Это распределение адресов, не конечных владельцев. Биржи хранят активы клиентов, мосты и wrapped-контракты — обеспечение. Beacon Deposit Contract отражает накопленные депозиты, не долю одного владельца или текущую долю стейкинга. Метки третьей стороны не доказывают принадлежность; неразмеченные адреса не атрибутированы. API не гарантирует один общий блок всех балансов; дата получения не является датой измерения. | https://explorer.xrplevm.org/api/v2/addresses | 2026-11-03 |
| Ликвидность исследована | Неизвестно | Проверены открытые источники (47). Для критерия «Ликвидность исследована» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «XRP Liquidity to Increase With Listings on Six New Exchanges \| Ripple XRP Liquidity to Increase With Listings on Six New Exchanges \| Ripple Press Releases XRP Liquidity to Increase With Listings on Six New Exchanges \| Ripple Press Releases XRP Liquidity to Increase With Listings on Six New Exchanges Press Releases XRP Liquidity to Increase With Listings on Six New Exchanges». | https://ripple.com/ripple-press/xrp-liquidity-increase-listings-six-new-exchanges/ | 2026-11-03 |
| Оценка сопоставлена с аналогами | Да | Группа сравнения: Layer 1 (L1); дата 2026-11-03; все денежные значения в USD. XRP: капитализация=80644010746, FDV=127000000000.0, база=max supply. Bitcoin: капитализация=1559704228436, FDV источника=1559704228436, обновление=2026-11-03T20:14:48.000Z. Ethereum: капитализация=278878737913, FDV источника=278878737913, обновление=2026-11-03T20:14:48.000Z. BNB: капитализация=91588877139, FDV источника=91588877139, обновление=2026-11-03T20:14:48.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=layer-1&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Код доступен для изучения | Да | Проверен публичный репозиторий XRPLF/rippled; лицензия: ISC; архивирован: False. Соответствие кода развёрнутой версии не установлено. | https://api.github.com/repos/XRPLF/rippled | 2026-11-03 |
| Аудит доступен для изучения | Неизвестно | Проверены открытые источники (47). Для критерия «Аудит доступен для изучения» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «The XRP Ledger provides two lightweight fields that turn the ledger into a queryable audit trail: \`SourceTag\` for attribution, and \`Memos\` for structured The XRP Ledger provides two lightweight fields that turn the ledger into a queryable audit trail: \`SourceTag\` for attribution, and \`Memos\` for structured metadata. queryable audit trail: \`SourceTag\` for attribution, and \`Memos\` for structured queryable audit trail: \`SourceTag\` for attribution, and \`Memos\` for structured metadata.». | https://xrpl.org/docs/agents/track-agent-behavior.md | 2026-11-03 |
| Права администраторов разобраны | Неизвестно | Проверены открытые источники (47). Для критерия «Права администраторов разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Registry Asset sweeping Governance and controls Asset sweeping Governance and controls Asset sweeping Governance and controls Overview Governance and controls Overview». | https://docs.ripple.com/products/wallet/governance-and-controls | 2026-11-03 |
| История инцидентов проверена | Неизвестно | Проверены открытые источники (47). Для критерия «История инцидентов проверена» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «## Security for XRPL Batch Transactions ## Security for XRPL Batch Transactions Batch transactions come with additional security considerations. Batch transactions come with additional security considerations. ## Security Audit Batch Transactions was independently audited by Halborn (January–February 2025), which identified critical flaws in atomicity handling that were remediated before launch.». | https://xrpl.org/docs/concepts/transactions/batch-transactions.md | 2026-11-03 |
| Сеть и актив однозначно определены | Да | Явное описание в документе проекта. Цитата: «The XRPL’s native digital asset XRP retains a pivotal role, supporting stablecoin use cases by enabling efficient liquidity between assets, powering fast settlement, and serving as a bridge in cross-currency transactions—particularly across the XRPL’s built-in DEX.». Сведения источника требуют проверки. | https://ripple.com/insights/the-rise-of-global-stablecoins-on-the-xrpl/ | 2026-11-03 |
| Источники актуальны | Да | Дата получения: 2026-11-03T20:16:04.999101+00:00. Свежесть рыночного снимка проверена отдельно от даты получения. | https://www.coingecko.com/en/coins/ripple | 2026-11-03 |
| Числа имеют даты и источники | Да | Рыночный снимок источника: 2026-11-03T20:14:48+00:00. | https://www.coingecko.com/en/coins/ripple | 2026-11-03 |

## Обученные модели

Синтетические примеры с метками экспертных правил. Точность показывает воспроизведение этих правил, а не качество реальных монет. Решение и объяснение задаёт экспертная система.

- bayes: Критичные сведения (расходится с экспертным выводом; используйте объяснение правил). Точность на синтетической тестовой выборке: 81.1%, macro-F1: 0.821.
- neural: Нужны уточнения (совпадает с экспертным выводом). Точность на синтетической тестовой выборке: 99.0%, macro-F1: 0.988.

## Метод оценки

У каждого применимого критерия есть фиксированный вес в базе знаний. Нижняя граница = сумма весов известных положительных критериев / сумма применимых весов. Верхняя граница допускает положительные ответы по неизвестным критериям. Токеномика исключается из оценки при явном ответе, что собственного токена нет. Численные пороги учебные, независимо от балла показываются отдельные сигналы.
