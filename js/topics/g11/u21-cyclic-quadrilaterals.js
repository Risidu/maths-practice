// Grade 11 · Unit 21 · Cyclic Quadrilaterals
const deg = (n) => `${n}°`;

export default {
  id: 'g11-u21',
  grade: 11,
  unit: 21,
  title: 'Cyclic Quadrilaterals',
  blurb: 'Opposite angles, exterior angles, angles in the same segment and tests for a cyclic quadrilateral.',
  generators: [
    {
      id: 'opposite-angle', level: 1,
      make(r, U) {
        const a = r.pick([40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 95, 100, 105, 110, 115, 120, 125, 130]);
        const [p, q] = r.pick([['A', 'C'], ['B', 'D'], ['C', 'A'], ['D', 'B']]);
        const ans = 180 - a;
        return {
          q: `ABCD is a cyclic quadrilateral. ∠${p} = ${a}°. Find ∠${q}.`,
          answer: deg(ans),
          distractors: [deg(a), deg(360 - a), deg(ans + 10), deg(ans - 10), deg(90)],
          steps: ['The opposite angles of a cyclic quadrilateral add up to 180°.', `∠${q} = 180° − ${a}° = ${ans}°`],
        };
      },
    },
    {
      id: 'exterior-angle', level: 1,
      make(r, U) {
        const a = r.pick([40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 95, 100, 105, 110, 115, 120, 125]);
        return {
          q: `ABCD is a cyclic quadrilateral and the side BC is produced to E. If ∠BAD = ${a}°, find ∠DCE.`,
          answer: deg(a),
          distractors: [deg(180 - a), deg(360 - a), deg(2 * a), deg(90)],
          steps: ['The exterior angle of a cyclic quadrilateral equals the interior opposite angle.', `∠DCE = ∠BAD = ${a}°`],
        };
      },
    },
    {
      id: 'sum-of-two-angles', level: 2,
      make(r, U) {
        const a = r.int(50, 130), b = r.int(50, 130);
        if (a === 90 || b === 90) return this.make(r, U);
        const ans = 360 - a - b;
        return {
          q: `ABCD is a cyclic quadrilateral with ∠A = ${a}° and ∠B = ${b}°. Find ∠C + ∠D.`,
          answer: deg(ans),
          distractors: [deg(180), deg(a + b), deg(ans + 20), deg(ans - 20), deg(360)],
          steps: [`∠C = 180° − ${a}° = ${180 - a}° (opposite to A)`, `∠D = 180° − ${b}° = ${180 - b}° (opposite to B)`, `∠C + ∠D = ${180 - a}° + ${180 - b}° = ${ans}°`],
        };
      },
    },
    {
      id: 'algebra-opposite', level: 2,
      make(r, U) {
        const x = r.int(10, 35), p = r.int(1, 4), s = r.int(1, 4);
        const q = r.int(-10, 20);
        const t = 180 - (p + s) * x - q;
        if (Math.abs(t) > 30 || t === 0 || q === 0) return this.make(r, U);
        return {
          q: `In a cyclic quadrilateral ABCD, ∠A = (${U.lin(p, q)})° and the opposite angle ∠C = (${U.lin(s, t)})°. Find x.`,
          answer: x,
          steps: ['Opposite angles add up to 180°.', `(${U.lin(p, q)}) + (${U.lin(s, t)}) = 180`, `${p + s}x ${U.signed(q + t)} = 180`, `${p + s}x = ${180 - q - t}`, `x = ${x}`],
        };
      },
    },
    {
      id: 'same-segment', level: 2,
      make(r, U) {
        const a = r.pick([30, 34, 36, 40, 44, 46, 50, 54, 56, 60, 64, 70, 76]);
        return {
          q: `A, B, C and D are four points on a circle, with C and D on the same side of the chord AB. If ∠ACB = ${a}°, find ∠ADB.`,
          answer: deg(a),
          distractors: [deg(180 - a), deg(2 * a), deg(a / 2), deg(90 - a)],
          steps: ['Angles in the same segment of a circle are equal.', `∠ADB = ∠ACB = ${a}°`],
        };
      },
    },
    {
      id: 'is-it-cyclic', level: 2,
      make(r, U) {
        const yes = r.bool();
        const a = r.pick([55, 60, 65, 70, 75, 80, 85, 95, 100, 105, 110, 115]);
        const c = yes ? 180 - a : 180 - a + r.pick([-15, -10, -5, 5, 10, 15]);
        return {
          q: `In the quadrilateral PQRS, ∠P = ${a}° and the opposite angle ∠R = ${c}°. Can the four vertices lie on a circle (is PQRS cyclic), judging from these two angles?`,
          answer: yes ? 'Yes, because ∠P + ∠R = 180°' : `No, because ∠P + ∠R = ${a + c}° and not 180°`,
          distractors: yes
            ? [`No, because ∠P + ∠R is not 360°`, 'No, because ∠P = ∠R', 'Yes, because ∠P and ∠R are equal']
            : ['Yes, because ∠P + ∠R = 180°', `Yes, because ∠P + ∠R = ${a + c}°`, 'No, because ∠P = ∠R'],
          steps: ['A quadrilateral is cyclic if its opposite angles add up to 180°.', `∠P + ∠R = ${a}° + ${c}° = ${a + c}°`, yes ? 'This equals 180°, so PQRS is cyclic.' : 'This is not 180°, so PQRS is not cyclic.'],
        };
      },
    },
    {
      id: 'algebra-exterior', level: 3,
      make(r, U) {
        const x = r.int(15, 40), p = r.int(5, 14);
        const q = x - p;
        return {
          q: `ABCD is a cyclic quadrilateral and BC is produced to E. ∠DCE = (${U.lin(2, p)})° and ∠BAD = (${U.lin(3, -q)})°. Find the size of ∠DCE.`,
          answer: deg(2 * x + p),
          distractors: [deg(180 - (2 * x + p)), deg(x), deg(2 * x + p + 10), deg(2 * x + p - 10)],
          steps: ['Exterior angle = interior opposite angle: ∠DCE = ∠BAD', `${U.lin(2, p)} = ${U.lin(3, -q)}`, `x = ${x}`, `∠DCE = 2(${x}) + ${p} = ${2 * x + p}°`],
        };
      },
    },
    {
      id: 'cyclic-trapezium', level: 3,
      make(r, U) {
        const d = r.pick([50, 55, 60, 65, 70, 75, 80, 100, 105, 110, 115, 120, 125]);
        return {
          q: `ABCD is a cyclic quadrilateral with AB ∥ DC. If ∠ADC = ${d}°, find ∠ABC.`,
          answer: deg(180 - d),
          distractors: [deg(d), deg(360 - d), deg(90), deg(180 - d + 10)],
          steps: ['Since AB ∥ DC, ∠DAB + ∠ADC = 180° (co-interior angles).', `∠DAB = ${180 - d}°`, `ABCD is cyclic, so ∠DAB + ∠BCD = 180°, giving ∠BCD = ${d}°`, `∠ABC + ∠BCD = 180° (co-interior), so ∠ABC = 180° − ${d}° = ${180 - d}°`],
        };
      },
    },
    {
      id: 'ratio-opposite', level: 3,
      make(r, U) {
        const [m, n] = r.pick([[1, 2], [1, 5], [2, 3], [1, 3], [1, 4], [2, 7], [1, 8], [4, 5], [3, 7], [1, 11], [7, 8], [2, 13]]);
        const unit = 180 / (m + n);
        const bigger = r.bool();
        const ans = bigger ? Math.max(m, n) * unit : Math.min(m, n) * unit;
        return {
          q: `In a cyclic quadrilateral ABCD, ∠A : ∠C = ${m} : ${n}. Find the size of the ${bigger ? 'larger' : 'smaller'} of the two angles.`,
          answer: deg(ans),
          distractors: [deg(bigger ? Math.min(m, n) * unit : Math.max(m, n) * unit), deg(unit), deg(ans * 2), deg(360 / (m + n) * (bigger ? Math.max(m, n) : Math.min(m, n)))],
          steps: ['Opposite angles add up to 180°.', `${m} + ${n} = ${m + n} parts = 180°, so 1 part = ${unit}°`, `${bigger ? 'Larger' : 'Smaller'} angle = ${bigger ? Math.max(m, n) : Math.min(m, n)} × ${unit}° = ${ans}°`],
        };
      },
    },
  ],
};
