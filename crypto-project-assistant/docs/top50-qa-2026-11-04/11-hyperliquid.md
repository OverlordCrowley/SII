# Анализ проекта: Hyperliquid

Дата анализа (UTC): 2026-11-03T20:32:48.344418+00:00

«Hyperliquid»: нужно уточнить проект. Выявлено вопросов для доработки: 2. Известны 17 из 26 применимых критериев. Первый вопрос: Сверены ли сеть, контракт или нативный актив с первичным источником?

Проработанность анализа: **64–100 / 100**. Полнота сведений: **65%**.

Анализ основан на сведениях профиля и учебных правилах. Загрузка данных не подтверждает их достоверность независимой проверкой. Балл отражает проработанность анализа; он не оценивает доходность и не предсказывает цену токена.

## Идентификация проекта

Тип: layer1. Тикер: HYPE.
Сеть: hyperliquid. Контракт / нативный актив: hyperliquid: 0x0d01dc56dcaaca66ad901c959b4011ec.

## Описание

> Автоматический профиль CoinGecko: https://www.coingecko.com/en/coins/hyperliquid
> Рыночное обновление: 2026-11-03T20:30:51+00:00
> Официальный сайт по данным агрегатора: https://app.hyperliquid.xyz/trade
> 
> Описание источника (требует проверки):
> Hyperliquid is a layer one (L1) blockchain best known for perpetual futures and spot trading. Beyond its flagship DEX trading platform, the ecosystem supports borrowing, lending, real world assets (RWAs), and a full-fledged Ethereum Virtual Machine (EVM), making it a leading force in decentralized finance (defi). 
> 
> Just as electronic trading dramatically improved markets in the 2000s, Hyperliquid offers an opportunity for a massive technical upgrade of the existing financial system through a transparent, efficient, and resilient blockchain. HYPE is the native token of the Hyperliquid blockchain, with a maximum supply of 1 billion.
> 
> 
> Исследование без API-ключей: рассмотрены все 26 критериев.
> Прочитано источников: 28; локальных выписок с проверенными цитатами: 0.
> Дата получения страницы не означает, что все сведения на ней актуальны. Машинная выписка требует смысловой проверки.
> https://api.exchange.coinbase.com/products/HYPE-USD/book?level=2 · получено 2026-11-03T20:32:25.636283+00:00
> https://api.llama.fi/v2/chains · получено 2026-11-03T20:32:24.784997+00:00
> https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=decentralized-derivatives&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false · получено 2026-11-03T20:32:25.051655+00:00
> https://api.coingecko.com/api/v3/companies/public\_treasury/hyperliquid · получено 2026-11-03T20:32:26.471748+00:00
> https://tokenomist.ai/hyperliquid · получено 2026-11-03T20:32:26.098910+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs · получено 2026-11-03T20:32:25.450761+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/audits · получено 2026-11-03T20:32:26.501468+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/about-hyperliquid/core-contributors · получено 2026-11-03T20:32:26.434188+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/points · получено 2026-11-03T20:32:26.511273+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/support · получено 2026-11-03T20:32:26.166247+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/support/faq/unstaking-and-link-staking-issues · получено 2026-11-03T20:32:27.860649+00:00
> https://2356094849-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FyUdp569E6w18GdfqlGvJ%2Fuploads%2FRhEpax5uWlJelxdFNb9c%2F2312%20Hyperliquid%20-%20Zellic%20Audit%20Report.pdf?alt=media&token=1e76a9b0-3a04-4d44-a8c9-a468e60cf7f1 · получено 2026-11-03T20:32:30.033508+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/audits.md · получено 2026-11-03T20:32:27.331201+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/about-hyperliquid/core-contributors.md · получено 2026-11-03T20:32:27.331469+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/about-hyperliquid.md · получено 2026-11-03T20:32:31.117756+00:00
> https://2356094849-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FyUdp569E6w18GdfqlGvJ%2Fuploads%2FuiAL7ufANHbcsrAvZgLQ%2F2308%20Hyperliquid%20-%20Zellic%20Audit%20Report.pdf?alt=media&token=7450a0f9-c2c8-4c3e-907a-5619b431e86c · получено 2026-11-03T20:32:32.825055+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/support/faq/unstaking-and-link-staking-issues.md · получено 2026-11-03T20:32:31.117496+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/about-hyperliquid/hyperliquid-101-for-non-crypto-audiences · получено 2026-11-03T20:32:34.248753+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/support/faq/unstaking-and-link-staking-issues/unstaking-transfer-taking-more-than-7-days · получено 2026-11-03T20:32:34.211993+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/support/faq/unstaking-and-link-staking-issues/staking-and-trading-account-linking-issues · получено 2026-11-03T20:32:34.136850+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees · получено 2026-11-03T20:32:35.095488+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/about-hyperliquid/hyperliquid-101-for-non-crypto-audiences.md · получено 2026-11-03T20:32:35.128425+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/staking · получено 2026-11-03T20:32:35.470925+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/support/faq/unstaking-and-link-staking-issues/unstaking-transfer-taking-more-than-7-days.md · получено 2026-11-03T20:32:34.953194+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees.md · получено 2026-11-03T20:32:36.218050+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/staking.md · получено 2026-11-03T20:32:36.183046+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/support/faq/unstaking-and-link-staking-issues/staking-and-trading-account-linking-issues.md · получено 2026-11-03T20:32:36.343959+00:00
> https://hyperliquid.gitbook.io/hyperliquid-docs/trading/contract-specifications · получено 2026-11-03T20:32:36.206378+00:00
> Не удалось прочитать: https://app.hyperliquid.xyz/trade · Страница не содержит достаточно открытого текста (возможно, нужен JavaScript).
> Не удалось прочитать: https://hyperfoundation.org/ · Страница не содержит достаточно открытого текста (возможно, нужен JavaScript).
> Не удалось прочитать: https://app.hyperliquid.xyz/explorer/token/0x0d01dc56dcaaca66ad901c959b4011ec · Страница не содержит достаточно открытого текста (возможно, нужен JavaScript).
> Не удалось прочитать: https://app.hyperliquid.xyz/sitemap.xml · Карта сайта: Неподдерживаемый XML карты сайта.
> Не удалось прочитать: https://hyperfoundation.org/sitemap.xml · Карта сайта: Источник недоступен: HTTP 404.
> 
> Данные загружены автоматически. Агрегатор не заменяет независимую проверку проекта.
> Биржевой объём не подтверждает реальных пользователей, глубину рынка, аудит или безопасность.
> FDV рассчитывается по max supply, когда оно известно, иначе по total supply. Unlock не подставляется без датированного источника.
> CoinCarp: CoinCarp: недостаточно валидных адресов и балансов.
> Tokenomist, обновление 2026-11-03T20:29:00+00:00. The next unlock for Hyperliquid is scheduled for November 6, 2026. Released to Core Contributors. Объём ближайшего события в открытом тексте не раскрыт; ноль не подставлен. https://tokenomist.ai/hyperliquid
> llama\_unlocks: Источник недоступен: HTTP 403.
> Целевой поиск по 13 пробелам: найдено документов 14, ссылок в индексах 0.
> Локальная Qwen: принято 0 выписок с дословными цитатами.

## Рекомендации

1. Сверьте базу FDV и график изменения предложения; отношение само по себе не предсказывает цену.
2. Изучите нециркулирующие токены, распределение и условия их выхода в обращение.
3. Сверены ли сеть, контракт или нативный актив с первичным источником?
4. Есть ли реальные пользователи, помимо участников раздач?
5. Какие объёмы и кому разблокируются по датам?

## Числа и токеномика

Валюта: USD. Дата снимка: 2026-11-03. Источник: https://www.coingecko.com/en/coins/hyperliquid; last\_updated=2026-11-03T20:30:51+00:00; vesting: https://tokenomist.ai/hyperliquid.

- Капитализация USD: 2.0382296e+10
- FDV USD: 8.514e+10
- Капитализация по формуле USD: 2.0383096e+10
- FDV по формуле USD: 8.514e+10
- FDV / капитализация: 4.1771546
- Доля обращения %: 23.940681
- Unlock / обращение %: неизвестно
- Объём 24ч / капитализация %: 6.0434196

База FDV: max supply. Дата unlock: 2026-11-06.
Учебные пороги: FDV/капитализация ≥3; обращение <25% базы FDV; будущий unlock ≥10% обращения.


## Вывод и объяснения

### FDV существенно выше текущей капитализации (R22)

Сверьте базу FDV и график изменения предложения; отношение само по себе не предсказывает цену.

```text
FDV существенно выше текущей капитализации: ДА [R22]
  FDV / капитализация не меньше 3: ДА [расчёт по введённым числам]
```

### Небольшая доля предложения находится в обращении (R23)

Изучите нециркулирующие токены, распределение и условия их выхода в обращение.

```text
Небольшая доля предложения находится в обращении: ДА [R23]
  В обращении меньше 25% выбранного предложения: ДА [расчёт по введённым числам]
```

### Роль токена и права держателя описаны (R02)

```text
Роль токена и права держателя описаны: ДА [R02]
  Роль токена описана: ДА [исходное утверждение]
  Связь продукта с ценностью токена разобрана: ДА [исходное утверждение]
  Права держателя описаны: ДА [исходное утверждение]
```


## Вопросы для уточнения

- Сверены ли сеть, контракт или нативный актив с первичным источником?
- Есть ли реальные пользователи, помимо участников раздач?
- Какие объёмы и кому разблокируются по датам?
- Кто может менять контракты, выпускать токены или останавливать работу?
- Кто может выпускать новые токены и как меняется предложение?
- Какие обещанные этапы уже выполнены и где это видно?
- Доступен ли код и соответствует ли он развёрнутой версии?
- Кто отвечает за проект и какие результаты команды проверены?
- Какие инциденты были и как команда их объяснила и исправила?

## Введённые утверждения и основания

| Критерий | Значение | Основание | Источник | Дата |
|---|---|---|---|---|
| Есть работающий продукт | Да | Агрегатор отслеживает положительный TVL работающей сети/версии протокола. DefiLlama: Hyperliquid L1; TVL=2,608,986,639.29 USD. Идентификатор gecko\_id=hyperliquid. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. Это наблюдение агрегатора, не независимый аудит работы всех функций. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Описана решаемая проблема | Да | Явное описание в документе проекта. Цитата: «Hyperliquid is a performant blockchain built with the vision of a fully onchain open financial system.». Сведения источника требуют проверки. | https://hyperliquid.gitbook.io/hyperliquid-docs | 2026-11-03 |
| Есть реальные пользователи | Неизвестно | Проверены открытые источники (28). Для критерия «Есть реальные пользователи» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «\* Performance: Up to 200,000 transactions per second can be processed. &#x20; Core development is led by Hyperliquid Labs, with multiple teams contributing to the blockchain and ecosystem. Independent teams using Hyperliquid’s liquidity infrastructure (e.g., mobile apps, trading terminals, self-custodial wallets) have generated \>$65M in revenue through builder codes, which monetize user activity\<sup\>2\</sup\>. The ecosystem extends beyond trading, supporting borrowing, lending, minting compliant s». | https://hyperliquid.gitbook.io/hyperliquid-docs/about-hyperliquid/hyperliquid-101-for-non-crypto-audiences.md | 2026-11-03 |
| Спрос подтверждён метриками | Да | DefiLlama: Hyperliquid L1; TVL=2,608,986,639.29 USD. Идентификатор gecko\_id=hyperliquid. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Экономика продукта раскрыта | Да | Явное описание в документе проекта. Цитата: «Perps on vehicles or wrappers that hold primarily crypto assets Perps tracking gold price, because PAXG-USDC already tracks gold price In summary, the baseline all-in taker rate under growth mode will be between 0.0045%-0.009% (5-10x lower than the 0.045% baseline fee for validator-operated perps).». Сведения источника требуют проверки. | https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees | 2026-11-03 |
| Есть сравнение с конкурентами | Да | Проведено количественное сравнение проектов одной функциональной категории по капитализации и раскрытому FDV на одну дату. Группа сравнения: Derivatives; дата 2026-11-03; все денежные значения в USD. Hyperliquid: капитализация=20382295707, FDV=85140000000.0, база=max supply. Lighter: капитализация=830645440, FDV источника=3262473862, обновление=2026-11-03T20:31:46.000Z. Derive: капитализация=330904536, FDV источника=467266848, обновление=2026-11-03T20:31:46.000Z. Pendle: капитализация=304878015, FDV источника=493494576, обновление=2026-11-03T20:31:46.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. Это экономическое сравнение; технологическое превосходство и одинаковый риск проектов этим не установлены. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=decentralized-derivatives&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Команда и её история разобраны | Неизвестно | Проверены открытые источники (28). Для критерия «Команда и её история разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «About Hyperliquid Hyperliquid 101 for non-crypto audiences Core contributors Hyperliquid 101 for non-crypto audiences Core contributors Hyperliquid 101 for non-crypto audiences Core contributors Onboarding Core contributors Onboarding HyperCore». | https://hyperliquid.gitbook.io/hyperliquid-docs/about-hyperliquid/hyperliquid-101-for-non-crypto-audiences | 2026-11-03 |
| Выполнение roadmap проверено | Неизвестно | Проверены открытые источники (28). Для критерия «Выполнение roadmap проверено» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Hyperliquid is a blockchain designed to upgrade the existing financial system. Just as electronic trading dramatically improved markets in the 2000s, Hyperliquid offers an opportunity for a massive technical upgrade of the existing financial system through a transparent, open, and performant blockchain.». | https://hyperliquid.gitbook.io/hyperliquid-docs/about-hyperliquid/hyperliquid-101-for-non-crypto-audiences | 2026-11-03 |
| У проекта есть или планируется токен | Да | Источник идентифицирует собственный торгуемый актив HYPE. | https://www.coingecko.com/en/coins/hyperliquid | 2026-11-03 |
| Роль токена описана | Да | Явное описание в документе проекта. Цитата: «HYPE is used to secure the network, pay for network costs, provide trading fee discounts, and more.». Сведения источника требуют проверки. | https://hyperliquid.gitbook.io/hyperliquid-docs/about-hyperliquid/hyperliquid-101-for-non-crypto-audiences | 2026-11-03 |
| Связь продукта с ценностью токена разобрана | Да | Явное описание в документе проекта. Цитата: «Staking linking A "staking user" and a "trading user" can be linked so that the staking user's HYPE staked can be attributed to the trading user's fees.». Сведения источника требуют проверки. | https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees | 2026-11-03 |
| Права держателя описаны | Да | Явное описание в документе проекта. Цитата: «The staking reward rate formula is inspired by Ethereum, where the reward rate is inversely proportional to the square root of total HYPE staked.». Сведения источника требуют проверки. | https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/staking | 2026-11-03 |
| Предложение токена раскрыто | Да | Предложение по агрегатору: circulating\_supply=239406814.37414145; total\_supply=951538272.9141414; max\_supply=1000000000.0. Отсутствующий максимум не подставляется. Потерянные монеты отдельно не определены. | https://www.coingecko.com/en/coins/hyperliquid | 2026-11-03 |
| Эмиссия и сжигание разобраны | Неизвестно | Проверены открытые источники (28). Для критерия «Эмиссия и сжигание разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Hyperliquid follows a vesting schedule with allocations to the Future Emissions and Community Rewards, Genesis Distribution, Core Contributors, Hyper Foundation Budget, Community Grants and HIP-2: Hyperliquidity. The Hyperliquid allocation includes Genesis Distribution at 31.00%, Core Contributors at 23.80%, Hyper Foundation Budget at 6.00%, Community Grants at 0.30%, HIP-2: Hyperliquidity at 0.01% and Future Emissions and Community Rewards at 38.89%.». | https://tokenomist.ai/hyperliquid | 2026-11-03 |
| Распределение и vesting раскрыты | Да | Tokenomist, обновление 2026-11-03T20:29:00+00:00. Распределение: «The Hyperliquid allocation includes Genesis Distribution at 31.00%, Core Contributors at 23.80%, Hyper Foundation Budget at 6.00%, Community Grants at 0.30%, HIP-2: Hyperliquidity at 0.01% and Future Emissions and Community Rewards at 38.89%.». Описание vesting: «Hyperliquid follows a vesting schedule with allocations to the Future Emissions and Community Rewards, Genesis Distribution, Core Contributors, Hyper Foundation Budget, Community Grants and HIP-2: Hyperliquidity. Most allocations are released through a cliff mechanism. The full unlock schedule extends into 2027.». Это данные агрегатора; первичные договоры отдельно не проверены. | https://tokenomist.ai/hyperliquid | 2026-11-03 |
| График разблокировок известен | Неизвестно | Проверены открытые источники (28). Для критерия «График разблокировок известен» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «The next unlock for Hyperliquid is scheduled for November 6, 2026. Hyperliquid follows a vesting schedule with allocations to the Future Emissions and Community Rewards, Genesis Distribution, Core Contributors, Hyper Foundation Budget, Community Grants and HIP-2: Hyperliquidity. Most allocations are released through a cliff mechanism. The full unlock schedule extends into 2027.». | https://tokenomist.ai/hyperliquid | 2026-11-03 |
| Концентрация владения разобрана | Да | CoinGecko Public Treasuries, получено 2026-11-03T20:32:26.471748+00:00: 4 именованных корпоративных держателей Hyperliquid. Hyperliquid Strategies Inc.: 29275085.0 HYPE (12.228% в поле percentage\_of\_total\_supply источника); Hyperion DeFi: 1930000.0 HYPE (0.806% в поле percentage\_of\_total\_supply источника); Galaxy Digital Holdings Ltd: 1212527.0 HYPE (0.506% в поле percentage\_of\_total\_supply источника); Lion Group Holding: 194727.0 HYPE (0.081% в поле percentage\_of\_total\_supply источника). Разобран только раскрытый корпоративный сегмент, не все крупные владельцы. Данные основаны на отчётности и заявлениях; адреса компаний API не раскрыл, поэтому им не приписываются адреса из rich list. Даты индивидуальной отчётности и единая высота цепи не указаны; получение сегодня не доказывает свежесть каждого остатка. Доли использованы в определении агрегатора; это не полная доля китов, анонимных адресов, стейкинга или бирж. | https://api.coingecko.com/api/v3/companies/public\_treasury/hyperliquid | 2026-11-03 |
| Ликвидность исследована | Да | Coinbase HYPE-USD, время 2026-11-03T20:32:24.899791577Z: bid=85.1 USD, ask=85.12 USD; спред=0.0235%; глубина ±2% от средней цены: bids=1,187,486.21 USD, asks=1,102,436.78 USD. Проверена одна площадка; это изменяемые лимитные заявки, не гарантия исполнения или доступности для конкретного пользователя. | https://api.exchange.coinbase.com/products/HYPE-USD/book?level=2 | 2026-11-03 |
| Оценка сопоставлена с аналогами | Да | Группа сравнения: Derivatives; дата 2026-11-03; все денежные значения в USD. Hyperliquid: капитализация=20382295707, FDV=85140000000.0, база=max supply. Lighter: капитализация=830645440, FDV источника=3262473862, обновление=2026-11-03T20:31:46.000Z. Derive: капитализация=330904536, FDV источника=467266848, обновление=2026-11-03T20:31:46.000Z. Pendle: капитализация=304878015, FDV источника=493494576, обновление=2026-11-03T20:31:46.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=decentralized-derivatives&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Код доступен для изучения | Неизвестно | Проверены открытые источники (28). Для критерия «Код доступен для изучения» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «The engagement involved a review of the following targets: Hyperliquid Contracts Repository https:/ /github.com/hyperliquid-dex/contracts↗ Hyperliquid Contracts Repository https:/ /github.com/hyperliquid-dex/contracts↗ Hyperliquid Contracts Repository https:/ /github.com/hyperliquid-dex/contracts↗ Versions 204f017e52954d9c6814f1427bb66aa78bc6c07c Repository https:/ /github.com/hyperliquid-dex/contracts↗». | https://2356094849-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FyUdp569E6w18GdfqlGvJ%2Fuploads%2FRhEpax5uWlJelxdFNb9c%2F2312%20Hyperliquid%20-%20Zellic%20Audit%20Report.pdf?alt=media&token=1e76a9b0-3a04-4d44-a8c9-a468e60cf7f1 | 2026-11-03 |
| Аудит доступен для изучения | Да | Прочитан PDF-аудит. Аудитор: Zellic; год в отчёте: 2023. Область проверки, цитата: «Changes since previous assessment The following changes were observed in the in-scope commits:». Проверка относится только к области и версии, указанным в этом отчёте; не подтверждает аудит всей сети или текущего кода. Статус исправлений следует сверять с разделом findings/remediation отчёта. | https://2356094849-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2FyUdp569E6w18GdfqlGvJ%2Fuploads%2FRhEpax5uWlJelxdFNb9c%2F2312%20Hyperliquid%20-%20Zellic%20Audit%20Report.pdf?alt=media&token=1e76a9b0-3a04-4d44-a8c9-a468e60cf7f1 | 2026-11-03 |
| Права администраторов разобраны | Неизвестно | Проверены открытые источники (28). Для критерия «Права администраторов разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Hyperliquid is a blockchain designed to upgrade the existing financial system. Just as electronic trading dramatically improved markets in the 2000s, Hyperliquid offers an opportunity for a massive technical upgrade of the existing financial system through a transparent, open, and performant blockchain.». | https://hyperliquid.gitbook.io/hyperliquid-docs/about-hyperliquid/hyperliquid-101-for-non-crypto-audiences | 2026-11-03 |
| История инцидентов проверена | Неизвестно | Проверены открытые источники (28). Для критерия «История инцидентов проверена» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Note that this form cannot receive or view files or images for security purposes Note that this form cannot receive or view files or images for security purposes Note that applications on the HyperEVM are from independent teams building on the Hyperliquid blockchain.». | https://hyperliquid.gitbook.io/hyperliquid-docs/support | 2026-11-03 |
| Сеть и актив однозначно определены | Неизвестно | Проверены открытые источники (28). Для критерия «Сеть и актив однозначно определены» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «There are few contract-specific details and no address-specific restrictions. Contract specifications \| Hyperliquid Docs Contract specifications \| Hyperliquid Docs Hyperliquid Docs Contract specifications \| Hyperliquid Docs Hyperliquid Docs About Hyperliquid». | https://hyperliquid.gitbook.io/hyperliquid-docs/trading/contract-specifications | 2026-11-03 |
| Источники актуальны | Да | Дата получения: 2026-11-03T20:32:24.289344+00:00. Свежесть рыночного снимка проверена отдельно от даты получения. | https://www.coingecko.com/en/coins/hyperliquid | 2026-11-03 |
| Числа имеют даты и источники | Да | Рыночный снимок источника: 2026-11-03T20:30:51+00:00. | https://www.coingecko.com/en/coins/hyperliquid | 2026-11-03 |

## Обученные модели

Синтетические примеры с метками экспертных правил. Точность показывает воспроизведение этих правил, а не качество реальных монет. Решение и объяснение задаёт экспертная система.

- bayes: Критичные сведения (расходится с экспертным выводом; используйте объяснение правил). Точность на синтетической тестовой выборке: 81.1%, macro-F1: 0.821.
- neural: Нужны уточнения (совпадает с экспертным выводом). Точность на синтетической тестовой выборке: 99.0%, macro-F1: 0.988.

## Метод оценки

У каждого применимого критерия есть фиксированный вес в базе знаний. Нижняя граница = сумма весов известных положительных критериев / сумма применимых весов. Верхняя граница допускает положительные ответы по неизвестным критериям. Токеномика исключается из оценки при явном ответе, что собственного токена нет. Численные пороги учебные, независимо от балла показываются отдельные сигналы.
