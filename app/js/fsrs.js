/* FSRS-4.5 spaced-repetition scheduler (Free Spaced Repetition Scheduler, open-spaced-repetition).
   Uses the published FSRS-4.5 default parameters, simplified to two grades: a correct answer counts
   as "Good" (3), a wrong one as "Again" (1). Each card keeps
     s    stability in days (how long until recall probability falls to 90 %)
     d    difficulty 1–10
     last time of the last review (ms)
   Plain script (no modules) so it can be loaded before app.js and tested on its own. */
const FSRS = (() => {
  const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367,
             1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const DECAY = -0.5, FACTOR = 19 / 81, RETENTION = 0.9, DAY = 864e5;
  const clampD = d => Math.min(10, Math.max(1, d));
  const initS = g => Math.max(0.1, W[g - 1]);
  const initD = g => clampD(W[4] - (g - 3) * W[5]);
  /** probability of recall after t days with stability s */
  const recall = (t, s) => Math.pow(1 + FACTOR * t / s, DECAY);
  /** days until recall probability drops to the target retention (90 %) */
  const interval = s => Math.max(1, Math.round(s / FACTOR * (Math.pow(RETENTION, 1 / DECAY) - 1)));

  /** Review a card. card: {s,d,last} or null for a new card. Returns {s,d,last,days}. */
  function review(card, good, now) {
    const g = good ? 3 : 1;
    if (!card || !card.s) {
      const s = initS(g);
      return { s, d: initD(g), last: now, days: good ? interval(s) : 1 };
    }
    const t = Math.max(0, (now - card.last) / DAY), R = recall(t, card.s);
    let d = clampD(card.d - W[6] * (g - 3));
    d = clampD(W[7] * initD(3) + (1 - W[7]) * d); // mean reversion
    let s;
    if (good) s = card.s * (Math.exp(W[8]) * (11 - d) * Math.pow(card.s, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) + 1);
    else s = Math.min(card.s, W[11] * Math.pow(d, -W[12]) * (Math.pow(card.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R)));
    s = Math.max(0.1, s);
    return { s, d, last: now, days: good ? interval(s) : 1 };
  }
  function retrievability(card, now) {
    if (!card || !card.s) return 0;
    return recall(Math.max(0, (now - card.last) / DAY), card.s);
  }
  /** stability for progress saved with the old fixed 1-3-7-14-30 day boxes */
  const fromBox = box => [0.5, 2, 5, 12, 25][Math.max(0, Math.min(4, box | 0))];
  /** 0–4 level for display: <1, 1–3, 3–7, 7–21, 21+ days of stability */
  const level = s => (s < 1 ? 0 : s < 3 ? 1 : s < 7 ? 2 : s < 21 ? 3 : 4);
  return { review, retrievability, interval, fromBox, level, W, DAY };
})();
if (typeof module !== 'undefined') module.exports = FSRS;
