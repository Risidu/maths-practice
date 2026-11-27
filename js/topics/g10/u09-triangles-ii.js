// Grade 10 · Unit 9 · Triangles II (isosceles and equilateral triangles)
const d = (n) => `${n}°`;
const dd = (U, r, ans, extra = []) => [...extra, ...U.numDistractors(ans, r, { int: true, positive: true, count: 6 })].filter((v) => v > 0 && v < 180).map(d);

export default {
  id: 'g10-u09', grade: 10, unit: 9, title: 'Triangles II',
  blurb: 'Isosceles and equilateral triangles: base angles, the converse, and multi-step angle problems.',
  generators: [
    {
      id: 'base-angle-from-apex', level: 1,
      make(r, U) {
        const a = r.int(5, 85) * 2, b = (180 - a) / 2;
        return { q: `In triangle ABC, AB = AC and ∠BAC = ${a}°. Find ∠ABC.`, answer: d(b), distractors: dd(U, r, b, [a, 180 - a, 90 + a / 2]), steps: [`AB = AC, so ∠ABC = ∠ACB.`, `∠ABC + ∠ACB = 180° − ${a}° = ${180 - a}°`, `∠ABC = ${180 - a}° ÷ 2 = ${b}°`] };
      },
    },
    {
      id: 'apex-from-base', level: 1,
      make(r, U) {
        const b = r.int(20, 80), a = 180 - 2 * b;
        return { q: `In triangle PQR, PQ = PR and ∠PQR = ${b}°. Find ∠QPR.`, answer: d(a), distractors: dd(U, r, a, [b, 180 - b, 2 * b]), steps: [`PQ = PR, so ∠PRQ = ∠PQR = ${b}°.`, `∠QPR = 180° − ${b}° − ${b}° = ${a}°`] };
      },
    },
    {
      id: 'equilateral-exterior', level: 1,
      make(r, U) {
        const t = r.int(0, 1);
        if (t === 0) return { q: `Triangle ABC is equilateral and BC is produced to D. Find the exterior angle ∠ACD.`, answer: '120°', distractors: ['60°', '90°', '150°'], steps: [`All angles of an equilateral triangle are 60°.`, `∠ACD = 180° − 60° = 120° (angles on a straight line)`] };
        const s = r.int(3, 40); return { q: `Triangle ABC is equilateral with AB = ${s} cm. Find its perimeter in cm.`, answer: 3 * s, distractors: [2 * s, 4 * s, 180], steps: [`In an equilateral triangle all three sides are equal, so BC = CA = ${s} cm.`, `Perimeter = 3 × ${s} = ${3 * s} cm`] };
      },
    },
    {
      id: 'ab-bd-point-on-bc', level: 2,
      make(r, U) {
        const c = r.int(8, 38) * 2, x = (180 - c) / 2; const k = r.int(0, 2);
        const items = [[`∠BAD`, x], [`∠ADB`, x], [`∠ADC`, 180 - x]][k];
        return { q: `In triangle ABC, AB = AC and ∠ACB = ${c}°. D is a point on BC such that BD = BA. Find ${items[0]}.`, answer: d(items[1]), distractors: dd(U, r, items[1], [c, 180 - c, 2 * c, x, 180 - x]), steps: [`AB = AC, so ∠ABC = ∠ACB = ${c}°.`, `In Δ ABD, BA = BD, so ∠BAD = ∠BDA = (180° − ${c}°) ÷ 2 = ${x}°.`, k === 2 ? `∠ADC = 180° − ∠ADB = 180° − ${x}° = ${180 - x}°` : `${items[0]} = ${x}°`] };
      },
    },
    {
      id: 'isosceles-algebra-angles', level: 2,
      make(r, U) {
        const x = r.int(5, 25), a = r.int(2, 4), c = r.int(1, a - 1), b = r.int(0, 10), e = b + (a - c) * x;
        const ang = a * x + b; if (ang >= 85 || ang < 20) return this.make(r, U);
        return { q: `In triangle ABC, AB = AC. ∠B = (${U.lin(a, b)})° and ∠C = (${U.lin(c, e)})°. Find x.`, answer: x, steps: [`AB = AC, so ∠B = ∠C.`, `${U.lin(a, b)} = ${U.lin(c, e)}`, `${a - c}x = ${e - b}`, `x = ${x}`] };
      },
    },
    {
      id: 'converse-equal-sides', level: 2,
      make(r, U) {
        const x = r.int(2, 12), a = r.int(2, 5), c = r.int(1, a - 1), b = r.int(1, 6), e = b + (a - c) * x;
        return { q: `In triangle ABC, ∠B = ∠C. AB = (${U.lin(a, b)}) cm and AC = (${U.lin(c, e)}) cm. Find the length of AB.`, answer: a * x + b, steps: [`∠B = ∠C, so the sides opposite them are equal: AB = AC (converse of the isosceles triangle theorem).`, `${U.lin(a, b)} = ${U.lin(c, e)}, so ${a - c}x = ${e - b} and x = ${x}`, `AB = ${a}(${x}) + ${b} = ${a * x + b} cm`] };
      },
    },
    {
      id: 'exterior-isosceles', level: 2,
      make(r, U) {
        const b = r.int(20, 80), e = 2 * b;
        return { q: `In triangle ABC, AB = AC. BA is produced to D and the exterior angle ∠DAC = ${e}°. Find ∠ABC.`, answer: d(b), distractors: dd(U, r, b, [e, 180 - e, 90 - b]), steps: [`Exterior angle ∠DAC = ∠ABC + ∠ACB.`, `AB = AC so ∠ABC = ∠ACB.`, `∠ABC = ${e}° ÷ 2 = ${b}°`] };
      },
    },
    {
      id: 'ratio-isosceles', level: 3,
      make(r, U) {
        const cands = [];
        for (let m = 1; m <= 7; m++) for (let n = 1; n <= 14; n++) if (n !== m && 180 % (2 * m + n) === 0) cands.push([m, n]);
        const [m, n] = r.pick(cands), x = 180 / (2 * m + n), apex = n * x;
        return { q: `In an isosceles triangle the ratio of the vertex angle to each base angle is ${n} : ${m}. Find the vertex angle.`, answer: d(apex), distractors: dd(U, r, apex, [m * x, 180 - apex, 2 * m * x, 180 - m * x]), steps: [`Vertex angle : base angle = ${n} : ${m}. Let the base angles be ${m}x each and the vertex angle ${n}x.`, `${m}x + ${m}x + ${n}x = 180°, so ${2 * m + n}x = 180° and x = ${x}°`, `Vertex angle = ${n} × ${x}° = ${apex}°`] };
      },
    },
    {
      id: 'two-isosceles-triangles', level: 3,
      make(r, U) {
        const a = r.int(10, 28) * 2, beta = 90 - a / 2, ans = beta - a;
        return { q: `In triangle ABC, AB = AC and ∠BAC = ${a}°. D is a point on AC such that BD = BC. Find ∠ABD.`, answer: d(ans), distractors: dd(U, r, ans, [beta, a, 2 * a, beta - a / 2]), steps: [`AB = AC, so ∠ABC = ∠ACB = (180° − ${a}°) ÷ 2 = ${beta}°.`, `BD = BC, so ∠BDC = ∠BCD = ${beta}°, and ∠DBC = 180° − 2 × ${beta}° = ${a}°.`, `∠ABD = ∠ABC − ∠DBC = ${beta}° − ${a}° = ${ans}°`] };
      },
    },
  ],
};
