// Grade 11 · Unit 3 · Indices and Logarithms II
const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
const sub = (n) => String(n).split('').map((c) => SUB[c]).join('');
const f1 = (x) => (typeof x === 'number' ? (x < 0 ? '\u2212' + -x : String(x)) : String(x));
const uniq = (arr, ans) => [...new Set(arr.map(f1))].filter((x) => x !== f1(ans));
const lg = (b, x) => `log${sub(b)} ${x}`;

export default {
  id: 'g11-u03', grade: 11, unit: 3, title: 'Indices and Logarithms II',
  blurb: 'Laws of logarithms, simplifying and solving logarithmic equations.',
  generators: [
    { id: 'log-of-power', level: 1, make(r, U) {
      const b = r.pick([2, 3, 4, 5, 6, 7, 10]); const e = r.int(2, 5); const v = b ** e;
      return { q: `Find the value of ${lg(b, v)}.`, answer: e,
        distractors: uniq([e + 1, e - 1, v / b, b * e, v - b, e + 2], e),
        steps: [`${v} = ${b}${U.sup(e)}`, `${lg(b, v)} = ${lg(b, `${b}${U.sup(e)}`)} = ${e}`] };
    } },
    { id: 'log-sum', level: 2, make(r, U) {
      const b = r.pick([2, 3, 5, 10]); const i = r.int(1, 3), j = r.int(1, 3);
      return { q: `Find the value of ${lg(b, b ** i)} + ${lg(b, b ** j)}.`, answer: i + j,
        distractors: uniq([i * j, i + j + 1, i + j - 1, b ** (i + j), Math.abs(i - j) + 3], i + j),
        steps: [`${lg(b, b ** i)} = ${i} and ${lg(b, b ** j)} = ${j}`, `${i} + ${j} = ${i + j}`, `(Or: log a + log b = log ab, so ${lg(b, b ** i * b ** j)} = ${i + j}.)`] };
    } },
    { id: 'log-difference', level: 2, make(r, U) {
      const b = r.pick([2, 3, 5]); const i = r.int(3, 5), j = r.int(1, i - 1);
      return { q: `Find the value of ${lg(b, b ** i)} ${U.MINUS} ${lg(b, b ** j)}.`, answer: i - j,
        distractors: uniq([i + j, i * j, i - j + 1, i - j - 1, b ** (i - j)], i - j),
        steps: [`${lg(b, b ** i)} = ${i} and ${lg(b, b ** j)} = ${j}`, `${i} ${U.MINUS} ${j} = ${i - j}`, `(Or: log a ${U.MINUS} log b = log ${U.F('a', 'b')}.)`] };
    } },
    { id: 'log-power-law', level: 2, make(r, U) {
      const b = r.pick([2, 3, 5, 10]); const i = r.int(1, 3), n = r.int(2, 4);
      return { q: `Find the value of ${n} log${sub(b)} ${b ** i}.`, answer: n * i,
        distractors: uniq([n + i, i, n * i + 1, n ** i, b ** (n * i), n * i - 1], n * i),
        steps: [`n log a = log aⁿ, or find the log first: ${lg(b, b ** i)} = ${i}`, `${n} × ${i} = ${n * i}`] };
    } },
    { id: 'given-log2', level: 2, make(r, U) {
      const a = 0.301; // log 2
      const items = [['4', 2 * a, 'log 4 = 2 log 2'], ['8', 3 * a, 'log 8 = 3 log 2'], ['16', 4 * a, 'log 16 = 4 log 2'], ['5', 1 - a, 'log 5 = log (10 ÷ 2) = log 10 − log 2 = 1 − log 2'], ['20', 1 + a, 'log 20 = log 2 + log 10 = log 2 + 1'], ['200', 2 + a, 'log 200 = log 2 + log 100 = log 2 + 2'], ['25', 2 - 2 * a, 'log 25 = log (100 ÷ 4) = 2 − 2 log 2'], ['50', 2 - a, 'log 50 = log (100 ÷ 2) = 2 − log 2'], ['40', 1 + 2 * a, 'log 40 = log 4 + log 10 = 2 log 2 + 1'], ['400', 2 + 2 * a, 'log 400 = log 4 + log 100 = 2 log 2 + 2'], ['32', 5 * a, 'log 32 = 5 log 2'], ['64', 6 * a, 'log 64 = 6 log 2'], ['125', 3 - 3 * a, 'log 125 = 3 log 5 = 3 (1 − log 2)']];
      const [n, val, how] = r.pick(items); const f = (x) => U.fixed(x, 4);
      const pool = [val + a, val - a, val + 1, val - 1, 2 * val, val + 2 * a, val / 2].filter((x) => x > 0);
      return { q: `Given that log₁₀ 2 = 0.3010, find the value of log₁₀ ${n}.`, answer: f(val),
        distractors: uniq(pool.map(f), f(val)),
        steps: [how, `Substitute log 2 = 0.3010.`, `log ${n} = ${f(val)}`] };
    } },
    { id: 'single-log', level: 3, make(r, U) {
      const a = r.int(2, 7), n = r.int(2, 3), b = r.int(2, 9); const res = a ** n * b;
      const ans = `log ${res}`;
      return { q: `Express ${n} log ${a} + log ${b} as a single logarithm.`, answer: ans,
        distractors: uniq([`log ${a * n * b}`, `log ${a ** n + b}`, `log ${a * b}`, `log ${(a + b) * n}`, `log ${res + a}`, `log ${res - b}`], ans),
        steps: [`${n} log ${a} = log ${a}${U.sup(n)} = log ${a ** n}`, `log ${a ** n} + log ${b} = log (${a ** n} × ${b})`, `= ${ans}`] };
    } },
    { id: 'find-base-or-number', level: 3, make(r, U) {
      const x = r.int(2, 6), k = r.int(2, 4); const N = x ** k;
      if (r.bool()) return { q: `Solve for x: logₓ ${N} = ${k}`, answer: x,
        distractors: uniq([N / k, k, N - k, x + 1, x * 2, x - 1], x),
        steps: [`Write in index form: x${U.sup(k)} = ${N}`, `x = ${x} because ${x}${U.sup(k)} = ${N}`] };
      const b = r.pick([2, 3, 5]); const kk = r.int(2, 4); const v = b ** kk;
      return { q: `Solve for x: log${sub(b)} x = ${kk}`, answer: v,
        distractors: uniq([b * kk, kk ** b, v + b, v - b, v * b], v),
        steps: [`Write in index form: x = ${b}${U.sup(kk)}`, `x = ${v}`] };
    } },
    { id: 'log-equation', level: 3, make(r, U) {
      const b = r.pick([2, 3, 10]); const d = r.int(1, b === 10 ? 3 : 4); const c = r.int(1, 9); const x = b ** d - c; if (x < 1) return this.make(r, U);
      return { q: `Solve for x: log${sub(b)} (x + ${c}) = ${d}`, answer: x,
        distractors: uniq([b ** d + c, b * d - c, d - c, b ** d, x + c, x + 1], x),
        steps: [`Index form: x + ${c} = ${b}${U.sup(d)} = ${b ** d}`, `x = ${b ** d} ${U.MINUS} ${c} = ${x}`] };
    } },
  ],
};
