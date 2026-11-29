"""Tests for app/js/fsrs.js, run through macOS JavaScript for Automation (osascript -l JavaScript).
Skipped where osascript is not available (e.g. the Linux CI runner)."""
import json
import pathlib
import shutil
import subprocess
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = (ROOT / 'app' / 'js' / 'fsrs.js').read_text(encoding='utf-8')


def run(js):
    r = subprocess.run(['osascript', '-l', 'JavaScript', '-e', SRC + '\n' + js], capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(r.stderr)
    return json.loads(r.stdout)


@unittest.skipUnless(shutil.which('osascript'), 'needs macOS osascript')
class FsrsTests(unittest.TestCase):
    def test_interval_equals_stability_at_90_percent(self):
        self.assertEqual(run('JSON.stringify([FSRS.interval(1),FSRS.interval(10),FSRS.interval(100)])'), [1, 10, 100])

    def test_new_card(self):
        good, again = run('JSON.stringify([FSRS.review(null,true,0),FSRS.review(null,false,0)])')
        self.assertAlmostEqual(good['s'], 3.7145, places=3)
        self.assertEqual(good['days'], 4)
        self.assertEqual(again['days'], 1)
        self.assertGreater(again['d'], good['d'])  # failing makes a card harder

    def test_correct_answers_grow_the_interval(self):
        days = run('''var c=null,t=0,out=[];for(var i=0;i<5;i++){c=FSRS.review(c,true,t);out.push(c.days);t+=c.days*FSRS.DAY}JSON.stringify(out)''')
        self.assertEqual(days, sorted(days))
        self.assertGreater(days[-1], 60)

    def test_wrong_answer_shrinks_stability(self):
        before, after = run('''var c=FSRS.review(null,true,0);c=FSRS.review(c,true,c.days*FSRS.DAY);
            var f=FSRS.review(c,false,c.last+c.days*FSRS.DAY);JSON.stringify([c.s,f.s])''')
        self.assertLess(after, before)

    def test_recall_probability_falls_with_time(self):
        r = run('var c={s:10,d:5,last:0};JSON.stringify([FSRS.retrievability(c,0),FSRS.retrievability(c,10*FSRS.DAY),FSRS.retrievability(c,40*FSRS.DAY)])')
        self.assertAlmostEqual(r[0], 1.0)
        self.assertAlmostEqual(r[1], 0.9, places=2)
        self.assertLess(r[2], r[1])

    def test_old_boxes_map_to_increasing_stability(self):
        s = run('JSON.stringify([0,1,2,3,4].map(FSRS.fromBox))')
        self.assertEqual(s, sorted(s))


if __name__ == '__main__':
    unittest.main()
