"""Recheck the frozen browser exports without making network requests."""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
criteria = json.loads((ROOT.parents[1] / 'data/knowledge.json').read_text())['criteria']
results = json.loads((ROOT / 'results.json').read_text())
ranking = json.loads((ROOT / 'ranking.json').read_text())['coins']
if '--partial' not in sys.argv:
    assert {row['rank'] for row in results} == set(range(1, 51))
    assert len(results) == 50, f'Expected 50 finished checks, got {len(results)}'
assert len({row['slug'] for row in results}) == len(results)

for row in results:
    expected = ranking[row['rank'] - 1]
    assert row['symbol'].upper() == expected['symbol'].upper()
    if row.get('success') is False:
        assert row['error'], row['query']
        assert (ROOT / (row['slug'] + '.jpg')).stat().st_size > 1000
        print(f'{row["symbol"]}: recorded failure: {row["error"]}')
        continue
    assert row['lookup_status'].startswith('Готово:'), (row['query'], row['lookup_status'])
    assert not row['error'], (row['query'], row['error'])
    profile = json.loads((ROOT / (row['slug'] + '.json')).read_text())
    report = (ROOT / (row['slug'] + '.md')).read_text()
    source_id = re.search(r'https://www.coingecko.com/en/coins/([^\s;]+)', profile['description'])
    legacy_ids = {'bnb': 'binancecoin', 'xrp': 'ripple', 'usdc': 'usd-coin',
                  'canton': 'canton-network', 'avalanche': 'avalanche-2',
                  'hedera': 'hedera-hashgraph', 'cronos': 'crypto-com-chain',
                  'gram': 'the-open-network', 'quant': 'quant-network', 'ondo': 'ondo-finance'}
    assert source_id and source_id[1] in {expected['id'], legacy_ids.get(expected['id'])}, (row['query'], source_id)
    assert profile['symbol'].upper() == row['symbol'].upper(), row['query']
    assert profile['name'] == row['name'], row['query']
    assert report.startswith('# Анализ проекта: ' + profile['name'] + '\n')
    assert len(profile['facts']) == 26
    known = 0
    for key, fact in profile['facts'].items():
        assert fact['value'] is None or type(fact['value']) is bool, (row['query'], key)
        if fact['value'] is not None:
            known += 1
            assert fact['source'] and fact['evidence'], (row['query'], key)
    assert known == row['known']
    assert f'Известны {known} из 26' in row['summary'], row['query']
    active = {key: item for key, item in criteria.items()
              if not item.get('applies_if') or profile['facts'][item['applies_if']]['value'] is not False}
    total_weight = sum(item['weight'] for item in active.values())
    positive_weight = sum(item['weight'] for key, item in active.items() if profile['facts'][key]['value'] is True)
    unknown_weight = sum(item['weight'] for key, item in active.items() if profile['facts'][key]['value'] is None)
    lower = round(100 * positive_weight / total_weight)
    upper = round(100 * (positive_weight + unknown_weight) / total_weight)
    expected_score = str(lower) if lower == upper else f'{lower}–{upper}'
    assert row['score'] == expected_score, (row['query'], row['score'], expected_score)
    assert row['coverage'] == f'{round(100 * known / len(active))}%', row['query']
    assert f'**{lower}–{upper} / 100**' in report, row['query']
    assert f'**{row["coverage"]}**' in report, row['query']
    assert row['viewport']['width'] == row['viewport']['contentWidth'], row['query']
    assert (ROOT / (row['slug'] + '.jpg')).stat().st_size > 1000
    print(f'{row["symbol"]}: identity, facts, evidence, UI/report consistency, export and width OK')

passed = sum(row.get('success') is not False for row in results)
print(f'Validated evidence for {len(results)}/50 assets: {passed} successful final results, {len(results) - passed} failed final results.')
