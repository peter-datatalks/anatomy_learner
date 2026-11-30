#!/usr/bin/env python3
"""Validate content/ and build the installable web app into dist/.

    python3 tools/build.py            validate + build
    python3 tools/build.py --check    validate only (no output files)
    python3 tools/build.py --serve    build, then serve dist/ on http://localhost:8000 (or $PORT)

The build fails (exit code 1) when any record is invalid. Every learning text must exist
in both Hungarian and Swedish, so the two languages can never drift apart.
"""
import hashlib
import os
import http.server
import json
import re
import pathlib
import shutil
import socketserver
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONTENT = ROOT / 'content'
APP = ROOT / 'app'
DIST = ROOT / 'dist'

VIEWS = {'tartas', 'meres', 'esetek', 'nyomatek', 'jaras', 'lezio', 'gyokterkep', 'attekintes', 'szotar', 'modulok', 'vall', 'plexus', 'agyidegek', 'ki-utvonal', 'kviz', 'statisztika'}
# every module also has a page at 'modul-<module id>'
REVIEW_STATUSES = {'draft', 'in-review', 'reviewed'}
STRUCT_FIELDS = {
    'muscle': {'required': ['origin', 'insertion', 'innervation', 'action'],
               'optional': ['location', 'bloodSupply', 'synergists', 'antagonists', 'joints', 'palpation',
                            'clinicalTests', 'clinicalRelevance']},
    'joint': {'required': ['bones', 'jointType', 'movements'],
              'optional': ['capsule', 'ligaments', 'stabilizers', 'muscles', 'innervation', 'function',
                           'examination', 'compensations', 'clinicalRelevance']},
    'nerve': {'required': ['origin', 'motor', 'sensory'],
              'optional': ['course', 'examination', 'injurySites', 'deficits']},
    # brain region (cerebrum, lobes, cerebellum, brainstem, ...)
    'brain': {'required': ['location', 'function', 'lesion'],
              'optional': ['parts', 'connections', 'bloodSupply', 'examination', 'clinicalRelevance']},
    # nerve pathway (tractus)
    'pathway': {'required': ['origin', 'course', 'termination', 'function', 'lesion'],
                'optional': ['decussation', 'examination', 'clinicalRelevance']},
    # physiology topic
    'topic': {'required': ['definition', 'mechanism', 'physiotherapyRelevance'],
              'optional': ['regulation', 'normalValues', 'clinicalRelevance', 'examination']},
    # orthopaedic / clinical condition
    'condition': {'required': ['definition', 'symptoms', 'examination', 'treatment'],
                  'optional': ['causes', 'diagnosis', 'prognosis', 'redFlags']},
    # exercise (links to the muscles it works via "targets")
    'exercise': {'required': ['startPosition', 'execution', 'purpose'],
                 'optional': ['dosage', 'progression', 'regression', 'commonErrors', 'precautions']},
    # reflex (links to its effector muscles via "targets"; drawn as a reflex arc)
    'reflex': {'required': ['receptor', 'afferent', 'center', 'efferent', 'effector', 'response'],
               'optional': ['segment', 'examination', 'grading', 'normalAge', 'lesion', 'clinicalRelevance']},
}
ID_PREFIX = {'muscle': 'm.', 'joint': 'art.', 'nerve': 'n.', 'brain': 'br.', 'pathway': 'tr.', 'topic': 'ph.',
             'condition': 'dx.', 'exercise': 'ex.', 'reflex': 'rx.'}
REFLEX_CLASSES = {'deep-tendon', 'superficial', 'pathological', 'primitive', 'postural', 'autonomic', 'brainstem', 'polysynaptic'}
# drawing parameters the posture figures in app.js understand
POSTURE_FIGS = {'headFwd', 'shoulderFwd', 'kyphosis', 'lordosis', 'flatLumbar', 'pelvisAnt', 'pelvisPost', 'hipFwd', 'kneeHyper',
                'kneeFlex', 'shoulderHigh', 'scapWing', 'scapAbd', 'scoliosis', 'pelvisHigh', 'heelValgus', 'heelVarus', 'headTilt',
                'valgus', 'varus', 'patSquint', 'flatFoot', 'highArch', 'halluxValgus'}
EXERCISE_TYPES = {'strengthening', 'stretching', 'mobility', 'motor-control', 'functional', 'pediatric'}
CN_FIELDS = ['nuclei', 'brainstemOrigin', 'skullExit', 'function', 'innervates', 'examination', 'lesion']
MODALITIES = {'sensory', 'motor', 'motor+parasympathetic', 'mixed'}
ALLOWED_LICENSES = {'CC0 1.0', 'public domain', 'CC BY 4.0', 'CC BY-SA 4.0', 'MIT'}
LESION_MODELS = {'cortex-arm', 'cortex-leg', 'capsule', 'wallenberg', 'medial-medulla', 'hemisection', 'complete',
                 'anterior', 'posterior', 'central', 'root', 'cauda'}
CASE_TAGS = {'p', 'b', 'i', 'em', 'strong', 'ul', 'ol', 'li', 'br'}
ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']


class Checker:
    def __init__(self):
        self.errors = []

    def err(self, where, msg):
        self.errors.append(f'{where}: {msg}')

    def text(self, where, v, name):
        if not isinstance(v, str) or not v.strip():
            self.err(where, f'"{name}" must be a non-empty string')

    def pair(self, where, v, name):
        """A learning text: {"hu": "...", "sv": "..."}, both filled in."""
        if not isinstance(v, dict):
            self.err(where, f'"{name}" must be an object with "hu" and "sv"')
            return
        for lang in ('hu', 'sv'):
            if not isinstance(v.get(lang), str) or not v[lang].strip():
                self.err(where, f'"{name}" is missing its {"Hungarian" if lang == "hu" else "Swedish"} text ({lang})')
        extra = set(v) - {'hu', 'sv'}
        if extra:
            self.err(where, f'"{name}" has unexpected keys {sorted(extra)}')

    def name3(self, where, v):
        if not isinstance(v, dict):
            self.err(where, '"name" must be an object with "la", "hu" and "sv"')
            return
        for lang in ('la', 'hu', 'sv'):
            self.text(where, v.get(lang), f'name.{lang}')

    def review(self, where, v):
        if not isinstance(v, dict) or v.get('status') not in REVIEW_STATUSES:
            self.err(where, f'"review.status" must be one of {sorted(REVIEW_STATUSES)}')
        elif v['status'] == 'reviewed' and not (v.get('by') and v.get('date')):
            self.err(where, 'a reviewed record needs "review.by" and "review.date"')

    def unique(self, where, ids):
        seen = set()
        for i in ids:
            if i in seen:
                self.err(where, f'duplicate id "{i}"')
            seen.add(i)


def load(name):
    return json.loads((CONTENT / name).read_text(encoding='utf-8'))


def validate():
    c = Checker()
    terms = load('terms.json')['terms']
    structures = load('structures.json')['structures']
    cranial = load('cranial-nerves.json')['cranialNerves']
    questions = load('questions.json')['questions']
    ki = load('ki-programme.json')
    modules = load('modules.json')['modules']
    taxonomy = load('taxonomy.json')

    labels = taxonomy.get('fieldLabels', {})
    for t in ('brain', 'pathway', 'topic', 'condition', 'exercise', 'reflex'):
        for f in STRUCT_FIELDS[t]['required'] + STRUCT_FIELDS[t]['optional']:
            if f not in labels.get(t, {}):
                c.err('taxonomy.fieldLabels', f'missing label for {t}.{f}')
            else:
                c.pair(f'taxonomy.fieldLabels.{t}', labels[t][f], f)
    regions = taxonomy.get('regions', {})
    for k, v in regions.items():
        c.pair(f'taxonomy.regions.{k}', v, 'label')
    views = VIEWS | {'modul-' + m.get('id', '') for m in modules}
    cats = taxonomy.get('termCategories', {})
    topics = taxonomy.get('quizTopics', {})
    for k, v in cats.items():
        c.pair(f'taxonomy.termCategories.{k}', v, 'label')
    for k, v in topics.items():
        c.pair(f'taxonomy.quizTopics.{k}', v, 'label')

    c.unique('terms', [t.get('id') for t in terms])
    for t in terms:
        w = f'terms/{t.get("id")}'
        if not str(t.get('id', '')).startswith('t.'):
            c.err(w, 'id must start with "t."')
        if t.get('category') not in cats:
            c.err(w, f'unknown category "{t.get("category")}"')
        c.name3(w, t.get('name'))
        c.review(w, t.get('review'))

    struct_ids = {s.get('id') for s in structures}
    c.unique('structures', [s.get('id') for s in structures])
    module_ids = {m.get('id') for m in modules}
    for s in structures:
        w = f'structures/{s.get("id")}'
        spec = STRUCT_FIELDS.get(s.get('type'))
        if not spec:
            c.err(w, f'unknown type "{s.get("type")}"')
            continue
        c.name3(w, s.get('name'))
        if s.get('module') not in module_ids:
            c.err(w, f'unknown module "{s.get("module")}"')
        fields = s.get('fields', {})
        for f in spec['required']:
            if f not in fields:
                c.err(w, f'missing required field "{f}"')
        for f, v in fields.items():
            if f not in spec['required'] + spec['optional']:
                c.err(w, f'unknown field "{f}" for a {s["type"]}')
            c.pair(w, v, f)
        if not str(s.get('id', '')).startswith(ID_PREFIX[s['type']]):
            c.err(w, f'a {s["type"]} id must start with "{ID_PREFIX[s["type"]]}"')
        if s['type'] == 'exercise':
            if s.get('exerciseType') not in EXERCISE_TYPES:
                c.err(w, f'exerciseType must be one of {sorted(EXERCISE_TYPES)}')
            targets = s.get('targets', [])
            if not targets:
                c.err(w, 'an exercise needs "targets": the ids of the structures it works')
            for t in targets:
                if t not in struct_ids:
                    c.err(w, f'target "{t}" is not a structure')
        if s['type'] == 'reflex':
            if s.get('reflexClass') not in REFLEX_CLASSES:
                c.err(w, f'reflexClass must be one of {sorted(REFLEX_CLASSES)}')
            for t in s.get('targets', []):
                if t not in struct_ids or not t.startswith('m.'):
                    c.err(w, f'target "{t}" is not a muscle')
        if s['type'] == 'joint':
            for i, r in enumerate(s.get('rom', [])):
                c.pair(w, r.get('movement'), f'rom[{i}].movement')
                if not isinstance(r.get('degrees'), (int, float)) or not 0 < r['degrees'] <= 180:
                    c.err(w, f'rom[{i}].degrees must be between 1 and 180')
        c.review(w, s.get('review'))

    c.unique('cranial-nerves', [n.get('id') for n in cranial])
    if [n.get('number') for n in cranial] != ROMAN:
        c.err('cranial-nerves', 'must list the 12 cranial nerves in order I–XII')
    for n in cranial:
        w = f'cranial-nerves/{n.get("id")}'
        c.name3(w, n.get('name'))
        if n.get('modality') not in MODALITIES:
            c.err(w, f'modality must be one of {sorted(MODALITIES)}')
        for f in CN_FIELDS:
            c.pair(w, n.get('fields', {}).get(f), f)
        c.review(w, n.get('review'))

    cn_ids = {n['id'] for n in cranial}

    # spinal roots: ISNCSCI key sensory points, key muscles, reflexes (the root map view)
    segfile = load('segments.json')
    segments = segfile.get('segments', [])
    c.pair('segments', segfile.get('source'), 'source')
    c.unique('segments', [s.get('id') for s in segments])
    for s in segments:
        w = f'segments/{s.get("id")}'
        c.text(w, s.get('root'), 'root')
        sen = s.get('sensory') or {}
        if sen.get('view') not in ('front', 'back'):
            c.err(w, '"sensory.view" must be "front" or "back"')
        xy = sen.get('xy')
        if not (isinstance(xy, list) and len(xy) == 2 and all(isinstance(v, (int, float)) for v in xy)):
            c.err(w, '"sensory.xy" must be two numbers')
        c.pair(w, sen.get('point'), 'sensory.point')
        c.pair(w, sen.get('area'), 'sensory.area')
        if 'myotome' in s:
            c.pair(w, s['myotome'].get('text'), 'myotome.text')
            for m in s['myotome'].get('muscles', []):
                if m not in struct_ids or not m.startswith('m.'):
                    c.err(w, f'myotome muscle "{m}" does not exist')
        for x in s.get('reflexes', []):
            if x not in struct_ids or not x.startswith('rx.'):
                c.err(w, f'reflex "{x}" does not exist')
        c.review(w, s.get('review'))

    # lesion simulator presets (the deficit model itself lives in app.js, keyed by "model")
    lesions = load('lesions.json').get('lesions', [])
    seg_roots = {s.get('root') for s in segments}
    c.unique('lesions', [z.get('id') for z in lesions])
    for z in lesions:
        w = f'lesions/{z.get("id")}'
        c.name3(w, z.get('name'))
        if z.get('model') not in LESION_MODELS:
            c.err(w, f'unknown model "{z.get("model")}"')
        if z.get('group') not in ('brain', 'brainstem', 'cord', 'peripheral'):
            c.err(w, f'unknown group "{z.get("group")}"')
        for f in ('summary', 'causes'):
            c.pair(w, z.get(f), f)
        for i, n in enumerate(z.get('notes', [])):
            c.pair(w, n, f'notes[{i}]')
        for lv in z.get('levels') or []:
            if lv not in seg_roots:
                c.err(w, f'level "{lv}" is not a root in segments.json')
        for x in z.get('links', []):
            if x not in struct_ids:
                c.err(w, f'link "{x}" does not exist')
        c.review(w, z.get('review'))

    # gait cycle (Perry phases, joint-angle keyframes, muscle activity)
    gait = load('gait.json')
    c.pair('gait', gait.get('source'), 'source')
    c.review('gait', gait.get('review'))
    edge = 0
    for p in gait.get('phases', []):
        w = f'gait/{p.get("id")}'
        for lang in ('en', 'hu', 'sv'):
            c.text(w, (p.get('name') or {}).get(lang), f'name.{lang}')
        c.pair(w, p.get('goal'), 'goal')
        c.pair(w, p.get('events'), 'events')
        if p.get('start') != edge or not (isinstance(p.get('end'), (int, float)) and p['end'] > edge):
            c.err(w, 'phases must follow each other without gaps, from 0 to 100 %')
        edge = p.get('end', edge)
        for m in p.get('muscles', []):
            if m not in struct_ids or not m.startswith('m.'):
                c.err(w, f'muscle "{m}" does not exist')
    if edge != 100:
        c.err('gait', 'the last phase must end at 100 %')
    for j in ('hip', 'knee', 'ankle'):
        xs = [k[0] for k in gait.get('kinematics', {}).get(j, [])]
        if not xs or xs[0] != 0 or xs[-1] != 100 or xs != sorted(xs):
            c.err('gait', f'kinematics.{j} must run from 0 to 100 % in order')
    for m in gait.get('muscles', []):
        if m.get('id') not in struct_ids:
            c.err('gait', f'muscle "{m.get("id")}" does not exist')

    # posture and movement-analysis checklists
    posture = load('posture.json')
    c.pair('posture', posture.get('source'), 'source')
    c.review('posture', posture.get('review'))
    lists = posture.get('checklists', [])
    c.unique('posture', [x.get('id') for x in lists])
    finding_ids = []
    for cl in lists:
        w = f'posture/{cl.get("id")}'
        c.name3(w, cl.get('name'))
        c.pair(w, cl.get('intro'), 'intro')
        if cl.get('kind') not in ('posture', 'movement'):
            c.err(w, f'unknown kind "{cl.get("kind")}"')
        for v in cl.get('views', []):
            c.pair(f'{w}/{v.get("id")}', v.get('name'), 'name')
            for it in v.get('items', []):
                wi = f'{w}/{it.get("id")}'
                c.pair(wi, it.get('label'), 'label')
                c.pair(wi, it.get('look'), 'look')
                if not it.get('findings'):
                    c.err(wi, 'an item needs at least one finding')
                for f in it.get('findings', []):
                    wf = f'{wi}/{f.get("id")}'
                    finding_ids.append(f.get('id'))
                    c.pair(wf, f.get('label'), 'label')
                    c.pair(wf, f.get('meaning'), 'meaning')
                    if 'next' in f:
                        c.pair(wf, f.get('next'), 'next')
                    if 'fig' in f and f['fig'] not in POSTURE_FIGS:
                        c.err(wf, f'unknown figure parameter "{f["fig"]}"')
                    if cl.get('kind') == 'posture' and 'fig' not in f:
                        c.err(wf, 'posture findings need a figure parameter ("fig")')
                    for k in ('short', 'weak'):
                        for m in f.get(k, []):
                            if m not in struct_ids or not m.startswith('m.'):
                                c.err(wf, f'{k}: muscle "{m}" does not exist')
                    for x in f.get('links', []):
                        if x not in struct_ids:
                            c.err(wf, f'link "{x}" does not exist')
                    for x in f.get('exercises', []):
                        if x not in struct_ids or not x.startswith('ex.'):
                            c.err(wf, f'exercise "{x}" does not exist')
    c.unique('posture findings', finding_ids)
    fset = set(finding_ids)
    for pt in posture.get('patterns', []):
        w = f'posture/pattern/{pt.get("id")}'
        c.name3(w, pt.get('name'))
        c.pair(w, pt.get('text'), 'text')
        for x in pt.get('all', []) + pt.get('any', []):
            if x not in fset:
                c.err(w, f'finding "{x}" does not exist')
        if not pt.get('all') and not pt.get('min'):
            c.err(w, 'a pattern needs "all" findings or a "min" count of "any"')
        if pt.get('min', 0) > len(pt.get('any', [])):
            c.err(w, '"min" is larger than the number of "any" findings')
        for x in pt.get('links', []):
            if x not in struct_ids:
                c.err(w, f'link "{x}" does not exist')

    # outcome measures (the scoring logic is in app.js, keyed by "kind")
    msfile = load('measures.json')
    measures = msfile.get('measures', [])
    c.pair('measures', msfile.get('source'), 'source')
    c.unique('measures', [m.get('id') for m in measures])
    for m in measures:
        w = f'measures/{m.get("id")}'
        for lang in ('en', 'hu', 'sv'):
            c.text(w, (m.get('name') or {}).get(lang), f'name.{lang}')
        if m.get('kind') not in ('items', 'time', 'speed', 'distance', 'ordinal'):
            c.err(w, f'unknown kind "{m.get("kind")}"')
        c.pair(w, m.get('purpose'), 'purpose')
        c.pair(w, m.get('change'), 'change')
        for i, s in enumerate(m.get('procedure', [])):
            c.pair(w, s, f'procedure[{i}]')
        for i, s in enumerate(m.get('items', [])):
            c.pair(w, s, f'items[{i}]')
        for i, b in enumerate(m.get('bands', [])):
            c.pair(w, b.get('label'), f'bands[{i}].label')
        for g in m.get('grades', []):
            c.pair(w, g.get('d'), f'grades[{g.get("g")}]')
        for g in m.get('groups', []):
            c.pair(w, g.get('label'), 'groups.label')
            if g.get('id') not in struct_ids:
                c.err(w, f'muscle group "{g.get("id")}" does not exist')
        for x in m.get('links', []):
            if x not in struct_ids:
                c.err(w, f'link "{x}" does not exist')
        c.review(w, m.get('review'))
    measure_ids = {m.get('id') for m in measures}

    # clinical cases for the case player
    casefile = load('cases.json') if (CONTENT / 'cases.json').exists() else {'cases': []}
    cases = casefile.get('cases', [])
    c.unique('cases', [x.get('id') for x in cases])
    for x in cases:
        w = f'cases/{x.get("id")}'
        if not str(x.get('id', '')).startswith('case.'):
            c.err(w, 'case ids start with "case."')
        c.pair(w, x.get('title'), 'title')
        c.pair(w, x.get('setting'), 'setting')
        c.name3(w, x.get('diagnosis'))
        if x.get('area') not in ('neuro', 'msk', 'paed'):
            c.err(w, f'unknown area "{x.get("area")}"')
        for l in x.get('links', []):
            if l not in struct_ids:
                c.err(w, f'link "{l}" does not exist')
        for m in x.get('measures', []):
            if m not in measure_ids:
                c.err(w, f'unknown outcome measure "{m}"')
        steps = x.get('steps', [])
        if len(steps) < 3:
            c.err(w, 'a case needs at least 3 steps')
        for i, s in enumerate(steps):
            ws = f'{w}/step{i + 1}'
            if s.get('kind') not in ('history', 'exam', 'assessment', 'goals', 'plan', 'follow-up'):
                c.err(ws, f'unknown kind "{s.get("kind")}"')
            c.pair(ws, s.get('title'), 'title')
            c.pair(ws, s.get('text'), 'text')
            texts = [s.get('text'), (s.get('question') or {}).get('prompt')] + [f.get('value') for f in s.get('findings', [])]
            texts += [o.get(k) for o in (s.get('question') or {}).get('options', []) for k in ('text', 'feedback')]
            for tx in texts:
                for v in (tx or {}).values():
                    bad = set(re.findall(r'</?([a-zA-Z][a-zA-Z0-9]*)', v)) - CASE_TAGS
                    if bad:
                        c.err(ws, f'tags not allowed in case texts: {sorted(bad)}')
            for f in s.get('findings', []):
                c.pair(ws, f.get('label'), 'findings.label')
                c.pair(ws, f.get('value'), 'findings.value')
            q = s.get('question')
            if q:
                c.pair(ws, q.get('prompt'), 'question.prompt')
                opts = q.get('options', [])
                if not 2 <= len(opts) <= 5 or sum(1 for o in opts if o.get('correct') is True) != 1:
                    c.err(ws, 'a decision needs 2–5 options with exactly one correct')
                for o in opts:
                    c.pair(ws, o.get('text'), 'option.text')
                    c.pair(ws, o.get('feedback'), 'option.feedback')
        c.review(w, x.get('review'))
    c.unique('questions', [q.get('id') for q in questions])
    for q in questions:
        w = f'questions/{q.get("id")}'
        if q.get('topic') not in topics:
            c.err(w, f'unknown topic "{q.get("topic")}"')
        c.pair(w, q.get('prompt'), 'prompt')
        c.pair(w, q.get('explanation'), 'explanation')
        t = q.get('type')
        if t == 'mc':
            opts = q.get('options', [])
            if not 2 <= len(opts) <= 6:
                c.err(w, 'needs 2–6 options')
            if not isinstance(q.get('answer'), int) or not 0 <= q['answer'] < len(opts):
                c.err(w, '"answer" must be the index of an option')
            for i, o in enumerate(opts):
                c.pair(w, o.get('text'), f'options[{i}].text')
                if i != q.get('answer'):
                    if o.get('whyWrong') is None:
                        c.err(w, f'options[{i}] is wrong but has no "whyWrong" explanation')
                    else:
                        c.pair(w, o['whyWrong'], f'options[{i}].whyWrong')
        elif t == 'tf':
            if not isinstance(q.get('answer'), bool):
                c.err(w, '"answer" must be true or false')
        elif t == 'match':
            rows = q.get('rows', [])
            if len(rows) < 2 or any(len(r) != 3 or not all(isinstance(x, str) and x for x in r) for r in rows):
                c.err(w, '"rows" must be at least 2 rows of 3 non-empty strings')
            if 'heads' in q:
                h = q['heads']
                if not (isinstance(h, dict) and all(isinstance(h.get(l), list) and len(h[l]) == 3 for l in ('hu', 'sv'))):
                    c.err(w, '"heads" must have 3 Hungarian and 3 Swedish column titles')
        elif t == 'order':
            items = q.get('items', [])
            if len(items) < 3:
                c.err(w, 'needs at least 3 items')
            for i, it in enumerate(items):
                c.pair(w, it, f'items[{i}]')
        else:
            c.err(w, f'unknown type "{t}"')
        link = q.get('link') or {}
        if link.get('view') not in views:
            c.err(w, f'link.view "{link.get("view")}" is not a page in the app')
        item = link.get('item')
        if item and item not in struct_ids | cn_ids:
            c.err(w, f'link.item "{item}" does not exist')
        c.review(w, q.get('review'))

    total = 0
    for i, co in enumerate(ki.get('courses', [])):
        w = f'ki-programme/courses[{i}] {co.get("name")}'
        if co.get('semester') not in range(1, 7):
            c.err(w, 'semester must be 1–6')
        c.text(w, co.get('name'), 'name')
        total += co.get('credits', 0)
        if co.get('topicSource') not in ('kursplan', 'app-suggestion'):
            c.err(w, 'topicSource must be "kursplan" or "app-suggestion"')
        for j, t in enumerate(co.get('topics', [])):
            c.pair(w, t, f'topics[{j}]')
        for j, l in enumerate(co.get('links', [])):
            if l.get('view') not in views:
                c.err(w, f'links[{j}].view "{l.get("view")}" is not a page in the app')
            c.pair(w, l.get('label'), f'links[{j}].label')
    if abs(total - ki.get('credits', 0)) > 0.01:
        c.err('ki-programme', f'course credits add up to {total} hp, programme says {ki.get("credits")} hp')
    for s in range(1, 7):
        sem = sum(co['credits'] for co in ki['courses'] if co['semester'] == s)
        if abs(sem - 30) > 0.01:
            c.err('ki-programme', f'semester {s} has {sem} hp, expected 30')

    c.unique('modules', [m.get('id') for m in modules])
    by_module = {m.get('id'): m for m in modules}
    for s in structures:
        m = by_module.get(s.get('module'))
        if m and s.get('id') not in m.get('structures', []):
            c.err(f'structures/{s.get("id")}', f'is not listed in module "{m["id"]}"')
    for m in modules:
        w = f'modules/{m.get("id")}'
        c.pair(w, m.get('title'), 'title')
        if m.get('region') not in regions:
            c.err(w, f'region "{m.get("region")}" is not in taxonomy.regions')
        if not isinstance(m.get('order'), int):
            c.err(w, '"order" must be a whole number')
        c.text(w, m.get('latin'), 'latin')
        if 'navLabel' in m:
            c.pair(w, m['navLabel'], 'navLabel')
        if m.get('id') not in topics:
            c.err(w, f'needs a quiz topic "{m.get("id")}" in taxonomy.quizTopics')
        if 'structureGroups' in m:
            grouped = []
            for i, g in enumerate(m['structureGroups']):
                c.pair(w, g.get('title'), f'structureGroups[{i}].title')
                grouped += g.get('structures', [])
            if sorted(grouped) != sorted(m.get('structures', [])):
                c.err(w, 'structureGroups must list exactly the module\'s structures, each once')
        c.name3(w, m.get('termName'))
        for k in ('basic', 'university', 'clinical'):
            c.pair(w, m.get('lessons', {}).get(k), f'lessons.{k}')
        for sid in m.get('structures', []):
            if sid not in struct_ids:
                c.err(w, f'structure "{sid}" does not exist')
        for les in m.get('lesions', []):
            c.pair(w, les.get('label'), f'lesions.{les.get("id")}.label')
            c.pair(w, les.get('text'), f'lesions.{les.get("id")}.text')
        for r in m.get('rootExam', []):
            for f in ('dermatome', 'myotome', 'reflex'):
                c.pair(w, r.get(f), f'rootExam.{r.get("root")}.{f}')
        for i, b in enumerate(m.get('proximalBranches', [])):
            c.pair(w, b.get('origin'), f'proximalBranches[{i}].origin')
            c.pair(w, b.get('area'), f'proximalBranches[{i}].area')
        c.review(w, m.get('review'))

    # 3D models: licence register + structure mapping
    models3d = []
    anat = load('anatomy3d.json') if (CONTENT / 'anatomy3d.json').exists() else {'models': []}
    for mdl in anat['models']:
        w = f'anatomy3d/{mdl.get("id")}'
        src = mdl.get('source', {})
        for f in ('name', 'url', 'license', 'licenseUrl', 'attribution', 'changes'):
            c.text(w, src.get(f), f'source.{f}')
        if src.get('license') not in ALLOWED_LICENSES:
            c.err(w, f'licence "{src.get("license")}" is not on the allowed list {sorted(ALLOWED_LICENSES)}')
        for sid in list(mdl.get('muscles', {})) + list(mdl.get('joints', {})) + list(mdl.get('composites', {})):
            if sid not in struct_ids:
                c.err(w, f'"{sid}" is not a structure')
        for sid, bones in mdl.get('joints', {}).items():
            for b in bones:
                if b not in mdl.get('bones', {}):
                    c.err(w, f'joint "{sid}" uses unknown bone "{b}"')
        part_keys = set(mdl.get('bones', {})) | set(mdl.get('muscles', {})) | set(mdl.get('organs', {}))
        for sid, keys in mdl.get('composites', {}).items():
            if not keys:
                c.err(w, f'composite "{sid}" lists no parts')
            for k in keys:
                if k not in part_keys:
                    c.err(w, f'composite "{sid}" uses unknown part "{k}"')
        binf, manf = APP / 'models' / f'{mdl["id"]}.bin', APP / 'models' / f'{mdl["id"]}.json'
        if not (binf.exists() and manf.exists()):
            c.err(w, f'model files missing in app/models/ — run tools/build_3d.py')
            continue
        man = json.loads(manf.read_text(encoding='utf-8'))
        expected = set(mdl.get('muscles', {})) | set(mdl.get('joints', {})) | set(mdl.get('composites', {}))
        if set(man.get('structures', {})) != expected:
            c.err(w, 'app/models manifest is out of date with content/anatomy3d.json — run tools/build_3d.py')
        models3d.append({'id': mdl['id'], 'structures': sorted(expected), 'sizeMB': round(binf.stat().st_size / 1e6, 1),
                         'sourceName': src.get('name'), 'sourceUrl': src.get('url'), 'license': src.get('license'),
                         'licenseUrl': src.get('licenseUrl'), 'attribution': src.get('attribution')})

    bundle = {'terms': terms, 'structures': structures, 'cranialNerves': cranial, 'segments': segfile, 'lesions': lesions, 'gait': gait, 'posture': posture, 'measures': msfile, 'cases': casefile, 'questions': questions,
              'ki': ki, 'modules': modules, 'taxonomy': taxonomy, 'models3d': models3d}
    counts = {'terms': len(terms), 'structures': len(structures), 'cranial nerves': len(cranial), 'spinal roots': len(segments), 'lesion presets': len(lesions), 'outcome measures': len(measures), 'clinical cases': len(cases), 'posture findings': len(finding_ids),
              'questions': len(questions), 'KI courses': len(ki.get('courses', [])), 'modules': len(modules),
              '3D-mapped structures': sum(len(m['structures']) for m in models3d)}
    records = terms + structures + cranial + segments + lesions + cases + questions + modules
    reviewed = sum(1 for r in records if (r.get('review') or {}).get('status') == 'reviewed')
    return c.errors, bundle, counts, (reviewed, len(records))


def build(bundle):
    payload = json.dumps(bundle, ensure_ascii=False, separators=(',', ':'))
    app_files = sorted(p for p in APP.rglob('*') if p.is_file())
    h = hashlib.sha256(payload.encode())
    for p in app_files:
        h.update(p.read_bytes())
    version = h.hexdigest()[:10]
    if DIST.exists():
        shutil.rmtree(DIST)
    shutil.copytree(APP, DIST)
    (DIST / 'content.json').write_text(payload, encoding='utf-8')
    sw = DIST / 'sw.js'
    sw.write_text(sw.read_text(encoding='utf-8').replace('__BUILD_VERSION__', version), encoding='utf-8')
    idx = DIST / 'index.html'
    idx.write_text(idx.read_text(encoding='utf-8').replace('__BUILD_VERSION__', version), encoding='utf-8')
    return version, len(payload)


def main():
    errors, bundle, counts, (reviewed, total) = validate()
    print('Content: ' + ', '.join(f'{v} {k}' for k, v in counts.items()))
    print(f'Reviewed by an expert: {reviewed} of {total} records')
    if errors:
        print(f'\n{len(errors)} problem(s) found — nothing was built:')
        for e in errors:
            print('  - ' + e)
        sys.exit(1)
    print('All checks passed (every text has Hungarian and Swedish).')
    if '--check' in sys.argv:
        return
    version, size = build(bundle)
    print(f'Built dist/ (version {version}, content.json {size // 1024} KB)')
    if '--serve' in sys.argv:
        port = int(os.environ.get('PORT', 8000))
        handler = lambda *a, **k: http.server.SimpleHTTPRequestHandler(*a, directory=str(DIST), **k)
        with socketserver.TCPServer(('127.0.0.1', port), handler) as httpd:
            print(f'Serving on http://localhost:{port}  (Ctrl+C to stop)')
            httpd.serve_forever()


if __name__ == '__main__':
    main()
