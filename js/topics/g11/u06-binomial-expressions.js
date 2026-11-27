import * as U from '../../lib/util.js';

const fac = (m, p) => `(${U.lin(m, p)})`;
const pair = (m, p, n, q) => (m < n || (m === n && p <= q) ? fac(m, p) + fac(n, q) : fac(n, q) + fac(m, p));
const rootsStr = (a, b) => {
  const v = [a, b].sort((s, t) => s[0] / s[1] - t[0] / t[1]);
  const x = U.fr(...v[0]), y = U.fr(...v[1]);
  return x === y ? `x = ${x}` : `x = ${x} or x = ${y}`;
};
const L = 'abcdefghkmnpqrstuvwxyz'.split('');

export default {
  id: 'g11-u06', grade: 11, unit: 6, title: 'Binomial Expressions',
  blurb: 'Expanding, factorising ax² + bx + c, difference of squares, grouping and solving by factors.',
  generators: [
    {
      id: 'expand-two-binomials', level: 1,
      make(r) {
        const a = r.int(1, 4), c = r.int(1, 4), b = r.nz(-7, 7), d = r.nz(-7, 7);
        const mid = a * d + b * c;
        return {
          q: `Expand and simplify: (${U.lin(a, b)})(${U.lin(c, d)})`,
          answer: U.quad(a * c, mid, b * d),
          distractors: [U.quad(a * c, mid, -b * d), U.quad(a * c, -mid, b * d), U.quad(a * c, a * b + c * d, b * d), U.quad(a * c, b + d, b * d), U.quad(a + c, mid, b * d)],
          steps: [`(${U.lin(a, b)})(${U.lin(c, d)}) = ${a * c}x² + (${a * d})x + (${b * c})x + (${b * d})`.replace(/\+ \(−/g, '− (').replace(/\+ \(/g, '+ ('), `Collect like terms: ${U.quad(a * c, mid, b * d)}`],
        };
      },
    },
    {
      id: 'difference-of-squares', level: 1,
      make(r) {
        const a = r.int(1, 5), b = r.int(1, 9);
        const e = U.poly([a * a, 0, -b * b]);
        return {
          q: `Factorise: ${e}`,
          answer: `(${U.lin(a, -b)})(${U.lin(a, b)})`,
          distractors: [`(${U.lin(a, -b)})²`, `(${U.lin(a, b)})²`, `(${U.lin(a * a, -b * b)})(x + 1)`, `(${U.lin(a, -b * b)})(${U.lin(a, 1)})`],
          steps: [`${e} = (${a === 1 ? '' : a}x)² − ${b}²`, `Using a² − b² = (a − b)(a + b):`, `= (${U.lin(a, -b)})(${U.lin(a, b)})`],
        };
      },
    },
    {
      id: 'factorise-monic', level: 1,
      make(r) {
        let p = r.nz(-9, 9), q = r.nz(-9, 9);
        if (p === q) return this.make(r);
        if (p > q) [p, q] = [q, p];
        return {
          q: `Factorise: ${U.quad(1, p + q, p * q)}`,
          answer: pair(1, p, 1, q),
          distractors: [pair(1, -p, 1, -q), pair(1, p, 1, -q), pair(1, -p, 1, q), pair(1, p + q, 1, p * q)],
          steps: [`Find two numbers whose product is ${p * q} and sum is ${p + q}.`, `They are ${p} and ${q}.`, `${U.quad(1, p + q, p * q)} = ${pair(1, p, 1, q)}`],
        };
      },
    },
    {
      id: 'factorise-ax2-bx-c', level: 2,
      make(r) {
        const m = r.int(1, 4), n = r.int(1, 4), p = r.nz(-6, 6), q = r.nz(-6, 6);
        if (U.gcd(m, p) !== 1 || U.gcd(n, q) !== 1 || (m === n && p === q)) return this.make(r);
        const a = m * n, b = m * q + n * p, c = p * q;
        return {
          q: `Factorise: ${U.quad(a, b, c)}`,
          answer: pair(m, p, n, q),
          distractors: [pair(m, q, n, p), pair(m, -p, n, -q), pair(m, p, n, -q), pair(m, -q, n, -p), pair(1, p, a, q)],
          steps: [`Product ac = ${a * c}; find two numbers with product ${a * c} and sum ${b}.`, `Split the middle term and group in pairs.`, `${U.quad(a, b, c)} = ${pair(m, p, n, q)}`],
        };
      },
    },
    {
      id: 'common-factor-then-squares', level: 2,
      make(r) {
        const k = r.int(2, 6), b = r.int(1, 9);
        const e = U.poly([k, 0, -k * b * b]);
        return {
          q: `Factorise completely: ${e}`,
          answer: `${k}(${U.lin(1, -b)})(${U.lin(1, b)})`,
          distractors: [`${k}(${U.lin(1, -b)})²`, `${k}(${U.lin(1, b)})²`, `(${U.lin(k, -b)})(${U.lin(k, b)})`, `${k}(${U.quad(1, 0, -b)})`],
          steps: [`Take out the common factor ${k}: ${k}(${U.quad(1, 0, -b * b)})`, `x² − ${b * b} = (x − ${b})(x + ${b})`, `${k}(${U.lin(1, -b)})(${U.lin(1, b)})`],
        };
      },
    },
    {
      id: 'evaluate-difference-squares', level: 2,
      make(r) {
        const N = r.pick([20, 30, 40, 50, 60, 70, 80, 90, 100, 200, 300, 500]), d = r.int(1, 9);
        return {
          q: `Using a² − b² = (a + b)(a − b), find the value of ${N + d} × ${N - d}.`,
          answer: N * N - d * d,
          distractors: [N * N + d * d, N * N - 2 * d, (N - d) * (N - d), N * N - d],
          steps: [`${N + d} × ${N - d} = (${N} + ${d})(${N} − ${d})`, `= ${N}² − ${d}² = ${N * N} − ${d * d}`, `= ${N * N - d * d}`],
        };
      },
    },
    {
      id: 'factorise-grouping', level: 2,
      make(r) {
        const [a, b, x, y] = r.sample(L, 4), s = r.sign();
        const sg = s < 0 ? '−' : '+', op = s < 0 ? '+' : '−';
        return {
          q: `Factorise: ${a}${x} ${sg} ${a}${y} + ${b}${x} ${sg} ${b}${y}`,
          answer: `(${a} + ${b})(${x} ${sg} ${y})`,
          distractors: [`(${a} + ${b})(${x} ${op} ${y})`, `(${a} − ${b})(${x} ${sg} ${y})`, `(${a} + ${x})(${b} ${sg} ${y})`, `(${a} ${op} ${b})(${x} ${op} ${y})`],
          steps: [`Group: ${a}(${x} ${sg} ${y}) + ${b}(${x} ${sg} ${y})`, `Take out the common factor (${x} ${sg} ${y}):`, `(${a} + ${b})(${x} ${sg} ${y})`],
        };
      },
    },
    {
      id: 'solve-quadratic-by-factors', level: 3,
      make(r) {
        const m = r.int(1, 4), n = r.int(1, 4), p = r.nz(-6, 6), q = r.nz(-6, 6);
        if (p * n === q * m) return this.make(r);
        const a = m * n, b = m * q + n * p, c = p * q;
        return {
          q: `Solve: ${U.quad(a, b, c)} = 0`,
          answer: rootsStr([-p, m], [-q, n]),
          distractors: [rootsStr([p, m], [q, n]), rootsStr([-p, n], [-q, m]), rootsStr([m, p], [n, q]), rootsStr([-p, m], [q, n]), rootsStr([p, n], [q, m]), rootsStr([-p + 1, m], [-q, n]), rootsStr([-p, m], [-q - 1, n]), rootsStr([-p - 1, m], [-q + 2, n]), rootsStr([-p + 2, m], [-q + 1, n])],
          steps: [`Factorise: ${pair(m, p, n, q)} = 0`, `${U.lin(m, p)} = 0 or ${U.lin(n, q)} = 0`, rootsStr([-p, m], [-q, n])],
        };
      },
    },
  ],
};
