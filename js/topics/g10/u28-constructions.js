// Grade 10 · Unit 28 · Constructions
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const tri2 = (r, U) => { const [a, b, c] = r.pick(U.triples.filter((t) => t[2] <= 20)); const k = r.int(1, 3); return r.bool() ? [a * k, b * k, c * k] : [b * k, a * k, c * k]; };
export default {
  id: 'g10-u28', grade: 10, unit: 28, title: 'Constructions',
  blurb: 'Bisectors, special angles, and constructing triangles, parallelograms and trapeziums — the facts you need.',
  generators: [
    { id: 'perp-bisector-half', level: 1, make(r, U) {
        const L = r.int(30, 150) / 10;
        return { q: `The perpendicular bisector of a line segment AB, where AB = ${U.num(L)} cm, meets AB at M. Find AM.`, answer: U.num(L / 2),
          distractors: D(U.num(L / 2), [U.num(L), U.num(L * 2), U.num(U.round(L / 2 + 1, 2)), U.num(U.round(L / 2 - 0.5, 2))]),
          steps: ['A perpendicular bisector cuts the segment into two equal halves.', `AM = ${U.num(L)} ÷ 2 = ${U.num(L / 2)} cm`] };
    } },
    { id: 'angle-bisect', level: 1, make(r, U) {
        const x = r.int(10, 88) * 2;
        return { q: `An angle of ${x}° is bisected using a compass and straight edge. What is the size of each part?`, answer: x / 2,
          steps: [`Bisecting divides the angle into two equal parts.`, `${x}° ÷ 2 = ${x / 2}°`] };
    } },
    { id: 'repeated-bisect', level: 2, make(r, U) {
        const a = r.pick([60, 90, 120, 180]), n = r.int(1, 3), v = a / 2 ** n;
        return { q: `An angle of ${a}° is constructed and then bisected ${n} time${n > 1 ? 's' : ''} (each time bisecting the angle obtained). What is the final angle?`, answer: U.num(v),
          distractors: D(U.num(v), [U.num(v * 2), U.num(v / 2), U.num(v + 15), U.num(v + 30), U.num(v * 3), U.num(a - v)]),
          steps: [`Each bisection halves the angle.`, `${a}° ÷ 2${n > 1 ? ` ÷ 2`.repeat(n - 1) : ''} = ${U.num(v)}°`] };
    } },
    { id: 'triangle-possible', level: 2, make(r, U) {
        const a = r.int(2, 12), b = r.int(2, 12), ok = r.bool(), lo = Math.min(a, b), hi = Math.max(a, b);
        const c = ok ? r.int(hi - lo + 1, hi + lo - 1) : r.pick([hi + lo, hi + lo + r.int(1, 4)]);
        const yes = 'Yes, because the sum of any two sides is greater than the third side';
        const no = 'No, because the sum of two sides is not greater than the third side';
        const bad1 = 'Yes, because any three lengths can form a triangle';
        const bad2 = 'No, because all the sides must be equal';
        return { q: `Can a triangle be constructed with sides ${a} cm, ${b} cm and ${c} cm?`, answer: ok ? yes : no, distractors: [ok ? no : yes, bad1, bad2],
          steps: [`Check the two shorter sides against the longest.`, ok ? `The two shorter sides add to more than the longest side, so a triangle exists.` : `The two shorter sides do not add to more than the longest side (${Math.min(a, b, c) + [a, b, c].sort((x, y) => x - y)[1]} ≯ ${Math.max(a, b, c)}), so it cannot be drawn.`] };
    } },
    { id: 'asa-third-angle', level: 2, make(r, U) {
        const A = r.int(30, 80), B = r.int(30, 100 - 0), C = 180 - A - B;
        if (C < 15) return this.make(r, U);
        return { q: `A triangle ABC is to be constructed with AB = ${r.int(4, 9)} cm, ∠A = ${A}° and ∠B = ${B}°. What is the size of ∠C?`, answer: C,
          steps: ['The angles of a triangle add up to 180°.', `∠C = 180° − ${A}° − ${B}° = ${C}°`] };
    } },
    { id: 'parallelogram-angle', level: 2, make(r, U) {
        const t = r.int(40, 130), ab = r.int(4, 9), ad = r.int(3, 8), kind = r.int(0, 2);
        if (kind === 0) return { q: `A parallelogram ABCD is constructed with AB = ${ab} cm, AD = ${ad} cm and ∠A = ${t}°. Find ∠B.`, answer: 180 - t, steps: ['Adjacent angles of a parallelogram are supplementary.', `∠B = 180° − ${t}° = ${180 - t}°`] };
        if (kind === 1) return { q: `A parallelogram ABCD is constructed with AB = ${ab} cm, AD = ${ad} cm and ∠A = ${t}°. Find ∠C.`, answer: t, distractors: D(String(t), [String(180 - t), '90', String(360 - t), String(t + 10), String(t - 15), String(t + 20)]), steps: ['Opposite angles of a parallelogram are equal.', `∠C = ∠A = ${t}°`] };
        return { q: `A parallelogram ABCD is constructed with AB = ${ab} cm, AD = ${ad} cm and ∠A = ${t}°. Find the length of BC.`, answer: ad, distractors: D(String(ad), [String(ab), String(ab + ad), String(ad + 1), String(ab - 1 || 2), String(ad + 3), String(ad + 5)]), steps: ['Opposite sides of a parallelogram are equal.', `BC = AD = ${ad} cm`] };
    } },
    { id: 'trapezium-angle', level: 2, make(r, U) {
        const t = r.int(50, 120);
        return { q: `ABCD is a trapezium constructed with AB ∥ DC and ∠A = ${t}°. Find ∠D.`, answer: 180 - t,
          distractors: D(String(180 - t), [String(t), String(90), String(360 - t), String(t + 10), String(t - 20), String(t + 25)]),
          steps: ['AB ∥ DC, so ∠A and ∠D are co-interior angles.', `∠D = 180° − ${t}° = ${180 - t}°`] };
    } },
    { id: 'right-triangle-hyp', level: 3, make(r, U) {
        const [a, b, c] = tri2(r, U);
        return { q: `A triangle ABC is constructed with AB = ${a} cm, ∠B = 90° and BC = ${b} cm. How long is AC when measured accurately?`, answer: c,
          distractors: D(String(c), [String(a + b), String(c + 1), String(c - 1), String(Math.abs(a - b))]),
          steps: ['By Pythagoras, AC² = AB² + BC²', `= ${a}² + ${b}² = ${a * a + b * b}`, `AC = ${c} cm`] };
    } },
    { id: 'perimeter-constructed', level: 3, make(r, U) {
        const [a, b, c] = tri2(r, U);
        return { q: `A right-angled triangle is constructed with the two sides around the right angle ${a} cm and ${b} cm. Find its perimeter.`, answer: a + b + c,
          steps: [`Hypotenuse = √(${a}² + ${b}²) = ${c} cm`, `Perimeter = ${a} + ${b} + ${c} = ${a + b + c} cm`] };
    } },
  ],
};
