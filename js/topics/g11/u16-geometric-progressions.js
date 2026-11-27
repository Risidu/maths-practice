import * as U from '../../lib/util.js';

const seq = (a, r, n) => Array.from({ length: n }, (_, i) => a * r ** i);
const list = (arr) => arr.map((v) => U.num(v)).join(', ');
const fracR = [[1, 2], [1, 3], [2, 3], [3, 2]];

const ord = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'));
export default {
  id: 'g11-u16', grade: 11, unit: 16, title: 'Geometric Progressions',
  blurb: 'Common ratio, nth term, finding terms and sum of the first n terms of a geometric progression.',
  generators: [
    {
      id: 'common-ratio', level: 1,
      make(r) {
        const a = r.int(1, 6), k = r.pick([2, 3, 4, 5, -2, -3]);
        const s = seq(a, k, 4);
        return {
          q: `Find the common ratio of the geometric progression ${list(s)}, …`,
          answer: k,
          distractors: [s[1] - s[0], k + 1, -k],
          steps: [`Common ratio = second term ÷ first term`, `= ${U.num(s[1])} ÷ ${U.num(s[0])} = ${U.num(k)}`],
        };
      },
    },
    {
      id: 'next-term', level: 1,
      make(r) {
        const a = r.int(1, 5), k = r.pick([2, 3, 4, 5]);
        const s = seq(a, k, 5);
        return {
          q: `Write the next term of the geometric progression ${list(s.slice(0, 4))}, …`,
          answer: s[4],
          distractors: [s[3] + (s[3] - s[2]), s[3] * k * k, s[3] + k],
          steps: [`r = ${s[1]} ÷ ${s[0]} = ${k}`, `Next term = ${s[3]} × ${k} = ${s[4]}`],
        };
      },
    },
    {
      id: 'nth-term', level: 2,
      make(r) {
        const a = r.int(1, 6), k = r.pick([2, 3, 4, 5]), n = r.int(4, 7);
        const t = a * k ** (n - 1);
        return {
          q: `The first term of a G.P. is ${a} and the common ratio is ${k}. Find the ${ord(n)} term.`,
          answer: t,
          distractors: [a * k ** n, a * k * (n - 1), (a * k) ** (n - 1)],
          steps: [`Tₙ = a rⁿ⁻¹`, `T${n} = ${a} × ${k}^${n - 1}`, `= ${t}`],
        };
      },
    },
    {
      id: 'find-ratio-from-terms', level: 2,
      make(r) {
        const a = r.int(1, 5), k = r.pick([2, 3, 4]), i = r.int(2, 3);
        const t2 = a * k, t4 = a * k ** 3;
        return {
          q: `In a geometric progression the 2nd term is ${t2} and the 4th term is ${t4}. Find the common ratio (positive).`,
          answer: k,
          distractors: [k * k, k + 1, (t4 - t2) / 2],
          steps: [`T₄ ÷ T₂ = r²`, `${t4} ÷ ${t2} = ${k * k}`, `r = ${k}`],
        };
      },
    },
    {
      id: 'sum-n-terms', level: 2,
      make(r) {
        const a = r.int(1, 5), k = r.pick([2, 3]), n = r.int(3, 6);
        const S = (a * (k ** n - 1)) / (k - 1);
        return {
          q: `Find the sum of the first ${n} terms of the G.P. ${list(seq(a, k, 3))}, …`,
          answer: S,
          distractors: [S + a, S - a * k, a * k ** n],
          steps: [`S = a(rⁿ − 1)/(r − 1)`, `= ${a}(${k}^${n} − 1)/(${k} − 1)`, `= ${a} × ${k ** n - 1} ÷ ${k - 1} = ${S}`],
        };
      },
    },
    {
      id: 'which-term', level: 3,
      make(r) {
        const a = r.int(1, 4), k = r.pick([2, 3]), n = r.int(5, 9);
        const t = a * k ** (n - 1);
        return {
          q: `Which term of the G.P. ${list(seq(a, k, 3))}, … is equal to ${t}?`,
          answer: `${ord(n)} term`,
          distractors: [`${ord(n + 1)} term`, `${ord(n - 1)} term`, `${ord(n + 2)} term`],
          steps: [`a rⁿ⁻¹ = ${t}`, `${k}ⁿ⁻¹ = ${t / a}`, `n − 1 = ${n - 1}, so n = ${n}`],
        };
      },
    },
    {
      id: 'fractional-ratio', level: 3,
      make(r) {
        const [p, q] = r.pick([[1, 2], [1, 3], [2, 3]]);
        const m = r.int(2, 4);
        const a = q ** m * r.int(1, 3);
        const t = [a, (a * p) / q, (a * p * p) / (q * q)];
        if (t.some((v) => v % 1)) return this.make(r);
        const n = m + 1;
        const nth = (a * p ** (n - 1)) / q ** (n - 1);
        if (nth % 1) return this.make(r);
        return {
          q: `Find the ${ord(n)} term of the G.P. ${list(t)}, …`,
          answer: nth,
          distractors: [nth * 2, t[2] - (t[1] - t[2]), nth + 1],
          steps: [`r = ${t[1]} ÷ ${t[0]} = ${U.fr(p, q)}`, `T${n} = ${a} × (${U.fr(p, q)})^${n - 1}`, `= ${nth}`],
        };
      },
    },
    {
      id: 'word-population', level: 3,
      make(r) {
        const P = r.int(1, 5) * 1000, k = r.pick([2, 3]), n = r.int(3, 5);
        return {
          q: `A bacteria culture of ${P} cells multiplies by ${k} every hour. How many cells are there after ${n} hours?`,
          answer: P * k ** n,
          distractors: [P * k * n, P * k ** (n - 1), P + k ** n],
          steps: [`This is a G.P. with a = ${P}, r = ${k}`, `After ${n} hours: ${P} × ${k}^${n}`, `= ${P * k ** n}`],
        };
      },
    },
  ],
};
