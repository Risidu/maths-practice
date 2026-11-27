// Grade 10 · Unit 7 · Factors of Quadratic Expressions
const mulP = (p, q) => { const o = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => { o[i + j] += a * b; })); return o; };
// canonical product-of-factors string; each factor is [a, b] meaning ax + b (a > 0)
const fac = (U, f, g) => [f, g].sort((x, y) => (x[1] / x[0] - y[1] / y[0]) || (x[0] - y[0])).map(([a, b]) => `(${U.lin(a, b)})`).join('');
const facWrongs = (U, f, g) => {
  const c = [[[f[0], -f[1]], g], [[f[0], -f[1]], [g[0], -g[1]]], [f, [g[0], g[1] + 1]], [f, [g[0], g[1] - 1]], [[f[0], f[1] + 1], g], [[f[0], f[1] - 1], g]];
  return c.filter(([x, y]) => x[1] !== 0 && y[1] !== 0).map(([x, y]) => fac(U, x, y));
};

export default {
  id: 'g10-u07', grade: 10, unit: 7, title: 'Factors of Quadratic Expressions',
  blurb: 'Factorise trinomials, differences of squares and perfect squares, and solve quadratic equations by factors.',
  generators: [
    {
      id: 'monic-positive', level: 1,
      make(r, U) {
        const p = r.int(1, 9), q = r.int(1, 9);
        return {
          q: `Factorise: ${U.poly([1, p + q, p * q])}`, answer: fac(U, [1, p], [1, q]), distractors: facWrongs(U, [1, p], [1, q]),
          steps: [`Find two numbers with sum ${p + q} and product ${p * q}.`, `They are ${Math.min(p, q)} and ${Math.max(p, q)}.`, `${U.poly([1, p + q, p * q])} = ${fac(U, [1, p], [1, q])}`],
        };
      },
    },
    {
      id: 'difference-of-squares', level: 1,
      make(r, U) {
        const a = r.int(1, 6), b = r.int(1, 12);
        const ans = fac(U, [a, b], [a, -b]);
        return {
          q: `Factorise: ${U.poly([a * a, 0, -b * b])}`, answer: ans,
          distractors: [fac(U, [a, b], [a, b]), fac(U, [a, -b], [a, -b]), fac(U, [a, b], [1, -b * b / a === Math.floor(b * b / a) ? b * b / a : b * b]), fac(U, [a, b + 1], [a, -b - 1])],
          steps: [`${U.poly([a * a, 0, -b * b])} = (${U.lin(a, 0)})² − ${b}²`, `a² − b² = (a + b)(a − b)`, `= ${ans}`],
        };
      },
    },
    {
      id: 'monic-negative-both', level: 2,
      make(r, U) {
        const p = r.int(1, 9), q = r.int(1, 9);
        return {
          q: `Factorise: ${U.poly([1, -(p + q), p * q])}`, answer: fac(U, [1, -p], [1, -q]), distractors: [fac(U, [1, p], [1, q]), ...facWrongs(U, [1, -p], [1, -q])],
          steps: [`The product ${p * q} is positive and the sum ${-(p + q)} is negative, so both numbers are negative.`, `They are ${-Math.max(p, q)} and ${-Math.min(p, q)}.`, `= ${fac(U, [1, -p], [1, -q])}`],
        };
      },
    },
    {
      id: 'monic-mixed-signs', level: 2,
      make(r, U) {
        const p = r.int(1, 10), q = -r.int(1, 10);
        if (p + q === 0 && r.bool(0.5)) return this.make(r, U);
        return {
          q: `Factorise: ${U.poly([1, p + q, p * q])}`, answer: fac(U, [1, p], [1, q]), distractors: [fac(U, [1, -p], [1, -q]), ...facWrongs(U, [1, p], [1, q])],
          steps: [`The product ${p * q} is negative, so the two numbers have opposite signs.`, `Numbers with product ${p * q} and sum ${p + q}: ${p} and ${q}.`, `= ${fac(U, [1, p], [1, q])}`],
        };
      },
    },
    {
      id: 'perfect-square', level: 2,
      make(r, U) {
        const a = r.int(1, 5), b = r.nz(-8, 8);
        return {
          q: `Factorise: ${U.poly([a * a, 2 * a * b, b * b])}`, answer: `(${U.lin(a, b)})²`,
          distractors: [`(${U.lin(a, -b)})²`, fac(U, [a, b], [a, -b]), `(${U.lin(a * a, b)})²`, fac(U, [a, b], [a, b + 1])],
          steps: [`First term (${U.lin(a, 0)})², last term ${Math.abs(b)}², and middle term = 2 × ${U.lin(a, 0)} × ${b}.`, `So it is a perfect square: (${U.lin(a, b)})²`],
        };
      },
    },
    {
      id: 'evaluate-difference-squares', level: 2,
      make(r, U) {
        const s = r.pick([10, 20, 50, 100, 200]); const b = r.int(1, s / 2 - 1), a = s - b;
        return {
          q: `Using factors, evaluate ${a}² − ${b}².`, answer: s * (a - b),
          distractors: [a * a - b, s + (a - b), a * b, s * (a - b) + 2 * b],
          steps: [`${a}² − ${b}² = (${a} + ${b})(${a} − ${b})`, `= ${s} × ${a - b}`, `= ${s * (a - b)}`],
        };
      },
    },
    {
      id: 'non-monic', level: 3,
      make(r, U) {
        const g = (x, y) => { x = Math.abs(x); y = Math.abs(y); while (y) [x, y] = [y, x % y]; return x; };
        const a1 = r.int(1, 4), a2 = r.int(1, 4), b1 = r.nz(-7, 7), b2 = r.nz(-7, 7);
        if ((a1 === 1 && a2 === 1) || g(a1, b1) !== 1 || g(a2, b2) !== 1) return this.make(r, U);
        const co = mulP([a1, b1], [a2, b2]); if (co[1] === 0) return this.make(r, U);
        return {
          q: `Factorise: ${U.poly(co)}`, answer: fac(U, [a1, b1], [a2, b2]), distractors: [...facWrongs(U, [a1, b1], [a2, b2]), fac(U, [a1, b2], [a2, b1])],
          steps: [`Find two numbers with product ${co[0]} × ${co[2]} = ${co[0] * co[2]} and sum ${co[1]}: ${a1 * b2} and ${a2 * b1}.`, `Split the middle term: ${U.poly([co[0], a1 * b2, 0])} ${U.signed(a2 * b1)}x ${U.signed(co[2])}`, `Group and take out common factors: ${fac(U, [a1, b1], [a2, b2])}`],
        };
      },
    },
    {
      id: 'common-factor-first', level: 3,
      make(r, U) {
        const k = r.int(2, 6), p = r.nz(-6, 6), q = r.nz(-6, 6);
        if (p === q) return this.make(r, U);
        return {
          q: `Factorise completely: ${U.poly([k, k * (p + q), k * p * q])}`, answer: `${k}${fac(U, [1, p], [1, q])}`,
          distractors: [fac(U, [1, p], [1, q]), `${k}${fac(U, [1, -p], [1, -q])}`, `${k}${fac(U, [1, p + 1], [1, q])}`, `${k * k}${fac(U, [1, p], [1, q])}`],
          steps: [`Take out the common factor ${k}: ${k}(${U.poly([1, p + q, p * q])})`, `Factorise the trinomial: ${fac(U, [1, p], [1, q])}`, `= ${k}${fac(U, [1, p], [1, q])}`],
        };
      },
    },
    {
      id: 'solve-by-factors', level: 3,
      make(r, U) {
        const p = r.nz(-9, 9), q = r.nz(-9, 9); if (p === q) return this.make(r, U);
        const ans = [-p, -q].sort((x, y) => x - y); const f = (x, y) => `x = ${U.num(x)} or x = ${U.num(y)}`; const w = [p, q].sort((x, y) => x - y);
        return {
          q: `Solve: ${U.poly([1, p + q, p * q])} = 0`, answer: f(ans[0], ans[1]),
          distractors: [f(w[0], w[1]), f(-ans[0] + 1, ans[1]), f(ans[0], -ans[1])],
          steps: [`${U.poly([1, p + q, p * q])} = ${fac(U, [1, p], [1, q])} = 0`, `So x ${U.signed(p)} = 0 or x ${U.signed(q)} = 0`, `${f(ans[0], ans[1])}`],
        };
      },
    },
  ],
};
