// Grade 10 · Unit 4 · Binomial Expressions (expanding products of binomials)
const mulP = (p, q) => { const o = Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => { o[i + j] += a * b; })); return o; };
const addP = (p, q, s = 1) => { const n = Math.max(p.length, q.length); const P = Array(n - p.length).fill(0).concat(p), Q = Array(n - q.length).fill(0).concat(q); return P.map((v, i) => v + s * Q[i]); };
// plausible-wrong polynomial strings: one coefficient flipped / nudged
const wrongs = (U, co) => {
  const out = [];
  co.forEach((v, i) => {
    for (const nv of [-v, v + 1, v - 1]) { const c = co.slice(); c[i] = nv; if (c[0] !== 0) out.push(U.poly(c)); }
  });
  return out;
};

export default {
  id: 'g10-u04', grade: 10, unit: 4, title: 'Binomial Expressions',
  blurb: 'Expand products of binomial expressions, squares and differences of squares.',
  generators: [
    {
      id: 'distribute', level: 1,
      make(r, U) {
        const k = r.int(2, 9), a = r.int(1, 6), b = r.nz(-9, 9);
        const co = [k * a, k * b];
        return {
          q: `Expand: ${k}(${U.lin(a, b)})`, answer: U.poly(co),
          distractors: [U.poly([k * a, b]), U.poly([k + a, k * b]), U.poly([k * a, k + b]), ...wrongs(U, co)],
          steps: [`Multiply each term inside the bracket by ${k}.`, `${k} × ${U.term(a, 'x', 1, true)} = ${U.term(k * a, 'x', 1, true)}`, `${k} × (${U.num(b)}) = ${U.num(k * b)}`, `Answer: ${U.poly(co)}`],
        };
      },
    },
    {
      id: 'x-plus-a-x-plus-b', level: 1,
      make(r, U) {
        const a = r.int(1, 9), b = r.int(1, 9); const co = [1, a + b, a * b];
        return {
          q: `Expand: (x + ${a})(x + ${b})`, answer: U.poly(co),
          distractors: [U.poly([1, a * b, a + b]), U.poly([1, a + b, a + b]), U.poly([1, 0, a * b]), ...wrongs(U, co)],
          steps: [`(x + ${a})(x + ${b}) = x² + ${b}x + ${a}x + ${a * b}`, `= ${U.poly(co)}`],
        };
      },
    },
    {
      id: 'expand-single-brackets-neg', level: 2,
      make(r, U) {
        const k = r.int(2, 8), a = r.int(1, 5), b = r.int(1, 9);
        const co = [-k * a, k * b];
        return {
          q: `Expand: −${k}(${U.lin(a, -b)})`, answer: U.poly(co),
          distractors: [U.poly([-k * a, -k * b]), U.poly([k * a, k * b]), U.poly([-k * a, k + b]), ...wrongs(U, co)],
          steps: [`−${k} × ${U.term(a, 'x', 1, true)} = ${U.term(-k * a, 'x', 1, true)}`, `−${k} × (−${b}) = +${k * b}`, `Answer: ${U.poly(co)}`],
        };
      },
    },
    {
      id: 'x-plus-p-x-plus-q-signs', level: 2,
      make(r, U) {
        const p = r.nz(-9, 9), q = r.nz(-9, 9); const co = [1, p + q, p * q];
        return {
          q: `Expand: (${U.lin(1, p)})(${U.lin(1, q)})`, answer: U.poly(co),
          distractors: [U.poly([1, p + q, -p * q]), U.poly([1, p * q, p + q]), U.poly([1, -(p + q), p * q]), ...wrongs(U, co)],
          steps: [`(x ${p < 0 ? '−' : '+'} ${Math.abs(p)})(x ${q < 0 ? '−' : '+'} ${Math.abs(q)}) = x² ${U.signed(q)}x ${U.signed(p)}x ${U.signed(p * q)}`, `x-terms: ${U.num(p)}x + ${U.num(q)}x = ${U.num(p + q)}x`, `Answer: ${U.poly(co)}`],
        };
      },
    },
    {
      id: 'ax-b-cx-d', level: 2,
      make(r, U) {
        const a = r.int(1, 4), c = r.int(1, 4), b = r.nz(-6, 6), d = r.nz(-6, 6);
        const co = mulP([a, b], [c, d]);
        return {
          q: `Expand and simplify: (${U.lin(a, b)})(${U.lin(c, d)})`, answer: U.poly(co),
          distractors: [U.poly([a * c, a * d, b * d]), U.poly([a * c, a * d - b * c, b * d]), U.poly([a * c, a * d + b * c, -b * d]), ...wrongs(U, co)],
          steps: [`${U.term(a, 'x', 1, true)} × ${U.term(c, 'x', 1, true)} = ${U.term(a * c, 'x', 2, true)}`, `Cross terms: ${U.term(a * d, 'x', 1, true)} and ${U.term(b * c, 'x', 1, true)} give ${U.term(a * d + b * c, 'x', 1, true)}`, `Constant: ${b} × ${d} = ${b * d}`, `Answer: ${U.poly(co)}`],
        };
      },
    },
    {
      id: 'square-of-binomial', level: 2,
      make(r, U) {
        const a = r.int(1, 5), b = r.nz(-8, 8); const co = [a * a, 2 * a * b, b * b];
        return {
          q: `Expand: (${U.lin(a, b)})²`, answer: U.poly(co),
          distractors: [U.poly([a * a, 0, b * b]), U.poly([a * a, a * b, b * b]), U.poly([a * a, 2 * a * b, -b * b]), U.poly([a * a, -2 * a * b, b * b])],
          steps: [`(p + q)² = p² + 2pq + q² with p = ${U.term(a, 'x', 1, true)}, q = ${U.num(b)}`, `p² = ${U.term(a * a, 'x', 2, true)}, 2pq = ${U.term(2 * a * b, 'x', 1, true)}, q² = ${b * b}`, `Answer: ${U.poly(co)}`],
        };
      },
    },
    {
      id: 'difference-of-squares', level: 2,
      make(r, U) {
        const a = r.int(1, 6), b = r.int(1, 9); const co = [a * a, 0, -b * b];
        return {
          q: `Expand: (${U.lin(a, b)})(${U.lin(a, -b)})`, answer: U.poly(co),
          distractors: [U.poly([a * a, 0, b * b]), U.poly([a * a, 2 * a * b, -b * b]), U.poly([a * a, -2 * a * b, b * b]), U.poly([a, 0, -b])],
          steps: [`The middle terms cancel: ${U.term(a * b, 'x', 1, true)} and ${U.term(-a * b, 'x', 1, true)}`, `(p + q)(p − q) = p² − q²`, `Answer: ${U.poly(co)}`],
        };
      },
    },
    {
      id: 'evaluate-using-expansion', level: 2,
      make(r, U) {
        const base = r.pick([50, 100, 200, 30, 40, 60]); const d = r.int(1, 4);
        const t = r.int(0, 2);
        if (t === 0) { const n = base + d; return { q: `Evaluate ${n}² by writing ${n} = ${base} + ${d} and expanding.`, answer: n * n, distractors: [base * base + d * d, n * n + 2 * base * d, n * n - 2 * d * d], steps: [`(${base} + ${d})² = ${base}² + 2 × ${base} × ${d} + ${d}²`, `= ${base * base} + ${2 * base * d} + ${d * d}`, `= ${n * n}`] }; }
        if (t === 1) { const n = base - d; return { q: `Evaluate ${n}² by writing ${n} = ${base} − ${d} and expanding.`, answer: n * n, distractors: [base * base - d * d, base * base + d * d, n * n + 4 * base * d], steps: [`(${base} − ${d})² = ${base}² − 2 × ${base} × ${d} + ${d}²`, `= ${base * base} − ${2 * base * d} + ${d * d}`, `= ${n * n}`] }; }
        return { q: `Evaluate ${base - d} × ${base + d} using (a − b)(a + b) = a² − b².`, answer: base * base - d * d, distractors: [base * base + d * d, base * base - 2 * d * d, base * base - d], steps: [`(${base} − ${d})(${base} + ${d}) = ${base}² − ${d}²`, `= ${base * base} − ${d * d}`, `= ${base * base - d * d}`] };
      },
    },
    {
      id: 'expand-and-simplify-two', level: 3,
      make(r, U) {
        const p1 = [1, r.nz(-7, 7)], p2 = [r.int(1, 3), r.nz(-7, 7)], p3 = [1, r.nz(-7, 7)], p4 = [r.int(1, 3), r.nz(-7, 7)];
        const add = r.bool(); const A = mulP(p1, p2), B = mulP(p3, p4); const co = addP(A, B, add ? 1 : -1);
        if (co[0] === 0) return this.make(r, U);
        const L = (p) => `(${U.lin(p[0], p[1])})`;
        const alt = addP(A, B, add ? -1 : 1);
        return {
          q: `Expand and simplify: ${L(p1)}${L(p2)} ${add ? '+' : '−'} ${L(p3)}${L(p4)}`, answer: U.poly(co),
          distractors: [U.poly(alt), ...wrongs(U, co)],
          steps: [`${L(p1)}${L(p2)} = ${U.poly(A)}`, `${L(p3)}${L(p4)} = ${U.poly(B)}`, add ? `Add: ${U.poly(co)}` : `Subtract (change every sign of the second): ${U.poly(co)}`],
        };
      },
    },
    {
      id: 'coefficient-of-x', level: 3,
      make(r, U) {
        const a = r.int(1, 5), c = r.int(1, 5), b = r.nz(-8, 8), d = r.nz(-8, 8);
        const ans = a * d + b * c;
        return {
          q: `Find the coefficient of x in the expansion of (${U.lin(a, b)})(${U.lin(c, d)}).`, answer: ans,
          distractors: [a * d, b * c, a * d - b * c, b * d, a * c],
          steps: [`x-terms come from ${U.num(a)}x × ${U.num(d)} and ${U.num(b)} × ${U.num(c)}x`, `${a * d}x + ${U.num(b * c)}x = ${U.num(ans)}x`, `The coefficient of x is ${U.num(ans)}.`],
        };
      },
    },
  ],
};
