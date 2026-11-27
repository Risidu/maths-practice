// Grade 11 · Unit 20 · Inequalities
const FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
const RELS = ['<', '>', '≤', '≥'];
const other = (rel, r) => r.pick(RELS.filter((x) => x !== rel));

export default {
  id: 'g11-u20',
  grade: 11,
  unit: 20,
  title: 'Inequalities',
  blurb: 'Solving linear inequalities, integer solutions and combining two inequalities.',
  generators: [
    {
      id: 'add-subtract', level: 1,
      make(r, U) {
        const rel = r.pick(RELS), a = r.int(2, 15), x0 = r.int(-8, 20), plus = r.bool();
        const c = plus ? x0 + a : x0 - a;
        return {
          q: `Solve the inequality: x ${plus ? '+' : '−'} ${a} ${rel} ${U.num(c)}`,
          answer: `x ${rel} ${U.num(x0)}`,
          distractors: [`x ${rel} ${U.num(plus ? c + a : c - a)}`, `x ${FLIP[rel]} ${U.num(x0)}`, `x ${other(rel, r)} ${U.num(plus ? c + a : c - a)}`],
          steps: [`${plus ? 'Subtract' : 'Add'} ${a} on both sides.`, `x ${rel} ${U.num(c)} ${plus ? '−' : '+'} ${a}`, `x ${rel} ${U.num(x0)}`],
        };
      },
    },
    {
      id: 'multiply-divide-positive', level: 1,
      make(r, U) {
        const rel = r.pick(RELS), k = r.int(2, 9), x0 = r.int(-9, 15);
        return {
          q: `Solve: ${k}x ${rel} ${U.num(k * x0)}`,
          answer: `x ${rel} ${U.num(x0)}`,
          distractors: [`x ${FLIP[rel]} ${U.num(x0)}`, `x ${rel} ${U.num(k * k * x0)}`, `x ${rel} ${U.num(k * x0 - k)}`],
          steps: [`Divide both sides by ${k} (positive, so the sign stays the same).`, `x ${rel} ${U.num(x0)}`],
        };
      },
    },
    {
      id: 'two-step', level: 2,
      make(r, U) {
        const rel = r.pick(RELS), a = r.int(2, 7), b = r.int(-9, 12), x0 = r.int(-7, 12);
        if (b === 0) return this.make(r, U);
        const c = a * x0 + b;
        return {
          q: `Solve: ${U.lin(a, b)} ${rel} ${U.num(c)}`,
          answer: `x ${rel} ${U.num(x0)}`,
          distractors: [`x ${FLIP[rel]} ${U.num(x0)}`, `x ${rel} ${U.num(Math.round((c + b) / a * 100) / 100)}`, `x ${rel} ${U.num(c - b)}`],
          steps: [`${b > 0 ? 'Subtract' : 'Add'} ${Math.abs(b)} on both sides: ${a}x ${rel} ${U.num(c - b)}`, `Divide by ${a}: x ${rel} ${U.num(x0)}`],
        };
      },
    },
    {
      id: 'negative-coefficient', level: 2,
      make(r, U) {
        const rel = r.pick(RELS), a = r.int(2, 7), b = r.int(-8, 12), x0 = r.int(-6, 10);
        const c = -a * x0 + b;
        const sol = FLIP[rel];
        return {
          q: `Solve: ${U.poly([-a, b])} ${rel} ${U.num(c)}`,
          answer: `x ${sol} ${U.num(x0)}`,
          distractors: [`x ${rel} ${U.num(x0)}`, `x ${sol} ${U.num(-x0)}`, `x ${rel} ${U.num(-x0)}`],
          steps: [`Move the constant: ${U.num(-a)}x ${rel} ${U.num(c - b)}`, `Divide by ${U.num(-a)}. Dividing by a negative number reverses the inequality sign.`, `x ${sol} ${U.num(x0)}`],
        };
      },
    },
    {
      id: 'x-both-sides', level: 2,
      make(r, U) {
        const rel = r.pick(RELS), c = r.int(1, 4), a = c + r.int(1, 5), b = r.int(-8, 8), x0 = r.int(-6, 9);
        const d = b + (a - c) * x0;
        return {
          q: `Solve: ${U.lin(a, b)} ${rel} ${U.lin(c, d)}`,
          answer: `x ${rel} ${U.num(x0)}`,
          distractors: [`x ${FLIP[rel]} ${U.num(x0)}`, `x ${rel} ${U.num(-x0)}`, `x ${rel} ${U.num(d - b)}`],
          steps: [`Collect x terms on the left and numbers on the right: ${a - c}x ${rel} ${U.num(d - b)}`, `Divide by ${a - c}: x ${rel} ${U.num(x0)}`],
        };
      },
    },
    {
      id: 'fraction-inequality', level: 2,
      make(r, U) {
        const rel = r.pick(RELS), k = r.int(2, 6), b = r.int(1, 9), t = r.int(-4, 8);
        const c = t + b;
        return {
          q: `Solve: ${U.F('x', k)} + ${b} ${rel} ${U.num(c)}`,
          answer: `x ${rel} ${U.num(k * t)}`,
          distractors: [`x ${rel} ${U.num(t)}`, `x ${FLIP[rel]} ${U.num(k * t)}`, `x ${rel} ${U.num(k * c)}`],
          steps: [`Subtract ${b}: ${U.F('x', k)} ${rel} ${U.num(t)}`, `Multiply both sides by ${k}: x ${rel} ${U.num(k * t)}`],
        };
      },
    },
    {
      id: 'count-integers', level: 3,
      make(r, U) {
        const a = r.int(2, 5), b = r.int(-6, 8);
        const lo = r.int(-10, 5), hi = lo + r.int(8, 40);
        const loRel = r.pick(['<', '≤']), hiRel = r.pick(['<', '≤']);
        let n = 0;
        for (let x = -100; x <= 100; x++) {
          const v = a * x + b;
          if ((loRel === '<' ? lo < v : lo <= v) && (hiRel === '<' ? v < hi : v <= hi)) n++;
        }
        if (n < 2 || n > 16) return this.make(r, U);
        return {
          q: `How many integers x satisfy ${U.num(lo)} ${loRel} ${U.lin(a, b)} ${hiRel} ${U.num(hi)} ?`,
          answer: n,
          distractors: [n + 1, n - 1, n + 2, n * 2],
          steps: [`Subtract ${U.num(b)} from every part: ${U.num(lo - b)} ${loRel} ${a}x ${hiRel} ${U.num(hi - b)}`, `Divide every part by ${a}: ${U.num((lo - b) / a)} ${loRel} x ${hiRel} ${U.num((hi - b) / a)}`, `Count the whole numbers in this range: ${n}`],
        };
      },
    },
    {
      id: 'greatest-integer', level: 3,
      make(r, U) {
        const a = r.int(2, 9), b = r.int(1, 25), c = r.int(10, 80);
        const strict = r.bool();
        // greatest integer x with a x - b < c  (or <=)
        let best = null;
        for (let x = -100; x <= 200; x++) if (strict ? a * x - b < c : a * x - b <= c) best = x;
        const bound = (c + b) / a;
        return {
          q: `Find the greatest integer value of x that satisfies ${U.lin(a, -b)} ${strict ? '<' : '≤'} ${c}.`,
          answer: best,
          distractors: [best + 1, best - 1, Math.round(bound), best + 2],
          steps: [`Add ${b}: ${a}x ${strict ? '<' : '≤'} ${c + b}`, `x ${strict ? '<' : '≤'} ${U.fix(bound, 2)}`, `The greatest integer is ${best}.`],
        };
      },
    },
    {
      id: 'combine-two', level: 3,
      make(r, U) {
        const L = r.int(-8, 8), H = L + r.int(3, 12);
        const a1 = r.int(2, 5), b1 = r.int(1, 9), a2 = r.int(2, 5), b2 = r.int(1, 9);
        const c1 = a1 * L + b1, c2 = a2 * H + b2;
        return {
          q: `Find the range of x that satisfies both ${U.lin(a1, b1)} > ${U.num(c1)} and ${U.lin(a2, b2)} ≤ ${U.num(c2)}.`,
          answer: `${U.num(L)} < x ≤ ${U.num(H)}`,
          distractors: [`${U.num(L)} ≤ x < ${U.num(H)}`, `${U.num(L)} < x < ${U.num(H)}`, `${U.num(L)} ≤ x ≤ ${U.num(H)}`, `${U.num(H)} < x ≤ ${U.num(L)}`],
          steps: [`First: ${a1}x > ${U.num(c1 - b1)}, so x > ${U.num(L)}`, `Second: ${a2}x ≤ ${U.num(c2 - b2)}, so x ≤ ${U.num(H)}`, `Together: ${U.num(L)} < x ≤ ${U.num(H)}`],
        };
      },
    },
    {
      id: 'word-max-items', level: 2,
      make(r, U) {
        const who = r.pick(['Nimal', 'Kamala', 'Saman', 'Fathima', 'Ravi']);
        const p = r.int(8, 45), b = r.int(40, 250), n0 = r.int(3, 20), extra = r.int(0, p - 1);
        const T = b + p * n0 + extra;
        return {
          q: `${who} has Rs. ${T}. A notebook costs Rs. ${b} and each pen costs Rs. ${p}. After buying the notebook, what is the greatest number of pens ${who} can buy?`,
          answer: n0,
          distractors: [n0 + 1, n0 - 1, Math.floor(T / p)],
          steps: [`Let n be the number of pens: ${b} + ${p}n ≤ ${T}`, `${p}n ≤ ${T - b}`, `n ≤ ${U.fix((T - b) / p, 2)}`, `The greatest whole number is ${n0}.`],
        };
      },
    },
  ],
};
