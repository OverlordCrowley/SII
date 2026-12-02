# Анализ проекта: Sui

Дата анализа (UTC): 2026-11-03T20:57:40.924084+00:00

«Sui»: нужно уточнить проект. По известным фактам проблемные правила не сработали. Известны 21 из 26 применимых критериев. Первый вопрос: Какие объёмы и кому разблокируются по датам?

Проработанность анализа: **80–100 / 100**. Полнота сведений: **81%**.

Анализ основан на сведениях профиля и учебных правилах. Загрузка данных не подтверждает их достоверность независимой проверкой. Балл отражает проработанность анализа; он не оценивает доходность и не предсказывает цену токена.

## Идентификация проекта

Тип: layer1. Тикер: SUI.
Сеть: sui. Контракт / нативный актив: sui: 0x0000000000000000000000000000000000000000000000000000000000000002::sui::SUI.

## Описание

> Автоматический профиль CoinGecko: https://www.coingecko.com/en/coins/sui
> Рыночное обновление: 2026-11-03T20:56:45+00:00
> Официальный сайт по данным агрегатора: https://sui.io/
> 
> Описание источника (требует проверки):
> Sui s a Layer 1 blockchain developed by Mysten Labs, a team founded by former lead engineers from Meta’s blockchain research division. It is designed for global adoption by providing a secure, high-speed environment for digital asset ownership and removing technical barriers for Web3 applications. The platform utilizes the Move programming language to create a safe framework and supports horizontal scaling to keep fees stable and speeds high as the network grows. Significant institutional support comes from major venture capital firms including Andreessen Horowitz, Coinbase Ventures, Circle Ventures, and YZi Labs.
> 
> The system functions by organizing data into independent objects rather than a single ledger of accounts. This object-centric data model enables parallel execution, allowing the network to process many transactions simultaneously instead of waiting for one to finish before starting the next. This architecture is built for rapid transaction finalization to ensure near-instant results. To maintain long-term stability, the network collects fees into a storage fund that rewards validators for keeping data on the network indefinitely.
> 
> Sui offers several advanced tools including zkLogin for easier account access and sponsored transactions that allow users to interact with apps without managing complex wallets or immediate fees. Developers can also create tailored object types that work across the entire network, which encourages innovation and deep composability. These features are designed to create a more user-friendly experience for interacting with decentralized applications and digital games.
> 
> The SUI token is central to the ecosystem, serving as the primary asset for transaction fees and on-chain utility within decentralized exchanges and lending platforms. Users participate in a proof-of-stake mechanism by locking their tokens to support validators and secure the blockchain in exchange for rewards. Additionally, token holders have a role in governance, allowing them to participate in voting on network rules and future protocol upgrades. Value moves through the system through these staking rewards and transaction fees to ensure the platform scales sustainably
> 
> 
> Исследование без API-ключей: рассмотрены все 26 критериев.
> Прочитано источников: 42; локальных выписок с проверенными цитатами: 0.
> Дата получения страницы не означает, что все сведения на ней актуальны. Машинная выписка требует смысловой проверки.
> https://github.com/MystenLabs/sui · получено 2026-11-03T20:57:21.713238+00:00
> https://api.exchange.coinbase.com/products/SUI-USD/book?level=2 · получено 2026-11-03T20:57:21.873440+00:00
> https://api.llama.fi/v2/chains · получено 2026-11-03T20:57:20.444025+00:00
> https://api.coinpaprika.com/v1/tickers · получено 2026-11-03T20:57:21.736462+00:00
> https://api.coinpaprika.com/v1/coins/sui-sui · получено 2026-11-03T20:57:21.736462+00:00
> https://api.coinpaprika.com/v1/tags/layer-1-l1?additional\_fields=coins · получено 2026-11-03T20:57:21.736462+00:00
> https://tokenomist.ai/sui · получено 2026-11-03T20:57:21.994449+00:00
> https://www.sui.io/ · получено 2026-11-03T20:57:21.301611+00:00
> https://raw.githubusercontent.com/MystenLabs/sui/main/doc/paper/sui.pdf · получено 2026-11-03T20:57:21.153387+00:00
> https://docs.sui.io/ · получено 2026-11-03T20:57:22.260441+00:00
> https://docs.sui.io/skills · получено 2026-11-03T20:57:22.162392+00:00
> https://docs.sui.io/getting-started · получено 2026-11-03T20:57:22.157686+00:00
> https://docs.sui.io/develop/transactions/ · получено 2026-11-03T20:57:22.874458+00:00
> https://docs.sui.io/references/release-notes · получено 2026-11-03T20:57:22.927093+00:00
> https://docs.sui.io/onchain-finance/fungible-tokens/ · получено 2026-11-03T20:57:22.874255+00:00
> https://www.sui.io/blog/gas-fees-explained · получено 2026-11-03T20:57:26.075996+00:00
> https://www.sui.io/about · получено 2026-11-03T20:57:26.409545+00:00
> https://status.sui.io/history · получено 2026-11-03T20:57:26.340101+00:00
> https://www.sui.io/blog/suins-governance-voting-rewards · получено 2026-11-03T20:57:26.010067+00:00
> https://www.sui.io/blog/unlock-sui-with-the-right-wallet · получено 2026-11-03T20:57:25.978981+00:00
> https://www.sui.io/blog/suins-ns-token-distribution-plan · получено 2026-11-03T20:57:26.059555+00:00
> https://www.sui.io/blog/security-audits-and-move-registry · получено 2026-11-03T20:57:26.601652+00:00
> https://www.sui.io/tag/governance · получено 2026-11-03T20:57:26.442272+00:00
> https://www.sui.io/blog/sui-mainnet-halts-resolved-after-major-upgrade.md · получено 2026-11-03T20:57:26.322073+00:00
> https://www.sui.io/blog/storage-fees-explained · получено 2026-11-03T20:57:27.567075+00:00
> https://www.sui.io/founder-starter-pack · получено 2026-11-03T20:57:27.536286+00:00
> https://status.sui.io/history.rss · получено 2026-11-03T20:57:27.723350+00:00
> https://www.sui.io/blog/how-sui-engages-with-independent-audits · получено 2026-11-03T20:57:27.642615+00:00
> https://www.sui.io/tag/governance?2cf878f6\_page=2 · получено 2026-11-03T20:57:28.458796+00:00
> https://www.sui.io/security · получено 2026-11-03T20:57:27.997643+00:00
> https://raw.githubusercontent.com/sui-foundation/security-audits/main/docs/ecvrf.pdf · получено 2026-11-03T20:57:29.700277+00:00
> https://status.sui.io/history.atom · получено 2026-11-03T20:57:29.546775+00:00
> https://raw.githubusercontent.com/sui-foundation/security-audits/main/docs/sui\_misc\_audit.pdf · получено 2026-11-03T20:57:29.708962+00:00
> https://www.sui.io/blog/real-vision-integrates-sui · получено 2026-11-03T20:57:29.771259+00:00
> https://raw.githubusercontent.com/sui-foundation/security-audits/main/docs/VM%20Rewrite%20-%20Zellic%20Audit%20Report.pdf · получено 2026-11-03T20:57:30.357483+00:00
> https://raw.githubusercontent.com/sui-foundation/security-audits/main/docs/mysten\_walrus\_contracts\_audit\_final.pdf · получено 2026-11-03T20:57:30.332738+00:00
> https://raw.githubusercontent.com/sui-foundation/security-audits/main/docs/Groth16.pdf · получено 2026-11-03T20:57:30.650754+00:00
> https://docs.sui.io/develop/transaction-payment/gas-in-sui · получено 2026-11-03T20:57:32.116643+00:00
> https://raw.githubusercontent.com/sui-foundation/security-audits/main/docs/Secp256r1.pdf · получено 2026-11-03T20:57:32.162165+00:00
> https://github.com/MystenLabs/sui/releases · получено 2026-11-03T20:57:32.762501+00:00
> https://www.sui.io/blog/how-to-stake-on-sui · получено 2026-11-03T20:57:31.838451+00:00
> https://docs.sui.io/onchain-finance/fungible-tokens/token-vesting-strategies · получено 2026-11-03T20:57:32.318192+00:00
> Не удалось прочитать: https://suiscan.xyz/mainnet/home · Страница не содержит достаточно открытого текста (возможно, нужен JavaScript).
> 
> Данные загружены автоматически. Агрегатор не заменяет независимую проверку проекта.
> Биржевой объём не подтверждает реальных пользователей, глубину рынка, аудит или безопасность.
> FDV рассчитывается по max supply, когда оно известно, иначе по total supply. Unlock не подставляется без датированного источника.
> GitHub API недоступен: доступность кода проверена через публичную страницу репозитория.
> CoinGecko peers: Источник недоступен: HTTP 429.
> CoinCarp: CoinCarp: не найден точный контракт исследуемого токена.
> CoinGecko Treasuries: Источник недоступен: HTTP 429.
> Datawallet Treasuries: Источник недоступен: HTTP 404.
> Tokenomist, обновление 2026-11-03T20:53:00+00:00. The next unlock for Sui is scheduled for December 1, 2026. Released to Community Reserve. Объём ближайшего события в открытом тексте не раскрыт; ноль не подставлен. https://tokenomist.ai/sui
> llama\_unlocks: Источник недоступен: HTTP 403.
> Целевой поиск по 10 пробелам: найдено документов 27, ссылок в индексах 2591.
> Локальная Qwen: принято 0 выписок с дословными цитатами.

## Рекомендации

1. Какие объёмы и кому разблокируются по датам?
2. Кто может менять контракты, выпускать токены или останавливать работу?
3. Кто может выпускать новые токены и как меняется предложение?

## Числа и токеномика

Валюта: USD. Дата снимка: 2026-11-03. Источник: https://www.coingecko.com/en/coins/sui; last\_updated=2026-11-03T20:56:45+00:00; vesting: https://tokenomist.ai/sui.

- Капитализация USD: 3.7053703e+09
- FDV USD: 8.95224e+09
- Капитализация по формуле USD: 3.7053711e+09
- FDV по формуле USD: 8.95224e+09
- FDV / капитализация: 2.4160177
- Доля обращения %: 41.390435
- Unlock / обращение %: неизвестно
- Объём 24ч / капитализация %: 6.9553575

База FDV: max supply. Дата unlock: 2026-12-01.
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

### Источники и идентификация актива описаны (R05)

```text
Источники и идентификация актива описаны: ДА [R05]
  Источники актуальны: ДА [исходное утверждение]
  Числа имеют даты и источники: ДА [исходное утверждение]
  Сеть и актив однозначно определены: ДА [исходное утверждение]
```


## Вопросы для уточнения

- Какие объёмы и кому разблокируются по датам?
- Кто может менять контракты, выпускать токены или останавливать работу?
- Кто может выпускать новые токены и как меняется предложение?
- Какие обещанные этапы уже выполнены и где это видно?
- Какая доля у крупных держателей и что за этими адресами?

## Введённые утверждения и основания

| Критерий | Значение | Основание | Источник | Дата |
|---|---|---|---|---|
| Есть работающий продукт | Да | Агрегатор отслеживает положительный TVL работающей сети/версии протокола. DefiLlama: Sui; TVL=455,887,155.18 USD. Идентификатор gecko\_id=sui. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. Это наблюдение агрегатора, не независимый аудит работы всех функций. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Описана решаемая проблема | Да | Явное описание в документе проекта. Цитата: «Repository files navigation Welcome to Sui Sui is a next-generation smart contract platform with high throughput, low latency, and an asset-oriented programming model powered by the Move programming language.». Сведения источника требуют проверки. | https://github.com/MystenLabs/sui | 2026-11-03 |
| Есть реальные пользователи | Да | Явное описание в документе проекта. Цитата: «The language is platform-agnostic, and in ad- dition to being adopted by Sui, it has been gaining popularity on». Сведения источника требуют проверки. | https://raw.githubusercontent.com/MystenLabs/sui/main/doc/paper/sui.pdf | 2026-11-03 |
| Спрос подтверждён метриками | Да | DefiLlama: Sui; TVL=455,887,155.18 USD. Идентификатор gecko\_id=sui. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Экономика продукта раскрыта | Да | Явное описание в документе проекта. Цитата: «Fee computation As a decentralized, permissionless network, anyone can set up a Validator to help support Sui's infrastructure.». Сведения источника требуют проверки. | https://www.sui.io/blog/gas-fees-explained | 2026-11-03 |
| Есть сравнение с конкурентами | Да | Экономическое сравнение с именованными проектами одной функциональной группы. CoinPaprika, функциональная группа Layer 1 (L1); дата 2026-11-03; USD. Sui: капитализация=3705370280, FDV=8952240000.0 (исходный рыночный снимок проекта). Bitcoin: капитализация=1564042416751, расчётный FDV=1633454997918.46281000000, обновление=2026-11-03T20:54:13Z; Ethereum: капитализация=279796108153, расчётный FDV=275321730392.274473678214, обновление=2026-11-03T20:54:13Z; Solana: капитализация=55157098121, расчётный FDV=59518961022.20153668773546, обновление=2026-11-03T20:54:13Z. FDV аналогов = цена × положительное max supply, иначе total supply; неизвестные величины не заменяются нулём. Категория задана агрегатором и не означает одинаковую технологию, риск или справедливую цену; источники могут различаться методикой. | https://api.coinpaprika.com/v1/tickers | 2026-11-03 |
| Команда и её история разобраны | Да | Явное описание в документе проекта. Цитата: «Sui Ecosystem Sui Basecamp 2025 Lands in Dubai with Hands-on Access to SuiPlay0X1 and Other Unveils Join the global Sui ecosystem in Dubai May 1-2, 2025 as Mysten Co-Founder and Sui creator, Evan Cheng, Real Vision CEO, Raoul Pal, and more leading voices drop big news and unveil Sui’s roadmap.». Сведения источника требуют проверки. | https://www.sui.io/tag/governance?2cf878f6\_page=2 | 2026-11-03 |
| Выполнение roadmap проверено | Неизвестно | Проверены открытые источники (42). Для критерия «Выполнение roadmap проверено» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «\<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/"\> \<channel\> \<title\>Sui Status - Incident History\</title\> \<channel\> \<title\>Sui Status - Incident History\</title\> \<channel\> \<title\>Sui Status - Incident History\</title\> \<link\>https://status.sui.io\</link\> \<title\>Sui Status - Incident History\</title\>». | https://status.sui.io/history.rss | 2026-11-03 |
| У проекта есть или планируется токен | Да | Источник идентифицирует собственный торгуемый актив SUI. | https://www.coingecko.com/en/coins/sui | 2026-11-03 |
| Роль токена описана | Да | Явное описание в документе проекта. Цитата: «The SUI token is used to pay for gas, and is also used as delegated stake on authorities within an epoch.». Сведения источника требуют проверки. | https://github.com/MystenLabs/sui | 2026-11-03 |
| Связь продукта с ценностью токена разобрана | Да | Явное описание в документе проекта. Цитата: «The SUI token is used to pay for gas, and is also used as delegated stake on authorities within an epoch.». Сведения источника требуют проверки. | https://github.com/MystenLabs/sui | 2026-11-03 |
| Права держателя описаны | Да | Явное описание в документе проекта. Цитата: «The stake rewards that accrue from this activity pay the Validators to offset the costs of storing data on Sui.». Сведения источника требуют проверки. | https://www.sui.io/blog/storage-fees-explained | 2026-11-03 |
| Предложение токена раскрыто | Да | Предложение по агрегатору: circulating\_supply=4139043544.1303763; total\_supply=10000000000.0; max\_supply=10000000000.0. Отсутствующий максимум не подставляется. Потерянные монеты отдельно не определены. | https://www.coingecko.com/en/coins/sui | 2026-11-03 |
| Эмиссия и сжигание разобраны | Неизвестно | Проверены открытые источники (42). Для критерия «Эмиссия и сжигание разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Creation functioncoin::create\_currencycoin\_registry::new\_currency or coin\_registry::new\_currency\_with\_otw Metadata storageStandalone CoinMetadata objectCentralized in CoinRegistry at address 0xc Supply modelsUncontrolled onlyFixed, burn-only, or uncontrolled Metadata storageStandalone CoinMetadata objectCentralized in CoinRegistry at address 0xc Supply modelsUncontrolled onlyFixed, burn-only, or uncontrolled Metadata storageStandalone CoinMetadata objectCentralized in CoinRegistry at address 0xc». | https://docs.sui.io/onchain-finance/fungible-tokens/ | 2026-11-03 |
| Распределение и vesting раскрыты | Да | Tokenomist, обновление 2026-11-03T20:53:00+00:00. Распределение: «The Sui allocation includes Community Access Program at 5.82%, Mysten Labs Treasury at 1.63%, Allocated, Released After 2030 at 52.17%, Community Reserve at 10.65%, Stake Subsidies at 9.49%, Series A at 7.14%, Series B at 6.96% and Early Contributors at 6.13%.». Описание vesting: «Sui follows a vesting schedule with allocations to the Allocated, Released After 2030, Community Reserve, Stake Subsidies, Series A, Series B, Early Contributors, Community Access Program and Mysten Labs Treasury. Most allocations are released through a cliff mechanism. The full unlock schedule extends into 2030.». Это данные агрегатора; первичные договоры отдельно не проверены. | https://tokenomist.ai/sui | 2026-11-03 |
| График разблокировок известен | Неизвестно | Проверены открытые источники (42). Для критерия «График разблокировок известен» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «StrategyHow tokens releaseExample contract CliffAll tokens release after the cliff period passescliff.move GradedTokens release gradually, often in equal portions, during the vesting periodNo dedicated example. CliffAll tokens release after the cliff period passescliff.move GradedTokens release gradually, often in equal portions, during the vesting periodNo dedicated example. HybridCombines models, such as a cliff followed by linear releasehybrid.move BackloadedMost tokens release near the end o». | https://docs.sui.io/onchain-finance/fungible-tokens/token-vesting-strategies | 2026-11-03 |
| Концентрация владения разобрана | Неизвестно | Проверены открытые источники (42). Для критерия «Концентрация владения разобрана» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «How the SuiNS Token Distribution Supports Community Governance How the SuiNS Token Distribution Supports Community Governance Sui Basecamp starts this week. Research Sui blog How the SuiNS Token Distribution Supports Community Governance Sui blog How the SuiNS Token Distribution Supports Community Governance». | https://www.sui.io/blog/suins-ns-token-distribution-plan | 2026-11-03 |
| Ликвидность исследована | Да | Coinbase SUI-USD, время 2026-11-03T20:57:21.014057487Z: bid=0.8953 USD, ask=0.8954 USD; спред=0.0112%; глубина ±2% от средней цены: bids=838,798.11 USD, asks=557,297.87 USD. Проверена одна площадка; это изменяемые лимитные заявки, не гарантия исполнения или доступности для конкретного пользователя. | https://api.exchange.coinbase.com/products/SUI-USD/book?level=2 | 2026-11-03 |
| Оценка сопоставлена с аналогами | Да | CoinPaprika, функциональная группа Layer 1 (L1); дата 2026-11-03; USD. Sui: капитализация=3705370280, FDV=8952240000.0 (исходный рыночный снимок проекта). Bitcoin: капитализация=1564042416751, расчётный FDV=1633454997918.46281000000, обновление=2026-11-03T20:54:13Z; Ethereum: капитализация=279796108153, расчётный FDV=275321730392.274473678214, обновление=2026-11-03T20:54:13Z; Solana: капитализация=55157098121, расчётный FDV=59518961022.20153668773546, обновление=2026-11-03T20:54:13Z. FDV аналогов = цена × положительное max supply, иначе total supply; неизвестные величины не заменяются нулём. Категория задана агрегатором и не означает одинаковую технологию, риск или справедливую цену; источники могут различаться методикой. | https://api.coinpaprika.com/v1/tickers | 2026-11-03 |
| Код доступен для изучения | Да | Без авторизации прочитана публичная страница репозитория MystenLabs/sui со ссылками на исходники, например https://github.com/MystenLabs/sui/tree/main/crates. GitHub API недоступен; лицензия, даты релизов и соответствие кода развёрнутой версии этой проверкой не установлены. | https://github.com/MystenLabs/sui | 2026-11-03 |
| Аудит доступен для изучения | Да | Прочитан PDF-аудит. Аудитор: OtterSec; год в отчёте: 2025. Область проверки, цитата: «All Rights Reserved. 3 / 26 02 — Scope The source code was delivered to us in a Git repository at https://github.com/MystenLabs/walrus.». Проверка относится только к области и версии, указанным в этом отчёте; не подтверждает аудит всей сети или текущего кода. Статус исправлений следует сверять с разделом findings/remediation отчёта. | https://raw.githubusercontent.com/sui-foundation/security-audits/main/docs/mysten\_walrus\_contracts\_audit\_final.pdf | 2026-11-03 |
| Права администраторов разобраны | Неизвестно | Проверены открытые источники (42). Для критерия «Права администраторов разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Governance The Agentic Economy is Coming to Sui as Agentic Finance Protocol, Beep, Emerges from Stealth The world’s largest AI models can now remote control DeFi via Sui’s first agentic wallet framework, Beep. Sui Governance: Network Voting & Updates Sui Governance: Network Voting & Updates Sui Basecamp starts this week. Trusted data layer Seal Encryption with access control». | https://www.sui.io/tag/governance | 2026-11-03 |
| История инцидентов проверена | Да | Явное описание в документе проекта. Цитата: «Announcements Sui Mainnet Halts Resolved After Major Upgrade Summary On Thursday, May 28 and Friday, May 29, 2026, Sui Mainnet experienced three outage incidents.». Сведения источника требуют проверки. | https://www.sui.io/blog/suins-governance-voting-rewards | 2026-11-03 |
| Сеть и актив однозначно определены | Да | Явное описание в документе проекта. Цитата: «Sui has a native token called SUI, with a fixed supply.». Сведения источника требуют проверки. | https://github.com/MystenLabs/sui | 2026-11-03 |
| Источники актуальны | Да | Дата получения: 2026-11-03T20:57:20.211443+00:00. Свежесть рыночного снимка проверена отдельно от даты получения. | https://www.coingecko.com/en/coins/sui | 2026-11-03 |
| Числа имеют даты и источники | Да | Рыночный снимок источника: 2026-11-03T20:56:45+00:00. | https://www.coingecko.com/en/coins/sui | 2026-11-03 |

## Обученные модели

Синтетические примеры с метками экспертных правил. Точность показывает воспроизведение этих правил, а не качество реальных монет. Решение и объяснение задаёт экспертная система.

- bayes: Нужна доработка (расходится с экспертным выводом; используйте объяснение правил). Точность на синтетической тестовой выборке: 81.1%, macro-F1: 0.821.
- neural: Нужна доработка (расходится с экспертным выводом; используйте объяснение правил). Точность на синтетической тестовой выборке: 99.0%, macro-F1: 0.988.

## Метод оценки

У каждого применимого критерия есть фиксированный вес в базе знаний. Нижняя граница = сумма весов известных положительных критериев / сумма применимых весов. Верхняя граница допускает положительные ответы по неизвестным критериям. Токеномика исключается из оценки при явном ответе, что собственного токена нет. Численные пороги учебные, независимо от балла показываются отдельные сигналы.
