// Grade 11 · Unit 23 · Constructions   (conceptual / numeric questions about the constructions)
const deg = (n) => `${n}°`;

export default {
  id: 'g11-u23',
  grade: 11,
  unit: 23,
  title: 'Constructions',
  blurb: 'Bisectors, angle constructions, triangle and parallelogram construction conditions, and equal-area triangles.',
  generators: [
    {
      id: 'bisect-segment-radius', level: 1,
      make(r, U) {
        const L = r.pick([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]) + r.pick([0, 0.5]);
        const h = L / 2;
        return {
          q: `To construct the perpendicular bisector of a line segment AB of length ${U.num(L)} cm, arcs are drawn from A and from B with the same radius. The radius of the compass must be:`,
          answer: `more than ${U.num(h)} cm`,
          distractors: [`less than ${U.num(h)} cm`, `exactly ${U.num(h)} cm`, `less than ${U.num(h / 2)} cm`],
          steps: ['The two arcs must cross each other above and below AB.', `For that, the radius must be greater than half of AB = ${U.num(L)} ÷ 2 = ${U.num(h)} cm.`],
        };
      },
    },
    {
      id: 'bisect-angle-once', level: 1,
      make(r, U) {
        const t = r.pick([30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160]);
        return {
          q: `An angle of ${t}° is bisected using a pair of compasses and a ruler. What is the size of each of the two equal angles formed?`,
          answer: deg(t / 2),
          distractors: [deg(t), deg(t / 4), deg(180 - t), deg(t * 2)],
          steps: [`Bisecting divides the angle into two equal parts: ${t}° ÷ 2 = ${t / 2}°`],
        };
      },
    },
    {
      id: 'bisect-twice', level: 2,
      make(r, U) {
        const t = 4 * r.int(8, 44);
        return {
          q: `An angle of ${t}° is bisected, and then one of the two angles formed is bisected again. What is the size of the smallest angle obtained?`,
          answer: deg(t / 4),
          distractors: [deg(t / 2), deg(t / 3), deg(t / 8), deg(t / 4 + 10)],
          steps: [`First bisection: ${t}° ÷ 2 = ${t / 2}°`, `Second bisection: ${t / 2}° ÷ 2 = ${t / 4}°`],
        };
      },
    },
    {
      id: 'angle-from-steps', level: 2,
      make(r, U) {
        const base = r.pick([60, 90]);
        const ops = [['bisect it', (x) => x / 2], ['add a 60° angle to it', (x) => x + 60], ['add a 90° angle to it', (x) => x + 90], ['subtract a 30° angle from it', (x) => x - 30]];
        const [o1, o2] = r.sample(ops, 2);
        const v1 = o1[1](base), v2 = o2[1](v1);
        if (!Number.isInteger(v2) || v2 <= 0 || v2 > 180) return this.make(r, U);
        return {
          q: `A ${base}° angle is constructed. Then you ${o1[0]}, and then ${o2[0].replace('it', 'the result')}. What is the size of the final angle?`,
          answer: deg(v2),
          distractors: [deg(v1), deg(v2 + 15), deg(v2 - 15), deg(base)],
          steps: [`Start: ${base}°`, `Step 1 (${o1[0]}): ${v1}°`, `Step 2: ${v2}°`],
        };
      },
    },
    {
      id: 'triangle-possible', level: 2,
      make(r, U) {
        const kind = r.pick(['yes', 'less', 'equal']);
        const a = r.int(3, 9), b = r.int(a, 11);
        let c;
        if (kind === 'yes') c = r.int(b - a + 1, a + b - 1);
        else if (kind === 'less') c = a + b + r.int(1, 4);
        else c = a + b;
        const sides = r.shuffle([a, b, c]);
        const srt = [...sides].sort((x, y) => x - y);
        const opts = {
          yes: 'Yes, a triangle can be constructed',
          less: 'No, the two shorter sides add up to less than the longest side',
          equal: 'No, the two shorter sides add up to exactly the longest side, so the triangle collapses to a straight line',
          other: 'No, a triangle needs all three sides to be equal',
        };
        return {
          q: `Can a triangle be constructed with sides of lengths ${sides.join(' cm, ')} cm?`,
          answer: opts[kind],
          distractors: Object.entries(opts).filter(([k]) => k !== kind).map(([, v]) => v),
          steps: ['A triangle can be constructed only if the sum of any two sides is greater than the third side.', `Check the longest side: ${srt[0]} + ${srt[1]} ${kind === 'yes' ? '>' : kind === 'less' ? '<' : '='} ${srt[2]}`, opts[kind] + '.'],
        };
      },
    },
    {
      id: 'unique-triangle', level: 3,
      make(r, U) {
        const A = r.int(35, 70), B = r.int(40, 75), s = r.int(4, 9), t = r.int(5, 11);
        const cases = [
          { d: `three sides ${s} cm, ${s + 1} cm and ${s + 2} cm`, ok: 1 },
          { d: `two sides ${s} cm and ${t} cm and the angle ${A}° between them`, ok: 1 },
          { d: `one side ${s} cm and the two angles ${A}° and ${B}° at its ends`, ok: 1 },
          { d: `three angles ${A}°, ${B}° and ${180 - A - B}°`, ok: 2 },
          { d: `three angles ${A}°, ${B}° and ${180 - A - B + 10}°`, ok: 3 },
        ];
        const c = r.pick(cases);
        const O = ['Exactly one triangle can be constructed', 'Many triangles of different sizes (but the same shape) can be constructed', 'No such triangle can be constructed', 'Exactly two different triangles can be constructed'];
        const ans = O[c.ok === 1 ? 0 : c.ok === 2 ? 1 : 2];
        return {
          q: `A triangle is to be constructed given ${c.d}. Which statement is correct?`,
          answer: ans,
          distractors: O.filter((x) => x !== ans),
          steps: c.ok === 1 ? ['These data (SSS, SAS or ASA) fix the shape and size of the triangle.', 'So exactly one triangle is possible.'] : c.ok === 2 ? ['Three angles fix only the shape, not the size.', 'So many similar triangles of different sizes exist.'] : ['The three angles of a triangle must add up to 180°.', 'These angles do not, so no such triangle exists.'],
        };
      },
    },
    {
      id: 'equal-area-triangle', level: 3,
      make(r, U) {
        const l = r.int(3, 14), w = r.int(3, 14);
        const area2 = 2 * l * w;
        const divs = [];
        for (let b = 3; b <= 28; b++) if (area2 % b === 0 && area2 / b >= 2) divs.push(b);
        if (!divs.length) return this.make(r, U);
        const b = r.pick(divs), h = area2 / b;
        return {
          q: `A rectangle ${l} cm by ${w} cm is to be turned into a triangle of equal area by construction. If the base of the triangle is ${b} cm, what must its perpendicular height be?`,
          answer: `${U.num(h)} cm`,
          distractors: [`${U.num(U.round(l * w / b, 2))} cm`, `${U.num(U.round(h + 2, 2))} cm`, `${U.num(U.round(h * 2, 2))} cm`, `${U.num(U.round(h / 2, 2))} cm`],
          steps: [`Area of rectangle = ${l} × ${w} = ${l * w} cm²`, `Area of triangle = ½ × base × height = ½ × ${b} × h`, `½ × ${b} × h = ${l * w}  →  h = ${U.num(h)} cm`],
        };
      },
    },
    {
      id: 'triangle-centres', level: 2,
      make(r, U) {
        const a = r.int(4, 9), b = r.int(5, 10), c = r.int(6, 11);
        if (a + b <= c || a + c <= b || b + c <= a) return this.make(r, U);
        const items = [
          ['the circumcentre (the centre of the circle through all three vertices)', 'the perpendicular bisectors of the sides'],
          ['the incentre (the centre of the circle that touches all three sides)', 'the bisectors of the angles'],
          ['the centroid (the point where the medians meet)', 'lines joining each vertex to the midpoint of the opposite side'],
          ['the orthocentre (the point where the altitudes meet)', 'perpendiculars from each vertex to the opposite side'],
        ];
        const k = r.int(0, 3);
        return {
          q: `A triangle has sides ${a} cm, ${b} cm and ${c} cm. To locate ${items[k][0]}, which lines should be constructed?`,
          answer: items[k][1],
          distractors: items.filter((_, i) => i !== k).map((x) => x[1]),
          steps: [`${items[k][0][0].toUpperCase()}${items[k][0].slice(1)} is found by constructing ${items[k][1]}.`],
        };
      },
    },
  ],
};
