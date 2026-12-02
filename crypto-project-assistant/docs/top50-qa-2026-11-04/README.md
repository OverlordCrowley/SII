# Проверка на топ-50 монетах — 4 ноября 2026

**Итог: 50 успешных конечных результатов из 50 активов.** Поиск, анализ и экспорт JSON/Markdown прошли для всей выборки. В итог входят 10 сохранённых браузерных сценариев предыдущего прогона и 40 новых. Проверка структуры доказательств и пересчёт баллов выполнены заново по всем 50 выгрузкам.

## Выборка и метод

Использован снимок [топ-50 CoinGecko по капитализации](https://www.coingecko.com/), включая стейблкоины и токенизированные активы. [ranking.json](ranking.json) фиксирует порядок, названия, тикеры, адреса и капитализацию на момент выбора; состав не менялся в ходе проверки.

Новый браузерный прогон: **01:32–02:23, Asia/Almaty**. Все 40 новых активов проверены через существующую форму приложения: введено название, нажата кнопка поиска, просмотрен результат, отдельно скачаны профиль и отчёт. Ответы HTTP не подменялись. Запросы выполнялись последовательно с обычной локальной Qwen.

Первая десятка взята из [проверки топ-10](../top10-qa-2026-11-04/README.md) того же дня. Релевантные серверные файлы и база знаний совпали по хешам; после того прогона менялось только отображение подписи «из 100». [environment.json](environment.json) содержит исходный коммит, хеши и сведения о повторном использовании. Весь набор не выдаётся за 50 заново выполненных сетевых запросов.

## Обнаруженные ограничения

- При быстрых последовательных запусках CoinGecko вернул **HTTP 429**: дважды для Monero и один раз для USDS. Это ошибки получения данных, которые интерфейс показал пользователю. Все три попытки сохранены в [attempts.json](attempts.json), включая снимки ошибок.
- После перехода к интервалу около минуты между запусками оставшийся прогон завершился без новых ошибок поиска. USDS прошёл при повторе, Monero — при заключительной третьей попытке. Новых браузерных попыток было **43 для 40 активов**. Это наблюдение одного прогона, не гарантия лимита сервиса.
- Полное заполнение 26/26 получено только для **BTC, ETH, LINK и AAVE**. У остальных 46 результаты частичные; медиана — **14/26**. Минимум — **7/26 у BUIDL и PUMP**.
- Недоступные официальные страницы, HTTP 403/404/429, JavaScript и недостаток подходящих цитат ограничивают автосбор. Большое число прочитанных страниц само по себе не подтверждает критерий.

Функциональный успех означает правильный актив, завершённый разбор и рабочие выгрузки. Он не означает, что все сведения об активе подтверждены. Балл относится к проработанности исследования, а не к надёжности или доходности монеты.

## Результаты

| № | Актив | Известно | Полнота | Балл | Источники | Прогон | Материалы |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Bitcoin (BTC) | 26/26 | 100% | 100 | 10 | предыдущий | [JSON](01-bitcoin.json), [MD](01-bitcoin.md), [экран](01-bitcoin.jpg) |
| 2 | Ethereum (ETH) | 26/26 | 100% | 100 | 31 | предыдущий | [JSON](02-ethereum.json), [MD](02-ethereum.md), [экран](02-ethereum.jpg) |
| 3 | Tether (USDT) | 8/26 | 31% | 25–100 | 3 | предыдущий | [JSON](03-tether.json), [MD](03-tether.md), [экран](03-tether.jpg) |
| 4 | BNB (BNB) | 14/26 | 54% | 52–100 | 6 | предыдущий | [JSON](04-bnb.json), [MD](04-bnb.md), [экран](04-bnb.jpg) |
| 5 | XRP (XRP) | 18/26 | 69% | 68–100 | 47 | предыдущий | [JSON](05-xrp.json), [MD](05-xrp.md), [экран](05-xrp.jpg) |
| 6 | USDC (USDC) | 10/26 | 38% | 32–100 | 12 | предыдущий | [JSON](06-usdc.json), [MD](06-usdc.md), [экран](06-usdc.jpg) |
| 7 | Solana (SOL) | 16/26 | 62% | 60–100 | 25 | предыдущий | [JSON](07-solana.json), [MD](07-solana.md), [экран](07-solana.jpg) |
| 8 | TRON (TRX) | 17/26 | 65% | 62–100 | 48 | предыдущий | [JSON](08-tron.json), [MD](08-tron.md), [экран](08-tron.jpg) |
| 9 | Figure Heloc (FIGR_HELOC) | 8/26 | 31% | 24–100 | 37 | предыдущий | [JSON](09-figure-heloc.json), [MD](09-figure-heloc.md), [экран](09-figure-heloc.jpg) |
| 10 | Zcash (ZEC) | 14/26 | 54% | 48–97 | 13 | предыдущий | [JSON](10-zcash.json), [MD](10-zcash.md), [экран](10-zcash.jpg) |
| 11 | Hyperliquid (HYPE) | 17/26 | 65% | 64–100 | 28 | новый | [JSON](11-hyperliquid.json), [MD](11-hyperliquid.md), [экран](11-hyperliquid.jpg) |
| 12 | Monero (XMR) | 13/26 | 50% | 48–100 | 38 | новый | [JSON](12-monero.json), [MD](12-monero.md), [экран](12-monero.jpg) |
| 13 | Dogecoin (DOGE) | 13/26 | 50% | 44–100 | 26 | новый | [JSON](13-dogecoin.json), [MD](13-dogecoin.md), [экран](13-dogecoin.jpg) |
| 14 | USDS (USDS) | 12/26 | 46% | 42–100 | 37 | новый | [JSON](14-usds.json), [MD](14-usds.md), [экран](14-usds.jpg) |
| 15 | WhiteBIT Coin (WBT) | 10/26 | 38% | 35–100 | 5 | новый | [JSON](15-whitebit.json), [MD](15-whitebit.md), [экран](15-whitebit.jpg) |
| 16 | LEO Token (LEO) | 9/26 | 35% | 30–100 | 38 | новый | [JSON](16-leo-token.json), [MD](16-leo-token.md), [экран](16-leo-token.jpg) |
| 17 | Chainlink (LINK) | 26/26 | 100% | 100 | 48 | новый | [JSON](17-chainlink.json), [MD](17-chainlink.md), [экран](17-chainlink.jpg) |
| 18 | Cardano (ADA) | 20/26 | 77% | 75–100 | 48 | новый | [JSON](18-cardano.json), [MD](18-cardano.md), [экран](18-cardano.jpg) |
| 19 | Stellar (XLM) | 17/26 | 65% | 62–100 | 46 | новый | [JSON](19-stellar.json), [MD](19-stellar.md), [экран](19-stellar.jpg) |
| 20 | Bitcoin Cash (BCH) | 14/26 | 54% | 50–100 | 13 | новый | [JSON](20-bitcoin-cash.json), [MD](20-bitcoin-cash.md), [экран](20-bitcoin-cash.jpg) |
| 21 | NEAR Protocol (NEAR) | 21/26 | 81% | 81–100 | 34 | новый | [JSON](21-near.json), [MD](21-near.md), [экран](21-near.jpg) |
| 22 | Ethena USDe (USDE) | 14/26 | 54% | 52–100 | 44 | новый | [JSON](22-ethena-usde.json), [MD](22-ethena-usde.md), [экран](22-ethena-usde.jpg) |
| 23 | Dai (DAI) | 8/26 | 31% | 25–100 | 4 | новый | [JSON](23-dai.json), [MD](23-dai.md), [экран](23-dai.jpg) |
| 24 | Rain (RAIN) | 9/26 | 35% | 31–100 | 5 | новый | [JSON](24-rain.json), [MD](24-rain.md), [экран](24-rain.jpg) |
| 25 | Uniswap (UNI) | 24/26 | 92% | 93–100 | 26 | новый | [JSON](25-uniswap.json), [MD](25-uniswap.md), [экран](25-uniswap.jpg) |
| 26 | Litecoin (LTC) | 16/26 | 62% | 58–100 | 19 | новый | [JSON](26-litecoin.json), [MD](26-litecoin.md), [экран](26-litecoin.jpg) |
| 27 | Canton (CC) | 20/26 | 77% | 80–100 | 42 | новый | [JSON](27-canton.json), [MD](27-canton.md), [экран](27-canton.jpg) |
| 28 | Avalanche (AVAX) | 13/26 | 50% | 50–100 | 33 | новый | [JSON](28-avalanche.json), [MD](28-avalanche.md), [экран](28-avalanche.jpg) |
| 29 | USD1 (USD1) | 15/26 | 58% | 53–100 | 41 | новый | [JSON](29-usd1-wlfi.json), [MD](29-usd1-wlfi.md), [экран](29-usd1-wlfi.jpg) |
| 30 | Sui (SUI) | 21/26 | 81% | 80–100 | 42 | новый | [JSON](30-sui.json), [MD](30-sui.md), [экран](30-sui.jpg) |
| 31 | Gram (prev. Toncoin) (GRAM) | 16/26 | 62% | 58–100 | 40 | новый | [JSON](31-gram.json), [MD](31-gram.md), [экран](31-gram.jpg) |
| 32 | Tether Gold (XAUT) | 8/26 | 31% | 25–100 | 4 | новый | [JSON](32-tether-gold.json), [MD](32-tether-gold.md), [экран](32-tether-gold.jpg) |
| 33 | Hedera (HBAR) | 8/26 | 31% | 27–100 | 2 | новый | [JSON](33-hedera.json), [MD](33-hedera.md), [экран](33-hedera.jpg) |
| 34 | Global Dollar (USDG) | 11/26 | 42% | 35–100 | 47 | новый | [JSON](34-global-dollar.json), [MD](34-global-dollar.md), [экран](34-global-dollar.jpg) |
| 35 | Quant (QNT) | 8/26 | 31% | 25–100 | 4 | новый | [JSON](35-quant.json), [MD](35-quant.md), [экран](35-quant.jpg) |
| 36 | Shiba Inu (SHIB) | 13/26 | 50% | 47–100 | 27 | новый | [JSON](36-shiba-inu.json), [MD](36-shiba-inu.md), [экран](36-shiba-inu.jpg) |
| 37 | PayPal USD (PYUSD) | 8/26 | 31% | 25–100 | 41 | новый | [JSON](37-paypal-usd.json), [MD](37-paypal-usd.md), [экран](37-paypal-usd.jpg) |
| 38 | Bittensor (TAO) | 20/26 | 77% | 76–100 | 41 | новый | [JSON](38-bittensor.json), [MD](38-bittensor.md), [экран](38-bittensor.jpg) |
| 39 | Ripple USD (RLUSD) | 12/26 | 46% | 40–100 | 45 | новый | [JSON](39-ripple-usd.json), [MD](39-ripple-usd.md), [экран](39-ripple-usd.jpg) |
| 40 | Cronos (CRO) | 19/26 | 73% | 71–100 | 33 | новый | [JSON](40-cronos.json), [MD](40-cronos.md), [экран](40-cronos.jpg) |
| 41 | Ondo US Dollar Yield (USDY) | 14/26 | 54% | 52–100 | 45 | новый | [JSON](41-ondo-us-dollar-yield.json), [MD](41-ondo-us-dollar-yield.md), [экран](41-ondo-us-dollar-yield.jpg) |
| 42 | Ethena (ENA) | 17/26 | 65% | 65–100 | 35 | новый | [JSON](42-ethena.json), [MD](42-ethena.md), [экран](42-ethena.jpg) |
| 43 | OKB (OKB) | 12/26 | 46% | 44–100 | 6 | новый | [JSON](43-okb.json), [MD](43-okb.md), [экран](43-okb.jpg) |
| 44 | Circle USYC (USYC) | 9/26 | 35% | 28–100 | 27 | новый | [JSON](44-hashnote-usyc.json), [MD](44-hashnote-usyc.md), [экран](44-hashnote-usyc.jpg) |
| 45 | Pepe (PEPE) | 12/26 | 46% | 38–96 | 7 | новый | [JSON](45-pepe.json), [MD](45-pepe.md), [экран](45-pepe.jpg) |
| 46 | BlackRock USD Institutional Digital Liquidity Fund (BUIDL) | 7/26 | 27% | 20–100 | 37 | новый | [JSON](46-blackrock-usd-institutional-digital-liquidity-fund.json), [MD](46-blackrock-usd-institutional-digital-liquidity-fund.md), [экран](46-blackrock-usd-institutional-digital-liquidity-fund.jpg) |
| 47 | MemeCore (M) | 11/26 | 42% | 41–100 | 27 | новый | [JSON](47-memecore.json), [MD](47-memecore.md), [экран](47-memecore.jpg) |
| 48 | Aave (AAVE) | 26/26 | 100% | 100 | 40 | новый | [JSON](48-aave.json), [MD](48-aave.md), [экран](48-aave.jpg) |
| 49 | Pump.fun (PUMP) | 7/26 | 27% | 21–100 | 2 | новый | [JSON](49-pump-fun.json), [MD](49-pump-fun.md), [экран](49-pump-fun.jpg) |
| 50 | Ondo (ONDO) | 16/26 | 62% | 57–100 | 48 | новый | [JSON](50-ondo.json), [MD](50-ondo.md), [экран](50-ondo.jpg) |

## Сверка

- Названия, тикеры и идентификаторы CoinGecko сопоставлены с зафиксированным рейтингом. Для старых идентификаторов учтены подтверждённые перенаправления: [verified-redirects.json](verified-redirects.json).
- Для каждой из 50 выгрузок проверены 26 полей фактов, допустимые значения `true` / `false` / `null`, наличие основания и источника у известных ответов.
- Диапазоны баллов независимо пересчитаны из весов базы знаний и сохранённых фактов; полнота сверена с числом известных критериев. Экран, JSON и Markdown согласованы.
- Для каждого результата проверены сохранение обоих файлов, заголовок отчёта и отсутствие горизонтального выезда при ширине окна 542 px.
- В [журнале браузера](console.json) нет ошибок и предупреждений JavaScript.
- Сервер этого прогона остановился с кодом 0, без исключений: [shutdown.txt](shutdown.txt). Предупреждение финализации HTTP-ответа из прогона топ-10 в этот раз не воспроизвелось; исправление его причины не заявляется.
- Наличие цитаты и источника проверено структурно; независимый смысловой аудит каждой цитаты в эту проверку не входит.

```sh
cd crypto-project-assistant
python3 docs/top50-qa-2026-11-04/verify_exports.py
```

Результат: **50 successful final results, 0 failed final results**. Сохранён полный [вывод проверки](verification.txt). Отрицательные первоначальные попытки не удалены из журнала.

[results.json](results.json) содержит последние результаты по 50 активам; [attempts.json](attempts.json) — все 43 попытки нового прогона; [summary.json](summary.json) — сводные числа. `elapsed_s` — время до фиксации наблюдаемого результата, включая ожидание проверки состояния, а не точная задержка API.

## Заключительный результат Monero

![Monero после повторной попытки](12-monero.jpg)
