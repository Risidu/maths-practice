// Grade 10 · Unit 13 · Algebraic Fractions
function cfrac(U, c, d, v = 'x') { // simplified (c·v)/d
  if (c === 0) return '0';
  const g = U.gcd(c, d); c /= g; d /= g;
  if (d === 1) return U.term(c, v, 1, true);
  return (c < 0 ? U.MINUS : '') + U.F(U.term(Math.abs(c), v, 1, true), d);
}

export default {
  id: 'g10-u13', grade: 10, unit: 13, title: 'Algebraic Fractions',
  blurb: 'Simplifying, adding, subtracting and multiplying algebraic fractions.',
  generators: [
    {
      id: 'same-denominator', level: 1,
      make(r, U) {
        const a = r.int(1, 9), b = r.int(1, 9), d = r.int(2, 12), t = (c) => U.term(c, 'x', 1, true);
        return {
          q: `Simplify: ${U.F(t(a), d)} + ${U.F(t(b), d)}`,
          answer: cfrac(U, a + b, d),
          distractors: [cfrac(U, a + b, 2 * d), cfrac(U, a * b, d), cfrac(U, a + b + 1, d), cfrac(U, a - b, d), cfrac(U, a + b, d + 1)],
          steps: [`The denominators are equal, so add the numerators.`, `${U.F(`${a}x + ${b}x`, d)} = ${U.F(t(a + b), d)}`, `= ${cfrac(U, a + b, d)}`],
        };
      },
    },
    {
      id: 'simplify-common-factor', level: 1,
      make(r, U) {
        const A = r.int(2, 9), p = r.nz(-9, 9);
        return {
          q: `Simplify: ${U.F(U.poly([A, A * p]), A)}`,
          answer: U.lin(1, p),
          distractors: [U.lin(1, A * p), U.lin(A, p), U.lin(1, -p), U.poly([1, p + A])],
          steps: [`Take out the common factor ${A}: ${U.poly([A, A * p])} = ${A}(${U.lin(1, p)})`, `${U.F(`${A}(${U.lin(1, p)})`, A)} = ${U.lin(1, p)}`],
        };
      },
    },
    {
      id: 'different-denominators', level: 2,
      make(r, U) {
        const a = r.int(2, 12), b = r.int(2, 12), p = r.int(1, 4), q = r.int(1, 4);
        if (a === b) return this.make(r, U);
        const L = U.lcm(a, b), c = p * (L / a) + q * (L / b), t = (k) => U.term(k, 'x', 1, true);
        return {
          q: `Simplify: ${U.F(t(p), a)} + ${U.F(t(q), b)}`,
          answer: cfrac(U, c, L),
          distractors: [cfrac(U, p + q, a + b), cfrac(U, p + q, a * b), cfrac(U, c + 1, L), cfrac(U, c - 1, L), cfrac(U, c, L + a)],
          steps: [`LCM of ${a} and ${b} is ${L}.`, `${U.F(t(p), a)} = ${U.F(t(p * L / a), L)}, ${U.F(t(q), b)} = ${U.F(t(q * L / b), L)}`, `Sum = ${U.F(t(c), L)} = ${cfrac(U, c, L)}`],
        };
      },
    },
    {
      id: 'variable-denominators', level: 2,
      make(r, U) {
        const a = r.int(1, 9), b = r.int(1, 9);
        if (a === b) return this.make(r, U);
        const num = U.term(a, 'y', 1, true) + U.term(b, 'x');
        return {
          q: `Simplify: ${U.F(a, 'x')} + ${U.F(b, 'y')}`,
          answer: U.F(num, 'xy'),
          distractors: [U.F(U.term(a, 'x', 1, true) + U.term(b, 'y'), 'xy'), U.F(a + b, 'x + y'), U.F(a + b, 'xy'), U.F(U.term(a, 'y', 1, true) + U.term(-b, 'x'), 'xy')],
          steps: [`Common denominator = xy.`, `${U.F(a, 'x')} = ${U.F(U.term(a, 'y', 1, true), 'xy')}, ${U.F(b, 'y')} = ${U.F(U.term(b, 'x', 1, true), 'xy')}`, `Sum = ${U.F(num, 'xy')}`],
        };
      },
    },
    {
      id: 'binomial-denominators', level: 3,
      make(r, U) {
        const a = r.int(1, 6), b = r.int(1, 6), p = r.nz(-5, 5), q = r.nz(-5, 5, [p]);
        if (a === b) return this.make(r, U);
        const [lo, hi] = p < q ? [p, q] : [q, p], den = `(${U.lin(1, lo)})(${U.lin(1, hi)})`;
        const k = a * q + b * p;
        return {
          q: `Simplify: ${U.F(a, U.lin(1, p))} + ${U.F(b, U.lin(1, q))}`,
          answer: U.F(U.lin(a + b, k), den),
          distractors: [U.F(U.lin(a + b, a * p + b * q), den), U.F(U.lin(a + b, a * q - b * p), den), U.F(a + b, den), U.F(U.lin(a + b, k), U.lin(2, p + q))],
          steps: [`Common denominator = ${den}.`, `${a}(${U.lin(1, q)}) + ${b}(${U.lin(1, p)}) = ${U.lin(a + b, k)}`, `Sum = ${U.F(U.lin(a + b, k), den)}`],
        };
      },
    },
    {
      id: 'multiply-fractions', level: 2,
      make(r, U) {
        const a = r.int(1, 9), b = r.int(1, 9), c = r.int(1, 9), d = r.int(1, 9), t = (k, v) => U.term(k, v, 1, true);
        return {
          q: `Simplify: ${U.F(t(a, 'x'), t(b, 'y'))} × ${U.F(t(c, 'y'), t(d, 'x'))}`,
          answer: U.fr(a * c, b * d),
          distractors: [U.fr(a * d, b * c), U.fr(a + c, b + d), U.fr(a * c, b * d + 1), U.fr(a * c + 1, b * d), U.fr(b * d, a * c)],
          steps: [`Cancel x with x and y with y.`, `= ${U.F(a * c, b * d)}`, `= ${U.fr(a * c, b * d)}`],
        };
      },
    },
    {
      id: 'simplify-by-factorising', level: 3,
      make(r, U) {
        if (r.bool()) {
          const p = r.nz(-9, 9);
          return {
            q: `Simplify: ${U.F(U.poly([1, 0, -p * p]), U.lin(1, -p))}`,
            answer: U.lin(1, p),
            distractors: [U.lin(1, -p), U.lin(1, p * p), 'x', U.lin(1, 2 * p)],
            steps: [`${U.poly([1, 0, -p * p])} = (${U.lin(1, p)})(${U.lin(1, -p)})`, `Cancel (${U.lin(1, -p)}).`, `= ${U.lin(1, p)}`],
          };
        }
        const p = r.nz(-8, 8), q = r.nz(-8, 8, [p]);
        return {
          q: `Simplify: ${U.F(U.quad(1, p + q, p * q), U.lin(1, p))}`,
          answer: U.lin(1, q),
          distractors: [U.lin(1, -q), U.lin(1, p), U.lin(1, p * q), U.lin(1, p + q)],
          steps: [`${U.quad(1, p + q, p * q)} = (${U.lin(1, p)})(${U.lin(1, q)})`, `Cancel (${U.lin(1, p)}).`, `= ${U.lin(1, q)}`],
        };
      },
    },
    {
      id: 'evaluate-sum', level: 2,
      make(r, U) {
        const a = r.int(2, 9), b = r.int(2, 9);
        if (a === b) return this.make(r, U);
        const L = U.lcm(a, b), k = r.int(1, 3), x = L * k, ans = x / a + x / b;
        return {
          q: `Find the value of ${U.F('x', a)} + ${U.F('x', b)} when x = ${x}.`,
          answer: ans,
          steps: [`${U.F('x', a)} + ${U.F('x', b)} = ${U.F(`${b}x + ${a}x`, a * b)} = ${U.F(`${a + b}x`, a * b)}`, `Substitute x = ${x}: ${U.F(`${a + b} × ${x}`, a * b)} = ${ans}`],
        };
      },
    },
  ],
};
