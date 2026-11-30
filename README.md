# Anatomia 360°

A trilingual (Hungarian · Swedish · Latin) anatomy study app for physiotherapy students, aligned with
the Karolinska Institutet Fysioterapeutprogrammet (1FY26). It installs on a phone and works offline.

Status: Phase 0 (Foundation) is done, and 31 modules in draft form: musculoskeletal system (11 modules with 3D), nervous system (plexus brachialis, cranial nerves, cerebrum, cerebellum/brainstem/spinal cord, pathways, peripheral nervous system, reflexes and motor control), physiology (7 modules from the cell to exercise physiology), neurological rehabilitation and orthopaedics (3), movement science (biomechanics and gait) and exercises (3, including children's motor development). Latin names appear everywhere, and the language switch has an LA mode. All content is an unreviewed draft. Start reviewing with [docs/review-notes.md](docs/review-notes.md).

## Run it

Python 3 is all you need (Pillow only if you regenerate the icons).

```bash
python3 tools/build.py --serve
```

Then open http://localhost:8000. The build checks the content first and refuses to build if anything is wrong.

| Command | What it does |
|---|---|
| `python3 tools/build.py` | Check content and build the app into `dist/` |
| `python3 tools/build.py --check` | Check content only |
| `python3 tools/build.py --serve` | Build and serve `dist/` on port 8000 |
| `python3 -m unittest discover tests` | Test the content checks |
| `python3 tools/merge_drafts.py build/drafts/x.json` | Merge a drafted module (module, structures, questions, terms) into `content/` |
| `python3 tools/build_3d.py` | Rebuild the 3D meshes in `app/models/` from BodyParts3D (see below) |
| `python3 tools/make_icons.py` | Redraw the app icons |

## Project layout

```
app/                 the web app (copied into dist/ by the build)
  index.html
  css/app.css
  js/app.js          all views; loads content.json at start
  js/viewer3d.js     3D viewer (three.js), loaded only when a student opens 3D
  models/            compact 3D meshes built by tools/build_3d.py
  vendor/three/      three.js 0.160.0 (MIT)
  sw.js              service worker (offline cache, versioned per build)
  manifest.webmanifest, icons/
content/             the learning content — the source of truth
  terms.json         trilingual dictionary
  structures.json    muscles, joints and nerves (datasheets)
  cranial-nerves.json
  segments.json      spinal roots C2–S4-5: ISNCSCI key sensory points, key muscles, reflexes (root map)
  lesions.json       lesion simulator presets (texts, side/levels, links); the deficit model is in app.js
  gait.json          gait cycle: Perry phases, hip/knee/ankle angle keyframes, muscle activity windows
  posture.json       posture and movement-analysis checklists: findings (figure parameter, possibly short/weak muscles,
                     next test, exercises) and the Janda/Kendall patterns built from them
  measures.json      outcome measures (Berg, TUG, 10MWT, 6MWT, Modified Ashworth): texts and interpretation bands
  cases.json         clinical cases for the case player (steps, findings, decision questions)
  modules.json       modules: body region, order, lessons, grouped datasheets
  questions.json     quiz questions with explanations
  ki-programme.json  KI 1FY26 courses, credits and topics
  taxonomy.json      dictionary categories, quiz topics, body regions
  anatomy3d.json     3D licence register + which meshes show which structure
tools/build.py       content checks + build
tests/               tests for the content checks
prototype/           the v0.3 single-page prototype, kept for reference
docs/roadmap.html    the 13-month roadmap
```

## Navigation

Five sections, the same on desktop (sidebar) and phone (tab bar): **Kezdőlap** (continue, today's review),
**Tananyag** (library in five areas: Anatómia, Idegrendszer, Élettan, Ortopédia, Gyakorlatok), **Szótár**,
**Kvíz** and **Haladás** (statistics and the KI course path). The sidebar expands only the current area.
Module pages open on a compact datasheet list with tabs for lessons and quiz. Every datasheet has its own
address, `#a-<id>` (e.g. `#a-m.deltoideus`), with a breadcrumb and previous/next. The search box finds
datasheets, modules, cranial nerves and dictionary terms in Hungarian, Swedish and Latin.

**Gyökök térképe** (`#gyokterkep`, Idegrendszer) is an interactive body map of the spinal roots built on the
ISNCSCI (ASIA) standard: the 28 key sensory points front and back, the 10 key muscles (lit up in 3D) and the
tendon reflexes. It has three modes: *explore* a root, a *lesion finder* (mark reduced sensation, weak key muscles
and reduced reflexes per side; it ranks the roots and recognises a spinal-cord pattern with its sensory level),
and *practice* (name the root from a short case).

**Lézió-szimulátor** (`#lezio`) covers 12 lesions: cortex (middle and anterior cerebral artery territory),
internal capsule, lateral (Wallenberg) and medial medullary syndromes, Brown-Séquard, complete transection,
anterior, posterior and central cord syndromes, a single root and cauda equina. Pick a side and level and it shows
which tracts are interrupted on a neuraxis diagram (corticospinal, dorsal column–medial lemniscus, spinothalamic),
the motor, vibration/position and pain/temperature deficits on the body map (central vs peripheral weakness),
and tone, tendon reflexes, Babinski and Hoffmann for each side. A practice mode hides the lesion and asks for it.

Under **Mozgás és gyakorlatok** (movement and exercises), two Phase 4 tools sit beside the biomechanics module:
**Forgatónyomaték és emelők** (`#nyomatek`), a torque calculator for elbow flexion, seated knee extension (with
and without the patella) and shoulder abduction. It shows moment arms and forces in a drawing, a torque-vs-angle
curve and the calculation step by step, explains the three lever classes, and generates practice problems
(torque, angle, muscle force, hip abductors in single-leg stance, mechanical advantage, lever shortening) with
worked solutions. **A járásciklus** (`#jaras`) animates a gait cycle with the eight Perry phases, hip/knee/ankle
angle curves and muscle-activity bars on a draggable timeline, lights the active muscles up in 3D, and can show a
foot-drop (steppage) pattern.

**Testtartás- és mozgáselemzés** (`#tartas`) completes Phase 4. It is a guided checklist for standing posture (side view along
the plumb line, back and front) and four movement tasks (sit-to-stand, two-leg squat, single-leg squat or step-down,
observational gait). Each finding is drawn on a schematic figure (plumb-line landmarks, spine curves, pelvic tilt, shoulder and
pelvis levels, knee and heel alignment). It also lists the muscles that may be short or weak, the next test to confirm them, and exercises from the
library. The summary recognises patterns (Janda upper and lower crossed syndromes, Kendall kyphotic-lordotic, sway-back and flat
back, scoliosis screen, dynamic knee valgus, hip abductor weakness, hemiparetic gait, fall risk), shows the muscles in 3D and can be
copied as text. A practice mode draws a figure with 2–3 hidden deviations for the student to find. Figure parameters are
checked by the build (`POSTURE_FIGS` in `tools/build.py`).

The **Klinika és rehabilitáció** area (Phase 5) has the neurological rehabilitation module (10 conditions from stroke
to BPPV, neuroplasticity, spasticity and Pető conductive education) and two tools. **Klinikai esetek** (`#esetek`,
`#eset-<id>`) plays 8 clinical cases step by step (history → examination → assessment → goals → plan → follow-up) with
decision points, feedback and links to datasheets and measures; condition datasheets list the cases that use them.
**Mérőeszközök** (`#meres-<id>`) lets students score Berg, TUG, 10MWT, 6MWT (with the Enright–Sherrill predicted value)
and the Modified Ashworth Scale and see the result on an interpretation scale. Case texts may only use p, b, i, em,
strong, ul, ol, li and br; the build rejects anything else.

## Content rules

The build fails unless all of these hold:

- Every learning text is a `{"hu": "…", "sv": "…"}` pair with **both** languages filled in.
- Names of structures, terms and cranial nerves have `la`, `hu` and `sv`.
- Ids are unique; every question link and module structure points at a record that exists.
- Every wrong answer of a multiple-choice question explains why it is wrong, in both languages.
- Every record has `review.status`: `draft`, `in-review` or `reviewed`. A `reviewed` record must name
  the reviewer (`review.by`) and the date (`review.date`). The app shows a "Vázlat · Utkast" badge on
  anything not yet reviewed.
- Every module has a body region, an order, a quiz topic with the same id, and (if it groups its datasheets) groups that list exactly its structures.
- KI semesters add up to 30 hp each and 180 hp in total.

Modules without a custom page get one automatically at `#modul-<id>`. Record ids are namespaced: `t.` terms, `m.` muscles, `art.` joints, `n.` nerves, `cn.` cranial nerves, `br.` brain regions, `tr.` pathways, `ph.` physiology topics, `dx.` conditions, `ex.` exercises, `rx.` reflexes. Reflex datasheets are drawn as a reflex arc (receptor → afferent → centre → efferent → effector) with the spinal segment, and list their effector muscles in `targets` (lit up in 3D; every muscle's datasheet lists its reflexes). Exercises list the muscles and joints they work in `targets`, and every muscle's datasheet shows its exercises.

## 3D anatomy

Datasheets have a 3D view where BodyParts3D has the structure: right upper limb, right lower limb, trunk with head and neck, brain with the visual pathway, and the internal organs. Pathways light up the brain regions along their route, physiology topics light up their organs, and exercises light up their target muscles. Module pages show all of the module's structures in a 3D panel beside the datasheet list (hovering a datasheet lights it up), and datasheets keep their 3D view beside the text, with a full-screen button. The quiz has a generated 3D recognition mode (name the highlighted structure). The selected structure lights up,
the bone and muscle layers can be switched off, and tapping a part shows its name. The viewer downloads
1.2–3.5 MB per body region (plus three.js, 0.7 MB once) the first time a student opens it; after that it works offline.

The meshes come from **BodyParts3D**, © The Database Center for Life Science, licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We selected the right-side limb parts and the trunk, head and neck parts,
merged them per structure, simplified dense meshes to at most 6,000 triangles per part, and converted them to a compact format. The credit is shown under every 3D view.
Peripheral nerves are not part of BodyParts3D, so nerve datasheets have no 3D view yet.

To rebuild the meshes, download `isa_BP3D_4.0_obj_99.zip` (136 MB) and `isa_element_parts.txt` from the
[BodyParts3D download page](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html) into
`build/bp3d/`, then run `python3 tools/build_3d.py`. The build refuses any 3D source whose licence is
not on the allowed list (CC0, public domain, CC BY 4.0, CC BY-SA 4.0, MIT).

## Spaced repetition and study plan

Reviews are scheduled with **FSRS-4.5** (`app/js/fsrs.js`, default parameters, two grades: correct = Good,
wrong = Again). Each question keeps a stability (days until recall drops to 90 %) and a difficulty; due
questions are shown most-forgotten first. Progress saved with the old fixed 1-3-7-14-30 day boxes is
converted automatically. Tests: `python3 -m unittest tests.test_fsrs` (macOS, uses `osascript`).

On **Haladás** a student can set a study plan: a KI course and/or modules plus an exam date. The home page
then shows *Mai terv*: the due reviews plus enough new questions to see everything about two days before
the exam (5–40 a day), weakest topics first.

## Exam simulation per KI course

**Vizsgaszimuláció** (`#vizsga`, `#vizsga-<course code>`; also linked from Kvíz, every course on the KI path and Haladás)
builds a timed exam for one KI course. The questions come from the modules whose `kiCourses` include that course, drawn in
proportion to each module's share (every module gets at least one question when the count allows). The 12 cranial nerves,
neuroanatomy and terminology quiz topics count for 1FY053 (and the first two for 1FY056); a student can also pick modules
freely. Settings: 10–40 questions, 45/60/90 s per question or no limit, and a pass mark of 50/60/70 %, which is a practice
target only. During the exam there is no feedback. Students can move between questions, flag them for later and change their
answers, and the exam is kept if the page reloads. It is scored when the student submits or the time runs out. The result
page shows the score, pass or fail, the result per module (weakest first) and every question with the student's answer, the
correct one and the explanation. Answers also feed FSRS, and the wrong ones can be practised at once. The last 50 exams are kept in
the browser and shown as a trend.

## Moving progress between devices

Progress lives in the browser. Until account-based sync exists, use **Statistics → Save to file** on one
device and **Load from file** on the other. Loading merges the two histories and never deletes anything.

## Publishing

`dist/` is a plain static site. Any static host works (GitHub Pages, Netlify, Cloudflare Pages).
The service worker only runs over HTTPS or on `localhost`.

## Known limits (Phase 0)

- Progress sync between devices is manual (file export/import). Account-based sync needs a backend
  (for example Supabase) and is the next infrastructure step.
- The AI tutor from the claude.ai prototype is not available in this version (roadmap Phase 7): it needs a server-side
  proxy for the model API so that no key ships in the public app.
- `app/js/app.js` still uses the prototype's in-memory data shapes; `hydrate()` maps the content model
  onto them. New views should read `BUNDLE` directly.
- Swedish texts were machine-translated by Claude and need review by a Swedish-speaking physiotherapist.
