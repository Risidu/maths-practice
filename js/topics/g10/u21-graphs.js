// Grade 10 · Unit 21 · Graphs
// dedupe distractors, drop the answer, keep first 3 (pad list with extras)
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const P = (U, x, y) => `(${U.num(x)}, ${U.num(y)})`;
export default {
  id: 'g10-u21', grade: 10, unit: 21, title: 'Graphs',
  blurb: 'Gradient and intercepts of straight lines, and the roots, turning point and symmetry of quadratic graphs.',
  generators: [
    { id: 'y-intercept', level: 1, make(r, U) {
        const m = r.nz(-6, 6), c = r.nz(-12, 12);
        return { q: `The graph of y = ${U.lin(m, c)} cuts the y-axis at which point?`, answer: P(U, 0, c),
          distractors: D(P(U, 0, c), [P(U, c, 0), P(U, 0, m), P(U, 0, -c), P(U, 0, c + 1), P(U, 0, c - 2)]),
          steps: ['On the y-axis x = 0.', `y = ${m}(0) ${U.signed(c)} = ${U.num(c)}`, `The point is ${P(U, 0, c)}.`] };
    } },
    { id: 'linear-value', level: 1, make(r, U) {
        const m = r.nz(-5, 5), c = r.int(-9, 9), x = r.int(-5, 6), y = m * x + c;
        return { q: `If y = ${U.lin(m, c)}, find the value of y when x = ${U.num(x)}.`, answer: y,
          steps: [`y = ${m}(${U.num(x)}) ${U.signed(c)}`, `y = ${U.num(m * x)} ${U.signed(c)} = ${U.num(y)}`] };
    } },
    { id: 'gradient-two-points', level: 2, make(r, U) {
        const m = r.nz(-5, 5), dx = r.int(1, 4), x1 = r.int(-5, 4), y1 = r.int(-6, 6);
        const x2 = x1 + dx, y2 = y1 + m * dx;
        return { q: `Find the gradient of the straight line through ${P(U, x1, y1)} and ${P(U, x2, y2)}.`, answer: m,
          distractors: D(U.num(m), [U.num(-m), U.num(m + 1), U.num(m - 1), U.num(m + 2), U.num(m * dx)]),
          steps: ['Gradient = (y₂ − y₁) ÷ (x₂ − x₁)', `= (${U.num(y2)} − ${U.num(y1)}) ÷ (${U.num(x2)} − ${U.num(x1)})`, `= ${U.num(m * dx)} ÷ ${dx} = ${U.num(m)}`] };
    } },
    { id: 'x-intercept-linear', level: 2, make(r, U) {
        const m = r.nz(-5, 5, [1, -1]), root = r.nz(-8, 8), c = -m * root;
        return { q: `At which point does the graph of y = ${U.lin(m, c)} cut the x-axis?`, answer: P(U, root, 0),
          distractors: [P(U, 0, root), P(U, -root, 0), P(U, 0, c)],
          steps: ['On the x-axis y = 0.', `${U.lin(m, c)} = 0`, `${U.num(m)}x = ${U.num(-c)}`, `x = ${U.num(root)}, so the point is ${P(U, root, 0)}.`] };
    } },
    { id: 'quad-roots', level: 2, make(r, U) {
        const p = r.int(-7, 7), q = r.int(-7, 7);
        if (p === q) return this.make(r, U);
        const [a, b] = p < q ? [p, q] : [q, p];
        const f = `y = ${U.quad(1, -(p + q), p * q)}`;
        return { q: `The graph of ${f} cuts the x-axis at two points. Find the x-coordinates of these points.`, answer: `${U.num(a)} and ${U.num(b)}`,
          distractors: [`${U.num(-a)} and ${U.num(-b)}`, `${U.num(a)} and ${U.num(-b)}`, `${U.num(p * q)} and ${U.num(-(p + q))}`].filter((d, i, arr) => arr.indexOf(d) === i && d !== `${U.num(a)} and ${U.num(b)}`).concat([`${U.num(a + 1)} and ${U.num(b + 1)}`, `${U.num(a - 1)} and ${U.num(b - 1)}`]).slice(0, 4),
          steps: ['Put y = 0 and factorise.', `${U.quad(1, -(p + q), p * q)} = (x ${U.signed(-p)})(x ${U.signed(-q)}) = 0`, `So x = ${U.num(a)} or x = ${U.num(b)}.`] };
    } },
    { id: 'turning-point', level: 2, make(r, U) {
        const h = r.nz(-6, 6), k = r.int(-9, 9), s = r.pick([1, -1]);
        const f = `y = ${s === 1 ? '' : '−'}(x ${U.signed(-h)})² ${U.signed(k)}`;
        return { q: `Find the coordinates of the turning point of the graph of ${f}.`, answer: P(U, h, k),
          distractors: D(P(U, h, k), [P(U, -h, k), P(U, h, -k), P(U, k, h), P(U, h + 1, k), P(U, h, k + 2)]),
          steps: ['y = ±(x − h)² + k has its turning point at (h, k).', `Here h = ${U.num(h)} and k = ${U.num(k)}.`, `Turning point: ${P(U, h, k)}.`] };
    } },
    { id: 'max-min', level: 3, make(r, U) {
        const h = r.int(-5, 5), k = r.int(-9, 9), up = r.bool();
        const f = `y = ${up ? '' : '−'}(x ${U.signed(-h)})² ${U.signed(k)}`;
        const ans = `${up ? 'minimum' : 'maximum'} value ${U.num(k)}`;
        return { q: `What is the greatest or least value of y for ${f}, and what type is it?`, answer: ans,
          distractors: D(ans, [`${up ? 'maximum' : 'minimum'} value ${U.num(k)}`, `${up ? 'minimum' : 'maximum'} value ${U.num(h)}`, `${up ? 'maximum' : 'minimum'} value ${U.num(-k)}`, `${up ? 'minimum' : 'maximum'} value ${U.num(k + 1)}`, `${up ? 'minimum' : 'maximum'} value ${U.num(k - 2)}`]),
          steps: [`(x ${U.signed(-h)})² ≥ 0, with equality when x = ${U.num(h)}.`, up ? 'The coefficient of the bracket is positive, so the graph opens upwards: a minimum.' : 'The bracket has a negative sign, so the graph opens downwards: a maximum.', `The ${up ? 'minimum' : 'maximum'} value of y is ${U.num(k)}.`] };
    } },
    { id: 'axis-symmetry', level: 3, make(r, U) {
        const p = r.int(-8, 8), q = r.int(-8, 8);
        if (p === q) return this.make(r, U);
        const ax = (p + q) / 2;
        const ans = `x = ${U.num(ax)}`;
        return { q: `The graph of y = ${U.quad(1, -(p + q), p * q)} cuts the x-axis at x = ${U.num(p)} and x = ${U.num(q)}. Write the equation of its axis of symmetry.`, answer: ans,
          distractors: D(ans, [`x = ${U.num(-ax)}`, `x = ${U.num(p * q)}`, `x = ${U.num(ax + 1)}`, `x = ${U.num(ax - 1)}`, `x = ${U.num(p + q + 3)}`]),
          steps: ['The axis of symmetry is midway between the two x-intercepts.', `x = (${U.num(p)} + ${U.num(q)}) ÷ 2 = ${U.num(ax)}`] };
    } },
    { id: 'line-equation', level: 3, make(r, U) {
        const m = r.nz(-5, 5), c = r.nz(-9, 9), x1 = r.int(-4, 4), y1 = m * x1 + c;
        const mk = (a, b) => `y = ${U.lin(a, b)}`;
        return { q: `A straight line with gradient ${U.num(m)} passes through ${P(U, x1, y1)}. Find its equation.`, answer: mk(m, c),
          distractors: [mk(m, -c), mk(-m, c), mk(m, y1)].filter((d) => d !== mk(m, c)).concat([mk(m, c + 1), mk(m + 1 || 2, c)]).filter((d, i, a) => a.indexOf(d) === i).slice(0, 4),
          steps: ['Use y = mx + c with the given gradient.', `${U.num(y1)} = ${U.num(m)}(${U.num(x1)}) + c`, `c = ${U.num(y1)} − (${U.num(m * x1)}) = ${U.num(c)}`, `y = ${U.lin(m, c)}`] };
    } },
  ],
};
