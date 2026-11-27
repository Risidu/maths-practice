import * as U from '../../lib/util.js';

const eq2 = (a, b, c) => `${U.term(a, 'x', 1, true)}${U.term(b, 'y')} = ${U.num(c)}`;
const rootsStr = (rts) => {
  const s = [...rts].sort((p, q) => p[0] / p[1] - q[0] / q[1]);
  if (s.length === 1 || s[0][0] * s[1][1] === s[1][0] * s[0][1]) return `x = ${U.fr(s[0][0], s[0][1])}`;
  return `x = ${U.fr(s[0][0], s[0][1])} or x = ${U.fr(s[1][0], s[1][1])}`;
};
const xy = (x, y) => `x = ${U.num(x)}, y = ${U.num(y)}`;

export default {
  id: 'g11-u13', grade: 11, unit: 13, title: 'Equations',
  blurb: 'Simultaneous linear equations, quadratic equations by factors and word problems.',
  generators: [
    {
      id: 'simul-elimination', level: 2,
      make(r) {
        const x = r.nz(-6, 8), y = r.nz(-6, 8);
        const a1 = r.nz(1, 5), b1 = r.nz(-5, 5), a2 = r.nz(-5, 5), b2 = r.nz(-5, 5);
        if (a1 * b2 - a2 * b1 === 0) return this.make(r);
        const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
        return {
          q: `Solve the simultaneous equations:\n${eq2(a1, b1, c1)}   ...(1)\n${eq2(a2, b2, c2)}   ...(2)`,
          answer: xy(x, y),
          distractors: [xy(y, x), xy(-x, y), xy(x, -y), xy(x + 1, y), xy(x, y + 1), xy(-x, -y)],
          steps: [
            `Eliminate x: (1) × ${a2} − (2) × ${a1}`,
            `${b1 * a2 - b2 * a1}y = ${c1 * a2 - c2 * a1}, so y = ${U.num(y)}`,
            `Put y = ${U.num(y)} in (1): ${a1}x = ${U.num(c1 - b1 * y)}, so x = ${U.num(x)}`,
          ],
        };
      },
    },
    {
      id: 'simul-substitution', level: 2,
      make(r) {
        const x = r.nz(-5, 7), y = r.nz(-5, 7), m = r.nz(-3, 3);
        const c = y - m * x;
        const a = r.nz(1, 4), b = r.nz(-4, 4);
        if (a + b * m === 0) return this.make(r);
        const k = a * x + b * y;
        return {
          q: `Solve:\ny = ${U.lin(m, c)}\n${eq2(a, b, k)}`,
          answer: xy(x, y),
          distractors: [xy(y, x), xy(-x, y), xy(x, -y), xy(x + 1, y), xy(x, y - 1)],
          steps: [
            `Substitute y = ${U.lin(m, c)} into ${eq2(a, b, k)}`,
            `${a}x + ${b}(${U.lin(m, c)}) = ${k}  →  ${U.num(a + b * m)}x = ${U.num(k - b * c)}`,
            `x = ${U.num(x)}, y = ${U.num(y)}`,
          ],
        };
      },
    },
    {
      id: 'factored-quadratic', level: 1,
      make(r) {
        const p = r.nz(-9, 9), q = r.nz(-9, 9, [p]);
        return {
          q: `Solve: (${U.lin(1, -p)})(${U.lin(1, -q)}) = 0`,
          answer: rootsStr([[p, 1], [q, 1]]),
          distractors: [rootsStr([[-p, 1], [-q, 1]]), rootsStr([[p, 1], [-q, 1]]), rootsStr([[-p, 1], [q, 1]]), rootsStr([[p + 1, 1], [q, 1]])],
          steps: [`If a product is zero, one factor is zero.`, `${U.lin(1, -p)} = 0 or ${U.lin(1, -q)} = 0`, `${rootsStr([[p, 1], [q, 1]])}`],
        };
      },
    },
    {
      id: 'monic-quadratic', level: 2,
      make(r) {
        const p = r.nz(-9, 9), q = r.nz(-9, 9, [p]);
        return {
          q: `Solve: ${U.quad(1, -(p + q), p * q)} = 0`,
          answer: rootsStr([[p, 1], [q, 1]]),
          distractors: [rootsStr([[-p, 1], [-q, 1]]), rootsStr([[p, 1], [-q, 1]]), rootsStr([[-p, 1], [q, 1]]), rootsStr([[p + 1, 1], [q + 1, 1]])],
          steps: [
            `Find two numbers with product ${p * q} and sum ${-(p + q)}: ${-p} and ${-q}`,
            `(${U.lin(1, -p)})(${U.lin(1, -q)}) = 0`,
            rootsStr([[p, 1], [q, 1]]),
          ],
        };
      },
    },
    {
      id: 'nonmonic-quadratic', level: 3,
      make(r) {
        const a = r.pick([2, 3, 4]), c = r.pick([1, 2, 3, 4]), m = r.nz(-7, 7), n = r.nz(-7, 7);
        if (m * c === n * a) return this.make(r);
        return {
          q: `Solve: ${U.quad(a * c, a * n + c * m, m * n)} = 0`,
          answer: rootsStr([[-m, a], [-n, c]]),
          distractors: [rootsStr([[m, a], [n, c]]), rootsStr([[-a, m], [-c, n]]), rootsStr([[-m, a], [n, c]]), rootsStr([[m, a], [-n, c]])],
          steps: [
            `Factorise: (${U.lin(a, m)})(${U.lin(c, n)}) = 0`,
            `${U.lin(a, m)} = 0 or ${U.lin(c, n)} = 0`,
            rootsStr([[-m, a], [-n, c]]),
          ],
        };
      },
    },
    {
      id: 'perfect-square-k', level: 2,
      make(r) {
        const h = r.nz(-10, 10);
        return {
          q: `Find the value of k such that ${U.quad(1, 2 * h, 0).replace(/ \+ 0$/, '')} + k is a perfect square.`,
          answer: h * h,
          distractors: [h, 2 * h, -h * h, h * h + 1].map((v) => (v === 0 ? 7 : v)),
          steps: [`Half of the coefficient of x is ${h}`, `k = (${h})² = ${h * h}`, `x² ${U.signed(2 * h)}x + ${h * h} = (${U.lin(1, h)})²`],
        };
      },
    },
    {
      id: 'sum-difference', level: 1,
      make(r) {
        const big = r.int(8, 40), small = r.int(2, big - 2);
        return {
          q: `The sum of two numbers is ${big + small} and their difference is ${big - small}. Find the larger number.`,
          answer: big,
          distractors: [small, big + 1, (big + small), big - small],
          steps: [`Let the numbers be x and y: x + y = ${big + small}, x − y = ${big - small}`, `Adding: 2x = ${2 * big}`, `x = ${big}`],
        };
      },
    },
    {
      id: 'rectangle-area-quadratic', level: 3,
      make(r) {
        const w = r.int(3, 14), d = r.int(1, 8), A = w * (w + d);
        return {
          q: `The length of a rectangle is ${d} cm more than its width. Its area is ${A} cm². Find the width in cm.`,
          answer: w,
          distractors: [w + d, w - 1, w + 1, w + 2],
          steps: [
            `Let the width be x cm. x(x + ${d}) = ${A}`,
            `${U.quad(1, d, -A)} = 0`,
            `(x − ${w})(x + ${w + d}) = 0, so x = ${w} (the negative root is rejected)`,
          ],
        };
      },
    },
    {
      id: 'fraction-equation', level: 2,
      make(r) {
        const a = r.int(2, 9), b = r.int(2, 9, []);
        if (a === b) return this.make(r);
        const L = U.lcm(a, b), x = L * r.int(1, 4), c = x / a + x / b;
        return {
          q: `Solve: ${U.F('x', a)} + ${U.F('x', b)} = ${c}`,
          answer: x,
          distractors: [x + L, c, x / 2, x - L].map((v) => v),
          steps: [`Multiply every term by ${L}`, `${L / a}x + ${L / b}x = ${c * L}`, `${L / a + L / b}x = ${c * L}, so x = ${x}`],
        };
      },
    },
    {
      id: 'consecutive-integers', level: 3,
      make(r) {
        const n = r.int(4, 20);
        return {
          q: `The product of two consecutive positive integers is ${n * (n + 1)}. Find the smaller integer.`,
          answer: n,
          distractors: [n + 1, n - 1, n + 2],
          steps: [`Let the integers be x and x + 1: x(x + 1) = ${n * (n + 1)}`, `${U.quad(1, 1, -n * (n + 1))} = 0`, `(x − ${n})(x + ${n + 1}) = 0, so x = ${n}`],
        };
      },
    },
  ],
};
