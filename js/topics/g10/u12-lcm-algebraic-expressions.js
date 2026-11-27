// Grade 10 · Unit 12 · Least Common Multiple of Algebraic Expressions
const mono = (c, ex, U) => {
  const body = Object.keys(ex).sort().filter((v) => ex[v] > 0).map((v) => U.pw(v, ex[v])).join('');
  return (c === 1 && body ? '' : String(c)) + body;
};
const fac = (U, p) => `(${U.lin(1, p)})`;

export default {
  id: 'g10-u12', grade: 10, unit: 12, title: 'Least Common Multiple of Algebraic Expressions',
  blurb: 'LCM of numbers, monomials and expressions that can be factorised.',
  generators: [
    {
      id: 'lcm-numbers', level: 1,
      make(r, U) {
        const a = r.int(4, 24), b = r.int(4, 24);
        if (a === b) return this.make(r, U);
        const l = U.lcm(a, b);
        return {
          q: `Find the LCM of ${a} and ${b}.`,
          answer: l,
          distractors: [a * b, U.gcd(a, b), l * 2, l + Math.min(a, b), Math.max(a, b)],
          steps: [`Multiples of ${a}, ${b} … or use prime factors.`, `LCM = ${a} × ${b} ÷ HCF = ${a * b} ÷ ${U.gcd(a, b)} = ${l}`],
        };
      },
    },
    {
      id: 'lcm-monomial-one-var', level: 1,
      make(r, U) {
        const c1 = r.int(2, 9), c2 = r.int(2, 9), p = r.int(1, 4), q = r.int(1, 4);
        const l = U.lcm(c1, c2), m = Math.max(p, q);
        return {
          q: `Find the LCM of ${mono(c1, { x: p }, U)} and ${mono(c2, { x: q }, U)}.`,
          answer: mono(l, { x: m }, U),
          distractors: [mono(c1 * c2, { x: p + q }, U), mono(l, { x: Math.min(p, q) }, U), mono(U.gcd(c1, c2), { x: m }, U), mono(l, { x: p + q }, U), mono(l * 2, { x: m }, U)],
          steps: [`LCM of ${c1} and ${c2} is ${l}`, `Highest power of x is x${U.sup(m)}`, `LCM = ${mono(l, { x: m }, U)}`],
        };
      },
    },
    {
      id: 'lcm-monomial-two-var', level: 2,
      make(r, U) {
        const c1 = r.int(2, 8), c2 = r.int(2, 8);
        const e1 = { a: r.int(0, 3), b: r.int(0, 3) }, e2 = { a: r.int(0, 3), b: r.int(0, 3) };
        if (e1.a + e1.b === 0 || e2.a + e2.b === 0 || (e1.a === e2.a && e1.b === e2.b)) return this.make(r, U);
        const l = U.lcm(c1, c2), mx = { a: Math.max(e1.a, e2.a), b: Math.max(e1.b, e2.b) }, mn = { a: Math.min(e1.a, e2.a), b: Math.min(e1.b, e2.b) };
        return {
          q: `Find the LCM of ${mono(c1, e1, U)} and ${mono(c2, e2, U)}.`,
          answer: mono(l, mx, U),
          distractors: [mono(c1 * c2, { a: e1.a + e2.a, b: e1.b + e2.b }, U), mono(l, mn, U), mono(U.gcd(c1, c2), mx, U), mono(c1 * c2, mx, U), mono(l, { a: mx.a + 1, b: mx.b }, U)],
          steps: [`LCM of coefficients: LCM(${c1}, ${c2}) = ${l}`, `Take the highest power of each letter: a${U.sup(mx.a)}, b${U.sup(mx.b)}`, `LCM = ${mono(l, mx, U)}`],
        };
      },
    },
    {
      id: 'lcm-three-monomials', level: 2,
      make(r, U) {
        const cs = [r.int(2, 6), r.int(2, 6), r.int(2, 6)], es = cs.map(() => ({ a: r.int(0, 2), b: r.int(0, 2), c: r.int(0, 2) }));
        if (es.some((e) => e.a + e.b + e.c === 0)) return this.make(r, U);
        const l = U.lcm(U.lcm(cs[0], cs[1]), cs[2]);
        const mx = { a: Math.max(...es.map((e) => e.a)), b: Math.max(...es.map((e) => e.b)), c: Math.max(...es.map((e) => e.c)) };
        const mn = { a: Math.min(...es.map((e) => e.a)), b: Math.min(...es.map((e) => e.b)), c: Math.min(...es.map((e) => e.c)) };
        return {
          q: `Find the LCM of ${cs.map((c, i) => mono(c, es[i], U)).join(', ')}.`,
          answer: mono(l, mx, U),
          distractors: [mono(cs[0] * cs[1] * cs[2], mx, U), mono(l, mn, U), mono(l, { a: es[0].a + es[1].a + es[2].a, b: es[0].b + es[1].b + es[2].b, c: es[0].c + es[1].c + es[2].c }, U), mono(l * 2, mx, U), mono(U.lcm(cs[0], cs[1]), mx, U)],
          steps: [`LCM of ${cs.join(', ')} = ${l}`, `Highest powers: a${U.sup(mx.a)}, b${U.sup(mx.b)}, c${U.sup(mx.c)} (letters with power 0 are left out)`, `LCM = ${mono(l, mx, U)}`],
        };
      },
    },
    {
      id: 'lcm-binomial-factors', level: 2,
      make(r, U) {
        const ps = r.sample([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6], 3), [p, q, s] = ps;
        const prod = (arr) => arr.slice().sort((x, y) => x - y).map((v) => fac(U, v)).join('');
        return {
          q: `Find the LCM of ${fac(U, p)}${fac(U, q)} and ${fac(U, q)}${fac(U, s)}.`,
          answer: prod([p, q, s]),
          distractors: [prod([p, q, q, s]), prod([p, s]), fac(U, q), prod([p, q]), prod([q, s])],
          steps: [`The common factor ${fac(U, q)} is taken only once.`, `LCM = ${prod([p, q, s])}`],
        };
      },
    },
    {
      id: 'lcm-difference-of-squares', level: 3,
      make(r, U) {
        const p = r.int(2, 9), s = r.sign();
        return {
          q: `Find the LCM of ${U.poly([1, 0, -p * p])} and ${U.poly([1, s * p, 0])}.`,
          answer: `x(x − ${p})(x + ${p})`,
          distractors: [`(x − ${p})(x + ${p})`, `x(x + ${p})`, `x²(x − ${p})(x + ${p})`, `x(x − ${p})(x + ${p})²`, `x(x − ${p})`],
          steps: [`${U.poly([1, 0, -p * p])} = (x − ${p})(x + ${p})`, `${U.poly([1, s * p, 0])} = x(${U.lin(1, s * p)})`, `Take each different factor once: x, (x − ${p}), (x + ${p})`, `LCM = x(x − ${p})(x + ${p})`],
        };
      },
    },
    {
      id: 'lcm-coefficient-binomials', level: 3,
      make(r, U) {
        const c1 = r.int(2, 7), c2 = r.int(2, 7), p = r.nz(-5, 5), q = r.nz(-5, 5, [p]);
        if (c1 === c2) return this.make(r, U);
        const l = U.lcm(c1, c2), [a, b] = p < q ? [p, q] : [q, p];
        return {
          q: `Find the LCM of ${U.poly([c1, c1 * p])} and ${U.poly([c2, c2 * q])}.`,
          answer: `${l}${fac(U, a)}${fac(U, b)}`,
          distractors: [`${c1 * c2}${fac(U, a)}${fac(U, b)}`, `${l}${fac(U, p)}`, `${U.gcd(c1, c2)}${fac(U, a)}${fac(U, b)}`, `${l}${fac(U, a)}${fac(U, b)}${fac(U, b)}`, `${l}${fac(U, q)}`],
          steps: [`${U.poly([c1, c1 * p])} = ${c1}${fac(U, p)}`, `${U.poly([c2, c2 * q])} = ${c2}${fac(U, q)}`, `LCM of ${c1} and ${c2} is ${l}`, `LCM = ${l}${fac(U, a)}${fac(U, b)}`],
        };
      },
    },
    {
      id: 'lcm-word-problem', level: 2,
      make(r, U) {
        const a = r.int(2, 16), b = r.int(2, 16), c = r.int(2, 16);
        const l = U.lcm(U.lcm(a, b), c);
        if (new Set([a, b, c]).size < 3 || l > 300) return this.make(r, U);
        return {
          q: `Three lights flash every ${a}, ${b} and ${c} seconds. They flash together at 6.00 p.m. After how many seconds will they next flash together?`,
          answer: l,
          distractors: [a * b * c, Math.max(a, b, c), U.lcm(a, b), l * 2, l + Math.max(a, b, c)],
          steps: [`They flash together again after the LCM of ${a}, ${b} and ${c} seconds.`, `LCM = ${l}`],
        };
      },
    },
  ],
};
