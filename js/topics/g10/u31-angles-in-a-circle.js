// Grade 10 · Unit 31 · Angles in a Circle
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
export default {
  id: 'g10-u31', grade: 10, unit: 31, title: 'Angles in a Circle',
  blurb: 'Angle at the centre, angles in the same segment, angle in a semicircle and cyclic quadrilaterals.',
  generators: [
    { id: 'centre-from-circ', level: 1, make(r, U) {
        const x = r.int(10, 85);
        return { q: `The angle subtended at the circumference by an arc of a circle is ${x}°. Find the angle subtended by the same arc at the centre.`, answer: 2 * x,
          distractors: D(String(2 * x), [String(x / 2), String(180 - x), String(x), String(90 - x)]),
          steps: ['The angle at the centre is twice the angle at the circumference on the same arc.', `${x}° × 2 = ${2 * x}°`] };
    } },
    { id: 'circ-from-centre', level: 1, make(r, U) {
        const x = r.int(10, 85) * 2;
        return { q: `The angle subtended at the centre of a circle by an arc is ${x}°. Find the angle subtended at the circumference by the same arc.`, answer: x / 2,
          distractors: D(String(x / 2), [String(x * 2), String(180 - x), String(x), String(x / 2 + 10)]),
          steps: ['The angle at the circumference is half the angle at the centre.', `${x}° ÷ 2 = ${x / 2}°`] };
    } },
    { id: 'same-segment', level: 1, make(r, U) {
        const x = r.int(20, 80);
        return { q: `A, B, C and D lie on a circle with C and D on the same side of AB. If ∠ACB = ${x}°, find ∠ADB.`, answer: x,
          distractors: D(String(x), [String(180 - x), String(2 * x), String(90 - x), String(x + 10)]),
          steps: ['Angles in the same segment are equal.', `∠ADB = ∠ACB = ${x}°`] };
    } },
    { id: 'cyclic-opposite', level: 1, make(r, U) {
        const x = r.int(50, 130), pair = r.pick([['A', 'C'], ['B', 'D']]);
        return { q: `ABCD is a cyclic quadrilateral. If ∠${pair[0]} = ${x}°, find ∠${pair[1]}.`, answer: 180 - x,
          distractors: D(String(180 - x), [String(x), String(360 - x), String(90), String(x + 20), String(x - 30)]),
          steps: ['Opposite angles of a cyclic quadrilateral add up to 180°.', `∠${pair[1]} = 180° − ${x}° = ${180 - x}°`] };
    } },
    { id: 'semicircle', level: 2, make(r, U) {
        const x = r.int(15, 75);
        return { q: `AB is a diameter of a circle and C is a point on the circle. If ∠CAB = ${x}°, find ∠ABC.`, answer: 90 - x,
          distractors: D(String(90 - x), [String(x), String(180 - x), String(90 + x), String(90)]),
          steps: ['The angle in a semicircle is 90°, so ∠ACB = 90°.', `∠ABC = 180° − 90° − ${x}° = ${90 - x}°`] };
    } },
    { id: 'exterior-cyclic', level: 2, make(r, U) {
        const x = r.int(50, 130), y = 180 - x;
        return { q: `ABCD is a cyclic quadrilateral and the side BC is extended to E. If ∠BAD = ${x}°, find the exterior angle ∠DCE.`, answer: x,
          distractors: D(String(x), [String(y), String(2 * x), String(90), String(360 - x)]),
          steps: [`∠BCD = 180° − ${x}° = ${y}° (opposite angles of a cyclic quadrilateral).`, `∠DCE = 180° − ${y}° = ${x}° (angles on a straight line).`, 'The exterior angle equals the interior opposite angle.'] };
    } },
    { id: 'isosceles-centre', level: 3, make(r, U) {
        const x = r.int(20, 70);
        return { q: `O is the centre of a circle and A, B, C lie on it. If ∠ACB = ${x}°, find ∠OAB.`, answer: 90 - x,
          distractors: D(String(90 - x), [String(x), String(2 * x), String(180 - 2 * x), String(45 - x / 2 || 5)]),
          steps: [`∠AOB = 2 × ${x}° = ${2 * x}° (angle at centre).`, 'OA = OB, so triangle OAB is isosceles.', `∠OAB = (180° − ${2 * x}°) ÷ 2 = ${90 - x}°`] };
    } },
    { id: 'cyclic-algebra', level: 3, make(r, U) {
        for (let t = 0; t < 200; t++) {
          const x = r.int(10, 30), a = r.int(1, 4), c = r.int(1, 4), b = r.int(-20, 30), d = 180 - (a + c) * x - b;
          if (a === c && b === d) continue;
          if (a * x + b < 20 || c * x + d < 20) continue;
          return { q: `In a cyclic quadrilateral ABCD, ∠A = (${U.lin(a, b)})° and ∠C = (${U.lin(c, d)})°. Find the value of x.`, answer: x,
            steps: ['Opposite angles of a cyclic quadrilateral are supplementary.', `${U.lin(a, b)} + ${U.lin(c, d)} = 180`, `${a + c}x ${U.signed(b + d)} = 180`, `${a + c}x = ${180 - b - d}, so x = ${x}`] };
        }
        return { q: 'In a cyclic quadrilateral ∠A = 70°. Find ∠C.', answer: 110, steps: ['180° − 70° = 110°'] };
    } },
    { id: 'angle-at-centre-quad', level: 3, make(r, U) {
        const x = r.int(25, 80), y = r.int(30, 85);
        return { q: `ABCD is a cyclic quadrilateral. ∠ABC = ${x}° and ∠BCD = ${y}°. Find ∠ADC + ∠BAD.`, answer: 360 - x - y,
          distractors: D(String(360 - x - y), [String(180 - x), String(180 - y), String(x + y), String(180 - x + 180 - y + 10)]),
          steps: [`∠ADC = 180° − ${x}° = ${180 - x}° and ∠BAD = 180° − ${y}° = ${180 - y}°`, `Sum = ${180 - x} + ${180 - y} = ${360 - x - y}°`, 'Check: angles of a quadrilateral add to 360°.'] };
    } },
  ],
};
