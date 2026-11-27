// Grade 11 · Unit 22 · Tangents
const deg = (n) => `${n}°`;
const cm = (n, U) => `${U.num(n)} cm`;

export default {
  id: 'g11-u22',
  grade: 11,
  unit: 22,
  title: 'Tangents',
  blurb: 'Tangent–radius property, equal tangents, alternate segment, touching circles and common tangents.',
  generators: [
    {
      id: 'radius-tangent-angle', level: 1,
      make(r, U) {
        const a = r.int(15, 75);
        return {
          q: `PT is a tangent to a circle with centre O at the point T. If ∠TOP = ${a}°, find ∠OPT.`,
          answer: deg(90 - a),
          distractors: [deg(a), deg(180 - a), deg(90 + a), deg(90 - a + 10)],
          steps: ['The radius OT is perpendicular to the tangent PT, so ∠OTP = 90°.', `In triangle OTP: ∠OPT = 180° − 90° − ${a}° = ${90 - a}°`],
        };
      },
    },
    {
      id: 'pythagoras-tangent', level: 2,
      make(r, U) {
        const [a, b, c] = r.pick(U.triples);
        const find = r.pick(['PT', 'OP', 'r']);
        const given = { r: a, PT: b, OP: c };
        const known = ['r', 'PT', 'OP'].filter((k) => k !== find);
        const lab = { r: 'the radius of the circle', PT: 'the tangent length PT', OP: 'the distance OP from the centre O to the external point P' };
        const ans = given[find];
        const dis = find === 'PT' ? [c - a, Math.sqrt(a * a + c * c), a + c] : find === 'OP' ? [b - a, a + b, Math.sqrt(Math.abs(b * b - a * a))] : [c - b, b + c, Math.sqrt(b * b + c * c)];
        return {
          q: `PT is a tangent to a circle with centre O, touching it at T. ${known.map((k, i) => `${i === 0 ? lab[k][0].toUpperCase() + lab[k].slice(1) : lab[k]} is ${given[k]} cm`).join(' and ')}. Find ${lab[find]}.\n(Give your answer in cm.)`,
          answer: cm(ans, U),
          distractors: dis.map((d) => cm(U.round(d, 1), U)),
          steps: ['The radius OT ⊥ tangent PT, so triangle OTP is right-angled at T.', 'OP² = OT² + PT²', find === 'OP' ? `OP² = ${a}² + ${b}² = ${a * a + b * b}, so OP = ${c} cm` : find === 'PT' ? `PT² = ${c}² − ${a}² = ${c * c - a * a}, so PT = ${b} cm` : `r² = ${c}² − ${b}² = ${c * c - b * b}, so r = ${a} cm`],
        };
      },
    },
    {
      id: 'equal-tangents', level: 2,
      make(r, U) {
        const x = r.int(2, 12), a = r.int(2, 6), c = r.int(1, 5), b = r.int(-3, 6);
        if (a === c) return this.make(r, U);
        const d = a * x + b - c * x;
        if (a * x + b <= 0 || c * x + d <= 0) return this.make(r, U);
        return {
          q: `PA and PB are the two tangents drawn from an external point P to a circle. PA = (${U.lin(a, b)}) cm and PB = (${U.lin(c, d)}) cm. Find the value of x.`,
          answer: x,
          steps: ['Tangents drawn from an external point are equal in length.', `PA = PB:  ${U.lin(a, b)} = ${U.lin(c, d)}`, `${a - c}x = ${d - b}`, `x = ${x}`],
        };
      },
    },
    {
      id: 'angle-between-tangents', level: 2,
      make(r, U) {
        const a = r.pick([40, 50, 60, 70, 80, 100, 110, 120, 130, 140]);
        return {
          q: `PA and PB are tangents from P to a circle with centre O (A and B are the points of contact). If ∠AOB = ${a}°, find ∠APB.`,
          answer: deg(180 - a),
          distractors: [deg(a), deg(90 - a / 2), deg(360 - a), deg(180 - a / 2)],
          steps: ['OA ⊥ PA and OB ⊥ PB, so ∠OAP = ∠OBP = 90°.', 'The angles of quadrilateral OAPB add up to 360°.', `∠APB = 360° − 90° − 90° − ${a}° = ${180 - a}°`],
        };
      },
    },
    {
      id: 'alternate-segment', level: 2,
      make(r, U) {
        const a = r.pick([30, 36, 40, 44, 50, 54, 56, 60, 64, 70, 76]);
        return {
          q: `A tangent at the point A of a circle and the chord AB make an angle of ${a}°. Find the angle that the chord AB subtends at a point C on the circle in the alternate segment.`,
          answer: deg(a),
          distractors: [deg(180 - a), deg(2 * a), deg(a / 2), deg(90 - a)],
          steps: ['The angle between a tangent and a chord equals the angle in the alternate segment.', `Angle at C = ${a}°`],
        };
      },
    },
    {
      id: 'isosceles-tangent-triangle', level: 2,
      make(r, U) {
        const p = r.pick([40, 50, 56, 60, 64, 70, 76, 80, 90, 100, 110, 120]);
        return {
          q: `PA and PB are tangents from an external point P to a circle. If ∠APB = ${p}°, find ∠PAB.`,
          answer: deg((180 - p) / 2),
          distractors: [deg(p / 2), deg(p), deg(180 - p), deg(90 + p / 2)],
          steps: ['PA = PB (tangents from an external point), so triangle PAB is isosceles.', `∠PAB = ∠PBA = (180° − ${p}°) ÷ 2 = ${(180 - p) / 2}°`],
        };
      },
    },
    {
      id: 'touching-circles', level: 2,
      make(r, U) {
        const r1 = r.int(2, 12), r2 = r.int(2, 12);
        if (r1 === r2) return this.make(r, U);
        const ext = r.bool();
        const big = Math.max(r1, r2), small = Math.min(r1, r2);
        const d = ext ? r1 + r2 : big - small;
        return {
          q: `Two circles of radii ${r1} cm and ${r2} cm touch each other ${ext ? 'externally' : 'internally'}. Find the distance between their centres.`,
          answer: cm(d, U),
          distractors: [cm(ext ? big - small : r1 + r2, U), cm(r1 * r2, U), cm(2 * (r1 + r2), U), cm(big, U)],
          steps: ext ? ['For circles touching externally, the centres and the point of contact are in a line.', `Distance = ${r1} + ${r2} = ${d} cm`] : ['For circles touching internally, the centres and the point of contact are in a line.', `Distance = ${big} − ${small} = ${d} cm`],
        };
      },
    },
    {
      id: 'common-tangent-length', level: 3,
      make(r, U) {
        const [a, b, c] = r.pick(U.triples.filter((t) => t[0] >= 3));
        const direct = r.bool();
        let r1, r2;
        if (direct) { r1 = r.int(2, 8); r2 = r1 + a; } else { r1 = r.int(1, a - 1); r2 = a - r1; }
        if (!direct && a < 2) return this.make(r, U);
        const [s, t] = direct ? [r1, r2] : [r1, r2];
        return {
          q: `Two circles of radii ${s} cm and ${t} cm have their centres ${c} cm apart. Find the length of a ${direct ? 'direct (outer)' : 'transverse (inner)'} common tangent, measured between the points of contact.`,
          answer: cm(b, U),
          distractors: [cm(c - a, U), cm(c, U), cm(a + b, U), cm(U.round(Math.sqrt(c * c + a * a), 1), U)],
          steps: direct
            ? ['Draw the line through the smaller centre parallel to the tangent, forming a right-angled triangle.', `Its base is the length of the tangent; its height is the difference of radii: ${t} − ${s} = ${a} cm; hypotenuse = ${c} cm.`, `Length² = ${c}² − ${a}² = ${c * c - a * a}, so length = ${b} cm`]
            : ['Draw the line through one centre parallel to the tangent, forming a right-angled triangle.', `Its height is the sum of the radii: ${s} + ${t} = ${a} cm; hypotenuse = ${c} cm.`, `Length² = ${c}² − ${a}² = ${c * c - a * a}, so length = ${b} cm`],
        };
      },
    },
    {
      id: 'radius-base-angle', level: 3,
      make(r, U) {
        const p = r.pick([40, 50, 56, 60, 64, 70, 76, 80, 90, 100, 110, 120]);
        return {
          q: `PA and PB are tangents from P to a circle with centre O, touching it at A and B. If ∠APB = ${p}°, find ∠OAB.`,
          answer: deg(p / 2),
          distractors: [deg(90 - p / 2), deg(p), deg(180 - p), deg(p / 2 + 10)],
          steps: [`∠AOB = 180° − ${p}° = ${180 - p}° (angles of OAPB add to 360°, with two right angles)`, 'OA = OB (radii), so triangle OAB is isosceles.', `∠OAB = (180° − ${180 - p}°) ÷ 2 = ${p / 2}°`],
        };
      },
    },
  ],
};
