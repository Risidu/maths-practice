// Grade 10 · Unit 27 · Chords of a Circle
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const tri = (r, U) => { const [a, b, c] = r.pick(U.triples); const k = r.pick([1, 1, 2]); return r.bool() ? [a * k, b * k, c * k] : [b * k, a * k, c * k]; }; // [leg, leg, hyp]
export default {
  id: 'g10-u27', grade: 10, unit: 27, title: 'Chords of a Circle',
  blurb: 'The perpendicular from the centre bisects a chord; equal chords; using Pythagoras with radius, chord and distance.',
  generators: [
    { id: 'half-chord', level: 1, make(r, U) {
        const h = r.int(3, 20), L = 2 * h;
        return { q: `The perpendicular drawn from the centre O of a circle to a chord AB meets AB at M. If AB = ${L} cm, find AM.`, answer: h,
          steps: ['The perpendicular from the centre to a chord bisects the chord.', `AM = ${L} ÷ 2 = ${h} cm`] };
    } },
    { id: 'full-chord', level: 1, make(r, U) {
        const h = r.int(3, 24) + 0.5 * r.int(0, 1);
        return { q: `The perpendicular from the centre O to a chord AB meets AB at M and AM = ${U.num(h)} cm. Find the length of AB.`, answer: 2 * h,
          steps: ['M is the midpoint of AB (perpendicular from centre bisects the chord).', `AB = 2 × ${U.num(h)} = ${U.num(2 * h)} cm`] };
    } },
    { id: 'equal-chords', level: 1, make(r, U) {
        const d = r.int(2, 15);
        return { q: `AB and CD are equal chords of a circle with centre O. The perpendicular distance from O to AB is ${d} cm. What is the perpendicular distance from O to CD?`, answer: d,
          steps: ['Equal chords of a circle are equidistant from the centre.', `Distance = ${d} cm`] };
    } },
    { id: 'chord-length', level: 2, make(r, U) {
        const [d, h, R] = tri(r, U);
        return { q: `A circle has radius ${R} cm. A chord is ${d} cm from the centre. Find the length of the chord.`, answer: 2 * h,
          distractors: D(U.num(2 * h), [U.num(h), U.num(2 * d), U.num(2 * R - d), U.num(h + 2)]),
          steps: ['Half the chord h: h² = R² − d² (Pythagoras in the right-angled triangle OMA).', `h² = ${R}² − ${d}² = ${R * R - d * d}, so h = ${h}`, `Chord = 2 × ${h} = ${2 * h} cm`] };
    } },
    { id: 'distance-from-centre', level: 2, make(r, U) {
        const [d, h, R] = tri(r, U);
        return { q: `The radius of a circle is ${R} cm and a chord is ${2 * h} cm long. Find the perpendicular distance from the centre to the chord.`, answer: d,
          steps: [`Half the chord = ${h} cm`, `d² = ${R}² − ${h}² = ${R * R - h * h}`, `d = ${d} cm`] };
    } },
    { id: 'radius-from-chord', level: 2, make(r, U) {
        const [d, h, R] = tri(r, U);
        return { q: `A chord of length ${2 * h} cm is ${d} cm from the centre of a circle. Find the radius of the circle.`, answer: R,
          steps: [`Half the chord = ${h} cm`, `R² = ${h}² + ${d}² = ${h * h + d * d}`, `R = ${R} cm`] };
    } },
    { id: 'isosceles-angle', level: 2, make(r, U) {
        const x = r.int(20, 150);
        const base = (180 - x) / 2;
        return { q: `A and B are points on a circle with centre O and ∠AOB = ${x}°. Find ∠OAB.`, answer: U.num(base),
          distractors: D(U.num(base), [U.num(180 - x), U.num(x / 2), U.num(90 - x), U.num(base + 10)]),
          steps: ['OA = OB (radii), so triangle OAB is isosceles.', `∠OAB = (180° − ${x}°) ÷ 2`, `= ${U.num(base)}°`] };
    } },
    { id: 'parallel-chords', level: 3, make(r, U) {
        const [a, b, R] = r.pick(U.triples.filter((t) => t[2] <= 25)).slice(0, 3);
        const k = 1, same = r.bool(), x = a, y = b;
        const ans = same ? Math.abs(x - y) : x + y;
        return { q: `Two parallel chords AB and CD of a circle with radius ${R} cm have lengths ${2 * x} cm and ${2 * y} cm. Find the distance between them if they are on ${same ? 'the same side' : 'opposite sides'} of the centre.`, answer: ans,
          distractors: D(U.num(ans), [U.num(same ? x + y : Math.abs(x - y)), U.num(x), U.num(y), U.num(R)]),
          steps: [`Distances from centre: √(${R}² − ${x}²) = ${y} cm and √(${R}² − ${y}²) = ${x} cm`, same ? `Same side: ${Math.max(x, y)} − ${Math.min(x, y)} = ${ans} cm` : `Opposite sides: ${x} + ${y} = ${ans} cm`] };
    } },
    { id: 'chord-equals-radius', level: 3, make(r, U) {
        const R = r.int(3, 20);
        return { q: `In a circle of radius ${R} cm a chord AB is also ${R} cm long. Find ∠AOB at the centre O.`, answer: 60,
          distractors: [30, 90, 120],
          steps: [`OA = OB = AB = ${R} cm`, 'Triangle OAB is equilateral.', '∠AOB = 60°'] };
    } },
  ],
};
