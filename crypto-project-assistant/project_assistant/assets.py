"""Точное распознавание названий и тикеров по локальному справочнику."""

import json
import re
import unicodedata

from .knowledge import ROOT


def normalize_alias(value):
    value = unicodedata.normalize('NFKC', value).casefold().replace('ё', 'е')
    return ' '.join(value.strip().removeprefix('$').split())


def load_aliases():
    entries = json.loads((ROOT / 'data/asset_aliases.json').read_text(encoding='utf-8'))
    aliases = {}
    for entry in entries:
        for value in [entry['name'], entry['symbol'], *entry['aliases']]:
            alias = normalize_alias(value)
            if not alias:
                raise ValueError('Пустой алиас в справочнике монет')
            if alias in aliases and aliases[alias] != entry:
                raise ValueError(f'Алиас «{value}» указан для разных монет')
            aliases[alias] = entry
    return aliases


def founder_attributed(text, project):
    """Require a grammatical link between a named founder and this asset.

    Mentioning both the asset and somebody else's co-founder in one sentence
    does not establish a founding role. Unrecognised wording stays unconfirmed.
    """
    names = {project['name'], project['symbol']}
    for entry in load_aliases().values():
        if entry['symbol'].casefold() == project['symbol'].casefold():
            names.update([entry['name'], entry['symbol'], *entry['aliases']])
    asset = r'(?<!\w)(?:' + '|'.join(re.escape(name) for name in sorted(names, key=len, reverse=True) if name) + r')(?!\w)'
    person = r'[A-Z][a-z]+(?:[-\x27][A-Z]?[a-z]+)?(?:\s+[A-Z][a-z]+(?:[-\x27][A-Z]?[a-z]+)?){1,3}'
    role = r'(?:co[- ]?)?(?:founder|creator)'
    patterns = [
        asset + r"(?:['’]s)?\s+" + role + r'[, :]+(?-i:' + person + ')',
        r'(?-i:' + person + r')[, ]+\s*' + role + r'\s+(?:of|at)\s+' + asset,
        asset + r'\s+(?:(?:was|is)\s+)?(?:co[- ]?)?founded\s+by\s+(?-i:' + person + ')',
        # Inverted subject: "Co-founded by Illia Polosukhin, ... NEAR has ...".
        r'(?:^|[«.!?]\s*)(?:co[- ]?)?founded by\s+(?-i:' + person + r').{0,250},\s*' + asset + r'\s+(?:has|is|was)\b',
    ]
    return any(re.search(pattern, ' '.join(text.split()), re.I) for pattern in patterns)


def resolve_identity(name, symbol, description, aliases):
    by_name = aliases.get(normalize_alias(name))
    by_symbol = aliases.get(normalize_alias(symbol))
    if by_name and symbol and by_symbol != by_name:
        raise ValueError(f'Название «{name}» соответствует {by_name["symbol"]}, '
                         f'но указан другой тикер «{symbol}». Уточните монету.')
    asset = by_name or by_symbol
    if not asset and not name and not symbol:
        asset = aliases.get(normalize_alias(description))
    if asset:
        name = asset['name'] if not name or by_name else name
        symbol = asset['symbol']
    return name or 'Проект без названия', symbol
