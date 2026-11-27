// Grade 11 · Unit 1 · Real Numbers
const SQFREE = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];
const nonSq = (r) => r.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21, 22, 23]);
const co = (k, m) => (k === 1 ? '' : k) + '√' + m;           // k√m
const pick3 = (list, ans) => [...new Set(list)].filter((x) => x !== ans);

export default {
  id: 'g11-u01', grade: 11, unit: 1, title: 'Real Numbers',
  blurb: 'Number sets, rational and irrational numbers, and working with surds.',
  generators: [
    { id: 'which-irrational', level: 1, make(r, U) {
      const m = nonSq(r);
      const sq = r.pick([4, 9, 16, 25, 36, 49, 64, 81, 100]);
      const a = r.int(1, 9), b = r.int(a + 1, 12);
      if (U.gcd(a, b) > 1) return this.make(r, U);
      const opts = [`√${sq}`, U.F(a, b), U.fix(r.int(11, 99) / 10, 1)];
      const all = r.shuffle([`√${m}`, ...opts]);
      return { q: `Which of the following is an irrational number?\n${all.join('     ')}`, answer: `√${m}`, distractors: opts,
        steps: [`√${sq} = ${Math.sqrt(sq)} is a whole number, so it is rational.`, `${U.F(a, b)} and the terminating decimal are rational.`, `${m} is not a perfect square, so √${m} cannot be written as a fraction: it is irrational.`] };
    } },
    { id: 'smallest-set', level: 1, make(r, U) {
      const kind = r.int(0, 3);
      const L = ['Natural numbers', 'Integers', 'Rational numbers', 'Irrational numbers'];
      let n, why;
      if (kind === 0) { const v = r.int(1, 90); n = String(v); why = `${v} is a positive whole number.`; }
      else if (kind === 1) { const v = r.int(1, 90); n = `${U.MINUS}${v}`; why = `${n} is a negative whole number, so it is an integer but not a natural number.`; }
      else if (kind === 2) { const a = r.int(1, 9), b = r.int(a + 1, 13); n = U.F(a, b); if (U.gcd(a, b) > 1) return this.make(r, U); why = `${n} is a fraction of integers, so it is rational but not an integer.`; }
      else { const m = nonSq(r); n = `√${m}`; why = `${m} is not a perfect square, so √${m} is irrational.`; }
      return { q: `Which is the smallest of these sets of numbers that contains ${n}?`, answer: L[kind], distractors: L.filter((_, i) => i !== kind), steps: [why, `The sets grow: Natural ⊂ Integers ⊂ Rational; irrational numbers lie outside them.`, `Answer: ${L[kind]}.`] };
    } },
    { id: 'simplify-surd', level: 1, make(r, U) {
      const k = r.int(2, 9), m = r.pick(SQFREE), n = k * k * m;
      const ans = co(k, m);
      return { q: `Express √${n} in the form k√m, where m is as small as possible.`, answer: ans,
        distractors: pick3([co(k * k, m), `${m}√${k}`, co(k, n), co(k + 1, m), co(m, k * k)], ans).filter((x) => !x.startsWith('1√')),
        steps: [`${n} = ${k * k} × ${m}`, `√${n} = √${k * k} × √${m}`, `= ${ans}`] };
    } },
    { id: 'add-surds', level: 2, make(r, U) {
      const m = r.pick([2, 3, 5, 6, 7]);
      const a = r.int(2, 9), b = r.int(2, 9), c = r.int(1, a + b - 1);
      const res = a + b - c;
      const ans = co(res, m);
      return { q: `Simplify: ${co(a, m)} + ${co(b, m)} ${U.MINUS} ${co(c, m)}`, answer: ans,
        distractors: pick3([co(res + 1, m), co(a + b + c, m), co(res, m * m), co(Math.abs(a - b + c) || 7, m), co(res, 2 * m)], ans),
        steps: [`All terms contain √${m}, so combine the coefficients.`, `${a} + ${b} ${U.MINUS} ${c} = ${res}`, `So the answer is ${ans}.`] };
    } },
    { id: 'multiply-surds', level: 2, make(r, U) {
      const a = r.pick([2, 3, 5, 6, 7, 10, 14, 15]), b = r.pick([2, 3, 5, 6, 8, 10, 12, 18, 20]);
      const prod = a * b; const ans = U.surd(prod);
      const wrong = [`√${a + b}`, U.surd(a + b), `${a * b}`, U.surd(prod * 2), `${U.simplifySqrt(prod).k + 1}√${U.simplifySqrt(prod).m}`];
      return { q: `Simplify: √${a} × √${b}`, answer: ans, distractors: pick3(wrong, ans),
        steps: [`√${a} × √${b} = √(${a} × ${b}) = √${prod}`, `${prod} = ${U.simplifySqrt(prod).k ** 2} × ${U.simplifySqrt(prod).m}`, `So the answer is ${ans}.`] };
    } },
    { id: 'expand-surd-bracket', level: 2, make(r, U) {
      const m = r.pick([2, 3, 5, 7]), p = r.int(2, 9), q = r.int(2, 9);
      const ans = `${p * m} + ${q}√${m}`.replace(/^/, '');
      // √m (p√m + q) = p m + q√m
      return { q: `Expand and simplify: √${m}(${co(p, m)} + ${q})`, answer: `${p * m} + ${co(q, m)}`,
        distractors: [`${p} + ${co(q, m)}`, `${p * m} + ${q}`, `${co(p, m)} + ${co(q, m)}`],
        steps: [`√${m} × ${co(p, m)} = ${p} × (√${m})² = ${p} × ${m} = ${p * m}`, `√${m} × ${q} = ${co(q, m)}`, `Answer: ${p * m} + ${co(q, m)}`] };
    } },
    { id: 'rationalise-simple', level: 3, make(r, U) {
      const m = r.pick([2, 3, 5, 7, 11]), k = r.int(2, 12);
      if (k % m === 0) return this.make(r, U);
      const ans = `${U.F(k, m)}√${m}`;
      return { q: `Rationalise the denominator of ${U.F(k, `√${m}`)}.`, answer: ans,
        distractors: [`${k}√${m}`, `${U.F(k, m * m)}√${m}`, `${U.F(1, k * m)}√${m}`],
        steps: [`Multiply the top and bottom by √${m}.`, `${U.F(k, `√${m}`)} × ${U.F(`√${m}`, `√${m}`)} = ${U.F(`${k}√${m}`, m)}`, `= ${ans}`] };
    } },
    { id: 'rationalise-binomial', level: 3, make(r, U) {
      const pool = [2, 3, 5, 6, 7]; const a = r.pick(pool.filter((x) => x > 2)); const b = r.pick(pool.filter((x) => x < a));
      const d = a - b;
      const f = (x, y, den) => (den === 1 ? `√${x} ${y} √${b}` : U.F(`√${x} ${y} √${b}`, den));
      const ans = d === 1 ? `√${a} ${U.MINUS} √${b}` : U.F(`√${a} ${U.MINUS} √${b}`, d);
      const wr = [U.F(`√${a} + √${b}`, d), U.F(`√${a} ${U.MINUS} √${b}`, a + b), U.F(`√${a} + √${b}`, a + b), `√${a} + √${b}`];
      return { q: `Rationalise the denominator of ${U.F(1, `√${a} + √${b}`)}.`, answer: ans, distractors: pick3(wr, ans),
        steps: [`Multiply top and bottom by (√${a} ${U.MINUS} √${b}).`, `Denominator: (√${a} + √${b})(√${a} ${U.MINUS} √${b}) = ${a} ${U.MINUS} ${b} = ${d}`, `Answer: ${ans}`] };
    } },
  ],
};
