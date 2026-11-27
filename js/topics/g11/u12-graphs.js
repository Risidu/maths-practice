import * as U from '../../lib/util.js';

// y = (x − p)² + q style helpers
const vtx = (p, q) => `(${U.num(p)}, ${U.num(q)})`;

export default {
  id: 'g11-u12', grade: 11, unit: 12, title: 'Graphs',
  blurb: 'Quadratic functions: vertex, axis of symmetry, intercepts, roots and maximum/minimum values.',
  generators: [
    {
      id: 'y-intercept', level: 1,
      make(r) {
        const a = r.nz(-3, 4), b = r.nz(-6, 6), c = r.nz(-12, 12);
        return {
          q: `Find the y-intercept of the graph of y = ${U.quad(a, b, c)}.`,
          answer: `(0, ${U.num(c)})`,
          distractors: [`(${U.num(c)}, 0)`, `(0, ${U.num(b)})`, `(0, ${U.num(a)})`],
          steps: [`At the y-intercept x = 0`, `y = ${U.num(c)}`],
        };
      },
    },
    {
      id: 'value-at-x', level: 1,
      make(r) {
        const a = r.nz(-3, 4), b = r.nz(-6, 6), c = r.nz(-10, 10), x = r.nz(-4, 5);
        const y = a * x * x + b * x + c;
        return {
          q: `For y = ${U.quad(a, b, c)}, find the value of y when x = ${U.num(x)}.`,
          answer: y,
          steps: [`Substitute x = ${U.num(x)}`, `y = ${a}(${U.num(x)})² + (${b})(${U.num(x)}) + (${c})`, `y = ${U.num(y)}`],
        };
      },
    },
    {
      id: 'vertex-completed-square', level: 2,
      make(r) {
        const p = r.nz(-6, 6), q = r.nz(-9, 9), s = r.bool();
        const a = s ? 1 : -1;
        const form = `y = ${a === -1 ? '−' : ''}(x ${p < 0 ? '+' : '−'} ${Math.abs(p)})² ${q < 0 ? '−' : '+'} ${Math.abs(q)}`;
        return {
          q: `Write down the turning point of the graph ${form}.`,
          answer: vtx(p, q),
          distractors: [vtx(-p, q), vtx(p, -q), vtx(q, p)],
          steps: [`y = a(x − p)² + q has turning point (p, q)`, `Here p = ${U.num(p)}, q = ${U.num(q)}`, `Turning point = ${vtx(p, q)}`],
        };
      },
    },
    {
      id: 'axis-of-symmetry', level: 2,
      make(r) {
        const m = r.int(-6, 6), a = r.pick([1, 1, 2, -1, -2]);
        const b = -2 * a * m, c = r.int(-8, 8);
        return {
          q: `Find the equation of the axis of symmetry of y = ${U.quad(a, b, c)}.`,
          answer: `x = ${U.num(m)}`,
          distractors: [`x = ${U.num(-m)}`, `x = ${U.num(b)}`, `x = ${U.num(2 * m)}`],
          steps: [`Axis of symmetry: x = −b/(2a)`, `x = ${U.num(-b)}/${U.num(2 * a)} = ${U.num(m)}`],
        };
      },
    },
    {
      id: 'roots-from-factors', level: 2,
      make(r) {
        const p = r.nz(-7, 7), q = r.nz(-7, 7, [p]);
        const s = [p, q].sort((x, y) => x - y);
        return {
          q: `The graph of y = ${U.quad(1, -(p + q), p * q)} cuts the x-axis at two points. Find the x-coordinates of these points.`,
          answer: `${U.num(s[0])} and ${U.num(s[1])}`,
          distractors: [`${U.num(-s[0])} and ${U.num(-s[1])}`, `${U.num(-s[0])} and ${U.num(s[1])}`, `${U.num(s[0])} and ${U.num(-s[1])}`],
          steps: [`Put y = 0: ${U.quad(1, -(p + q), p * q)} = 0`, `(x ${p > 0 ? '−' : '+'} ${Math.abs(p)})(x ${q > 0 ? '−' : '+'} ${Math.abs(q)}) = 0`, `x = ${U.num(s[0])} or x = ${U.num(s[1])}`],
        };
      },
    },
    {
      id: 'max-min-value', level: 2,
      make(r) {
        const p = r.nz(-5, 5), q = r.nz(-9, 9), up = r.bool();
        const a = up ? 1 : -1;
        const b = -2 * a * p, c = a * p * p + q;
        return {
          q: `Find the ${up ? 'minimum' : 'maximum'} value of y = ${U.quad(a, b, c)}.`,
          answer: q,
          distractors: [p, -q, c],
          steps: [`Complete the square: y = ${a === -1 ? '−' : ''}(x ${p < 0 ? '+' : '−'} ${Math.abs(p)})² ${q < 0 ? '−' : '+'} ${Math.abs(q)}`, `The ${up ? 'minimum' : 'maximum'} value is ${U.num(q)} (at x = ${U.num(p)})`],
        };
      },
    },
    {
      id: 'solve-inequality-from-roots', level: 3,
      make(r) {
        const p = r.nz(-6, 4), q = p + r.int(1, 8);
        const less = r.bool();
        const f = U.quad(1, -(p + q), p * q);
        return {
          q: `Using the graph of y = ${f}, which values of x satisfy ${f} ${less ? '<' : '>'} 0?`,
          answer: less ? `${U.num(p)} < x < ${U.num(q)}` : `x < ${U.num(p)} or x > ${U.num(q)}`,
          distractors: less ? [`x < ${U.num(p)} or x > ${U.num(q)}`, `${U.num(-q)} < x < ${U.num(-p)}`, `x < ${U.num(q)}`] : [`${U.num(p)} < x < ${U.num(q)}`, `x < ${U.num(-q)} or x > ${U.num(-p)}`, `x > ${U.num(q)}`],
          steps: [`Roots are x = ${U.num(p)} and x = ${U.num(q)}; the parabola opens upward`, `y is negative between the roots and positive outside them`],
        };
      },
    },
    {
      id: 'line-gradient-through-points', level: 3,
      make(r) {
        const x1 = r.int(-5, 3), y1 = r.int(-6, 6), dx = r.int(1, 5), m = r.nz(-4, 4);
        const x2 = x1 + dx, y2 = y1 + m * dx;
        return {
          q: `A straight line passes through (${U.num(x1)}, ${U.num(y1)}) and (${U.num(x2)}, ${U.num(y2)}). Find its gradient.`,
          answer: m,
          distractors: [-m, dx, m + 1],
          steps: [`Gradient = (y₂ − y₁)/(x₂ − x₁)`, `= (${U.num(y2)} − ${U.num(y1)})/(${U.num(x2)} − ${U.num(x1)})`, `= ${U.num(m)}`],
        };
      },
    },
  ],
};
