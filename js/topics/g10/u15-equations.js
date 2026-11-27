// Grade 10 · Unit 15 · Equations (fractional, simultaneous, quadratic by factors)
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const eq2 = (U, a, b, c) => `${U.term(a, 'x', 1, true)}${U.term(b, 'y', 1)} = ${U.num(c)}`;
const rootsStr = (U, items) => { const s = items.slice().sort((x, y) => x[0] / x[1] - y[0] / y[1]); return `x = ${U.fr(s[0][0], s[0][1])} or x = ${U.fr(s[1][0], s[1][1])}`; };
const xy = (U, x, y) => `x = ${U.num(x)}, y = ${U.num(y)}`;
export default {
  id: 'g10-u15', grade: 10, unit: 15, title: 'Equations',
  blurb: 'Equations with algebraic fractions, simultaneous equations and quadratic equations solved by factors.',
  generators: [
    { id: 'frac-numerator', level: 1, make(r, U) {
        const a = r.nz(-9, 9), b = r.int(2, 9), c = r.int(1, 9), x = b * c - a;
        return { q: `Solve: ${U.F(`x ${U.signed(a)}`, b)} = ${c}`, answer: x,
          distractors: D(U.num(x), [U.num(x + 2 * a), U.num(c - a), U.num(b + c - a), U.num(b * c + a)].filter((v) => v !== undefined)),
          steps: [`Multiply both sides by ${b}: x ${U.signed(a)} = ${b * c}`, `x = ${b * c} ${U.signed(-a)}`, `x = ${U.num(x)}`] };
    } },
    { id: 'frac-denominator', level: 2, make(r, U) {
        const x = r.int(2, 6), rr = r.int(1, 4), s = r.int(1, rr * x - 1), b = 2 * s, a = rr * x - s;
        return { q: `Solve: ${U.F(a, 'x')} + ${U.F(b, '2x')} = ${rr}`, answer: x,
          distractors: D(U.num(x), [U.num(x + 1), U.num(x - 1), U.num(a + b), U.num(x * 2), U.num(a)]),
          steps: [`Write over the common denominator 2x: ${U.F(2 * a, '2x')} + ${U.F(b, '2x')} = ${rr}`, `${U.F(2 * a + b, '2x')} = ${rr}`, `${2 * a + b} = ${2 * rr}x`, `x = ${U.num(x)}`] };
    } },
    { id: 'simult-elimination', level: 2, make(r, U) {
        const X = r.nz(-6, 6), Y = r.nz(-6, 6), a = r.nz(-4, 4), b = r.nz(-4, 4), d = r.nz(-4, 4), e = r.nz(-4, 4), det = a * e - b * d;
        if (det === 0) return this.make(r, U);
        const c = a * X + b * Y, f = d * X + e * Y, ans = xy(U, X, Y);
        return { q: `Solve the simultaneous equations:\n${eq2(U, a, b, c)}\n${eq2(U, d, e, f)}`, answer: ans,
          distractors: D(ans, [xy(U, Y, X), xy(U, -X, Y), xy(U, X, -Y), xy(U, X + 1, Y), xy(U, X, Y + 1)]),
          steps: [`Multiply the first equation by ${e} and the second by ${b} to remove y.`, `${U.num(a * e - b * d)}x = ${U.num(c * e - b * f)}, so x = ${U.num(X)}`, `Put x = ${U.num(X)} in the first equation: y = ${U.num(Y)}`] };
    } },
    { id: 'simult-substitution', level: 2, make(r, U) {
        const X = r.int(-5, 5), m = r.nz(-4, 4), c = r.int(-9, 9), Y = m * X + c, p = r.nz(-4, 4), q = r.nz(-4, 4);
        if (p + q * m === 0) return this.make(r, U);
        const s = p * X + q * Y, ans = xy(U, X, Y);
        return { q: `Solve the simultaneous equations:\ny = ${U.lin(m, c)}\n${eq2(U, p, q, s)}`, answer: ans,
          distractors: D(ans, [xy(U, Y, X), xy(U, X, -Y), xy(U, -X, Y), xy(U, X + 1, Y + m), xy(U, X - 1, Y)]),
          steps: [`Substitute y = ${U.lin(m, c)} in the second equation.`, `${U.term(p, 'x', 1, true)} + ${q}(${U.lin(m, c)}) = ${U.num(s)}`, `${U.num(p + q * m)}x = ${U.num(s - q * c)}, so x = ${U.num(X)}`, `y = ${U.num(Y)}`] };
    } },
    { id: 'simult-word', level: 3, make(r, U) {
        const [i1, i2] = r.pick([['pen', 'book'], ['pencil', 'ruler'], ['banana', 'mango'], ['bun', 'patty']]);
        const u = r.int(2, 14) * 5, v = r.int(2, 14) * 5, a = r.int(1, 6), b = r.int(1, 6), c = r.int(1, 6), d = r.int(1, 6);
        if (a * d - b * c === 0 || u === v) return this.make(r, U);
        const A = a * u + b * v, B = c * u + d * v;
        return { q: `${a} ${i1}s and ${b} ${i2}s cost ${U.rs(A)}. ${c} ${i1}s and ${d} ${i2}s cost ${U.rs(B)}. Find the price of one ${i1}.`,
          answer: U.rs(u), distractors: D(U.rs(u), [U.rs(v), U.rs(u + 5), U.rs(Math.abs(u - 5)), U.rs(u + v)]),
          steps: [`Let a ${i1} cost Rs. x and a ${i2} cost Rs. y.`, `${a}x + ${b}y = ${A} and ${c}x + ${d}y = ${B}`, `Solving: x = ${u}, y = ${v}`, `Price of one ${i1} = ${U.rs(u)}`] };
    } },
    { id: 'quad-factors', level: 2, make(r, U) {
        const p = r.nz(-8, 8), q = r.nz(-8, 8);
        if (p === q) return this.make(r, U);
        const ans = rootsStr(U, [[p, 1], [q, 1]]);
        return { q: `Solve: ${U.quad(1, -(p + q), p * q)} = 0`, answer: ans,
          distractors: D(ans, [rootsStr(U, [[-p, 1], [-q, 1]]), rootsStr(U, [[p, 1], [-q, 1]]), rootsStr(U, [[-p, 1], [q, 1]]), rootsStr(U, [[p + 1, 1], [q + 1, 1]])]),
          steps: [`Factorise: (${U.lin(1, -p)})(${U.lin(1, -q)}) = 0`, `${U.lin(1, -p)} = 0 or ${U.lin(1, -q)} = 0`, `${ans}`] };
    } },
    { id: 'quad-incomplete', level: 1, make(r, U) {
        if (r.bool()) {
          const b = r.nz(-12, 12), ans = rootsStr(U, [[0, 1], [-b, 1]]);
          return { q: `Solve: ${U.quad(1, b, 0)} = 0`, answer: ans,
            distractors: D(ans, [rootsStr(U, [[0, 1], [b, 1]]), `x = ${U.num(-b)}`, 'x = 0', rootsStr(U, [[b, 1], [-b, 1]])]),
            steps: [`Take x out as a common factor: x(${U.lin(1, b)}) = 0`, `x = 0 or ${U.lin(1, b)} = 0`, ans] };
        }
        const k = r.int(2, 15), ans = rootsStr(U, [[-k, 1], [k, 1]]);
        return { q: `Solve: x² − ${k * k} = 0`, answer: ans,
          distractors: D(ans, [`x = ${k}`, `x = ${k * k}`, `x = ${-k}`, rootsStr(U, [[-k * k, 1], [k * k, 1]])]),
          steps: [`x² − ${k * k} = (x − ${k})(x + ${k}) = 0`, `x = ${k} or x = ${-k}`.replace('-', '−')] };
    } },
    { id: 'quad-word', level: 3, make(r, U) {
        const w = r.int(3, 15), a = r.int(2, 9), A = w * (w + a);
        return { q: `The length of a rectangle is ${a} cm more than its width. Its area is ${A} cm². Find the width of the rectangle.`,
          answer: `${w} cm`, distractors: D(`${w} cm`, [`${w + a} cm`, `${w - 1} cm`, `${w + 1} cm`, `${a} cm`]),
          steps: [`Let the width be x cm. Then the length is (x + ${a}) cm.`, `x(x + ${a}) = ${A}, so ${U.quad(1, a, -A)} = 0`, `(x + ${w + a})(x − ${w}) = 0`, `x = ${w} (a length cannot be negative).`] };
    } },
    { id: 'quad-leading-coeff', level: 3, make(r, U) {
        const m = r.int(2, 4), n = r.nz(-6, 6), k = r.nz(-6, 6);
        if (-n / m === -k || n % m === 0) return this.make(r, U);
        const ans = rootsStr(U, [[-n, m], [-k, 1]]);
        return { q: `Solve: ${U.quad(m, m * k + n, n * k)} = 0`, answer: ans,
          distractors: D(ans, [rootsStr(U, [[n, m], [k, 1]]), rootsStr(U, [[-n, 1], [-k, 1]]), rootsStr(U, [[-m, n], [-k, 1]]), rootsStr(U, [[n, m], [-k, 1]])]),
          steps: [`Factorise: (${U.lin(m, n)})(${U.lin(1, k)}) = 0`, `${U.lin(m, n)} = 0 or ${U.lin(1, k)} = 0`, ans] };
    } },
  ],
};
