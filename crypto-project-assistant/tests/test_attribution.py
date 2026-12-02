import json
import unittest

from project_assistant.assets import founder_attributed
from project_assistant.knowledge import load_knowledge
from project_assistant.open_research import OpenResearch, apply_quotes, scoped_observations


class FounderAttributionTests(unittest.TestCase):
    # Reduced from real saved top-50 quotes; the named company matters more than
    # the website on which a quote appeared.
    unrelated = [
        ('XRP', 'XRP', 'Mike Belshe, Co-founder & CEO of BitGo, added: Ripple has momentum with XRP.'),
        ('Stellar', 'XLM', 'Pavel Matveev, Co-Founder of Wirex, announced an integration with Stellar.'),
        ('Uniswap', 'UNI', 'David Pinger, CEO & Co-Founder, Warden Labs. Warden unlocked scale with the Uniswap API.'),
        ('Avalanche', 'AVAX', 'How to Find Your Co-Founder. By Avalanche. A guide for new developers.'),
        ('Figure Heloc', 'FIGR_HELOC', 'A letter from Mike Cagney, Figure’s co-founder & executive chairman.'),
        ('USD1', 'USD1', 'USD1 proposal: Early Supporter & Founder/Team/Partner Token Unlock.'),
    ]

    def profile(self, name, symbol):
        return {'name': name, 'symbol': symbol, 'facts': {key: {'value': None} for key in load_knowledge()['criteria']}}

    def test_explicit_person_to_project_relationship_is_required(self):
        for name, symbol, text in self.unrelated:
            with self.subTest(symbol=symbol):
                self.assertFalse(founder_attributed(text, self.profile(name, symbol)))
        for name, symbol, text in [
            ('Ethereum', 'ETH', 'Even Ethereum co-founder Vitalik Buterin made personal donations.'),
            ('Aave', 'AAVE', 'Stani Kulechov, co-founder of Aave, is an investor in another project.'),
            ('Sui', 'SUI', 'Mysten Co-Founder and Sui creator, Evan Cheng, will attend.'),
            ('NEAR Protocol', 'NEAR', 'Co-founded by Illia Polosukhin, an AI pioneer, NEAR has been architected for agents.'),
            ('Nova', 'NOVA', 'Nova was founded by Jane Doe and is an example project.'),
        ]:
            with self.subTest(symbol=symbol):
                self.assertTrue(founder_attributed(text, self.profile(name, symbol)))

    def test_all_three_research_paths_reject_unrelated_and_generic_founder_quotes(self):
        research = OpenResearch(load_knowledge()['criteria'])
        for name, symbol, text in self.unrelated:
            with self.subTest(symbol=symbol):
                profile = self.profile(name, symbol)
                doc = {'url': 'https://example.org/team', 'text': text, 'primary': True,
                       'targeted_criteria': ['team_identified']}
                self.assertNotIn('team_identified', scoped_observations(profile, doc))
                research.documented_facts(profile, [doc])
                self.assertIsNone(profile['facts']['team_identified']['value'])
                sources = [{'source_id': '0', 'url': doc['url'], 'passages': text}]
                response = json.dumps({'facts': [{'id': 'team_identified', 'value': True, 'source_id': '0', 'quote': text}]})
                self.assertEqual(apply_quotes(profile, response, sources), 0)
                self.assertIsNone(profile['facts']['team_identified']['value'])

    def test_all_research_paths_keep_an_explicit_attribution(self):
        profile = self.profile('Aave', 'AAVE')
        text = 'Stani Kulechov, co-founder of Aave, advised on another project without compensation.'
        doc = {'url': 'https://example.org/team', 'text': text, 'primary': True,
               'targeted_criteria': ['team_identified']}
        self.assertTrue(scoped_observations(profile, doc)['team_identified']['value'])
        OpenResearch(load_knowledge()['criteria']).documented_facts(profile, [doc])
        self.assertTrue(profile['facts']['team_identified']['value'])
        profile['facts']['team_identified']['value'] = None
        sources = [{'source_id': '0', 'url': doc['url'], 'passages': text}]
        response = json.dumps({'facts': [{'id': 'team_identified', 'value': True, 'source_id': '0', 'quote': text}]})
        self.assertEqual(apply_quotes(profile, response, sources), 1)


if __name__ == '__main__':
    unittest.main()
