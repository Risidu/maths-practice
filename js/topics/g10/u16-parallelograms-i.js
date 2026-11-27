// Grade 10 · Unit 16 · Parallelograms I
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const NAMES = ['ABCD', 'PQRS', 'WXYZ', 'KLMN', 'EFGH'];
export default {
  id: 'g10-u16', grade: 10, unit: 16, title: 'Parallelograms I',
  blurb: 'Properties of parallelograms: sides, angles, diagonals and areas.',
  generators: [
    { id: 'opposite-angle', level: 1, make(r, U) {
        const L = r.pick(NAMES), a = r.pick([40, 50, 55, 60, 65, 70, 75, 80, 100, 110, 115, 120, 125, 130, 140]), i = r.int(0, 3), j = (i + 2) % 4;
        return { q: `In the parallelogram ${L}, ∠${L[i]} = ${a}°. Find ∠${L[j]}.`, answer: `${a}°`,
          distractors: D(`${a}°`, [`${180 - a}°`, `${360 - a}°`, `${a + 10}°`, `${a - 10}°`]),
          steps: ['Opposite angles of a parallelogram are equal.', `∠${L[j]} = ∠${L[i]} = ${a}°`] };
    } },
    { id: 'adjacent-angle', level: 1, make(r, U) {
        const L = r.pick(NAMES), a = r.pick([40, 50, 55, 60, 65, 70, 75, 80, 100, 110, 115, 120, 125, 130, 140]), i = r.int(0, 3), j = r.bool() ? (i + 1) % 4 : (i + 3) % 4;
        return { q: `In the parallelogram ${L}, ∠${L[i]} = ${a}°. Find ∠${L[j]}.`, answer: `${180 - a}°`,
          distractors: D(`${180 - a}°`, [`${a}°`, `${360 - a}°`, `${190 - a}°`, `${170 - a}°`]),
          steps: ['Adjacent angles of a parallelogram are supplementary (add up to 180°).', `∠${L[j]} = 180° − ${a}° = ${180 - a}°`] };
    } },
    { id: 'perimeter', level: 1, make(r, U) {
        const L = r.pick(NAMES), a = r.int(3, 20), b = r.int(3, 20);
        return { q: `In the parallelogram ${L}, ${L[0]}${L[1]} = ${a} cm and ${L[1]}${L[2]} = ${b} cm. Find the perimeter of the parallelogram.`, answer: `${2 * (a + b)} cm`,
          distractors: D(`${2 * (a + b)} cm`, [`${a + b} cm`, `${2 * a + b} cm`, `${a + 2 * b} cm`, `${a * b} cm`]),
          steps: [`${L[2]}${L[3]} = ${L[0]}${L[1]} = ${a} cm and ${L[3]}${L[0]} = ${L[1]}${L[2]} = ${b} cm (opposite sides are equal).`, `Perimeter = 2 × (${a} + ${b}) = ${2 * (a + b)} cm`] };
    } },
    { id: 'algebra-sides', level: 2, make(r, U) {
        const x = r.int(2, 12), a = r.int(2, 6), c = r.int(1, a - 1), b = r.int(-5, 10), AB = a * x + b, d = AB - c * x;
        if (AB < 3) return this.make(r, U);
        return { q: `In the parallelogram ABCD, AB = (${U.lin(a, b)}) cm and DC = (${U.lin(c, d)}) cm. Find the length of AB.`, answer: `${AB} cm`,
          distractors: D(`${AB} cm`, [`${x} cm`, `${a * x} cm`, `${AB + 2} cm`, `${Math.max(1, AB - 2)} cm`]),
          steps: ['Opposite sides are equal, so AB = DC.', `${U.lin(a, b)} = ${U.lin(c, d)}`, `${a - c}x = ${d - b}, so x = ${x}`, `AB = ${a}(${x}) ${U.signed(b)} = ${AB} cm`] };
    } },
    { id: 'algebra-angles', level: 2, make(r, U) {
        const x = r.int(10, 40), a = r.int(1, 3), b = r.int(-10, 20), A = a * x + b, B = 180 - A, c = r.int(1, 3), d = B - c * x;
        if (A < 30 || A > 150) return this.make(r, U);
        return { q: `In the parallelogram ABCD, ∠A = (${U.lin(a, b)})° and ∠B = (${U.lin(c, d)})°. Find the size of ∠A.`, answer: `${A}°`,
          distractors: D(`${A}°`, [`${B}°`, `${x}°`, `${A + 10}°`, `${A - 10}°`]),
          steps: ['∠A + ∠B = 180° (adjacent angles).', `${U.lin(a + c, b + d)} = 180`, `${a + c}x = ${180 - b - d}, so x = ${x}`, `∠A = ${a}(${x}) ${U.signed(b)} = ${A}°`] };
    } },
    { id: 'diagonals-bisect', level: 2, make(r, U) {
        const x = r.int(2, 10), a = r.int(2, 6), c = r.int(1, a - 1), b = r.int(-3, 8), OB = a * x + b, d = OB - c * x;
        if (OB < 2) return this.make(r, U);
        return { q: `The diagonals of the parallelogram ABCD meet at O. OB = (${U.lin(a, b)}) cm and OD = (${U.lin(c, d)}) cm. Find the length of the diagonal BD.`, answer: `${2 * OB} cm`,
          distractors: D(`${2 * OB} cm`, [`${OB} cm`, `${x} cm`, `${2 * OB + 2} cm`, `${OB + x} cm`]),
          steps: ['The diagonals of a parallelogram bisect each other, so OB = OD.', `${U.lin(a, b)} = ${U.lin(c, d)}, so x = ${x}`, `OB = ${OB} cm, BD = 2 × ${OB} = ${2 * OB} cm`] };
    } },
    { id: 'area-same-base', level: 2, make(r, U) {
        const S = r.int(3, 30) * 4;
        if (r.bool()) return { q: `The area of the parallelogram ABCD is ${S} cm². E is a point on DC. Find the area of triangle ABE.`, answer: `${S / 2} cm²`,
          distractors: D(`${S / 2} cm²`, [`${S} cm²`, `${S * 2} cm²`, `${S / 4} cm²`, `${S / 3} cm²`]),
          steps: ['Triangle ABE and parallelogram ABCD are on the same base AB and between the same parallels AB and DC.', `Area of triangle = ½ × area of parallelogram = ½ × ${S} = ${S / 2} cm²`] };
        return { q: `The area of the parallelogram ABCD is ${S} cm². The parallelogram ABEF has the same base AB, and E and F lie on the line DC. Find the area of ABEF.`, answer: `${S} cm²`,
          distractors: D(`${S} cm²`, [`${S / 2} cm²`, `${S * 2} cm²`, `${S / 4} cm²`, `${S + 4} cm²`]),
          steps: ['The parallelograms ABCD and ABEF are on the same base and between the same parallels.', `So their areas are equal: ${S} cm².`] };
    } },
    { id: 'base-height', level: 3, make(r, U) {
        const b1 = r.int(4, 15), h1 = r.int(4, 15), S = b1 * h1, divs = [];
        for (let d = 2; d < S; d++) if (S % d === 0 && d !== b1 && S / d !== h1 && d <= 30) divs.push(d);
        if (!divs.length) return this.make(r, U);
        const b2 = r.pick(divs), h2 = S / b2;
        return { q: `In the parallelogram ABCD, AB = ${b1} cm and the perpendicular distance between AB and DC is ${h1} cm. If AD = ${b2} cm, find the perpendicular distance between AD and BC.`, answer: `${h2} cm`,
          distractors: D(`${h2} cm`, [`${h1} cm`, `${b2} cm`, `${S} cm`, `${h2 + 1} cm`, `${h2 + 2} cm`]),
          steps: [`Area = ${b1} × ${h1} = ${S} cm²`, `Taking AD as the base: ${b2} × h = ${S}`, `h = ${S} ÷ ${b2} = ${h2} cm`] };
    } },
    { id: 'diagonal-alternate', level: 3, make(r, U) {
        const B = r.int(80, 130), c = r.int(20, 50), t = 180 - B - c;
        if (t < 10) return this.make(r, U);
        if (r.bool()) return { q: `In the parallelogram ABCD, AC is a diagonal, ∠ABC = ${B}° and ∠ACB = ${c}°. Find ∠CAD.`, answer: `${c}°`,
          distractors: D(`${c}°`, [`${t}°`, `${180 - B}°`, `${B}°`, `${c + 10}°`]),
          steps: ['AD ∥ BC, so ∠CAD = ∠ACB (alternate angles).', `∠CAD = ${c}°`] };
        return { q: `In the parallelogram ABCD, AC is a diagonal, ∠ABC = ${B}° and ∠ACB = ${c}°. Find ∠ACD.`, answer: `${t}°`,
          distractors: D(`${t}°`, [`${c}°`, `${180 - B}°`, `${B}°`, `${t + 10}°`]),
          steps: [`In triangle ABC: ∠BAC = 180° − ${B}° − ${c}° = ${t}°`, 'AB ∥ DC, so ∠ACD = ∠BAC (alternate angles).', `∠ACD = ${t}°`] };
    } },
  ],
};
