// Sanity harness: node tests/run.mjs [filter]   e.g. node tests/run.mjs g10-u05
import { generate } from '../js/lib/engine.js';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// usage: node tests/run.mjs [idFilter]   |   node tests/run.mjs js/topics/g10/u05-*.js ... (test just those files)
const args = process.argv.slice(2);
const fileArgs = args.filter((a) => a.endsWith('.js'));
const filter = fileArgs.length ? null : args[0];
let topics;
if (fileArgs.length) {
  topics = [];
  for (const f of fileArgs) topics.push((await import(pathToFileURL(path.resolve(f)).href)).default);
} else {
  topics = (await import('../js/topics/index.js')).topics;
}
const N = 400;
let bad = 0, totalGens = 0;
const rows = [];
const BAD_STR = /NaN|undefined|Infinity|\[object|null/;

for (const t of topics) {
  if (filter && !t.id.includes(filter)) continue;
  const errs = new Set();
  const levels = new Set(t.generators.map((g) => g.level));
  if (t.generators.length < 6) errs.add(`only ${t.generators.length} generators (need >=6)`);
  if (!(levels.has(1) && levels.has(2) && levels.has(3))) errs.add('missing a difficulty level 1/2/3');
  const ids = new Set();
  t.generators.forEach((g, gi) => {
    totalGens++;
    if (ids.has(g.id)) errs.add('duplicate generator id ' + g.id); ids.add(g.id);
    const seen = new Set();
    for (let s = 1; s <= N; s++) {
      try {
        const q = generate(t, { genIndex: gi, seed: s * 7919 + gi });
        const q2 = generate(t, { genIndex: gi, seed: s * 7919 + gi });
        if (JSON.stringify(q) !== JSON.stringify(q2)) { errs.add(`${g.id}: not deterministic`); break; }
        seen.add(q.q);
        const all = [q.q, ...q.choices, ...q.steps].join(' | ');
        if (BAD_STR.test(all)) { errs.add(`${g.id}: bad text -> ${all.slice(0, 140)}`); break; }
        if (new Set(q.choices).size !== 4) { errs.add(`${g.id}: duplicate choices`); break; }
        if (q.correct < 0 || q.choices[q.correct] !== q.answer) { errs.add(`${g.id}: correct idx`); break; }
        if (!q.steps.length) { errs.add(`${g.id}: no steps`); break; }
        if (q.q.length < 8) { errs.add(`${g.id}: question too short`); break; }
      } catch (e) { errs.add(`${g.id}: threw ${e.message}`); break; }
    }
    if (seen.size < 10) errs.add(`${g.id}: low variety (${seen.size} distinct of ${N})`);
  });
  if (errs.size) bad++;
  rows.push([t.id, t.title, t.generators.length, errs.size ? [...errs].slice(0, 6) : null]);
}
for (const [id, title, n, e] of rows) {
  console.log(`${e ? 'FAIL' : 'ok  '} ${id} ${title} (${n} gens)`);
  if (e) e.forEach((x) => console.log('      - ' + x));
}
console.log(`\n${rows.length} topics, ${totalGens} generators, ${bad} failing topics`);
process.exit(bad ? 1 : 0);
