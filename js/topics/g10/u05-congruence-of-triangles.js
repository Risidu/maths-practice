// Grade 10 · Unit 5 · Congruence of Triangles
const SETS = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['X', 'Y', 'Z'], ['D', 'E', 'F'], ['K', 'L', 'M'], ['G', 'H', 'J']];
const two = (r) => { const s = r.sample(SETS, 2); return s; };
const COND = ['S.S.S', 'S.A.S', 'A.S.A', 'A.A.S', 'R.H.S'];

export default {
  id: 'g10-u05', grade: 10, unit: 5, title: 'Congruence of Triangles',
  blurb: 'Conditions for congruent triangles (S.S.S, S.A.S, A.S.A, A.A.S, R.H.S) and their consequences.',
  generators: [
    {
      id: 'name-the-condition', level: 1,
      make(r) {
        const [[A, B, C], [P, Q, R]] = two(r); const k = r.int(0, 4);
        const lines = [
          `${A}${B} = ${P}${Q}, ${B}${C} = ${Q}${R}, ${A}${C} = ${P}${R}`,
          `${A}${B} = ${P}${Q}, ∠${A}${B}${C} = ∠${P}${Q}${R}, ${B}${C} = ${Q}${R}`,
          `∠${B}${A}${C} = ∠${Q}${P}${R}, ${A}${B} = ${P}${Q}, ∠${A}${B}${C} = ∠${P}${Q}${R}`,
          `∠${B}${A}${C} = ∠${Q}${P}${R}, ∠${A}${B}${C} = ∠${P}${Q}${R}, ${B}${C} = ${Q}${R}`,
          `∠${A}${B}${C} = ∠${P}${Q}${R} = 90°, ${A}${C} = ${P}${R}, ${A}${B} = ${P}${Q}`,
        ];
        const why = ['three pairs of equal sides', 'two sides and the included angle', 'two angles and the included side', 'two angles and a non-included side', 'a right angle, the hypotenuse and one other side'];
        return {
          q: `In Δ${A}${B}${C} and Δ${P}${Q}${R}:\n${lines[k]}\nWhich condition shows that Δ${A}${B}${C} ≡ Δ${P}${Q}${R}?`,
          answer: COND[k], distractors: r.shuffle(COND.filter((c) => c !== COND[k])),
          steps: [`The facts given are ${why[k]}.`, `This is the ${COND[k]} condition.`],
        };
      },
    },
    {
      id: 'not-a-condition', level: 1,
      make(r) {
        const [[A, B, C], [P, Q, R]] = two(r); const bad = r.pick([['A.A.A', 'three pairs of equal angles do not fix the size of the triangles'], ['S.S.A', 'two sides and a non-included angle (not a right angle) do not fix the triangle']]);
        return {
          q: `Which of these is NOT a sufficient condition to prove Δ${A}${B}${C} ≡ Δ${P}${Q}${R}?`, answer: bad[0],
          distractors: r.shuffle(COND.slice(0, 4)),
          steps: [`S.S.S, S.A.S, A.S.A, A.A.S and R.H.S are the accepted conditions.`, `${bad[0]}: ${bad[1]}.`],
        };
      },
    },
    {
      id: 'corresponding-sides', level: 2,
      make(r) {
        const [[A, B, C], [P, Q, R]] = two(r); const a = r.int(3, 9); let b = r.int(4, 12), c = r.int(5, 15);
        while (b === a) b++; while (c === a || c === b) c++;
        const k = r.int(0, 2); const own = [`${A}${B}`, `${B}${C}`, `${A}${C}`][k], img = [`${P}${Q}`, `${Q}${R}`, `${P}${R}`][k];
        const v = [a, b, c];
        return {
          q: `Δ${A}${B}${C} ≡ Δ${P}${Q}${R}. In Δ${A}${B}${C}, ${A}${B} = ${a} cm, ${B}${C} = ${b} cm and ${A}${C} = ${c} cm. Find the length of ${img}.`,
          answer: v[k], distractors: v.filter((_, i) => i !== k).concat([a + b + c]),
          steps: [`In congruent triangles the corresponding sides are equal.`, `${img} corresponds to ${own} (same position in the names ${A}${B}${C} and ${P}${Q}${R}).`, `${img} = ${v[k]} cm`],
        };
      },
    },
    {
      id: 'third-angle-congruent', level: 2,
      make(r) {
        const [[A, B, C], [P, Q, R]] = two(r); const a = r.int(30, 80), b = r.int(30, 80), ans = 180 - a - b;
        if (ans < 15) return this.make(r);
        return {
          q: `Δ${A}${B}${C} ≡ Δ${P}${Q}${R}, ∠${A} = ${a}° and ∠${B} = ${b}°. Find ∠${R}.`, answer: `${ans}°`,
          distractors: [`${a}°`, `${b}°`, `${180 - a}°`, `${180 - b}°`],
          steps: [`∠${C} = 180° − ${a}° − ${b}° = ${ans}°`, `∠${R} corresponds to ∠${C}, so ∠${R} = ${ans}°.`],
        };
      },
    },
    {
      id: 'isosceles-apex', level: 2,
      make(r) {
        const x = r.int(30, 80); const ans = 180 - 2 * x;
        return {
          q: `In Δ ABC, AB = AC and ∠ABC = ${x}°. Find ∠BAC.`, answer: `${ans}°`,
          distractors: [`${x}°`, `${180 - x}°`, `${90 - x}°`, `${2 * x}°`],
          steps: [`AB = AC, so ∠ACB = ∠ABC = ${x}° (the triangles ABD and ACD are congruent where D is the foot of the perpendicular from A).`, `∠BAC = 180° − ${x}° − ${x}° = ${ans}°`],
        };
      },
    },
    {
      id: 'which-pair-congruent', level: 2,
      make(r, U) {
        const t = r.pick(U.triples.slice(0, 7)).slice(); const f = r.int(1, 3); const base = t.map((v) => v * f);
        const third = base.slice(); third[r.int(0, 2)] += r.int(1, 3);
        const tris = [base, r.shuffle(base), third]; const order = r.shuffle([0, 1, 2]); const lab = ['P', 'Q', 'R'];
        const names = order.map((o, i) => lab[i]); // tris[order[i]] is labelled lab[i]
        const lines = order.map((o, i) => `Triangle ${lab[i]}: sides ${tris[o].join(' cm, ')} cm`);
        const idx = (k) => order.indexOf(k); const pairName = (a, b) => [lab[idx(a)], lab[idx(b)]].sort().join(' and ');
        const ans = pairName(0, 1);
        return {
          q: `Three triangles have these side lengths:\n${lines.join('\n')}\nWhich two triangles are congruent?`, answer: ans,
          distractors: [pairName(0, 2), pairName(1, 2), 'All three are congruent'],
          steps: [`Triangles ${ans} have the same three side lengths (${base.join(', ')}), in some order.`, `By S.S.S they are congruent.`, `The other triangle has a side of ${third.find((v, i) => v !== base[i])} cm instead of ${base.find((v, i) => v !== third[i])} cm, so it is not congruent to them.`],
        };
      },
    },
    {
      id: 'parallelogram-opposite-sides', level: 3,
      make(r, U) {
        const x = r.int(2, 9), a = r.int(2, 6), c = r.int(1, a - 1), b = r.int(1, 6), d = b + (a - c) * x;
        return {
          q: `ABCD is a parallelogram. AB = (${U.lin(a, b)}) cm and DC = (${U.lin(c, d)}) cm. Find x.`, answer: x,
          steps: [`Diagonal AC splits the parallelogram into congruent triangles ABC and CDA (A.A.S), so AB = DC.`, `${U.lin(a, b)} = ${U.lin(c, d)}`, `${a - c}x = ${d - b}`, `x = ${x}`],
        };
      },
    },
    {
      id: 'isosceles-median', level: 3,
      make(r) {
        const h = r.int(15, 70), bc = r.int(4, 20) * 2; const k = r.int(0, 1);
        return k === 0 ? {
          q: `In Δ ABC, AB = AC. D is the midpoint of BC and ∠BAD = ${h}°. Find ∠BAC.`, answer: `${2 * h}°`,
          distractors: [`${h}°`, `${180 - 2 * h}°`, `${90 - h}°`],
          steps: [`Δ ABD ≡ Δ ACD (S.S.S: AB = AC, BD = DC, AD common).`, `So ∠CAD = ∠BAD = ${h}°.`, `∠BAC = ${h}° + ${h}° = ${2 * h}°`],
        } : {
          q: `In Δ ABC, AB = AC and D is the midpoint of BC. BC = ${bc} cm. Find BD, and hence ∠ADB, giving the sum BD + ∠ADB (BD in cm, angle in degrees).`, answer: bc / 2 + 90,
          distractors: [bc + 90, bc / 2 + 45, bc / 2 + 180],
          steps: [`Δ ABD ≡ Δ ACD (S.S.S), so BD = DC = ${bc / 2} cm.`, `∠ADB = ∠ADC and they add to 180°, so ∠ADB = 90°.`, `BD + ∠ADB = ${bc / 2} + 90 = ${bc / 2 + 90}`],
        };
      },
    },
  ],
};
