// Grade 10 · Unit 24 · Arithmetic Progressions
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
export default {
  id: 'g10-u24', grade: 10, unit: 24, title: 'Arithmetic Progressions',
  blurb: 'Common difference, nth term Tₙ = a + (n − 1)d, and the sum of the first n terms.',
  generators: [
    { id: 'next-term', level: 1, make(r, U) {
        const a = r.int(-10, 20), d = r.nz(-8, 9), s = [0, 1, 2, 3].map((i) => a + i * d);
        return { q: `Write the next term of the arithmetic progression ${s.map(U.num).join(', ')}, …`, answer: a + 4 * d,
          steps: [`Common difference = ${U.num(s[1])} − ${U.num(s[0])} = ${U.num(d)}`, `Next term = ${U.num(s[3])} + (${U.num(d)}) = ${U.num(a + 4 * d)}`] };
    } },
    { id: 'common-diff', level: 1, make(r, U) {
        const a = r.int(-10, 30), d = r.nz(-9, 9), s = [0, 1, 2, 3].map((i) => a + i * d);
        return { q: `Find the common difference of the arithmetic progression ${s.map(U.num).join(', ')}, …`, answer: d,
          distractors: D(U.num(d), [U.num(-d), U.num(d + 1), U.num(d - 1), U.num(d * 2)]),
          steps: [`d = second term − first term`, `= ${U.num(s[1])} − ${U.num(s[0])} = ${U.num(d)}`] };
    } },
    { id: 'sum-natural', level: 1, make(r, U) {
        const n = r.int(10, 60);
        return { q: `Find the sum of the first ${n} natural numbers: 1 + 2 + 3 + … + ${n}.`, answer: n * (n + 1) / 2,
          steps: ['a = 1, d = 1', `S = ${U.F('n', 2)}[2a + (n − 1)d] = ${U.F(n, 2)}[2 + ${n - 1}]`, `= ${n * (n + 1) / 2}`] };
    } },
    { id: 'nth-term-value', level: 2, make(r, U) {
        const a = r.int(-8, 20), d = r.nz(-6, 8), n = r.int(10, 40);
        return { q: `The first term of an arithmetic progression is ${U.num(a)} and the common difference is ${U.num(d)}. Find the ${n}th term.`, answer: a + (n - 1) * d,
          steps: ['Tₙ = a + (n − 1)d', `T${n} = ${U.num(a)} + ${n - 1} × (${U.num(d)})`, `= ${U.num(a + (n - 1) * d)}`] };
    } },
    { id: 'nth-term-formula', level: 2, make(r, U) {
        const a = r.int(-5, 20), d = r.nz(-6, 8), s = [0, 1, 2].map((i) => a + i * d);
        const f = (c1, c0) => `Tₙ = ${U.lin(c1, c0, 'n')}`;
        const ans = f(d, a - d);
        return { q: `Find the formula for the nth term Tₙ of the arithmetic progression ${s.map(U.num).join(', ')}, …`, answer: ans,
          distractors: D(ans, [f(d, a), f(a, d), f(d, a + d), f(-d, a - d)]),
          steps: ['Tₙ = a + (n − 1)d', `= ${U.num(a)} + (n − 1)(${U.num(d)})`, `= ${U.lin(d, a - d, 'n')}`] };
    } },
    { id: 'find-n', level: 2, make(r, U) {
        const a = r.int(-10, 15), d = r.nz(2, 9) * r.sign(), n = r.int(8, 35), last = a + (n - 1) * d;
        return { q: `How many terms are in the arithmetic progression ${U.num(a)}, ${U.num(a + d)}, ${U.num(a + 2 * d)}, …, ${U.num(last)}?`, answer: n,
          steps: ['Tₙ = a + (n − 1)d', `${U.num(last)} = ${U.num(a)} + (n − 1)(${U.num(d)})`, `n − 1 = ${U.num(last - a)} ÷ ${U.num(d)} = ${n - 1}`, `n = ${n}`] };
    } },
    { id: 'sum-n-terms', level: 3, make(r, U) {
        const a = r.int(-5, 15), d = r.nz(-4, 8), n = r.int(6, 25), S = n * (2 * a + (n - 1) * d) / 2;
        return { q: `Find the sum of the first ${n} terms of the arithmetic progression with first term ${U.num(a)} and common difference ${U.num(d)}.`, answer: S,
          steps: [`Sₙ = ${U.F('n', 2)}[2a + (n − 1)d]`, `S${n} = ${U.F(n, 2)}[2(${U.num(a)}) + ${n - 1}(${U.num(d)})]`, `= ${U.F(n, 2)} × ${U.num(2 * a + (n - 1) * d)} = ${U.num(S)}`] };
    } },
    { id: 'find-a-from-term', level: 3, make(r, U) {
        const a = r.int(-10, 20), d = r.nz(-6, 8), n = r.int(6, 20), T = a + (n - 1) * d;
        return { q: `The ${n}th term of an arithmetic progression is ${U.num(T)} and its common difference is ${U.num(d)}. Find the first term.`, answer: a,
          steps: ['Tₙ = a + (n − 1)d', `${U.num(T)} = a + ${n - 1} × (${U.num(d)})`, `a = ${U.num(T)} − (${U.num((n - 1) * d)}) = ${U.num(a)}`] };
    } },
    { id: 'two-terms', level: 3, make(r, U) {
        const a = r.int(-6, 20), d = r.nz(-5, 8), m = r.int(2, 6), n = m + r.int(2, 6);
        const Tm = a + (m - 1) * d, Tn = a + (n - 1) * d;
        return { q: `In an arithmetic progression T${m} = ${U.num(Tm)} and T${n} = ${U.num(Tn)}. Find the common difference.`, answer: d,
          distractors: D(U.num(d), [U.num(-d), U.num(d + 1), U.num(d - 1), U.num(Tn - Tm)]),
          steps: [`T${n} − T${m} = (${n} − ${m})d`, `${U.num(Tn)} − (${U.num(Tm)}) = ${n - m}d`, `d = ${U.num(Tn - Tm)} ÷ ${n - m} = ${U.num(d)}`] };
    } },
  ],
};
