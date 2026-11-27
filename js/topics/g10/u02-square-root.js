// Grade 10 · Unit 2 · Square Root  (reference example of the topic format)
export default {
  id: 'g10-u02',
  grade: 10,
  unit: 2,
  title: 'Square Root',
  blurb: 'Squares, square roots, estimating roots and using square root tables.',
  generators: [
    {
      id: 'perfect-square-root', level: 1,
      make(r, U) {
        const n = r.pick(U.squares.slice(3, 20));
        const a = Math.sqrt(n);
        return {
          q: `Find the value of √${n}.`,
          answer: a,
          steps: [`${a} × ${a} = ${n}`, `So √${n} = ${a}.`],
        };
      },
    },
    {
      id: 'square-of-number', level: 1,
      make(r, U) {
        const a = r.int(11, 35);
        return {
          q: `What is the value of ${a}²?`,
          answer: a * a,
          steps: [`${a}² = ${a} × ${a} = ${a * a}`],
        };
      },
    },
    {
      id: 'sqrt-by-prime-factors', level: 2,
      make(r, U) {
        const ps = [r.pick([2, 3, 5, 7]), r.pick([2, 3, 5, 7]), r.pick([2, 3, 5, 7])].sort((x, y) => x - y);
        const root = ps[0] * ps[1] * ps[2];
        const n = root * root;
        return {
          q: `Using prime factors, find √${n}.`,
          answer: root,
          steps: [
            `${n} = ${ps.map((p) => `${p} × ${p}`).join(' × ')}`,
            `√${n} = ${ps.join(' × ')} = ${root}`,
          ],
        };
      },
    },
    {
      id: 'sqrt-of-fraction', level: 2,
      make(r, U) {
        const a = r.int(2, 12), b = r.int(2, 12);
        if (U.gcd(a, b) > 1) return this.make(r, U);
        return {
          q: `Find the value of √${U.F(a * a, b * b)}.`,
          answer: U.fr(a, b),
          distractors: [U.fr(a * a, b), U.fr(a, b * b), U.fr(b, a)],
          steps: [`√${U.F(a * a, b * b)} = ${U.F(`√${a * a}`, `√${b * b}`)}`, `= ${U.F(a, b)}`],
        };
      },
    },
    {
      id: 'sqrt-between-integers', level: 3,
      make(r, U) {
        const a = r.int(4, 19);
        const n = r.int(a * a + 1, (a + 1) * (a + 1) - 1);
        return {
          q: `Between which two consecutive whole numbers does √${n} lie?`,
          answer: `${a} and ${a + 1}`,
          distractors: [`${a - 1} and ${a}`, `${a + 1} and ${a + 2}`, `${a - 2} and ${a - 1}`],
          steps: [`${a}² = ${a * a} and ${a + 1}² = ${(a + 1) ** 2}`, `${a * a} < ${n} < ${(a + 1) ** 2}`, `So ${a} < √${n} < ${a + 1}.`],
        };
      },
    },
    {
      id: 'sqrt-expression', level: 3,
      make(r, U) {
        const a = r.pick(U.squares.slice(1, 13));
        const b = r.pick(U.squares.slice(1, 9));
        const sa = Math.sqrt(a), sb = Math.sqrt(b);
        return {
          q: `Simplify: √${a} × √${b} + √${a * b}`,
          answer: sa * sb + Math.sqrt(a * b),
          steps: [`√${a} = ${sa}, √${b} = ${sb}`, `√${a * b} = ${Math.sqrt(a * b)}`, `${sa} × ${sb} + ${Math.sqrt(a * b)} = ${sa * sb + Math.sqrt(a * b)}`],
        };
      },
    },
  ],
};
