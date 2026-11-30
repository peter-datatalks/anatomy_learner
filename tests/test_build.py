"""Tests for the content checks in tools/build.py.  Run:  python3 -m unittest discover tests"""
import copy
import json
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'tools'))
import build  # noqa: E402

REAL = {p.name: json.loads(p.read_text(encoding='utf-8')) for p in (ROOT / 'content').glob('*.json')}


def run_with(mutate):
    data = copy.deepcopy(REAL)
    mutate(data)
    original = build.load
    build.load = lambda name: data[name]
    try:
        errors, *_ = build.validate()
    finally:
        build.load = original
    return errors


class ContentChecks(unittest.TestCase):
    def test_real_content_passes(self):
        self.assertEqual(run_with(lambda d: None), [])

    def test_missing_swedish_fails(self):
        def m(d):
            d['structures.json']['structures'][0]['fields']['origin']['sv'] = ''
        errors = run_with(m)
        self.assertTrue(any('missing its Swedish text' in e for e in errors), errors)

    def test_missing_hungarian_in_question_fails(self):
        def m(d):
            del d['questions.json']['questions'][0]['explanation']['hu']
        self.assertTrue(any('Hungarian' in e for e in run_with(m)))

    def test_broken_question_link_fails(self):
        def m(d):
            d['questions.json']['questions'][0]['link']['item'] = 'm.does-not-exist'
        self.assertTrue(any('does not exist' in e for e in run_with(m)))

    def test_wrong_option_needs_explanation(self):
        def m(d):
            q = next(q for q in d['questions.json']['questions'] if q['type'] == 'mc')
            wrong = 1 if q['answer'] == 0 else 0
            q['options'][wrong]['whyWrong'] = None
        self.assertTrue(any('whyWrong' in e for e in run_with(m)))

    def test_reviewed_needs_reviewer_and_date(self):
        def m(d):
            d['terms.json']['terms'][0]['review'] = {'status': 'reviewed', 'by': None, 'date': None}
        self.assertTrue(any('review.by' in e for e in run_with(m)))

    def test_segment_with_unknown_reflex_fails(self):
        def m(d):
            d['segments.json']['segments'][4]['reflexes'] = ['rx.does-not-exist']
        self.assertTrue(any('reflex "rx.does-not-exist"' in e for e in run_with(m)), run_with(m))

    def test_segment_needs_swedish_key_point(self):
        def m(d):
            d['segments.json']['segments'][0]['sensory']['point']['sv'] = ''
        self.assertTrue(any('segments/' in e and 'Swedish' in e for e in run_with(m)))

    def test_lesion_with_unknown_model_fails(self):
        def m(d):
            d['lesions.json']['lesions'][0]['model'] = 'nonsense'
        self.assertTrue(any('unknown model' in e for e in run_with(m)))

    def test_lesion_level_must_be_a_root(self):
        def m(d):
            next(z for z in d['lesions.json']['lesions'] if z.get('levels'))['levels'].append('X9')
        self.assertTrue(any('"X9" is not a root' in e for e in run_with(m)))

    def test_gait_phases_must_not_leave_gaps(self):
        def m(d):
            d['gait.json']['phases'][3]['start'] += 2
        self.assertTrue(any('without gaps' in e for e in run_with(m)))

    def _first_posture_finding(self, d):
        return d['posture.json']['checklists'][0]['views'][0]['items'][0]['findings'][0]

    def test_posture_finding_needs_known_figure_parameter(self):
        def m(d):
            self._first_posture_finding(d)['fig'] = 'headSpin'
        self.assertTrue(any('unknown figure parameter "headSpin"' in e for e in run_with(m)))

    def test_posture_muscle_must_exist(self):
        def m(d):
            self._first_posture_finding(d)['weak'].append('m.nonexistens')
        self.assertTrue(any('muscle "m.nonexistens" does not exist' in e for e in run_with(m)))

    def test_posture_pattern_must_use_existing_findings(self):
        def m(d):
            d['posture.json']['patterns'][0]['any'].append('no-such-finding')
        self.assertTrue(any('finding "no-such-finding" does not exist' in e for e in run_with(m)))

    def test_case_decision_needs_exactly_one_correct(self):
        def m(d):
            q = next(s['question'] for s in d['cases.json']['cases'][0]['steps'] if s.get('question'))
            for o in q['options']:
                o['correct'] = True
        self.assertTrue(any('exactly one correct' in e for e in run_with(m)))

    def test_case_text_rejects_scripts(self):
        def m(d):
            d['cases.json']['cases'][0]['steps'][0]['text']['hu'] += '<script>x</script>'
        self.assertTrue(any('tags not allowed' in e for e in run_with(m)))

    def test_case_unknown_measure_fails(self):
        def m(d):
            d['cases.json']['cases'][0]['measures'].append('nope')
        self.assertTrue(any('unknown outcome measure' in e for e in run_with(m)))

    def test_duplicate_ids_fail(self):
        def m(d):
            t = d['terms.json']['terms']
            t[1]['id'] = t[0]['id']
        self.assertTrue(any('duplicate id' in e for e in run_with(m)))

    def test_semester_credits_must_add_up(self):
        def m(d):
            d['ki-programme.json']['courses'][0]['credits'] += 1
        self.assertTrue(any('semester 1' in e for e in run_with(m)))

    def test_3d_licence_must_be_allowed(self):
        def m(d):
            d['anatomy3d.json']['models'][0]['source']['license'] = 'all rights reserved'
        self.assertTrue(any('not on the allowed list' in e for e in run_with(m)))

    def test_3d_mapping_must_point_at_structures(self):
        def m(d):
            d['anatomy3d.json']['models'][0]['muscles']['m.not-a-muscle'] = ['right something']
        self.assertTrue(any('"m.not-a-muscle" is not a structure' in e for e in run_with(m)))


if __name__ == '__main__':
    unittest.main()
