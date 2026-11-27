// Grade 10 · Unit 26 · Frequency Distributions
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const iv = (a, b) => `${a} − ${b}`;
const mkClasses = (r, w, n) => { const s = r.int(0, 4) * w; return Array.from({ length: n }, (_, i) => [s + i * w, s + (i + 1) * w]); };
const table = (cls, f) => cls.map(([a, b], i) => `${iv(a, b)} : ${f[i]}`).join('\n');
export default {
  id: 'g10-u26', grade: 10, unit: 26, title: 'Frequency Distributions',
  blurb: 'Class intervals, class marks, modal and median class, and the mean of a frequency distribution.',
  generators: [
    { id: 'class-mark', level: 1, make(r, U) {
        const w = r.pick([5, 10, 20]), a = r.int(0, 12) * w / 5 * 1, b = a + w;
        return { q: `Find the class mark (mid-value) of the class interval ${iv(a, b)}.`, answer: (a + b) / 2,
          steps: ['Class mark = (lower limit + upper limit) ÷ 2', `= (${a} + ${b}) ÷ 2 = ${(a + b) / 2}`] };
    } },
    { id: 'class-width', level: 1, make(r, U) {
        const w = r.pick([4, 5, 8, 10, 15, 20, 25]), a = r.int(0, 8) * w, b = a + w;
        return { q: `What is the class size (width) of the class interval ${iv(a, b)}?`, answer: w,
          steps: [`Class size = upper limit − lower limit = ${b} − ${a} = ${w}`] };
    } },
    { id: 'modal-class', level: 1, make(r, U) {
        const w = r.pick([5, 10]), n = r.int(4, 6), cls = mkClasses(r, w, n);
        let f; do { f = cls.map(() => r.int(2, 15)); } while (f.filter((x) => x === Math.max(...f)).length > 1);
        const m = f.indexOf(Math.max(...f)), ans = iv(...cls[m]);
        const others = cls.filter((_, i) => i !== m).map((c) => iv(...c));
        return { q: `Marks obtained by some students are shown (class : frequency).\n${table(cls, f)}\nWhich is the modal class?`, answer: ans, distractors: r.shuffle(others).slice(0, 3),
          steps: [`The modal class has the highest frequency, ${f[m]}.`, `Modal class = ${ans}`] };
    } },
    { id: 'cum-freq', level: 2, make(r, U) {
        const w = 10, n = r.int(4, 6), cls = mkClasses(r, w, n), f = cls.map(() => r.int(2, 12)), k = r.int(1, n - 1);
        const ans = f.slice(0, k).reduce((x, y) => x + y, 0);
        return { q: `Marks of some students (class : frequency).\n${table(cls, f)}\nHow many students scored less than ${cls[k][0]} marks?`, answer: ans,
          steps: [`Add the frequencies of the classes below ${cls[k][0]}:`, `${f.slice(0, k).join(' + ')} = ${ans}`] };
    } },
    { id: 'mean-ungrouped', level: 2, make(r, U) {
        for (let t = 0; t < 300; t++) {
          const s = r.int(1, 8), xs = [s, s + 1, s + 2, s + 3, s + 4], f = xs.map(() => r.int(1, 8)), N = f.reduce((a, b) => a + b, 0), S = xs.reduce((a, x, i) => a + x * f[i], 0);
          const m = S / N; if (Math.abs(m * 100 - Math.round(m * 100)) > 1e-9) continue;
          return { q: `Find the mean of this distribution.\nValue (x) : ${xs.join('  ')}\nFrequency (f) : ${f.join('  ')}`, answer: U.num(m),
            distractors: D(U.num(m), [U.num(U.round(xs.reduce((a, b) => a + b, 0) / 5, 2)), U.num(U.round(S / 5, 2)), U.num(U.round(m + 0.5, 2)), U.num(U.round(m - 0.4, 2)), U.num(U.round(m + 1.2, 2))]),
            steps: [`Σf = ${f.join(' + ')} = ${N}`, `Σfx = ${xs.map((x, i) => `${x}×${f[i]}`).join(' + ')} = ${S}`, `Mean = Σfx ÷ Σf = ${S} ÷ ${N} = ${U.num(m)}`] };
        }
        return { q: 'Find the mean of 2, 4, 6.', answer: 4, steps: ['(2 + 4 + 6) ÷ 3 = 4'] };
    } },
    { id: 'median-class', level: 2, make(r, U) {
        const w = 10, n = r.int(4, 6), cls = mkClasses(r, w, n), f = cls.map(() => r.int(2, 14)), N = f.reduce((a, b) => a + b, 0);
        const half = Math.ceil(N / 2); let c = 0, m = 0; for (let i = 0; i < n; i++) { c += f[i]; if (c >= half) { m = i; break; } }
        const ans = iv(...cls[m]), others = cls.filter((_, i) => i !== m).map((x) => iv(...x));
        return { q: `Marks of some students (class : frequency).\n${table(cls, f)}\nIn which class does the median lie?`, answer: ans, distractors: r.shuffle(others).slice(0, 3),
          steps: [`Total frequency = ${N}, so the median is at position about ${U.num(N / 2)}.`, `Cumulative frequencies: ${f.reduce((a, x) => (a.push((a.at(-1) || 0) + x), a), []).join(', ')}`, `The median lies in the class ${ans}.`] };
    } },
    { id: 'percent-class', level: 2, make(r, U) {
        const N = r.pick([20, 25, 40, 50]), k = r.int(1, N / 2) ;
        const pct = k * 100 / N;
        return { q: `In a class interval of a frequency table with total frequency ${N}, ${k} observations fall in one class. What percentage of the observations is this?`, answer: U.num(pct),
          distractors: D(U.num(pct), [U.num(U.round(pct / 2, 2)), U.num(U.round(pct + 10, 2)), U.num(U.round(k / N, 2)), U.num(U.round(pct * 2, 2))]),
          steps: [`Percentage = ${k} ÷ ${N} × 100`, `= ${U.num(pct)}%`] };
    } },
    { id: 'mean-grouped', level: 3, make(r, U) {
        for (let t = 0; t < 300; t++) {
          const cls = mkClasses(r, 10, 4), f = cls.map(() => r.int(1, 9)), N = f.reduce((a, b) => a + b, 0);
          if (![10, 20, 25, 40, 50].includes(N)) continue;
          const mid = cls.map(([a, b]) => (a + b) / 2), S = mid.reduce((a, x, i) => a + x * f[i], 0), m = S / N;
          return { q: `Find the mean of this grouped distribution using class marks.\n${table(cls, f)}`, answer: U.num(m),
            distractors: D(U.num(m), [U.num(U.round(m + 5, 2)), U.num(U.round(m - 5, 2)), U.num(U.round(mid.reduce((a, b) => a + b, 0) / 4, 2)), U.num(U.round(m + 2.5, 2))]),
            steps: [`Class marks: ${mid.join(', ')}`, `Σfx = ${mid.map((x, i) => `${x}×${f[i]}`).join(' + ')} = ${S}`, `Σf = ${N}`, `Mean = ${S} ÷ ${N} = ${U.num(m)}`] };
        }
        return { q: 'Find the mean of 10, 20, 30.', answer: 20, steps: ['60 ÷ 3 = 20'] };
    } },
    { id: 'missing-freq', level: 3, make(r, U) {
        for (let t = 0; t < 400; t++) {
          const xs = [1, 2, 3, 4, 5], f = xs.map(() => r.int(1, 8)), i = r.int(0, 4), k = r.int(1, 9);
          const fs = f.slice(); fs[i] = k;
          const N = fs.reduce((a, b) => a + b, 0), S = xs.reduce((a, x, j) => a + x * fs[j], 0);
          if (S % N !== 0) continue; const m = S / N;
          const shown = f.map((v, j) => (j === i ? 'k' : v));
          return { q: `The mean of this distribution is ${m}. Find the value of k.\nValue (x) : 1  2  3  4  5\nFrequency (f) : ${shown.join('  ')}`, answer: k,
            steps: [`Σf = ${f.filter((_, j) => j !== i).reduce((a, b) => a + b, 0)} + k`, `Σfx = ${xs.filter((_, j) => j !== i).reduce((a, x) => a + x * f[xs.indexOf(x)], 0)} + ${xs[i]}k`, `Mean: Σfx ÷ Σf = ${m}`, `Solving gives k = ${k}.`] };
        }
        return { q: 'Find the mean of 3, 5, 7.', answer: 5, steps: ['15 ÷ 3 = 5'] };
    } },
  ],
};
