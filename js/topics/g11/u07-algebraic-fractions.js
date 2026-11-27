import * as U from '../../lib/util.js';

const { F, lin, quad, fr } = U;
const cx = (c, e) => (c === 1 ? e : `${c}(${e})`);
const fr2 = (c, e, d) => (d === 1 ? cx(c, e) : F(cx(c, e), d));

export default {
  id: 'g11-u07', grade: 11, unit: 7, title: 'Algebraic Fractions',
  blurb: 'Simplifying, adding, subtracting, multiplying and dividing algebraic fractions; solving fractional equations.',
  generators: [
    {
      id: 'simplify-diff-squares', level: 1,
      make(r) {
        const b = r.int(1, 12), s = r.sign();
        return {
          q: `Simplify: ${F(U.poly([1, 0, -b * b]), lin(1, s * b))}`,
          answer: lin(1, -s * b),
          distractors: [lin(1, s * b), U.poly([1, 0, -b]), lin(1, -s * b * b), lin(2, -s * b), lin(1, s * b * 2)],
          steps: [`x² − ${b * b} = (x − ${b})(x + ${b})`, `Cancel the common factor ${lin(1, s * b)}.`, `Answer: ${lin(1, -s * b)}`],
        };
      },
    },
    {
      id: 'simplify-numeric-ratio', level: 1,
      make(r) {
        const p = r.int(1, 9), q = r.int(1, 9), u = r.int(1, 4), m = r.nz(-9, 9);
        if (p === q || U.gcd(p, q) !== 1) return this.make(r);
        return {
          q: `Simplify: ${F(lin(p * u, p * u * m), lin(q * u, q * u * m))}`,
          answer: fr(p, q),
          distractors: [fr(q, p), fr(p + 1, q), fr(p, q + 1), fr(p * 2 + 1, q * 2)],
          steps: [`Numerator = ${p * u}(${lin(1, m)})`, `Denominator = ${q * u}(${lin(1, m)})`, `Cancel ${u === 1 ? '' : u * 1 + ' and '}(${lin(1, m)}): ${fr(p, q)}`],
        };
      },
    },
    {
      id: 'subtract-same-denominator', level: 1,
      make(r) {
        const c = r.int(2, 9), a = r.int(1, 6), d = r.int(1, 6), b = r.nz(-9, 9), e = r.nz(-9, 9);
        if (a === d || U.gcd(U.gcd(c, Math.abs(a - d)), Math.abs(b - e)) !== 1) return this.make(r);
        return {
          q: `Simplify: ${F(lin(a, b), c)} − ${F(lin(d, e), c)}`,
          answer: F(lin(a - d, b - e), c),
          distractors: [F(lin(a - d, b + e), c), F(lin(a + d, b - e), c), F(lin(a + d, b + e), c), F(lin(a - d, -b - e), c)],
          steps: [`Same denominator: ${F(`(${lin(a, b)}) − (${lin(d, e)})`, c)}`, `Remove brackets, changing the signs in the second: ${F(`${lin(a, b)} ${d > 0 ? '−' : '+'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}x ${e > 0 ? '−' : '+'} ${Math.abs(e)}`, c)}`, `= ${F(lin(a - d, b - e), c)}`],
        };
      },
    },
    {
      id: 'add-numeric-denominators', level: 2,
      make(r) {
        const a = r.int(2, 9), b = r.int(2, 9), p = r.nz(-8, 8), q = r.nz(-8, 8);
        if (a === b || U.gcd(a, b) !== 1) return this.make(r);
        return {
          q: `Simplify: ${F(lin(1, p), a)} + ${F(lin(1, q), b)}`,
          answer: F(lin(a + b, b * p + a * q), a * b),
          distractors: [F(lin(2, p + q), a + b), F(lin(a + b, p + q), a * b), F(lin(a + b, b * p - a * q), a * b), F(lin(2, b * p + a * q), a * b)],
          steps: [`LCM of ${a} and ${b} is ${a * b}.`, `${F(`${b}(${lin(1, p)}) + ${a}(${lin(1, q)})`, a * b)}`, `= ${F(lin(a + b, b * p + a * q), a * b)}`],
        };
      },
    },
    {
      id: 'multiply-fractions', level: 2,
      make(r) {
        const p = r.int(2, 9), q = r.int(1, 9), a = r.int(1, 9);
        if (U.gcd(p, q) !== 1) return this.make(r);
        return {
          q: `Simplify: ${F(U.poly([1, 0, -a * a]), `${p}x`)} × ${F(`${q}x`, lin(1, a))}`,
          answer: fr2(q, lin(1, -a), p),
          distractors: [fr2(p, lin(1, -a), q), fr2(q, lin(1, a), p), fr2(q, lin(1, -a), p + 1), fr2(q * p, lin(1, -a), 1)],
          steps: [`x² − ${a * a} = (x − ${a})(x + ${a})`, `Cancel x and (x + ${a}).`, `= ${fr2(q, lin(1, -a), p)}`],
        };
      },
    },
    {
      id: 'simplify-factorised-quadratics', level: 2,
      make(r) {
        const p = r.nz(-8, 8), q = r.nz(-8, 8), t = r.nz(-8, 8);
        if (p === q || p === t || q === t) return this.make(r);
        return {
          q: `Simplify: ${F(quad(1, p + q, p * q), quad(1, p + t, p * t))}`,
          answer: F(lin(1, q), lin(1, t)),
          distractors: [F(lin(1, p), lin(1, t)), F(lin(1, q), lin(1, p)), F(lin(1, -q), lin(1, -t)), F(lin(1, t), lin(1, q))],
          steps: [`${quad(1, p + q, p * q)} = (${lin(1, p)})(${lin(1, q)})`, `${quad(1, p + t, p * t)} = (${lin(1, p)})(${lin(1, t)})`, `Cancel (${lin(1, p)}): ${F(lin(1, q), lin(1, t))}`],
        };
      },
    },
    {
      id: 'add-algebraic-denominators', level: 3,
      make(r) {
        const a = r.int(1, 6), b = r.int(1, 6), p = r.int(1, 9), q = r.int(1, 9);
        if (p === q) return this.make(r);
        const den = `(${lin(1, p)})(${lin(1, q)})`;
        return {
          q: `Simplify: ${F(a, lin(1, p))} + ${F(b, lin(1, q))}`,
          answer: F(lin(a + b, a * q + b * p), den),
          distractors: [F(lin(a + b, a * p + b * q), den), F(a + b, den), F(lin(a + b, a * q - b * p), den), F(lin(a + b, a * q + b * p), lin(2, p + q))],
          steps: [`Common denominator: ${den}`, `${F(`${a}(${lin(1, q)}) + ${b}(${lin(1, p)})`, den)}`, `= ${F(lin(a + b, a * q + b * p), den)}`],
        };
      },
    },
    {
      id: 'divide-algebraic-fractions', level: 3,
      make(r) {
        const a = r.int(1, 9), b = r.nz(-9, 9);
        const d = `(${lin(1, b)})`;
        return {
          q: `Simplify: ${F(U.poly([1, 0, -a * a]), lin(1, b))} ÷ ${F(lin(1, -a), d + '²')}`,
          answer: `(${lin(1, a)})(${lin(1, b)})`,
          distractors: [`(${lin(1, -a)})(${lin(1, b)})`, `(${lin(1, a)})(${lin(1, -b)})`, lin(1, a), `(${U.poly([1, 0, -a * a])})(${lin(1, b)})`],
          steps: [`Turn ÷ into × the reciprocal: ${F(`(${lin(1, -a)})(${lin(1, a)})`, lin(1, b))} × ${F(d + '²', lin(1, -a))}`, `Cancel (${lin(1, -a)}) and one ${d}.`, `= (${lin(1, a)})(${lin(1, b)})`],
        };
      },
    },
    {
      id: 'solve-fractional-equation', level: 3,
      make(r) {
        const x = r.nz(-10, 10), a = r.int(2, 9), b = r.int(2, 9), t = r.int(1, 9);
        if (a === b) return this.make(r);
        const p = a * t - x, q = b * t - x;
        return {
          q: `Solve for x: ${F(lin(1, p), a)} = ${F(lin(1, q), b)}`,
          answer: x,
          steps: [`Cross-multiply: ${b}(${lin(1, p)}) = ${a}(${lin(1, q)})`, `${lin(b, b * p)} = ${lin(a, a * q)}`, `${b - a}x = ${a * q - b * p}, so x = ${U.num(x)}`],
        };
      },
    },
  ],
};
