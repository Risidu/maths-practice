// Grade 10 · Unit 19 · Logarithms I
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
const sub = (n) => String(n).split('').map((c) => SUB[c]).join('');
const lg = (a, n) => `log${sub(a)}${n}`;                 // log₂8
const BASES = [2, 3, 4, 5, 6, 7, 10];
const pickBP = (r, maxV = 5000) => { for (;;) { const a = r.pick(BASES), k = r.int(1, 6); if (a ** k <= maxV) return [a, k, a ** k]; } };
export default {
  id: 'g10-u19', grade: 10, unit: 19, title: 'Logarithms I',
  blurb: 'Index form and logarithm form, evaluating logarithms, solving simple log equations and the laws of logarithms.',
  generators: [
    { id: 'index-to-log', level: 1, make(r, U) {
        const [a, k, n] = pickBP(r);
        const ans = `${lg(a, n)} = ${k}`;
        return { q: `Write ${a}${U.sup(k)} = ${n} in logarithm form.`, answer: ans,
          distractors: D(ans, [`${lg(a, k)} = ${n}`, `${lg(k, n)} = ${a}`, `${lg(n, a)} = ${k}`]),
          steps: ['If aˣ = N then logₐN = x.', `Base ${a}, index ${k}, value ${n}.`, ans] };
    } },
    { id: 'log-to-index', level: 1, make(r, U) {
        const [a, k, n] = pickBP(r);
        const ans = `${a}${U.sup(k)} = ${n}`;
        return { q: `Write ${lg(a, n)} = ${k} in index form.`, answer: ans,
          distractors: D(ans, [`${a}${U.sup(n)} = ${k}`, `${k}${U.sup(a)} = ${n}`, `${n}${U.sup(k)} = ${a}`]),
          steps: ['If logₐN = x then aˣ = N.', `The base is ${a} and the logarithm ${k} is the index.`, ans] };
    } },
    { id: 'evaluate-log', level: 1, make(r) {
        const [a, k, n] = pickBP(r, 2000);
        return { q: `Find the value of ${lg(a, n)}.`, answer: k,
          distractors: D(String(k), [String(k + 1), String(k - 1), String(n / a), String(a), String(k + 2)]),
          steps: [`Write ${n} as a power of ${a}: ${n} = ${a}${String(k).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')}.`, `So ${lg(a, n)} = ${k}.`] };
    } },
    { id: 'log-of-fraction', level: 2, make(r, U) {
        const [a, k, n] = pickBP(r, 700);
        return { q: `Find the value of ${lg(a, `(${U.F(1, n)})`)}.`, answer: -k,
          distractors: D(U.num(-k), [String(k), U.num(-n), U.num(-(k + 1)), U.num(-(k - 1)), String(n)]),
          steps: [`${U.F(1, n)} = ${a}${U.sup(-k)}`, `So ${lg(a, `(${U.F(1, n)})`)} = ${U.num(-k)}.`] };
    } },
    { id: 'solve-unknown', level: 2, make(r, U) {
        const [a, k, n] = pickBP(r, 1300), mode = r.int(0, 2);
        if (mode === 0) return { q: `Find x if ${lg(a, n)} = x.`, answer: k,
          distractors: D(String(k), [String(k + 1), String(k - 1), String(a), String(n / a)]),
          steps: [`${a}ˣ = ${n}`, `${n} = ${a}${U.sup(k)}, so x = ${k}.`] };
        if (mode === 1) return { q: `Find x if log${sub('x')}${n} = ${k}.`, answer: a,
          distractors: D(String(a), [String(k), String(a + 1), String(a - 1), String(n / k)]),
          steps: [`x${U.sup(k)} = ${n}`, `${n} = ${a}${U.sup(k)}, so x = ${a}.`] };
        return { q: `Find x if ${lg(a, 'x')} = ${k}.`, answer: n,
          distractors: D(String(n), [String(a * k), String(a + k), String(n + a), String(k ** a)]),
          steps: [`x = ${a}${U.sup(k)}`, `x = ${n}`] };
    } },
    { id: 'special-values', level: 2, make(r) {
        const a = r.pick([2, 3, 5, 7, 10]), b = r.pick([2, 3, 4, 5, 6, 8, 9]), c = r.pick([3, 4, 5, 6, 7, 10]);
        const ans = 1 + 0 + 0;
        return { q: `Find the value of ${lg(a, a)} + ${lg(b, 1)} + ${lg(c, 1)}.`, answer: ans,
          distractors: D(String(ans), ['0', '2', '3', String(a), String(a + b)]),
          steps: [`${lg(a, a)} = 1 because a¹ = a.`, `${lg(b, 1)} = 0 and ${lg(c, 1)} = 0 because a⁰ = 1.`, '1 + 0 + 0 = 1'] };
    } },
    { id: 'product-quotient-law', level: 2, make(r, U) {
        const a = r.pick([2, 3, 5, 10]), m = r.int(1, 4), n = r.int(1, 4), mode = r.bool();
        const x = a ** m, y = a ** n;
        if (mode) return { q: `Simplify and find the value of ${lg(a, x)} + ${lg(a, y)}.`, answer: m + n,
          distractors: D(String(m + n), [String(m * n), String(m + n + 1), String(m + n - 1), String(x + y)]),
          steps: [`logₐx + logₐy = logₐ(xy)`, `${lg(a, x)} + ${lg(a, y)} = ${lg(a, x * y)}`, `${x * y} = ${a}${U.sup(m + n)}, so the value is ${m + n}.`] };
        const big = Math.max(m, n) + 1, bg = a ** big, sm = a ** Math.min(m, n);
        return { q: `Simplify and find the value of ${lg(a, bg)} − ${lg(a, sm)}.`, answer: big - Math.min(m, n),
          distractors: D(String(big - Math.min(m, n)), [String(big + Math.min(m, n)), String(big), String(big - Math.min(m, n) + 1), String(big - Math.min(m, n) - 1)]),
          steps: ['logₐx − logₐy = logₐ(x ÷ y)', `${lg(a, bg)} − ${lg(a, sm)} = ${lg(a, bg / sm)}`, `${bg / sm} = ${a}${U.sup(big - Math.min(m, n))}, so the value is ${big - Math.min(m, n)}.`] };
    } },
    { id: 'power-law', level: 3, make(r, U) {
        const a = r.pick([2, 3, 5, 10]), k = r.int(2, 5), p = r.int(2, 6);
        const base = a ** k;
        return { q: `Find the value of ${p} × ${lg(a, base)}.`, answer: p * k,
          distractors: D(String(p * k), [String(p + k), String(base * p), String(k ** p), String(p * k + a)]),
          steps: [`${lg(a, base)} = ${k}`, `${p} × ${k} = ${p * k}`] };
    } },
    { id: 'combined-laws', level: 3, make(r, U) {
        const a = r.pick([2, 3, 5]), p = r.int(1, 4), q2 = r.int(1, 4), s = r.int(1, 3);
        const x = a ** p, y = a ** q2, z = a ** s;
        const val = p + q2 - s;
        return { q: `Find the value of ${lg(a, x)} + ${lg(a, y)} − ${lg(a, z)}.`, answer: val,
          distractors: D(U.num(val), [U.num(p + q2 + s), U.num(p - q2 + s), U.num(val + 1), U.num(val - 1), U.num(p * q2 - s)]),
          steps: [`${lg(a, x)} = ${p}, ${lg(a, y)} = ${q2}, ${lg(a, z)} = ${s}`, `${p} + ${q2} − ${s} = ${U.num(val)}`] };
    } },
  ],
};
