# Анализ проекта: Zcash

Дата анализа (UTC): 2026-11-03T20:21:49.288237+00:00

«Zcash»: нужно уточнить проект. Выявлено вопросов для доработки: 1. Известны 14 из 26 применимых критериев. Первый вопрос: Сверены ли сеть, контракт или нативный актив с первичным источником?

Проработанность анализа: **48–97 / 100**. Полнота сведений: **54%**.

Анализ основан на сведениях профиля и учебных правилах. Загрузка данных не подтверждает их достоверность независимой проверкой. Балл отражает проработанность анализа; он не оценивает доходность и не предсказывает цену токена.

## Идентификация проекта

Тип: layer1. Тикер: ZEC.
Сеть: Zcash. Контракт / нативный актив: Нативный актив; адрес контракта не применяется.

## Описание

> Автоматический профиль CoinGecko: https://www.coingecko.com/en/coins/zcash
> Рыночное обновление: 2026-11-03T20:19:52+00:00
> Официальный сайт по данным агрегатора: https://z.cash/
> 
> Описание источника (требует проверки):
> Zcash is a privacy-focused cryptocurrency that uses trustless zero-knowledge proofs to enable fully encrypted transactions while maintaining blockchain transparency and security. It was the first cryptocurrency to implement zero-knowledge encryption for private peer-to-peer payments, addressing the fundamental privacy gap in traditional cryptocurrencies that expose transaction details publicly. 
> 
> With a fixed supply of 21 million ZEC and a halving schedule similar to Bitcoin, Zcash allows users to prove transactions are valid without revealing sensitive information like wallet balances, transaction amounts, or participant identities, making it suitable for everyday payments, long-term savings, and cross-border money transfers where financial confidentiality matters.
> 
> The protocol operates on its own blockchain currently using Proof-of-Work consensus, though it's evolving toward Proof-of-Stake through the planned "Crosslink" upgrade to enhance security, scalability, and energy efficiency. Zcash employs trustless zero-knowledge proofs (Halo) within its Orchard shielded pool to verify transactions without revealing sender, receiver, or amount information. 
> 
> Users can choose between transparent public transactions and shielded private transactions through Unified Addresses, which work with both types. The network is faster and cheaper than Bitcoin, with new blocks mined every 75 seconds and transaction fees typically just a fraction of a cent. Privacy adoption has surged in 2025, with over 30% of total ZEC supply now held in fully shielded pools.
> 
> Zcash was created by a group of scientists in 2013 who initially proposed Zerocoin as a privacy extension to Bitcoin before building a standalone protocol. The ecosystem operates with a self-funded development model where block rewards support independent teams through the Zcash Community Grants Committee and a new Coinholder-Controlled Fund.
> 
> 
> Исследование без API-ключей: рассмотрены все 26 критериев.
> Прочитано источников: 13; локальных выписок с проверенными цитатами: 1.
> Дата получения страницы не означает, что все сведения на ней актуальны. Машинная выписка требует смысловой проверки.
> https://api.github.com/repos/zcash/zcash · получено 2026-11-03T20:20:55.990937+00:00
> https://github.com/zcash/zcash/blob/master/README.md · получено 2026-11-03T20:20:56.589436+00:00
> https://github.com/zcash/zcash/releases/tag/v6.20.0 · получено 2026-11-03T20:20:57.116929+00:00
> https://api.github.com/repos/zcash/zcash/git/trees/master?recursive=1 · получено 2026-11-03T20:20:58.179323+00:00
> https://api.exchange.coinbase.com/products/ZEC-USD/book?level=2 · получено 2026-11-03T20:20:57.043654+00:00
> https://api.llama.fi/v2/chains · получено 2026-11-03T20:20:55.557788+00:00
> https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=privacy&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false · получено 2026-11-03T20:20:55.891301+00:00
> https://www.coincarp.com/currencies/zcash/richlist/ · получено 2026-11-03T20:20:56.842388+00:00
> https://tokenomist.ai/zcash · получено 2026-11-03T20:20:57.936162+00:00
> https://zips.z.cash/protocol/protocol.pdf · получено 2026-11-03T20:20:56.815142+00:00
> https://raw.githubusercontent.com/zcash/zcash/master/SECURITY.md · получено 2026-11-03T20:21:16.330928+00:00
> https://raw.githubusercontent.com/zcash/zcash/master/src/secp256k1/SECURITY.md · получено 2026-11-03T20:21:16.862343+00:00
> https://raw.githubusercontent.com/zcash/zcash/master/doc/book/src/user/security-warnings.md · получено 2026-11-03T20:21:17.390711+00:00
> Не удалось прочитать: https://z.cash/ · Не удалось прочитать публичный источник по HTTP(S).
> Не удалось прочитать: https://zecblock.com/ · Источник недоступен: HTTP 429.
> Не удалось прочитать: https://z.cash/sitemap.xml · Карта сайта: Не удалось прочитать публичный источник по HTTP(S).
> Не удалось прочитать: https://zips.z.cash/sitemap.xml · Карта сайта: Источник недоступен: HTTP 404.
> Не удалось прочитать: https://z.cash/support/security/ · Не удалось прочитать публичный источник по HTTP(S).
> 
> Данные загружены автоматически. Агрегатор не заменяет независимую проверку проекта.
> Биржевой объём не подтверждает реальных пользователей, глубину рынка, аудит или безопасность.
> FDV рассчитывается по max supply, когда оно известно, иначе по total supply. Unlock не подставляется без датированного источника.
> CoinGecko Treasuries: CoinGecko Treasuries: недостаточно атрибутированных держателей.
> Datawallet Treasuries: Источник недоступен: HTTP 404.
> Целевой поиск по 13 пробелам: найдено документов 3, ссылок в индексах 0.
> Локальная Qwen: принято 1 выписок с дословными цитатами.

## Рекомендации

1. Опишите пользователя и сравните решение с аналогами по одинаковым критериям.
2. Сверены ли сеть, контракт или нативный актив с первичным источником?
3. Есть ли реальные пользователи, помимо участников раздач?
4. Есть ли отчёт аудита, его дата, область проверки и исправления?

## Числа и токеномика

Валюта: USD. Дата снимка: 2026-11-03. Источник: https://www.coingecko.com/en/coins/zcash; last\_updated=2026-11-03T20:19:52+00:00; vesting: https://tokenomist.ai/zcash.

- Капитализация USD: 2.0526649e+10
- FDV USD: 2.532432e+10
- Капитализация по формуле USD: 2.052659e+10
- FDV по формуле USD: 2.532432e+10
- FDV / капитализация: 1.2337289
- Доля обращения %: 81.054852
- Unlock / обращение %: 0
- Объём 24ч / капитализация %: 4.0919753

База FDV: max supply. Дата unlock: не указана.
Учебные пороги: FDV/капитализация ≥3; обращение <25% базы FDV; будущий unlock ≥10% обращения.


## Вывод и объяснения

### Проблема или конкуренты не разобраны (R09)

Опишите пользователя и сравните решение с аналогами по одинаковым критериям.

```text
Проблема или конкуренты не разобраны: ДА [R09]
  Описана решаемая проблема: НЕТ [исходное утверждение]
```


## Вопросы для уточнения

- Сверены ли сеть, контракт или нативный актив с первичным источником?
- Есть ли реальные пользователи, помимо участников раздач?
- Есть ли отчёт аудита, его дата, область проверки и исправления?
- Для чего токен нужен в продукте: оплата, залог, управление?
- Как использование продукта связано со спросом на токен?
- Кто может менять контракты, выпускать токены или останавливать работу?
- Кто может выпускать новые токены и как меняется предложение?
- Что именно получает держатель: права, выплаты или только голосование?
- Какая доля у крупных держателей и что за этими адресами?
- Откуда доходы, что получает протокол и что достаётся держателю?
- Кто отвечает за проект и какие результаты команды проверены?
- Какие инциденты были и как команда их объяснила и исправила?

## Введённые утверждения и основания

| Критерий | Значение | Основание | Источник | Дата |
|---|---|---|---|---|
| Есть работающий продукт | Да | Агрегатор отслеживает положительный TVL работающей сети/версии протокола. DefiLlama: Zcash; TVL=2,989,487.73 USD. Идентификатор gecko\_id=zcash. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. Это наблюдение агрегатора, не независимый аудит работы всех функций. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Описана решаемая проблема | Нет | Автовыписка локальной Qwen. Цитата: «The specific problem was that the incomplete double-and-add loop in \`ecc::chip::mul\` kept the per-iteration base \`(x\_p, y\_p)\` constant across loop rows via \`q\_mul\_2\`, but never tied it to the real base: the coordinates». Смысл вывода проверьте по первоисточнику. | https://github.com/zcash/zcash/releases/tag/v6.20.0 | 2026-11-03 |
| Есть реальные пользователи | Неизвестно | Проверены открытые источники (13). Для критерия «Есть реальные пользователи» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «3.2.3 Nullifiers . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .18 3.3 The Block Chain . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .19 3.4 Transactions and Treestates . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .19 3.3 The Block Chain . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .19 3.4 Trans». | https://zips.z.cash/protocol/protocol.pdf | 2026-11-03 |
| Спрос подтверждён метриками | Да | DefiLlama: Zcash; TVL=2,989,487.73 USD. Идентификатор gecko\_id=zcash. Это стоимость заблокированных активов, не выручка, не число людей и не биржевая капитализация. Дата получения — дата проверки; время измерения API не указал. | https://api.llama.fi/v2/chains | 2026-11-03 |
| Экономика продукта раскрыта | Неизвестно | Проверены открытые источники (13). Для критерия «Экономика продукта раскрыта» недостаточно подтверждений. | https://www.coingecko.com/en/coins/zcash | 2026-11-03 |
| Есть сравнение с конкурентами | Да | Проведено количественное сравнение проектов одной функциональной категории по капитализации и раскрытому FDV на одну дату. Группа сравнения: Privacy; дата 2026-11-03; все денежные значения в USD. Zcash: капитализация=20526649412, FDV=25324320000.0, база=max supply. Monero: капитализация=11828167830, FDV источника=11828167830, обновление=2026-11-03T20:19:52.000Z. Chainlink: капитализация=8470549497, FDV источника=11045901837, обновление=2026-11-03T20:19:52.000Z. NEAR Protocol: капитализация=5010061732, FDV источника=5010061984, обновление=2026-11-03T20:19:52.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. Это экономическое сравнение; технологическое превосходство и одинаковый риск проектов этим не установлены. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=privacy&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Команда и её история разобраны | Неизвестно | Проверены открытые источники (13). Для критерия «Команда и её история разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «## Vulnerability Categorization The Zcash maintainers have defined the following categories for ## Vulnerability Categorization The Zcash maintainers have defined the following categories for vulnerabilities. The Zcash maintainers have defined the following categories for The Zcash maintainers have defined the following categories for vulnerabilities.». | https://raw.githubusercontent.com/zcash/zcash/master/SECURITY.md | 2026-11-03 |
| Выполнение roadmap проверено | Да | В репозитории опубликован релиз v6.20.0 от 2026-06-03T21:24:57Z. Это подтверждение поставки ПО, а не всего roadmap; архивированность репозитория: True. | https://github.com/zcash/zcash/releases/tag/v6.20.0 | 2026-11-03 |
| У проекта есть или планируется токен | Да | Источник идентифицирует собственный торгуемый актив ZEC. | https://www.coingecko.com/en/coins/zcash | 2026-11-03 |
| Роль токена описана | Неизвестно | Проверены открытые источники (13). Для критерия «Роль токена описана» недостаточно подтверждений. | https://www.coingecko.com/en/coins/zcash | 2026-11-03 |
| Связь продукта с ценностью токена разобрана | Неизвестно | Проверены открытые источники (13). Для критерия «Связь продукта с ценностью токена разобрана» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «4.15 Spend Authorization Signature (SaplingandOrchard) . . . . . . . . . . . . . . . . . . . . . . . . . . . . .61 4.16 Computingρvalues and Nullifiers . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .62 4.17 Chain Value Pool Balances . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .63 4.16 Computingρvalues and Nullifiers . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .62 4.17 Chain Value Pool Ba». | https://zips.z.cash/protocol/protocol.pdf | 2026-11-03 |
| Права держателя описаны | Неизвестно | Проверены открытые источники (13). Для критерия «Права держателя описаны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Key-private means that ciphertexts do not reveal information about which key they were encrypted to, except to a holder of the correspondingprivate key, which in this context is called thereceiving key. holder of the correspondingprivate key, which in this context is called thereceiving key.». | https://zips.z.cash/protocol/protocol.pdf | 2026-11-03 |
| Предложение токена раскрыто | Да | Предложение по агрегатору: circulating\_supply=17021518.9155448; total\_supply=17021975.1655448; max\_supply=21000000.0. Отсутствующий максимум не подставляется. Потерянные монеты отдельно не определены. | https://www.coingecko.com/en/coins/zcash | 2026-11-03 |
| Эмиссия и сжигание разобраны | Неизвестно | Проверены открытые источники (13). Для критерия «Эмиссия и сжигание разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «That is, the sum of those values for non-coinbasetransactionsin eachblock is treated as an implicit input to thetransparent transaction value poolbalance of theblock’scoinbase transaction (in addition to the implicit input created by issuance). is treated as an implicit input to thetransparent transaction value poolbalance of theblock’scoinbase transaction (in addition to the implicit input created by issuance). (in addition to the implicit input created by issuance).». | https://zips.z.cash/protocol/protocol.pdf | 2026-11-03 |
| Распределение и vesting раскрыты | Да | Tokenomist, обновление 2026-11-03T20:12:00+00:00. Распределение: «The Zcash allocation includes Zcash Co. Strategic Reserve at 0.60%, Miners Reward at 85.04%, Zcash Community Grants (ZCG) at 3.97%, Lockbox at 2.93%, Founders, Employee, Advisors at 2.88%, Zcash Foundation (ZF) at 1.99%, Electric Coin Company (ECC) at 1.76% and Investors at 0.83%.». Описание vesting: «Zcash follows a vesting schedule with allocations to the Miners Reward, Zcash Community Grants (ZCG), Lockbox, Founders, Employee, Advisors, Zcash Foundation (ZF), Electric Coin Company (ECC), Investors and Zcash Co. Strategic Reserve. Most allocations are released through a  mechanism. The full unlock schedule extends into 2044.». Это данные агрегатора; первичные договоры отдельно не проверены. | https://tokenomist.ai/zcash | 2026-11-03 |
| График разблокировок известен | Да | Tokenomist, обновление 2026-11-03T20:12:00+00:00. Статус планового vesting, цитата: «Zcash is fully unlocked.». В рамках опубликованного графика агрегатор не указывает следующего vesting-unlock. Это не прекращение эмиссии, не отсутствие заблокированного стейка и не прогноз выходов валидаторов. Частные договоры и все блокировки on-chain этим не проверены. | https://tokenomist.ai/zcash | 2026-11-03 |
| Концентрация владения разобрана | Неизвестно | Проверены открытые источники (13). Для критерия «Концентрация владения разобрана» недостаточно подтверждений. | https://www.coincarp.com/currencies/zcash/richlist/ | 2026-11-03 |
| Ликвидность исследована | Да | Coinbase ZEC-USD, время 2026-11-03T20:20:56.456400098Z: bid=1206.32 USD, ask=1206.9 USD; спред=0.0481%; глубина ±2% от средней цены: bids=4,166,549.26 USD, asks=3,419,630.90 USD. Проверена одна площадка; это изменяемые лимитные заявки, не гарантия исполнения или доступности для конкретного пользователя. | https://api.exchange.coinbase.com/products/ZEC-USD/book?level=2 | 2026-11-03 |
| Оценка сопоставлена с аналогами | Да | Группа сравнения: Privacy; дата 2026-11-03; все денежные значения в USD. Zcash: капитализация=20526649412, FDV=25324320000.0, база=max supply. Monero: капитализация=11828167830, FDV источника=11828167830, обновление=2026-11-03T20:19:52.000Z. Chainlink: капитализация=8470549497, FDV источника=11045901837, обновление=2026-11-03T20:19:52.000Z. NEAR Protocol: капитализация=5010061732, FDV источника=5010061984, обновление=2026-11-03T20:19:52.000Z. Сопоставлены размеры в одной категории; технологии и бизнес-модели могут различаться. Это не оценка справедливой цены. База FDV источника может отличаться от max supply. | https://api.coingecko.com/api/v3/coins/markets?vs\_currency=usd&category=privacy&order=market\_cap\_desc&per\_page=5&page=1&sparkline=false | 2026-11-03 |
| Код доступен для изучения | Да | Проверен публичный репозиторий zcash/zcash; лицензия: NOASSERTION; архивирован: True. Соответствие кода развёрнутой версии не установлено. | https://api.github.com/repos/zcash/zcash | 2026-11-03 |
| Аудит доступен для изучения | Неизвестно | Проверены открытые источники (13). Для критерия «Аудит доступен для изучения» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «Security Warnings ================= Security Audit ================= Security Audit ================= Security Audit -------------- Security Audit -------------- Zcash has been subjected to a formal third-party security review.». | https://raw.githubusercontent.com/zcash/zcash/master/doc/book/src/user/security-warnings.md | 2026-11-03 |
| Права администраторов разобраны | Неизвестно | Проверены открытые источники (13). Для критерия «Права администраторов разобраны» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «This specification defines theZcashconsensus protocol at launch, and after each of the upgrades This specification defines theZcashconsensus protocol at launch, and after each of the upgrades codenamedOverwinter,  Sapling,Blossom,Heartwood,Canopy,  NU5,  NU6,  NU6.1,  NU6.2, and  NU6.3. 5.8Groth16zk-SNARK Parameters . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .125 5.9 Randomness Beacon . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .». | https://zips.z.cash/protocol/protocol.pdf | 2026-11-03 |
| История инцидентов проверена | Неизвестно | Проверены открытые источники (13). Для критерия «История инцидентов проверена» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «\`\`\` For all other vulnerabilities, please use the GitHub "Report a Vulnerability" feature, available at https://github.com/zcash/zcash/security/advisories. For all other vulnerabilities, please use the GitHub "Report a Vulnerability" feature, available at https://github.com/zcash/zcash/security/advisories. ## Vulnerability Categorization ## Vulnerability Categorization The Zcash maintainers have defined the following categories for». | https://raw.githubusercontent.com/zcash/zcash/master/SECURITY.md | 2026-11-03 |
| Сеть и актив однозначно определены | Неизвестно | Проверены открытые источники (13). Для критерия «Сеть и актив однозначно определены» недостаточно подтверждений. Связанный фрагмент, который ещё не доказывает ответ: «It attempted to address the problem of mining It attempted to address the problem of mining centralization by use of theEquihashmemory-hardproof-of-workalgorithm. 3.10 Block Subsidy, Funding Streams, and Founders’ Reward . . . . . . . . . . . . . . . . . . . . . . . . . . .24 3.11 Coinbase Transactions . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .24 3.12 Mainnet and Testnet . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .». | https://zips.z.cash/protocol/protocol.pdf | 2026-11-03 |
| Источники актуальны | Да | Дата получения: 2026-11-03T20:20:55.388891+00:00. Свежесть рыночного снимка проверена отдельно от даты получения. | https://www.coingecko.com/en/coins/zcash | 2026-11-03 |
| Числа имеют даты и источники | Да | Рыночный снимок источника: 2026-11-03T20:19:52+00:00. | https://www.coingecko.com/en/coins/zcash | 2026-11-03 |

## Обученные модели

Синтетические примеры с метками экспертных правил. Точность показывает воспроизведение этих правил, а не качество реальных монет. Решение и объяснение задаёт экспертная система.

- bayes: Нужны уточнения (совпадает с экспертным выводом). Точность на синтетической тестовой выборке: 81.1%, macro-F1: 0.821.
- neural: Нужны уточнения (совпадает с экспертным выводом). Точность на синтетической тестовой выборке: 99.0%, macro-F1: 0.988.

## Метод оценки

У каждого применимого критерия есть фиксированный вес в базе знаний. Нижняя граница = сумма весов известных положительных критериев / сумма применимых весов. Верхняя граница допускает положительные ответы по неизвестным критериям. Токеномика исключается из оценки при явном ответе, что собственного токена нет. Численные пороги учебные, независимо от балла показываются отдельные сигналы.
