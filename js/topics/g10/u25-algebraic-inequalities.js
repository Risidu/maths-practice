// Grade 10 · Unit 25 · Algebraic Inequalities
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const flip = { '>': '<', '<': '>', '≥': '≤', '≤': '≥' };
const sg = () => ['>', '<', '≥', '≤'];
export default {
  id: 'g10-u25', grade: 10, unit: 25, title: 'Algebraic Inequalities',
  blurb: 'Solving linear inequalities, reversing the sign, and integer solutions.',
  generators: [
    { id: 'add-sub', level: 1, make(r, U) {
        const s = r.pick(sg()), k = r.nz(-9, 9), b = r.int(-12, 12), c = b - k; // x + k s b → x s c
        const ans = `x ${s} ${U.num(c)}`;
        return { q: `Solve the inequality x ${U.signed(k)} ${s} ${U.num(b)}.`, answer: ans,
          distractors: D(ans, [`x ${s} ${U.num(b + k)}`, `x ${flip[s]} ${U.num(c)}`, `x ${s} ${U.num(-c)}`, `x ${s} ${U.num(c + 1)}`]),
          steps: [`x ${U.signed(k)} ${s} ${U.num(b)}`, `x ${s} ${U.num(b)} ${U.signed(-k)}`, `x ${s} ${U.num(c)}`] };
    } },
    { id: 'multiply', level: 1, make(r, U) {
        const s = r.pick(sg()), a = r.int(2, 9), c = r.int(-8, 10), ans = `x ${s} ${U.num(c)}`;
        return { q: `Solve the inequality ${a}x ${s} ${U.num(a * c)}.`, answer: ans,
          distractors: D(ans, [`x ${flip[s]} ${U.num(c)}`, `x ${s} ${U.num(a * c * a)}`, `x ${s} ${U.num(-c)}`, `x ${s} ${U.num(c + 2)}`, `x ${s} ${U.num(c - 3)}`, `x ${s} ${U.num(c + 5)}`]),
          steps: [`Divide both sides by ${a} (positive, so the sign stays).`, ans] };
    } },
    { id: 'which-value', level: 1, make(r, U) {
        const k = r.int(-5, 12), s = r.pick(['>', '<']);
        const ok = s === '>' ? k + r.int(1, 6) : k - r.int(1, 6);
        const bad = [k, s === '>' ? k - r.int(1, 5) : k + r.int(1, 5), s === '>' ? k - r.int(6, 9) : k + r.int(6, 9)];
        return { q: `Which of these numbers is a solution of x ${s} ${U.num(k)}?`, answer: U.num(ok), distractors: bad.map(U.num),
          steps: [`We need numbers ${s === '>' ? 'greater' : 'less'} than ${U.num(k)}.`, `${U.num(ok)} ${s} ${U.num(k)} is true.`] };
    } },
    { id: 'negative-coeff', level: 2, make(r, U) {
        const s = r.pick(sg()), a = r.int(2, 8), c = r.int(-8, 8), ans = `x ${flip[s]} ${U.num(c)}`;
        return { q: `Solve the inequality ${U.MINUS}${a}x ${s} ${U.num(-a * c)}.`, answer: ans,
          distractors: D(ans, [`x ${s} ${U.num(c)}`, `x ${s} ${U.num(-c)}`, `x ${flip[s]} ${U.num(-c)}`, `x ${s} ${U.num(c + 1)}`, `x ${s} ${U.num(c - 2)}`, `x ${flip[s]} ${U.num(c + 3)}`]),
          steps: [`Divide both sides by ${U.MINUS}${a}.`, 'Dividing by a negative number reverses the inequality sign.', ans] };
    } },
    { id: 'two-step', level: 2, make(r, U) {
        const s = r.pick(sg()), a = r.int(2, 7), b = r.nz(-12, 12), c = r.int(-6, 9), rhs = a * c + b, ans = `x ${s} ${U.num(c)}`;
        return { q: `Solve the inequality ${U.lin(a, b)} ${s} ${U.num(rhs)}.`, answer: ans,
          distractors: D(ans, [`x ${flip[s]} ${U.num(c)}`, `x ${s} ${U.num(rhs + b)} `.trim(), `x ${s} ${U.num(U.round((rhs + b) / a, 2))}`, `x ${s} ${U.num(c + 1)}`, `x ${s} ${U.num(c - 2)}`, `x ${s} ${U.num(c + 4)}`]),
          steps: [`${U.lin(a, b)} ${s} ${U.num(rhs)}`, `${a}x ${s} ${U.num(rhs)} ${U.signed(-b)} = ${U.num(a * c)}`, ans] };
    } },
    { id: 'count-integers', level: 2, make(r, U) {
        const p = r.int(-8, 6), q = p + r.int(3, 10), ls = r.pick(['<', '≤']), rs = r.pick(['<', '≤']);
        const lo = ls === '<' ? p + 1 : p, hi = rs === '<' ? q - 1 : q;
        return { q: `How many integers x satisfy ${U.num(p)} ${ls} x ${rs} ${U.num(q)}?`, answer: hi - lo + 1,
          steps: [`Smallest integer: ${U.num(lo)}. Largest integer: ${U.num(hi)}.`, `Count = ${U.num(hi)} − (${U.num(lo)}) + 1 = ${hi - lo + 1}`] };
    } },
    { id: 'largest-integer', level: 3, make(r, U) {
        const a = r.int(2, 7), b = r.int(-9, 9), c = r.int(5, 40), t = (c - b) / a;
        const big = Math.ceil(t) - 1;
        return { q: `Find the largest integer value of x that satisfies ${U.lin(a, b)} < ${c}.`, answer: big,
          steps: [`${a}x < ${c} ${U.signed(-b)} = ${c - b}`, `x < ${U.num(U.round(t, 2))}`, `The largest integer less than ${U.num(U.round(t, 2))} is ${big}.`] };
    } },
    { id: 'compound', level: 3, make(r, U) {
        const a = r.int(2, 6), b = r.int(-8, 8), k1 = r.int(-5, 3), k2 = k1 + r.int(2, 7), ls = r.pick(['<', '≤']), rs = r.pick(['<', '≤']);
        const ans = `${U.num(k1)} ${ls} x ${rs} ${U.num(k2)}`;
        return { q: `Solve the inequality ${U.num(a * k1 + b)} ${ls} ${U.lin(a, b)} ${rs} ${U.num(a * k2 + b)}.`, answer: ans,
          distractors: D(ans, [`${U.num(k1 + b)} ${ls} x ${rs} ${U.num(k2 + b)}`, `${U.num(k1 + 1)} ${ls} x ${rs} ${U.num(k2 + 1)}`, `${U.num(k2)} ${ls} x ${rs} ${U.num(k1)}`, `${U.num(k1 - 1)} ${ls} x ${rs} ${U.num(k2 - 1)}`]),
          steps: [`Subtract ${U.num(b)} from all three parts: ${U.num(a * k1)} ${ls} ${a}x ${rs} ${U.num(a * k2)}`, `Divide all parts by ${a}.`, ans] };
    } },
    { id: 'sum-integers', level: 3, make(r, U) {
        const p = r.int(-4, 3), q = p + r.int(3, 7);
        let sum = 0; for (let i = p + 1; i <= q; i++) sum += i;
        return { q: `Find the sum of all integers x that satisfy ${U.num(p)} < x ≤ ${U.num(q)}.`, answer: sum,
          steps: [`The integers are ${U.num(p + 1)}, …, ${U.num(q)}.`, `Their sum = ${U.num(sum)}`] };
    } },
  ],
};
