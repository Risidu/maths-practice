// Grade 10 · Unit 8 · Triangles I (angle sum and exterior angle theorems)
const d = (n) => `${n}°`;
const dd = (U, r, ans, extra = []) => [...extra, ...U.numDistractors(ans, r, { int: true, positive: true, count: 6 })].filter((v) => v > 0 && v < 180).map(d);

export default {
  id: 'g10-u08', grade: 10, unit: 8, title: 'Triangles I',
  blurb: 'Sum of the interior angles and the exterior angle of a triangle.',
  generators: [
    {
      id: 'third-angle', level: 1,
      make(r, U) {
        const a = r.int(25, 90), b = r.int(25, 90), c = 180 - a - b; if (c < 15) return this.make(r, U);
        return { q: `Two angles of a triangle are ${a}° and ${b}°. Find the third angle.`, answer: d(c), distractors: dd(U, r, c, [180 - a, 180 - b, a + b]), steps: [`Sum of the angles of a triangle = 180°`, `Third angle = 180° − ${a}° − ${b}° = ${c}°`] };
      },
    },
    {
      id: 'exterior-angle', level: 1,
      make(r, U) {
        const a = r.int(25, 85), b = r.int(25, 85), e = a + b; if (e >= 170) return this.make(r, U);
        return { q: `In triangle ABC the interior angles at A and B are ${a}° and ${b}°. The side BC is produced to D. Find the exterior angle ∠ACD.`, answer: d(e), distractors: dd(U, r, e, [180 - e, Math.abs(a - b), 180 - a]), steps: [`The exterior angle equals the sum of the two interior opposite angles.`, `∠ACD = ${a}° + ${b}° = ${e}°`] };
      },
    },
    {
      id: 'right-triangle-acute', level: 1,
      make(r, U) {
        const t = r.int(0, 1), x = r.int(15, 75);
        if (t === 0) return { q: `In a right-angled triangle one of the acute angles is ${x}°. Find the other acute angle.`, answer: d(90 - x), distractors: dd(U, r, 90 - x, [180 - x, x, 90 + x]), steps: [`The angles sum to 180° and one angle is 90°.`, `Other angle = 180° − 90° − ${x}° = ${90 - x}°`] };
        return { q: `The three angles of a triangle are in the ratio 1 : 1 : 1. Find the size of each angle.`, answer: '60°', distractors: ['30°', '45°', '90°'], steps: [`Sum = 180°, three equal angles.`, `180° ÷ 3 = 60°`] };
      },
    },
    {
      id: 'interior-from-exterior', level: 2,
      make(r, U) {
        const a = r.int(25, 80), e = a + r.int(25, 80); const b = e - a;
        return { q: `In triangle ABC, BC is produced to D. ∠ACD = ${e}° and ∠BAC = ${a}°. Find ∠ABC.`, answer: d(b), distractors: dd(U, r, b, [180 - e, e + a, 180 - b]), steps: [`Exterior angle ∠ACD = ∠BAC + ∠ABC`, `${e}° = ${a}° + ∠ABC`, `∠ABC = ${e}° − ${a}° = ${b}°`] };
      },
    },
    {
      id: 'angle-ratio', level: 2,
      make(r, U) {
        const ratios = [[1, 2, 3], [2, 3, 4], [1, 3, 5], [2, 3, 5], [3, 4, 5], [1, 4, 5], [1, 1, 4], [2, 2, 5], [3, 3, 4], [1, 2, 6], [1, 5, 6]];
        const rt = r.pick(ratios), s = rt[0] + rt[1] + rt[2]; if (180 % s) return this.make(r, U);
        const u = 180 / s, big = Math.max(...rt) * u;
        return { q: `The angles of a triangle are in the ratio ${rt.join(' : ')}. Find the largest angle.`, answer: d(big), distractors: dd(U, r, big, [Math.min(...rt) * u, 180 / 3 + u, big + u]), steps: [`Total parts = ${rt.join(' + ')} = ${s}`, `One part = 180° ÷ ${s} = ${u}°`, `Largest angle = ${Math.max(...rt)} × ${u}° = ${big}°`] };
      },
    },
    {
      id: 'parallel-line-triangle', level: 2,
      make(r, U) {
        const b = r.int(35, 75), c = r.int(35, 75), a = 180 - b - c; if (a < 25) return this.make(r, U);
        return { q: `In triangle ABC, DE is parallel to BC with D on AB and E on AC. ∠ADE = ${b}° and ∠ACB = ${c}°. Find ∠BAC.`, answer: d(a), distractors: dd(U, r, a, [180 - b, 180 - c, 180 - a]), steps: [`DE ∥ BC, so ∠ABC = ∠ADE = ${b}° (corresponding angles).`, `∠BAC = 180° − ${b}° − ${c}° = ${a}°`] };
      },
    },
    {
      id: 'algebra-angle-sum', level: 3,
      make(r, U) {
        const x = r.int(10, 30), a1 = r.int(1, 3), a2 = r.int(1, 3), a3 = r.int(1, 3), b1 = r.int(0, 10), b2 = r.int(0, 10);
        const b3 = 180 - x * (a1 + a2 + a3) - b1 - b2; const ang = [a1 * x + b1, a2 * x + b2, a3 * x + b3];
        if (ang.some((v) => v < 15) || Math.abs(b3) > 40) return this.make(r, U);
        return { q: `The angles of a triangle are (${U.lin(a1, b1)})°, (${U.lin(a2, b2)})° and (${U.lin(a3, b3)})°. Find the value of x.`, answer: x, steps: [`${U.lin(a1, b1)} + ${U.lin(a2, b2)} + ${U.lin(a3, b3)} = 180`, `${a1 + a2 + a3}x ${U.signed(b1 + b2 + b3)} = 180`, `${a1 + a2 + a3}x = ${180 - b1 - b2 - b3}`, `x = ${x}`] };
      },
    },
    {
      id: 'algebra-exterior', level: 3,
      make(r, U) {
        const x = r.int(5, 25), c = r.int(1, 3), e = r.int(1, 3), dd1 = r.int(0, 15), f = r.int(5, 40);
        const a = c + e + r.int(1, 2), ext = (c * x + dd1) + (e * x + f); const ag = ext - a * x; // exterior = a x + ag
        if (ext >= 175 || Math.abs(ag) > 40 || ext < 40) return this.make(r, U);
        return { q: `In triangle ABC the side BC is produced to D. ∠ACD = (${U.lin(a, ag)})°, ∠BAC = (${U.lin(c, dd1)})° and ∠ABC = (${U.lin(e, f)})°. Find x.`, answer: x, steps: [`Exterior angle = sum of the interior opposite angles`, `${U.lin(a, ag)} = ${U.lin(c, dd1)} + ${U.lin(e, f)}`, `${U.lin(a, ag)} = ${U.lin(c + e, dd1 + f)}`, `x = ${x}`] };
      },
    },
  ],
};
