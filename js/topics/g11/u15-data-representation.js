import * as U from '../../lib/util.js';

const med = (a) => { const s = [...a].sort((x, y) => x - y); const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const compose = (r, n, total) => { const f = Array(n).fill(1); for (let i = 0; i < total - n; i++) f[r.int(0, n - 1)]++; return f; };
const list = (a) => a.map((v) => U.num(v)).join(', ');

function withMean(r, n) {
  for (let t = 0; t < 200; t++) {
    const m = r.int(15, 60), v = [];
    for (let i = 0; i < n - 1; i++) v.push(m + r.int(-12, 12));
    const last = n * m - v.reduce((p, c) => p + c, 0);
    if (last > 0 && Math.abs(last - m) <= 25) return { m, v: [...v, last] };
  }
  return { m: 30, v: Array(n).fill(30) };
}

export default {
  id: 'g11-u15', grade: 11, unit: 15, title: 'Data Representation and Interpretation',
  blurb: 'Mean, median, mode, range, quartiles, and grouped data.',
  generators: [
    {
      id: 'mean-list', level: 1,
      make(r) {
        const { m, v } = withMean(r, r.int(5, 7));
        return {
          q: `Find the mean of: ${list(r.shuffle(v))}`,
          answer: m,
          steps: [`Sum = ${v.reduce((p, c) => p + c, 0)}`, `Mean = ${v.reduce((p, c) => p + c, 0)} ÷ ${v.length} = ${m}`],
        };
      },
    },
    {
      id: 'median-list', level: 1,
      make(r) {
        const n = r.pick([5, 6, 7, 8, 9]);
        const v = Array.from({ length: n }, () => r.int(3, 60));
        const s = [...v].sort((a, b) => a - b);
        const mean = v.reduce((p, c) => p + c, 0) / n;
        return {
          q: `Find the median of: ${list(v)}`,
          answer: med(v),
          distractors: [U.num(U.round(mean, 1)), s[0] + 0.5 === med(v) ? s[1] : s[Math.floor(n / 2) + 1] ?? s[n - 1], v[Math.floor(n / 2)], s[n - 1]].map((x) => U.num(x)),
          steps: [`Arrange in order: ${list(s)}`, n % 2 ? `The middle value is ${med(v)}` : `Middle two values: ${s[n / 2 - 1]} and ${s[n / 2]}; median = ${med(v)}`],
        };
      },
    },
    {
      id: 'range-list', level: 1,
      make(r) {
        const v = Array.from({ length: r.int(6, 9) }, () => r.int(2, 90));
        const mx = Math.max(...v), mn = Math.min(...v);
        if (mx === mn) return this.make(r);
        return {
          q: `Find the range of: ${list(v)}`,
          answer: mx - mn,
          distractors: [mx + mn, mx, mn, (mx + mn) / 2],
          steps: [`Largest = ${mx}, smallest = ${mn}`, `Range = ${mx} − ${mn} = ${mx - mn}`],
        };
      },
    },
    {
      id: 'mode-list', level: 1,
      make(r) {
        const pool = r.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], 6);
        const mode = pool[0], other = pool[1];
        const v = r.shuffle([mode, mode, mode, other, other, pool[2], pool[3], pool[4]]);
        return {
          q: `Find the mode of: ${list(v)}`,
          answer: mode,
          distractors: [other, pool[2], pool[5], Math.round(v.reduce((p, c) => p + c, 0) / v.length)],
          steps: [`${mode} appears 3 times, more than any other value`, `Mode = ${mode}`],
        };
      },
    },
    {
      id: 'missing-value-mean', level: 2,
      make(r) {
        const { m, v } = withMean(r, r.int(5, 7));
        const last = v[v.length - 1];
        return {
          q: `The mean of ${v.length} numbers is ${m}. Of these, ${v.length - 1} numbers are ${list(v.slice(0, -1))}. Find the remaining number.`,
          answer: last,
          distractors: [m, last + v.length, last - 1, 2 * m - last].filter((x) => x > 0),
          steps: [`Total = ${v.length} × ${m} = ${v.length * m}`, `Sum of the others = ${v.length * m - last}`, `Missing number = ${v.length * m} − ${v.length * m - last} = ${last}`],
        };
      },
    },
    {
      id: 'quartiles-iqr', level: 3,
      make(r) {
        const n = r.pick([8, 12]);
        const set = new Set();
        while (set.size < n) set.add(r.int(5, 80));
        const s = [...set].sort((a, b) => a - b);
        const lo = s.slice(0, n / 2), hi = s.slice(n / 2);
        const q1 = med(lo), q3 = med(hi);
        const what = r.pick(['Q1', 'Q3', 'IQR']);
        const ans = what === 'Q1' ? q1 : what === 'Q3' ? q3 : q3 - q1;
        const name = what === 'Q1' ? 'the lower quartile' : what === 'Q3' ? 'the upper quartile' : 'the interquartile range';
        return {
          q: `Find ${name} of the data: ${list(r.shuffle(s))}`,
          answer: ans,
          distractors: what === 'IQR' ? [q3, q1, med(s), s[n - 1] - s[0]] : [what === 'Q1' ? q3 : q1, med(s), q3 - q1, ans + 1],
          steps: [`Ordered: ${list(s)}`, `Lower half: ${list(lo)} → Q1 = ${q1}`, `Upper half: ${list(hi)} → Q3 = ${q3}`, what === 'IQR' ? `IQR = ${q3} − ${q1} = ${q3 - q1}` : `Answer = ${ans}`],
        };
      },
    },
    {
      id: 'frequency-table-mean', level: 2,
      make(r) {
        const xs = [1, 2, 3, 4, 5].map((x) => x + r.int(0, 3) * 0);
        let f, total;
        for (let t = 0; t < 300; t++) {
          f = compose(r, 5, r.pick([20, 25, 30]));
          total = f.reduce((p, c, i) => p + c * xs[i], 0);
          if (total % f.reduce((p, c) => p + c, 0) === 0) break;
        }
        const N = f.reduce((p, c) => p + c, 0);
        const mean = total / N;
        return {
          q: `Find the mean number of the data in the table.\nValue (x): ${xs.join('  ')}\nFrequency (f): ${f.join('  ')}`,
          answer: U.num(U.round(mean, 2)),
          distractors: [U.num(U.round(mean + 0.5, 2)), U.num(U.round(mean - 0.5, 2)), U.num(U.round(total / 5, 2)), U.num(U.round(3, 2))].map((x, i) => (x === U.num(U.round(mean, 2)) ? U.num(mean + 1 + i) : x)),
          steps: [`Σf = ${N}`, `Σfx = ${xs.map((x, i) => `${f[i]}×${x}`).join(' + ')} = ${total}`, `Mean = ${total} ÷ ${N} = ${U.num(U.round(mean, 2))}`],
        };
      },
    },
    {
      id: 'grouped-mean', level: 3,
      make(r) {
        const w = 10, start = r.pick([0, 10, 20]);
        const f = compose(r, 5, 20);
        const mids = f.map((_, i) => start + i * w + w / 2);
        const tot = f.reduce((p, c, i) => p + c * mids[i], 0);
        const mean = tot / 20;
        const rows = f.map((c, i) => `${start + i * w} - ${start + (i + 1) * w}: ${c}`).join('   ');
        return {
          q: `Estimate the mean of the grouped data (class : frequency).\n${rows}`,
          answer: U.num(mean),
          distractors: [U.num(mean - 5), U.num(mean + 5), U.num(mean + 2.5), U.num(mean - 2.5)],
          steps: [`Mid-points: ${mids.join(', ')}`, `Σfx = ${f.map((c, i) => `${c}×${mids[i]}`).join(' + ')} = ${tot}`, `Mean = ${tot} ÷ 20 = ${U.num(mean)}`],
        };
      },
    },
    {
      id: 'modal-class', level: 1,
      make(r) {
        const w = 10, start = r.pick([0, 10, 20, 30]);
        let f;
        do { f = compose(r, 5, r.int(20, 30)); } while (f.filter((x) => x === Math.max(...f)).length > 1);
        const cls = (i) => `${start + i * w} - ${start + (i + 1) * w}`;
        const im = f.indexOf(Math.max(...f));
        return {
          q: `Find the modal class.\n${f.map((c, i) => `${cls(i)}: ${c}`).join('   ')}`,
          answer: cls(im),
          distractors: [0, 1, 2, 3, 4].filter((i) => i !== im).map(cls),
          steps: [`The highest frequency is ${f[im]}`, `Modal class = ${cls(im)}`],
        };
      },
    },
    {
      id: 'median-class', level: 3,
      make(r) {
        const w = 10, start = r.pick([0, 10, 20]);
        const f = compose(r, 5, r.int(20, 40));
        const N = f.reduce((p, c) => p + c, 0);
        let cum = 0, im = 0;
        for (let i = 0; i < 5; i++) { cum += f[i]; if (cum >= N / 2) { im = i; break; } }
        const cls = (i) => `${start + i * w} - ${start + (i + 1) * w}`;
        const cums = f.map((_, i) => f.slice(0, i + 1).reduce((p, c) => p + c, 0));
        return {
          q: `In which class does the median lie?\n${f.map((c, i) => `${cls(i)}: ${c}`).join('   ')}`,
          answer: cls(im),
          distractors: [0, 1, 2, 3, 4].filter((i) => i !== im).map(cls),
          steps: [`N = ${N}, N/2 = ${N / 2}`, `Cumulative frequencies: ${cums.join(', ')}`, `The first cumulative frequency ≥ ${N / 2} is ${cums[im]}, so the median class is ${cls(im)}`],
        };
      },
    },
    {
      id: 'effect-on-mean', level: 2,
      make(r) {
        const m = r.int(5, 40), k = r.int(2, 5), d = r.int(1, 10);
        return {
          q: `The mean of a set of numbers is ${m}. Each number is multiplied by ${k} and then ${d} is added. Find the new mean.`,
          answer: m * k + d,
          distractors: [m * k, (m + d) * k, m + k + d, m * k * d],
          steps: [`Multiplying by ${k}: new mean = ${m} × ${k} = ${m * k}`, `Adding ${d}: ${m * k} + ${d} = ${m * k + d}`],
        };
      },
    },
    {
      id: 'combined-mean', level: 3,
      make(r) {
        for (let t = 0; t < 300; t++) {
          const n1 = r.int(5, 20), n2 = r.int(5, 20), m1 = r.int(30, 70), m2 = r.int(30, 70);
          if (m1 === m2 || (n1 * m1 + n2 * m2) % (n1 + n2) !== 0) continue;
          const ans = (n1 * m1 + n2 * m2) / (n1 + n2);
          return {
            q: `The mean mark of ${n1} students in class A is ${m1} and the mean mark of ${n2} students in class B is ${m2}. Find the mean mark of all ${n1 + n2} students.`,
            answer: ans,
            distractors: [(m1 + m2) / 2, ans + 1, ans - 1, Math.abs(m1 - m2)],
            steps: [`Total A = ${n1} × ${m1} = ${n1 * m1}`, `Total B = ${n2} × ${m2} = ${n2 * m2}`, `Mean = ${n1 * m1 + n2 * m2} ÷ ${n1 + n2} = ${ans}`],
          };
        }
        return { q: 'The mean of 10 students is 40 and of 10 other students is 50. Find the combined mean.', answer: 45, distractors: [44, 46, 90], steps: ['(400 + 500) ÷ 20 = 45'] };
      },
    },
  ],
};
