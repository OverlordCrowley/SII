# Анализ проекта: Solana

Дата анализа (UTC): 2026-11-03T20:18:15.111218+00:00

«Solana»: нужно уточнить проект. По известным фактам проблемные правила не сработали. Известны 16 из 26 применимых критериев. Первый вопрос: Сверены ли сеть, контракт или нативный актив с первичным источником?

Проработанность анализа: **60–100 / 100**. Полнота сведений: **62%**.

Анализ основан на сведениях профиля и учебных правилах. Загрузка данных не подтверждает их достоверность независимой проверкой. Балл отражает проработанность анализа; он не оценивает доходность и не предсказывает цену токена.

## Идентификация проекта

Тип: layer1. Тикер: SOL.
Сеть: Solana. Контракт / нативный актив: Нативный актив; адрес контракта не применяется.

## Описание

> Автоматический профиль CoinGecko: https://www.coingecko.com/en/coins/solana
> Рыночное обновление: 2026-11-03T20:15:53+00:00
> Официальный сайт по данным агрегатора: https://solana.com/
> 
> Описание источника (требует проверки):
> Solana is a high-performance Layer 1 blockchain designed for mass adoption by providing a fast, secure, and low-cost environment for decentralized applications. It distinguishes itself by scaling globally without the use of complex sharding or multiple layers, instead maintaining a single, unified ledger to avoid liquidity fragmentation. This architecture allows it to process thousands of transactions per second with sub-second finality, often at a cost of less than a penny per transaction.
> 
> The network operates on a unique hybrid model that combines Proof of Stake with an innovation called Proof of History, which functions as a decentralized clock to timestamp transactions. This system reduces the need for constant node communication, allowing the Sealevel engine to run non-conflicting smart contracts in parallel across multiple CPU cores. Further efficiency is gained through the Gulf Stream protocol, which reduces confirmation times by forwarding transactions to validators before the current block is finished.
> 
> Founded in 2017 by Anatoly Yakovenko, Solana is now supported by the Switzerland-based Solana Foundation and significant institutional investors like Andreessen Horowitz and Polychain Capital. The platform’s native token, SOL, serves as the primary currency for paying transaction fees, participating in network governance, and securing the system through staking. 
> 
> Solana has also seen significant institutional adoption ranging from spot Solana ETFs to major partnerships including Visa's 2025 launch of USDC settlement on the network and the tokenization of public equity by firms like Galaxy Digital.
> 
> 
> Исследование без API-ключей: рассмотрены все 26 критериев.
> Прочитано источников: 25; локальных выписок с проверенными цитатами: 0.
> Дата получения страницы не означает, что все сведения на ней актуальны. Машинная выписка требует смысловой проверки.
> https://api.github.com/repos/solana-labs/solana · получено 2026-11-03T20:17:49.593155+00:00
> https://github.com/solana-labs/solana/blob/master/README.md · получено 2026-11-03T20:17:50.130602+00:00
> https://github.com/solana-labs/solana/releases/tag/v1.18.26 · получено 2026-11-03T20:17:50.796993+00:00
> https://api.github.com/repos/solana-labs/solana/git/trees/master?recursive=1 · получено 2026-11-03T20:17:51.806139+00:00
> https://api.exchange.coinbase.com/products/SOL-USD/book?level=2 · получено 2026-11-03T20:17:49.657056+00:00
> https://api.llama.fi/v2/chains · получено 2026-11-03T20:17:49.099744+00:00
> https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=layer-1&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false · получено 2026-11-03T20:17:49.363536+00:00
> https://www.coincarp.com/currencies/solana/richlist/ · получено 2026-11-03T20:17:49.429166+00:00
> https://api.coingecko.com/api/v3/companies/public\_treasury/solana · получено 2026-11-03T20:17:49.806735+00:00
> https://tokenomist.ai/solana · получено 2026-11-03T20:17:50.680477+00:00
> https://github.com/anza-xyz/security-audits · получено 2026-11-03T20:17:52.995607+00:00
> https://raw.githubusercontent.com/solana-foundation/solana-improvement-documents/main/proposals/0001-simd-process.md · получено 2026-11-03T20:17:52.343464+00:00
> https://github.com/anza-xyz/security-audits/activity · получено 2026-11-03T20:17:55.107261+00:00
> https://github.com/solana-foundation/solana-improvement-documents/discussions/categories/ideas · получено 2026-11-03T20:17:54.000786+00:00
> https://raw.githubusercontent.com/anza-xyz/security-audits/master/spl/OtterSecZkTokenSdkAudit-2023-11-04.pdf · получено 2026-11-03T20:17:53.923385+00:00
> https://raw.githubusercontent.com/anza-xyz/security-audits/master/spl/CertoraPAtaFV-2026-10-14.pdf · получено 2026-11-03T20:17:54.404821+00:00
> https://raw.githubusercontent.com/anza-xyz/security-audits/master/spl/CertoraPTokenFV-2026-05-11.pdf · получено 2026-11-03T20:17:54.092414+00:00
> https://github.com/login?return\_to=https%3A%2F%2Fgithub.com%2Fanza-xyz%2Fsecurity-audits%2Factivity · получено 2026-11-03T20:17:56.031459+00:00
> https://github.com/solana-foundation/solana-improvement-documents · получено 2026-11-03T20:17:56.429875+00:00
> https://raw.githubusercontent.com/anza-xyz/security-audits/master/agave/Agave\_v4.3\_Neodyme\_Audit.pdf · получено 2026-11-03T20:17:56.010094+00:00
> https://raw.githubusercontent.com/anza-xyz/security-audits/master/agave/Agave\_v4.2\_Neodyme\_Audit.pdf · получено 2026-11-03T20:17:55.947547+00:00
> https://github.com/solana-foundation/solana-improvement-documents/activity · получено 2026-11-03T20:17:58.248227+00:00
> https://github.com/solana-foundation/solana-improvement-documents/wiki · получено 2026-11-03T20:17:57.501798+00:00
> https://raw.githubusercontent.com/anza-xyz/security-audits/master/agave/Agave\_v4.3\_Ottersec\_Audit.pdf · получено 2026-11-03T20:17:57.883136+00:00
> https://raw.githubusercontent.com/anza-xyz/security-audits/master/agave/Agave\_v4.2\_Ottersec\_Audit.pdf · получено 2026-11-03T20:17:57.839310+00:00
> Не удалось прочитать: https://solana.com/ · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://solana.com/solana-whitepaper.pdf · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://solscan.io/ · Источник недоступен: HTTP 403.
> Не удалось прочитать: https://solana.com/sitemap.xml · Карта сайта: Источник недоступен: HTTP 429.
> Не удалось прочитать: https://solana.com/solutions/institutional-payments · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://solana.com/news/ai-solana-anatoly-yakovenko · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://governance.solana.com/ · Страница не содержит достаточно открытого текста (возможно, нужен JavaScript).
> Не удалось прочитать: https://solana.com/news/02-06-24-solana-mainnet-beta-outage-report · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://solana.com/news/solana-foundation-transparency-reports · Источник недоступен: HTTP 429.
> 
> Данные загружены автоматически. Агрегатор не заменяет независимую проверку проекта.
> Биржевой объём не подтверждает реальных пользователей, глубину рынка, аудит или безопасность.
> FDV рассчитывается по max supply, когда оно известно, иначе по total supply. Unlock не подставляется без датированного источника.
> Целевой поиск по 12 пробелам: найдено документов 15, ссылок в индексах 0.
> Локальная Qwen: принято 0 выписок с дословными цитатами.

## Рекомендации

1. Сверены ли сеть, контракт или нативный актив с первичным источником?
2. Какую проблему решает проект и для кого?
3. Есть ли реальные пользователи, помимо участников раздач?

## Числа и токеномика

Валюта: USD. Дата снимка: 2026-11-03. Источник: https://www.coingecko.com/en/coins/solana; last\_updated=2026-11-03T20:15:53+00:00; vesting: https://tokenomist.ai/solana.

- Капитализация USD: 5.493322e+10
- FDV USD: 5.9280432e+10
- Капитализация по формуле USD: 5.4936047e+10
- FDV по формуле USD: 5.9280432e+10
- FDV / капитализация: 1.0791363
- Доля обращения %: 92.67147
- Unlock / обращение %: 0
- Объём 24ч / капитализация %: 3.7046688

База FDV: total supply. Дата unlock: не указана.
Учебные пороги: FDV/капитализация ≥3; обращение <25% базы FDV; будущий unlock ≥10% обращения.


## Вывод и объяснения

Недостаточно сведений для вывода. Неизвестные критерии не считаются ложными.

## Вопросы для уточнения

- Сверены ли сеть, контракт или нативный актив с первичным источником?
- Какую проблему решает проект и для кого?
- Есть ли реальные пользователи, помимо участников раздач?
- Для чего токен нужен в продукте: оплата, залог, управление?
- Как использование продукта связано со спросом на токен?
- Кто может выпускать новые токены и как меняется предложение?
- Что именно получает держатель: права, выплаты или только голосование?
- Откуда доходы, что получает протокол и что достаётся держателю?
- Кто отвечает за проект и какие результаты команды проверены?
- Какие инциденты были и как команда их объяснила и исправила?

## Введённые утверждения и основания

| Критерий | Значение | Основание | Источник | Дата |
|---|---|---|---|---|
| Есть работающий продукт | Да | Агрегатор отслеживает положительный TVL работающей сети/версии протокола. DefiLlama: Solana; TVL=5,459,279,633.73 USD. Идентификатор gecko\_id=solana. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. Это наблюдение агрегатора, не независимый аудит работы всех функций. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Описана решаемая проблема | Неизвестно | Проверены открытые источники (25). Для критерия «Описана решаемая проблема» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Certora Technology Whitepaper.». | https://raw.githubusercontent.com/anza-xyz/security-audits/master/spl/CertoraPAtaFV-2026-10-14.pdf | 2026-11-03 |
| Есть реальные пользователи | Неизвестно | Проверены открытые источники (25). Для критерия «Есть реальные пользователи» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Activity · anza-xyz/security-audits · GitHub Activity · anza-xyz/security-audits · GitHub Skip to content Activity · anza-xyz/security-audits · GitHub Skip to content You signed in with another tab or window.». | https://github.com/anza-xyz/security-audits/activity | 2026-11-03 |
| Спрос подтверждён метриками | Да | DefiLlama: Solana; TVL=5,459,279,633.73 USD. Идентификатор gecko\_id=solana. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Экономика продукта раскрыта | Неизвестно | Проверены открытые источники (25). Для критерия «Экономика продукта раскрыта» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «For transfers that involve extremely sensitive data, additional↪→ // care should be put into how the fees are calculated. data, additional↪→ // care should be put into how the fees are calculated. // care should be put into how the fees are calculated.». | https://raw.githubusercontent.com/anza-xyz/security-audits/master/spl/OtterSecZkTokenSdkAudit-2023-11-04.pdf | 2026-11-03 |
| Есть сравнение с конкурентами | Да | Проведено количественное сравнение проектов одной функциональной категории по капитализации и раскрытому FDV на одну дату. Группа сравнения: Layer 1 (L1); дата 2026-11-03; все денежные значения в USD. Solana: капитализация=54933220464, FDV=59280431979.89183, база=total supply. Bitcoin: капитализация=1559788522619, FDV источника=1559788522619, обновление=2026-11-03T20:16:45.000Z. Ethereum: капитализация=278766755930, FDV источника=278766755930, обновление=2026-11-03T20:16:45.000Z. BNB: капитализация=91625404252, FDV источника=91625404252, обновление=2026-11-03T20:16:45.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. Это экономическое сравнение; технологическое превосходство и одинаковый риск проектов этим не установлены. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=layer-1&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Команда и её история разобраны | Неизвестно | Проверены открытые источники (25). Для критерия «Команда и её история разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «GitHub - solana-foundation/solana-improvement-documents: Solana IMprovement Documents (SIMDs) describe proposed and accepted changes to the Solana protocol. · GitHub GitHub - solana-foundation/solana-improvement-documents: Solana IMprovement Documents (SIMDs) describe proposed and accepted changes to the Solana protocol. · GitHub Skip to content GitHub - solana-foundation/solana-improvement-documents: Solana IMprovement Documents (SIMDs) describe proposed and accepted changes to the Solana proto». | https://github.com/solana-foundation/solana-improvement-documents | 2026-11-03 |
| Выполнение roadmap проверено | Да | В репозитории опубликован релиз v1.18.26 от 2024-10-12T16:56:55Z. Это подтверждение поставки ПО, а не всего roadmap; архивированность репозитория: True. | https://github.com/solana-labs/solana/releases/tag/v1.18.26 | 2026-11-03 |
| У проекта есть или планируется токен | Да | Источник идентифицирует собственный торгуемый актив SOL. | https://www.coingecko.com/en/coins/solana | 2026-11-03 |
| Роль токена описана | Неизвестно | Проверены открытые источники (25). Для критерия «Роль токена описана» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Audit zk-token-sdk Presentedby: zk-token-sdk Presentedby: OtterSec contact@osec.io 01\| ExecutiveSummary Overview SolanaFoundationengagedOtterSectoperformanassessmentofthe zk-token-sdkprogram. Overview SolanaFoundationengagedOtterSectoperformanassessmentofthe zk-token-sdkprogram.». | https://raw.githubusercontent.com/anza-xyz/security-audits/master/spl/OtterSecZkTokenSdkAudit-2023-11-04.pdf | 2026-11-03 |
| Связь продукта с ценностью токена разобрана | Неизвестно | Проверены открытые источники (25). Для критерия «Связь продукта с ценностью токена разобрана» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «For transfers that involve extremely sensitive data, additional↪→ // care should be put into how the fees are calculated. data, additional↪→ // care should be put into how the fees are calculated. // care should be put into how the fees are calculated. This allows users to set any value for». | https://raw.githubusercontent.com/anza-xyz/security-audits/master/spl/OtterSecZkTokenSdkAudit-2023-11-04.pdf | 2026-11-03 |
| Права держателя описаны | Неизвестно | Проверены открытые источники (25). Для критерия «Права держателя описаны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Token Kudelski Audit (2020-09-21).pdf Stake Pool Kudelski Audit (2020-09-21).pdf Stake Pool Kudelski Audit (2020-09-21).pdf Stake Pool Kudelski Audit (2021-07-07).pdf Stake Pool Kudelski Audit (2021-07-07).pdf». | https://github.com/anza-xyz/security-audits | 2026-11-03 |
| Предложение токена раскрыто | Да | Предложение по агрегатору: circulating\_supply=590265901.3950946; total\_supply=636944579.132823; max\_supply=None. Источник явно сообщает max\_supply\_infinite=true: фиксированного максимума нет. Потерянные монеты отдельно не определены. | https://www.coingecko.com/en/coins/solana | 2026-11-03 |
| Эмиссия и сжигание разобраны | Неизвестно | Проверены открытые источники (25). Для критерия «Эмиссия и сжигание разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Solana follows a vesting schedule with allocations to the Inflation, Community, Seed Round, Founding Round, Team, Foundation, Validator Round, Grant Pool, Strategic Round and Coinlist Auction. The Solana allocation includes Grant Pool at 2.56%, Strategic Round at 1.28%, Coinlist Auction at 1.02%, Community at 21.69%, Foundation at 8.00%, Inflation at 36.03%, Seed Round at 10.04%, Founding Round at 8.12%, Team at 8.00% and Validator Round at 3.26%.». | https://tokenomist.ai/solana | 2026-11-03 |
| Распределение и vesting раскрыты | Да | Tokenomist, обновление 2026-11-03T20:15:00+00:00. Распределение: «The Solana allocation includes Grant Pool at 2.56%, Strategic Round at 1.28%, Coinlist Auction at 1.02%, Community at 21.69%, Foundation at 8.00%, Inflation at 36.03%, Seed Round at 10.04%, Founding Round at 8.12%, Team at 8.00% and Validator Round at 3.26%.». Описание vesting: «Solana follows a vesting schedule with allocations to the Inflation, Community, Seed Round, Founding Round, Team, Foundation, Validator Round, Grant Pool, Strategic Round and Coinlist Auction. Most allocations are released through a cliff mechanism. The full unlock schedule extends infinitely as the token has infinite supply.». Это данные агрегатора; первичные договоры отдельно не проверены. | https://tokenomist.ai/solana | 2026-11-03 |
| График разблокировок известен | Да | Tokenomist, обновление 2026-11-03T20:15:00+00:00. Статус планового vesting, цитата: «Solana is fully unlocked.». В рамках опубликованного графика агрегатор не указывает следующего vesting-unlock. Это не прекращение эмиссии, не отсутствие заблокированного стейка и не прогноз выходов валидаторов. Частные договоры и все блокировки on-chain этим не проверены. | https://tokenomist.ai/solana | 2026-11-03 |
| Концентрация владения разобрана | Да | CoinGecko Public Treasuries, получено 2026-11-03T20:17:49.806735+00:00: 22 именованных корпоративных держателей Solana. Forward Industries: 7550000.0 SOL (1.279% в поле percentage\_of\_total\_supply источника); DeFi Development Corp.: 2595612.0 SOL (0.44% в поле percentage\_of\_total\_supply источника); Upexi: 2173204.0 SOL (0.368% в поле percentage\_of\_total\_supply источника); Solana Company: 2064717.0 SOL (0.35% в поле percentage\_of\_total\_supply источника); Galaxy Digital Holdings Ltd: 760835.0 SOL (0.129% в поле percentage\_of\_total\_supply источника). Разобран только раскрытый корпоративный сегмент, не все крупные владельцы. Данные основаны на отчётности и заявлениях; адреса компаний API не раскрыл, поэтому им не приписываются адреса из rich list. Даты индивидуальной отчётности и единая высота цепи не указаны; получение сегодня не доказывает свежесть каждого остатка. Доли использованы в определении агрегатора; это не полная доля китов, анонимных адресов, стейкинга или бирж. Дополнительно прочитана таблица крупных адресов; её анонимные адреса не сопоставлены с компаниями. | https://api.coingecko.com/api/v3/companies/public\_treasury/solana | 2026-11-03 |
| Ликвидность исследована | Да | Coinbase SOL-USD, время 2026-11-03T20:17:49.132030634Z: bid=93.06 USD, ask=93.07 USD; спред=0.0107%; глубина ±2% от средней цены: bids=6,854,346.42 USD, asks=3,283,219.81 USD. Проверена одна площадка; это изменяемые лимитные заявки, не гарантия исполнения или доступности для конкретного пользователя. | https://api.exchange.coinbase.com/products/SOL-USD/book?level=2 | 2026-11-03 |
| Оценка сопоставлена с аналогами | Да | Группа сравнения: Layer 1 (L1); дата 2026-11-03; все денежные значения в USD. Solana: капитализация=54933220464, FDV=59280431979.89183, база=total supply. Bitcoin: капитализация=1559788522619, FDV источника=1559788522619, обновление=2026-11-03T20:16:45.000Z. Ethereum: капитализация=278766755930, FDV источника=278766755930, обновление=2026-11-03T20:16:45.000Z. BNB: капитализация=91625404252, FDV источника=91625404252, обновление=2026-11-03T20:16:45.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=layer-1&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Код доступен для изучения | Да | Проверен публичный репозиторий solana-labs/solana; лицензия: Apache-2.0; архивирован: True. Соответствие кода развёрнутой версии не установлено. | https://api.github.com/repos/solana-labs/solana | 2026-11-03 |
| Аудит доступен для изучения | Да | Прочитан PDF-аудит. Аудитор: OtterSec; год в отчёте: 2023. Область проверки, цитата: «©2023OtterAuditsLLC.AllRightsReserved. 2/23 02\| Scope Thesourcecodewasdeliveredtousinagitrepositoryat github.com/solana-labs/solana/tree/master/zk-». Проверка относится только к области и версии, указанным в этом отчёте; не подтверждает аудит всей сети или текущего кода. Статус исправлений следует сверять с разделом findings/remediation отчёта. | https://raw.githubusercontent.com/anza-xyz/security-audits/master/spl/OtterSecZkTokenSdkAudit-2023-11-04.pdf | 2026-11-03 |
| Права администраторов разобраны | Да | Действующий документ процесса (status: Living). Кто согласует изменения: «Once consensus is met by the core contributors, the proposal can either be accepted or withdrawn.». Описан процесс принятия изменений протокола; это не доказательство отсутствия административных ключей у всех программ экосистемы. Полномочия отдельного приложения следует проверять отдельно. | https://raw.githubusercontent.com/solana-foundation/solana-improvement-documents/main/proposals/0001-simd-process.md | 2026-11-03 |
| История инцидентов проверена | Неизвестно | Проверены открытые источники (25). Для критерия «История инцидентов проверена» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Security Overview ......................................................................................................................................». | https://raw.githubusercontent.com/anza-xyz/security-audits/master/spl/CertoraPTokenFV-2026-05-11.pdf | 2026-11-03 |
| Сеть и актив однозначно определены | Неизвестно | Проверены открытые источники (25). Для критерия «Сеть и актив однозначно определены» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «- A \*\*Standard\*\* Proposal describes any change that affects most or all Solana implementations, such as a change to the network protocol, consensus, proposed - A \*\*Standard\*\* Proposal describes any change that affects most or all Solana implementations, such as a change to the network protocol, consensus, proposed application standards/conventions, block or transaction validity, or any change implementations, such as a change to the network protocol, consensus, proposed implementations, such as ». | https://raw.githubusercontent.com/solana-foundation/solana-improvement-documents/main/proposals/0001-simd-process.md | 2026-11-03 |
| Источники актуальны | Да | Дата получения: 2026-11-03T20:17:49.004927+00:00. Свежесть рыночного снимка проверена отдельно от даты получения. | https://www.coingecko.com/en/coins/solana | 2026-11-03 |
| Числа имеют даты и источники | Да | Рыночный снимок источника: 2026-11-03T20:15:53+00:00. | https://www.coingecko.com/en/coins/solana | 2026-11-03 |

## Обученные модели

Синтетические примеры с метками экспертных правил. Точность показывает воспроизведение этих правил, а не качество реальных монет. Решение и объяснение задаёт экспертная система.

- bayes: Критичные сведения (расходится с экспертным выводом; используйте объяснение правил). Точность на синтетической тестовой выборке: 81.1%, macro-F1: 0.821.
- neural: Нужны уточнения (совпадает с экспертным выводом). Точность на синтетической тестовой выборке: 99.0%, macro-F1: 0.988.

## Метод оценки

У каждого применимого критерия есть фиксированный вес в базе знаний. Нижняя граница = сумма весов известных положительных критериев / сумма применимых весов. Верхняя граница допускает положительные ответы по неизвестным критериям. Токеномика исключается из оценки при явном ответе, что собственного токена нет. Численные пороги учебные, независимо от балла показываются отдельные сигналы.
