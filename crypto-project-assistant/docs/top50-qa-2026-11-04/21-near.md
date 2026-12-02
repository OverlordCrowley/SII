# Анализ проекта: NEAR Protocol

Дата анализа (UTC): 2026-11-03T20:45:44.927377+00:00

«NEAR Protocol»: нужно уточнить проект. По известным фактам проблемные правила не сработали. Известны 21 из 26 применимых критериев. Первый вопрос: Есть ли отчёт аудита, его дата, область проверки и исправления?

Проработанность анализа: **81–100 / 100**. Полнота сведений: **81%**.

Анализ основан на сведениях профиля и учебных правилах. Загрузка данных не подтверждает их достоверность независимой проверкой. Балл отражает проработанность анализа; он не оценивает доходность и не предсказывает цену токена.

## Идентификация проекта

Тип: layer1. Тикер: NEAR.
Сеть: NEAR Protocol. Контракт / нативный актив: Нативный актив; адрес контракта не применяется.

## Описание

> Автоматический профиль CoinGecko: https://www.coingecko.com/en/coins/near
> Рыночное обновление: 2026-11-03T20:44:47+00:00
> Официальный сайт по данным агрегатора: https://near.org/
> 
> Описание источника (требует проверки):
> NEAR Protocol is the blockchain for AI. A high-performance, AI-native platform built to power the next generation of decentralized applications and intelligent agents. It provides the infrastructure AI needs to transact, operate, and interact across Web2 and Web3. NEAR combines three core elements: User-Owned AI, which ensures agents act in users’ best interests; Intents and Chain Abstraction, which eliminate blockchain complexity for seamless, goal-driven transactions across chains; and a sharded blockchain architecture that delivers the scalability, speed, and low-cost execution needed for real-world AI and Web3 use. This integrated stack makes NEAR the foundation for building secure, user-owned, AI-native applications at internet scale.
> 
> 
> Исследование без API-ключей: рассмотрены все 26 критериев.
> Прочитано источников: 34; локальных выписок с проверенными цитатами: 0.
> Дата получения страницы не означает, что все сведения на ней актуальны. Машинная выписка требует смысловой проверки.
> https://github.com/near/nearcore · получено 2026-11-03T20:45:25.817901+00:00
> https://api.exchange.coinbase.com/products/NEAR-USD/book?level=2 · получено 2026-11-03T20:45:24.504368+00:00
> https://api.llama.fi/v2/chains · получено 2026-11-03T20:45:22.982133+00:00
> https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=privacy&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false · получено 2026-11-03T20:45:23.406294+00:00
> https://tokenomist.ai/near · получено 2026-11-03T20:45:24.645756+00:00
> https://near.org/ · получено 2026-11-03T20:45:24.372109+00:00
> https://docs.near.org/ · получено 2026-11-03T20:45:25.086056+00:00
> https://near.org/blog/evolving-near-tokenomics · получено 2026-11-03T20:45:25.354008+00:00
> https://near.org/blog/what-is-near-protocol · получено 2026-11-03T20:45:25.242193+00:00
> https://near.org/intents · получено 2026-11-03T20:45:25.075178+00:00
> https://docs.near.org/primitives/what-is · получено 2026-11-03T20:45:25.967926+00:00
> https://docs.near.org/smart-contracts/what-is · получено 2026-11-03T20:45:25.981668+00:00
> https://docs.near.org/web3-apps/what-is · получено 2026-11-03T20:45:25.994870+00:00
> https://docs.near.org/api/rpc/introduction · получено 2026-11-03T20:45:26.022179+00:00
> https://docs.near.org/smart-contracts/tutorials/advanced/near-drop · получено 2026-11-03T20:45:26.966899+00:00
> https://docs.near.org/protocol/transactions/meta-tx.md · получено 2026-11-03T20:45:30.150763+00:00
> https://near.org/roadmap-history · получено 2026-11-03T20:45:30.018431+00:00
> https://www.near.org/blog/near-token-supply-and-distribution · получено 2026-11-03T20:45:30.066899+00:00
> https://www.near.org/blog/near-foundation-launches-smart-contract-audit-program · получено 2026-11-03T20:45:30.032580+00:00
> https://www.near.org/blog/category/Governance · получено 2026-11-03T20:45:30.027192+00:00
> https://www.near.org/blog/near-sharding-rollout-and-aurora-ido-postmortems · получено 2026-11-03T20:45:30.038096+00:00
> https://www.near.org/blog/near-protocol-economics · получено 2026-11-03T20:45:31.616884+00:00
> https://www.near.org/roadmap-history · получено 2026-11-03T20:45:31.028263+00:00
> https://www.near.org/blog/supporting-community-proposals-to-upgrade-near-tokenomics-halving-inflation-and-introducing-rewards-to-support-small-validators-and-venear-holders · получено 2026-11-03T20:45:31.158482+00:00
> https://www.near.org/blog/ndc-v1-governance-elections-faq · получено 2026-11-03T20:45:31.193997+00:00
> https://www.near.org/blog/post-mortem-near-discord-security-incident · получено 2026-11-03T20:45:31.045606+00:00
> https://docs.near.org/protocol/transactions/gas.md · получено 2026-11-03T20:45:32.374030+00:00
> https://docs.near.org/integrations/nodes.md · получено 2026-11-03T20:45:32.512394+00:00
> https://www.near.org/blog/ecosystem-update-on-decentralizing-governance · получено 2026-11-03T20:45:32.501632+00:00
> https://github.com/near/nearcore/security · получено 2026-11-03T20:45:32.849948+00:00
> https://revenue.near.org/ · получено 2026-11-03T20:45:36.495906+00:00
> https://docs.near.org/smart-contracts/release/upgrade · получено 2026-11-03T20:45:33.788351+00:00
> https://www.near.org/blog/nearcon-23-day-three-governance-and-multi-chain-in-the-spotlight · получено 2026-11-03T20:45:34.098079+00:00
> https://docs.near.org/web3-apps/what-is.md · получено 2026-11-03T20:45:33.818969+00:00
> Не удалось прочитать: https://near.org/papers/the-official-near-white-paper/ · Источник недоступен: HTTP 404.
> Не удалось прочитать: https://nearblocks.io/ · Источник недоступен: HTTP 403.
> 
> Данные загружены автоматически. Агрегатор не заменяет независимую проверку проекта.
> Биржевой объём не подтверждает реальных пользователей, глубину рынка, аудит или безопасность.
> FDV рассчитывается по max supply, когда оно известно, иначе по total supply. Unlock не подставляется без датированного источника.
> GitHub API недоступен: доступность кода проверена через публичную страницу репозитория.
> CoinCarp: Источник недоступен: HTTP 404.
> CoinGecko Treasuries: Источник недоступен: HTTP 429.
> Datawallet Treasuries: Источник недоступен: HTTP 404.
> Целевой поиск по 6 пробелам: найдено документов 19, ссылок в индексах 1339.
> Локальная Qwen: принято 0 выписок с дословными цитатами.

## Рекомендации

1. Есть ли отчёт аудита, его дата, область проверки и исправления?
2. Кто может менять контракты, выпускать токены или останавливать работу?
3. Какие обещанные этапы уже выполнены и где это видно?

## Числа и токеномика

Валюта: USD. Дата снимка: 2026-11-03. Источник: https://www.coingecko.com/en/coins/near; last\_updated=2026-11-03T20:44:47+00:00; vesting: https://tokenomist.ai/near.

- Капитализация USD: 5.0372612e+09
- FDV USD: 5.0332003e+09
- Капитализация по формуле USD: 5.0332003e+09
- FDV по формуле USD: 5.0332003e+09
- FDV / капитализация: 0.99919383
- Доля обращения %: 99.999999
- Unlock / обращение %: 0
- Объём 24ч / капитализация %: 10.117642

База FDV: total supply. Дата unlock: не указана.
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

- Есть ли отчёт аудита, его дата, область проверки и исправления?
- Кто может менять контракты, выпускать токены или останавливать работу?
- Какие обещанные этапы уже выполнены и где это видно?
- Какая доля у крупных держателей и что за этими адресами?
- Какие инциденты были и как команда их объяснила и исправила?

## Введённые утверждения и основания

| Критерий | Значение | Основание | Источник | Дата |
|---|---|---|---|---|
| Есть работающий продукт | Да | Агрегатор отслеживает положительный TVL работающей сети/версии протокола. DefiLlama: Near; TVL=179,325,233.35 USD. Идентификатор gecko\_id=near. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. Это наблюдение агрегатора, не независимый аудит работы всех функций. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Описана решаемая проблема | Да | Явное описание в документе проекта. Цитата: «One of the components of NEAR is the NEAR Protocol, an infrastructure for server-less applications and smart contracts powered by a blockchain.». Сведения источника требуют проверки. | https://github.com/near/nearcore | 2026-11-03 |
| Есть реальные пользователи | Да | Явное описание в документе проекта. Цитата: «Learn more Zodl Zodl wallet integrated NEAR Intents for seamless cross-chain swaps from BTC, USDC, and Solana into shielded ZEC.». Сведения источника требуют проверки. | https://near.org/ | 2026-11-03 |
| Спрос подтверждён метриками | Да | DefiLlama: Near; TVL=179,325,233.35 USD. Идентификатор gecko\_id=near. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Экономика продукта раскрыта | Да | Явное описание в документе проекта. Цитата: «Therefore, we burn the \`SEND\` fee again.». Сведения источника требуют проверки. | https://docs.near.org/protocol/transactions/meta-tx.md | 2026-11-03 |
| Есть сравнение с конкурентами | Да | Проведено количественное сравнение проектов одной функциональной категории по капитализации и раскрытому FDV на одну дату. Группа сравнения: Privacy; дата 2026-11-03; все денежные значения в USD. NEAR Protocol: капитализация=5037261186, FDV=5033200312.32, база=total supply. Zcash: капитализация=20689032711, FDV источника=20689773384, обновление=2026-11-03T20:44:47.000Z. Monero: капитализация=11881674438, FDV источника=11881674438, обновление=2026-11-03T20:44:47.000Z. Chainlink: капитализация=8482085197, FDV источника=11060944805, обновление=2026-11-03T20:44:47.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. Это экономическое сравнение; технологическое превосходство и одинаковый риск проектов этим не установлены. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=privacy&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Команда и её история разобраны | Да | Явное описание в документе проекта. Цитата: «Co-founded by Illia Polosukhin, an AI pioneer who introduced the Transformer architecture powering every major AI breakthrough today, NEAR has been architected from day one to be the foundation for a secure agent economy.». Сведения источника требуют проверки. | https://near.org/ | 2026-11-03 |
| Выполнение roadmap проверено | Неизвестно | Проверены открытые источники (34). Для критерия «Выполнение roadmap проверено» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «# Nodes & RPC \> Node configuration, archival history, health checks, and network upgrades for exchange integrations. \> Node configuration, archival history, health checks, and network upgrades for exchange integrations. Normal upgrades preserve the chain’s genesis and history. A \[regular RPC node\](https://near-nodes.io/rpc) keeps approximately 36 hours of history - 5 epochs of the NEAR blockchain, meanwhile, archival RPC nodes preserve older blocks, and account states for queries at earlier bloc». | https://docs.near.org/integrations/nodes.md | 2026-11-03 |
| У проекта есть или планируется токен | Да | Источник идентифицирует собственный торгуемый актив NEAR. | https://www.coingecko.com/en/coins/near | 2026-11-03 |
| Роль токена описана | Да | Явное описание в документе проекта. Цитата: «Explore NEAR tokenomics NEAR House of Stake: decentralized, AI-augmented governance House of Stake, NEAR’s stake-based governance system, is live on mainnet, coordinating protocol upgrades, economic parameters, and treasury decisions through onchain ratification.». Сведения источника требуют проверки. | https://near.org/ | 2026-11-03 |
| Связь продукта с ценностью токена разобрана | Да | Явное описание в документе проекта. Цитата: «Explore NEAR tokenomics NEAR House of Stake: decentralized, AI-augmented governance House of Stake, NEAR’s stake-based governance system, is live on mainnet, coordinating protocol upgrades, economic parameters, and treasury decisions through onchain ratification.». Сведения источника требуют проверки. | https://near.org/ | 2026-11-03 |
| Права держателя описаны | Да | Явное описание в документе проекта. Цитата: «These tools include ad hoc buybacks of $NEAR, staking or locking of acquired tokens as part of a buyback and earn strategy, and other supply-management approaches.». Сведения источника требуют проверки. | https://near.org/blog/evolving-near-tokenomics | 2026-11-03 |
| Предложение токена раскрыто | Да | Предложение по агрегатору: circulating\_supply=1310729232.0; total\_supply=1310729248.0; max\_supply=None. Источник явно сообщает max\_supply\_infinite=true: фиксированного максимума нет. Потерянные монеты отдельно не определены. | https://www.coingecko.com/en/coins/near | 2026-11-03 |
| Эмиссия и сжигание разобраны | Да | Явное описание в документе проекта. Цитата: «February 24, 2026 TL;DR NEAR is now primed to capture value from growth and adoption: fully unlocked supply, halved inflation, live onchain governance, 5+ years on mainnet with 100% uptime, real product revenue.». Сведения источника требуют проверки. | https://near.org/blog/evolving-near-tokenomics | 2026-11-03 |
| Распределение и vesting раскрыты | Да | Tokenomist, обновление 2026-11-03T20:27:00+00:00. Распределение: «The NEAR Protocol allocation includes Small and Large Backers at 14.38%, Community Grants at 10.45%, Core Contributors at 8.51%, Community Sale at 7.29%, Early Ecosystem at 7.11%, Operation Grants at 6.93%, Foundation Endowment at 6.08% and Epoch Rewards at 39.26%.». Описание vesting: «NEAR Protocol follows a vesting schedule with allocations to the Epoch Rewards, Small and Large Backers, Community Grants, Core Contributors, Community Sale, Early Ecosystem, Operation Grants and Foundation Endowment. Most allocations are released through a cliff mechanism. The full unlock schedule extends infinitely as the token has infinite supply.». Это данные агрегатора; первичные договоры отдельно не проверены. | https://tokenomist.ai/near | 2026-11-03 |
| График разблокировок известен | Да | Tokenomist, обновление 2026-11-03T20:27:00+00:00. Статус планового vesting, цитата: «NEAR Protocol is fully unlocked.». В рамках опубликованного графика агрегатор не указывает следующего vesting-unlock. Это не прекращение эмиссии, не отсутствие заблокированного стейка и не прогноз выходов валидаторов. Частные договоры и все блокировки on-chain этим не проверены. | https://tokenomist.ai/near | 2026-11-03 |
| Концентрация владения разобрана | Неизвестно | Проверены открытые источники (34). Для критерия «Концентрация владения разобрана» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «NEAR Token Supply and Distribution NEAR Token Supply and Distribution Skip to main content NEAR Token Supply and Distribution Skip to main content NEAR Token Supply and Distribution Skip to main content NEAR Token Supply and Distribution». | https://www.near.org/blog/near-token-supply-and-distribution | 2026-11-03 |
| Ликвидность исследована | Да | Coinbase NEAR-USD, время 2026-11-03T20:45:23.820165451Z: bid=3.8431 USD, ask=3.844 USD; спред=0.0234%; глубина ±2% от средней цены: bids=1,686,014.32 USD, asks=1,624,973.80 USD. Проверена одна площадка; это изменяемые лимитные заявки, не гарантия исполнения или доступности для конкретного пользователя. | https://api.exchange.coinbase.com/products/NEAR-USD/book?level=2 | 2026-11-03 |
| Оценка сопоставлена с аналогами | Да | Группа сравнения: Privacy; дата 2026-11-03; все денежные значения в USD. NEAR Protocol: капитализация=5037261186, FDV=5033200312.32, база=total supply. Zcash: капитализация=20689032711, FDV источника=20689773384, обновление=2026-11-03T20:44:47.000Z. Monero: капитализация=11881674438, FDV источника=11881674438, обновление=2026-11-03T20:44:47.000Z. Chainlink: капитализация=8482085197, FDV источника=11060944805, обновление=2026-11-03T20:44:47.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=privacy&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Код доступен для изучения | Да | Без авторизации прочитана публичная страница репозитория near/nearcore со ссылками на исходники, например https://github.com/near/nearcore/tree/master/core. GitHub API недоступен; лицензия, даты релизов и соответствие кода развёрнутой версии этой проверкой не установлены. | https://github.com/near/nearcore | 2026-11-03 |
| Аудит доступен для изучения | Неизвестно | Проверены открытые источники (34). Для критерия «Аудит доступен для изучения» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Many new projects request smart contract audits, necessitating an expansion of the number of auditors the Foundation has on retainer. Smart Contract Audits Program features NEAR Foundation’s Smart Contract Audit Program comes with two main features—a new auditor ingest form and an audit request form. NEAR Foundation’s Smart Contract Audit Program comes with two main features—a new auditor ingest form and an audit request form. “The features are an important step in growing an ecosystem of truste». | https://www.near.org/blog/near-foundation-launches-smart-contract-audit-program | 2026-11-03 |
| Права администраторов разобраны | Неизвестно | Проверены открытые источники (34). Для критерия «Права администраторов разобраны» недостаточно подтверждений. | https://www.near.org/blog/ecosystem-update-on-decentralizing-governance | 2026-11-03 |
| История инцидентов проверена | Неизвестно | Проверены открытые источники (34). Для критерия «История инцидентов проверена» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «The following postmortems on the NEAR sharding rollout and Aurora IDO summarize the incidents. Incident 2 - November 16th (19:00 UTC - 19:30 UTC) Near Inc Services down due to global cloud provider outage Incident 2 - November 16th (19:00 UTC - 19:30 UTC) Near Inc Services down due to global cloud provider outage All Near Inc services stopped working to some extent for a short period of time including RPC, Indexers, Explorer, and Wallet. NEAR Sharding Rollout and Aurora IDO Postmortems». | https://www.near.org/blog/near-sharding-rollout-and-aurora-ido-postmortems | 2026-11-03 |
| Сеть и актив однозначно определены | Да | Явное описание в документе проекта. Цитата: «Besides the native NEAR token, users can issue their own fungible tokens or use those that are already present in the ecosystem.». Сведения источника требуют проверки. | https://docs.near.org/primitives/what-is | 2026-11-03 |
| Источники актуальны | Да | Дата получения: 2026-11-03T20:45:22.891464+00:00. Свежесть рыночного снимка проверена отдельно от даты получения. | https://www.coingecko.com/en/coins/near | 2026-11-03 |
| Числа имеют даты и источники | Да | Рыночный снимок источника: 2026-11-03T20:44:47+00:00. | https://www.coingecko.com/en/coins/near | 2026-11-03 |

## Обученные модели

Синтетические примеры с метками экспертных правил. Точность показывает воспроизведение этих правил, а не качество реальных монет. Решение и объяснение задаёт экспертная система.

- bayes: Критичные сведения (расходится с экспертным выводом; используйте объяснение правил). Точность на синтетической тестовой выборке: 81.1%, macro-F1: 0.821.
- neural: Нужны уточнения (совпадает с экспертным выводом). Точность на синтетической тестовой выборке: 99.0%, macro-F1: 0.988.

## Метод оценки

У каждого применимого критерия есть фиксированный вес в базе знаний. Нижняя граница = сумма весов известных положительных критериев / сумма применимых весов. Верхняя граница допускает положительные ответы по неизвестным критериям. Токеномика исключается из оценки при явном ответе, что собственного токена нет. Численные пороги учебные, независимо от балла показываются отдельные сигналы.
