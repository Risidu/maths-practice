// Grade 10 · Unit 17 · Parallelograms II  (conditions for a quadrilateral to be a parallelogram)
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const CONDS = [
  ['both pairs of opposite sides are equal', true],
  ['both pairs of opposite angles are equal', true],
  ['the diagonals bisect each other', true],
  ['one pair of opposite sides is equal and parallel', true],
  ['one pair of opposite sides is equal', false],
  ['one pair of opposite sides is parallel', false],
  ['the diagonals are equal in length', false],
  ['the diagonals are perpendicular to each other', false],
  ['one pair of opposite angles is equal', false],
  ['the diagonals are equal and cross at right angles', false],
];
export default {
  id: 'g10-u17', grade: 10, unit: 17, title: 'Parallelograms II',
  blurb: 'Conditions under which a quadrilateral is a parallelogram, and using them to find unknown lengths and angles.',
  generators: [
    { id: 'which-condition-works', level: 1, make(r) {
        const good = r.pick(CONDS.filter((c) => c[1])), bad = r.sample(CONDS.filter((c) => !c[1]), 3);
        const nm = r.pick(['ABCD', 'PQRS', 'KLMN', 'WXYZ', 'EFGH', 'STUV', 'PQRT', 'LMNO', 'DEFG', 'HIJK', 'UVWX', 'ABEF']);
        return { q: `In a quadrilateral ${nm}, which of the following is enough to prove that ${nm} is a parallelogram?`,
          answer: `If ${good[0]}`, distractors: bad.map((b) => `If ${b[0]}`),
          steps: ['A quadrilateral is a parallelogram if: both pairs of opposite sides are equal; both pairs of opposite angles are equal; the diagonals bisect each other; or one pair of opposite sides is equal and parallel.', `So the correct condition is: ${good[0]}.`] };
    } },
    { id: 'is-parallelogram-sides', level: 1, make(r) {
        const a = r.int(3, 15), b = r.int(3, 15), ok = r.bool();
        const c = ok ? a : a + r.int(1, 4), d = ok ? b : b + r.int(1, 3);
        const sides = `AB = ${a} cm, BC = ${b} cm, CD = ${c} cm, DA = ${d} cm`;
        return { q: `In quadrilateral ABCD, ${sides}. Is ABCD necessarily a parallelogram?`,
          answer: ok ? 'Yes, both pairs of opposite sides are equal' : 'No, the opposite sides are not equal',
          distractors: ok ? ['No, the diagonals are not given', 'No, the angles are not given', 'Only if AB = BC'] : ['Yes, because AB = BC is not needed', 'Yes, all sides are positive', 'Yes, the perimeter is enough'],
          steps: [`AB = ${a}, CD = ${c}; BC = ${b}, DA = ${d}.`, ok ? 'Both pairs of opposite sides are equal, so ABCD is a parallelogram.' : 'At least one pair of opposite sides is not equal, so ABCD is not necessarily a parallelogram.'] };
    } },
    { id: 'find-x-opposite-sides', level: 2, make(r, U) {
        const x = r.int(2, 12), a = r.int(2, 5), b = r.int(1, 9), c = r.int(1, 3);
        if (c === a) return this.make(r, U);
        // a x + b = c x + d  with  d = (a-c)x + b
        const d = (a - c) * x + b;
        return { q: `ABCD is a parallelogram with AB = (${U.lin(a, b)}) cm and DC = (${U.lin(c, d)}) cm. Find the value of x.`, answer: x,
          distractors: D(U.num(x), [U.num(x + 1), U.num(x - 1), U.num(d - b), U.num(x * 2), U.num(x + 2)]),
          steps: ['Opposite sides of a parallelogram are equal: AB = DC.', `${U.lin(a, b)} = ${U.lin(c, d)}`, `${U.num(a - c)}x = ${U.num(d - b)}`, `x = ${U.num(x)}`] };
    } },
    { id: 'find-x-opposite-angles', level: 2, make(r, U) {
        const x = r.int(10, 40), k = r.int(2, 4), e = r.int(5, 40);
        const A = k * x + e, C = A; const m = k - 1;
        // Angle A = kx + e, angle C = x + (e + (k-1)x)  => choose C = x + f with f = A - x
        const f = A - x;
        if (A >= 170 || f <= 0) return this.make(r, U);
        return { q: `In quadrilateral PQRS, ∠P = (${U.lin(k, e)})° and ∠R = (${U.lin(1, f)})°. If ∠P and ∠R are a pair of opposite angles of the parallelogram PQRS, find x.`, answer: x,
          distractors: D(U.num(x), [U.num(x + 2), U.num(x - 2), U.num(180 - x), U.num(f - e), U.num(x + 5)]),
          steps: ['Opposite angles of a parallelogram are equal: ∠P = ∠R.', `${U.lin(k, e)} = ${U.lin(1, f)}`, `${U.num(m)}x = ${U.num(f - e)}`, `x = ${U.num(x)}`] };
    } },
    { id: 'diagonals-bisect', level: 2, make(r, U) {
        const x = r.int(2, 12), a = r.int(2, 4), b = r.int(1, 8), c = r.int(1, a - 1) || 1;
        const d = (a - c) * x + b;
        return { q: `The diagonals AC and BD of quadrilateral ABCD meet at O. AO = (${U.lin(a, b)}) cm, OC = (${U.lin(c, d)}) cm, and BO = OD. For ABCD to be a parallelogram, find x and the length of AC.`,
          answer: `x = ${x}, AC = ${2 * (a * x + b)} cm`,
          distractors: [`x = ${x}, AC = ${a * x + b} cm`, `x = ${x + 1}, AC = ${2 * (a * (x + 1) + b)} cm`, `x = ${x - 1}, AC = ${2 * (a * (x - 1) + b)} cm`],
          steps: ['The diagonals of a parallelogram bisect each other, so AO = OC.', `${U.lin(a, b)} = ${U.lin(c, d)}  ⇒  ${U.num(a - c)}x = ${U.num(d - b)}  ⇒  x = ${x}`, `AO = ${a * x + b} cm, so AC = 2 × ${a * x + b} = ${2 * (a * x + b)} cm.`] };
    } },
    { id: 'angle-in-parallelogram', level: 2, make(r, U) {
        const A = r.int(40, 130), pick = r.int(0, 2);
        const names = ['∠B', '∠C', '∠D'], vals = [180 - A, A, 180 - A];
        return { q: `ABCD is a parallelogram and ∠A = ${A}°. Find ${names[pick]}.`, answer: `${vals[pick]}°`,
          distractors: D(`${vals[pick]}°`, [`${180 - vals[pick]}°`, `${vals[pick] + 10}°`, `${360 - A}°`, `${90 - (A % 90)}°`, `${vals[pick] - 10}°`]),
          steps: ['Opposite angles are equal; adjacent (allied) angles add up to 180°.', `∠B = ∠D = 180° − ${A}° = ${180 - A}°, and ∠C = ∠A = ${A}°.`, `${names[pick]} = ${vals[pick]}°`] };
    } },
    { id: 'equal-parallel-pair', level: 3, make(r, U) {
        const a = r.int(4, 14), ab = a, dc = a, ad = r.int(3, 12), bc = ad + r.int(1, 4);
        const q = `In quadrilateral ABCD, AB = DC = ${a} cm and AB ∥ DC. Also AD = ${ad} cm. Find the length of BC and the perimeter of ABCD.`;
        return { q, answer: `BC = ${ad} cm, perimeter = ${2 * (a + ad)} cm`,
          distractors: [`BC = ${bc} cm, perimeter = ${2 * a + ad + bc} cm`, `BC = ${ad} cm, perimeter = ${a + ad} cm`, `BC = ${a} cm, perimeter = ${4 * a} cm`],
          steps: ['A pair of opposite sides that is equal and parallel ⇒ ABCD is a parallelogram.', `So BC = AD = ${ad} cm.`, `Perimeter = 2(${a} + ${ad}) = ${2 * (a + ad)} cm.`] };
    } },
    { id: 'angles-then-parallelogram', level: 3, make(r, U) {
        const A = r.int(50, 110), B = 180 - A, x = r.int(2, 9), y = r.int(2, 9);
        const ok = r.bool();
        const C = ok ? A : A + r.int(5, 15), Dd = 360 - A - B - C;
        return { q: `In quadrilateral ABCD, ∠A = ${A}°, ∠B = ${B}°, ∠C = ${C}° and ∠D = ${Dd}°. Is ABCD necessarily a parallelogram?`,
          answer: ok ? 'Yes, opposite angles are equal' : 'No, opposite angles are not equal',
          distractors: ok ? ['No, only the sum of angles is given', 'No, the sides are not given', 'Only if ∠A = ∠B'] : ['Yes, because the angles add up to 360°', 'Yes, because ∠A + ∠B = 180°', 'Yes, ∠B = ∠D'],
          steps: [`∠A = ${A}°, ∠C = ${C}°; ∠B = ${B}°, ∠D = ${Dd}°.`, ok ? '∠A = ∠C and ∠B = ∠D: both pairs of opposite angles are equal, so it is a parallelogram.' : 'The opposite angles are not equal, so it is not necessarily a parallelogram (the angle sum 360° holds for every quadrilateral).'] };
    } },
  ],
};
