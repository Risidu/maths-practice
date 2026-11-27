// Grade 10 · Unit 32 · Scale Diagrams  (angles of elevation/depression, vertical plane)
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const rad = (d) => d * Math.PI / 180;
export default {
  id: 'g10-u32', grade: 10, unit: 32, title: 'Scale Diagrams',
  blurb: 'Scale drawings in a vertical plane: angles of elevation and depression, clinometer readings and heights.',
  generators: [
    { id: 'identify-angle', level: 1, make(r, U) {
        const high = r.bool();
        const hi = r.pick(['the top of a coconut tree', 'a kite in the sky', 'the roof of a temple', 'a bird on a tower', 'the top of a flag pole']);
        const lo = r.pick(['a boy on the ground', 'a girl standing near a well', 'a farmer in a paddy field', 'a cyclist on the road']);
        const lo2 = r.pick(['a boat on the lake', 'a car on the road', 'a boy standing on the ground', 'a dog near a gate']);
        const hi2 = r.pick(['the top of a building', 'a cliff', 'the top of a water tank', 'a lighthouse']);
        const ans = high ? 'angle of elevation' : 'angle of depression';
        return { q: high ? `${lo[0].toUpperCase() + lo.slice(1)} looks up at ${hi}. The angle between the line of vision and the horizontal is called the …` : `From ${hi2}, an observer looks down at ${lo2}. The angle between the line of vision and the horizontal is called the …`, answer: ans,
          distractors: [high ? 'angle of depression' : 'angle of elevation', 'bearing', 'angle of inclination at the centre'],
          steps: [high ? 'The object is above eye level, so the angle is measured upward.' : 'The object is below eye level, so the angle is measured downward.', `It is the ${ans}.`] };
    } },
    { id: 'drawn-to-actual', level: 1, make(r, U) {
        const s = r.pick([2, 5, 10, 20]), d = r.int(12, 95) / 10, A = d * s;
        return { q: `In a scale diagram, 1 cm represents ${s} m. The height of a tree is drawn as ${U.num(d)} cm. Find the actual height of the tree in metres.`, answer: U.num(U.round(A, 2)),
          distractors: D(U.num(U.round(A, 2)), [U.num(U.round(d / s, 2)), U.num(U.round(A * 10, 2)), U.num(U.round(A + s, 2)), U.num(U.round(A - s, 2))]),
          steps: [`Actual height = drawn length × scale`, `= ${U.num(d)} × ${s} = ${U.num(U.round(A, 2))} m`] };
    } },
    { id: 'actual-to-drawn', level: 1, make(r, U) {
        const s = r.pick([2, 5, 10, 20]), n = r.int(2, 20), A = n * s;
        return { q: `A flag pole is ${A} m tall. In a scale diagram where 1 cm represents ${s} m, how many centimetres will represent the pole?`, answer: n,
          steps: [`Drawn length = actual length ÷ ${s}`, `= ${A} ÷ ${s} = ${n} cm`] };
    } },
    { id: 'ratio-scale', level: 2, make(r, U) {
        const k = r.pick([100, 200, 250, 500, 1000]), d = r.int(2, 12), m = d * k / 100;
        return { q: `A scale diagram uses the scale 1 : ${k}. A length of ${d} cm on the diagram represents how many metres in real life?`, answer: U.num(m),
          distractors: D(U.num(m), [U.num(d * k), U.num(d * k / 1000), U.num(d / k), U.num(m * 2)]),
          steps: [`Real length = ${d} × ${k} = ${d * k} cm`, `= ${d * k} ÷ 100 = ${U.num(m)} m`] };
    } },
    { id: 'depression-equals-elevation', level: 2, make(r, U) {
        const t = r.int(15, 70);
        return { q: `From the top of a cliff the angle of depression of a boat at sea is ${t}°. What is the angle of elevation of the top of the cliff as seen from the boat?`, answer: t,
          distractors: D(String(t), [String(90 - t), String(180 - t), String(90 + t)]),
          steps: ['The two horizontals are parallel, so the alternate angles are equal.', `Angle of elevation = ${t}°`] };
    } },
    { id: 'height-from-elevation', level: 2, make(r, U) {
        const t = r.pick([20, 25, 30, 35, 40, 45, 50, 55, 60]), d = r.int(5, 40) * 2, h = U.round(d * Math.tan(rad(t)), 1);
        return { q: `A person standing ${d} m from the foot of a tree measures the angle of elevation of its top as ${t}° (the eye is at ground level). Find the height of the tree to 1 decimal place.`, answer: U.num(h),
          distractors: D(U.num(h), [U.num(U.round(d / Math.tan(rad(t)), 1)), U.num(U.round(d * Math.sin(rad(t)), 1)), U.num(U.round(d * Math.cos(rad(t)), 1)), U.num(d)]),
          steps: [`tan ${t}° = height ÷ ${d}`, `height = ${d} × tan ${t}°`, `= ${U.num(h)} m`] };
    } },
    { id: 'height-with-eye', level: 3, make(r, U) {
        const t = r.pick([25, 30, 35, 40, 45, 50, 55]), d = r.int(5, 30) * 2, e = r.pick([1.2, 1.4, 1.5, 1.6]), h = U.round(d * Math.tan(rad(t)) + e, 1);
        return { q: `An observer whose eye is ${e} m above the ground stands ${d} m from a building and measures the angle of elevation of the top as ${t}°. Find the height of the building to 1 decimal place.`, answer: U.num(h),
          distractors: D(U.num(h), [U.num(U.round(d * Math.tan(rad(t)), 1)), U.num(U.round(d * Math.tan(rad(t)) - e, 1)), U.num(U.round(d / Math.tan(rad(t)) + e, 1)), U.num(U.round(h + 3, 1))]),
          steps: [`Height above eye level = ${d} × tan ${t}° = ${U.num(U.round(d * Math.tan(rad(t)), 1))} m`, `Add the eye height: ${U.num(U.round(d * Math.tan(rad(t)), 1))} + ${e}`, `= ${U.num(h)} m`] };
    } },
    { id: 'distance-from-depression', level: 3, make(r, U) {
        const t = r.pick([20, 25, 30, 35, 40, 45, 50, 55]), H = r.int(6, 40) * 5, d = U.round(H / Math.tan(rad(t)), 1);
        return { q: `From the top of a ${H} m tall lighthouse the angle of depression of a boat is ${t}°. Find the horizontal distance of the boat from the foot of the lighthouse to 1 decimal place.`, answer: U.num(d),
          distractors: D(U.num(d), [U.num(U.round(H * Math.tan(rad(t)), 1)), U.num(U.round(H * Math.sin(rad(t)), 1)), U.num(U.round(H / Math.sin(rad(t)), 1)), U.num(H)]),
          steps: [`tan ${t}° = ${H} ÷ distance (angle of depression = angle of elevation from the boat)`, `distance = ${H} ÷ tan ${t}°`, `= ${U.num(d)} m`] };
    } },
    { id: 'drawing-scale-height', level: 3, make(r, U) {
        const s = r.pick([2, 5, 10]), t = r.pick([30, 45, 60]), d = r.int(4, 12) * s / 1, drawn = d / s, hDrawn = U.round(drawn * Math.tan(rad(t)), 1), H = U.round(hDrawn * s, 1);
        return { q: `A scale diagram uses 1 cm for ${s} m. The horizontal distance to a tower is ${d} m and the angle of elevation of its top is ${t}°. How long (in cm, 1 decimal place) is the tower's vertical line on the diagram?`, answer: U.num(hDrawn),
          distractors: D(U.num(hDrawn), [U.num(U.round(drawn, 1)), U.num(U.round(H, 1)), U.num(U.round(drawn / Math.tan(rad(t)), 1)), U.num(U.round(hDrawn + 1, 1))]),
          steps: [`Horizontal line on the diagram = ${d} ÷ ${s} = ${U.num(drawn)} cm`, `Vertical line = ${U.num(drawn)} × tan ${t}° ≈ ${U.num(hDrawn)} cm`] };
    } },
  ],
};
