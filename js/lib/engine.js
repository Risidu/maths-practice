// Turns a topic's generator into a ready-to-display multiple-choice question.
import { makeRng, num, numDistractors } from './util.js';
import * as U from './util.js';

export const LEVELS = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };

export function generate(topic, { level = 0, genIndex = null, seed = null } = {}) {
  if (seed == null) seed = Math.floor(Math.random() * 4294967295);
  const r = makeRng(seed);
  let pool = topic.generators.map((g, i) => ({ g, i }));
  if (level) pool = pool.filter((x) => x.g.level === level);
  if (!pool.length) pool = topic.generators.map((g, i) => ({ g, i }));
  const pickRng = makeRng(seed ^ 0x9e3779b9);
  const chosen = genIndex != null ? pool.find((x) => x.i === genIndex) || pool[0] : pool[Math.floor(pickRng.next() * pool.length)];
  const raw = chosen.g.make(r, U);
  return finalize(raw, makeRng(seed ^ 0x85ebca6b), { topicId: topic.id, genId: chosen.g.id, genIndex: chosen.i, level: chosen.g.level, seed });
}

function finalize(raw, r, meta) {
  const answer = typeof raw.answer === 'number' ? num(raw.answer) : String(raw.answer);
  let dis = (raw.distractors || []).map((d) => (typeof d === 'number' ? num(d) : String(d)));
  if (!raw.distractors) {
    const n = Number(String(answer).replace(/−/g, '-'));
    if (!Number.isFinite(n)) throw new Error('non-numeric answer needs distractors: ' + answer);
    dis = numDistractors(n, r, { int: Number.isInteger(n) });
  }
  dis = [...new Set(dis)].filter((d) => d !== answer);
  if (dis.length < 3) {
    // pad with numeric look-alikes when the answer is "number + suffix/prefix" (e.g. 54°, 50%, Rs. 1,200, 12 cm)
    const m = answer.match(/^(.*?)(\u2212?\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (m && !answer.includes('\u27e6')) {
      const val = Number(m[2].replace(/,/g, '').replace(/\u2212/g, '-'));
      const dp = (m[2].split('.')[1] || '').length;
      const comma = m[2].includes(',');
      const fmt = (x) => { let t = num(x, dp); if (comma) t = t.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return m[1] + t + m[3]; };
      for (const d of numDistractors(val, r, { int: Number.isInteger(val) && dp === 0, dp, count: 6 })) {
        const f = fmt(Number(d.replace(/\u2212/g, '-')));
        if (f !== answer && !dis.includes(f)) dis.push(f);
      }
    }
  }
  if (dis.length < 3) throw new Error(`need >=3 distinct distractors, got ${dis.length} (answer ${answer})`);
  dis = dis.slice(0, 3);
  const choices = r.shuffle([answer, ...dis]);
  return {
    ...meta,
    id: `${meta.topicId}~${meta.genIndex}~${meta.seed}`,
    q: String(raw.q),
    figure: raw.figure || null,
    choices,
    correct: choices.indexOf(answer),
    answer,
    steps: raw.steps && raw.steps.length ? raw.steps.map(String) : [],
  };
}

// Rebuild exactly the same question from its id (used for "review mistakes")
export function fromId(topics, id) {
  const [topicId, gi, seed] = id.split('~');
  const t = topics.find((x) => x.id === topicId);
  return generate(t, { genIndex: Number(gi), seed: Number(seed) });
}
