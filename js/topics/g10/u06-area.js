// Grade 10 · Unit 6 · Area (sectors of circles, plane figures containing sectors; π = 22/7)
export default {
  id: 'g10-u06', grade: 10, unit: 6, title: 'Area',
  blurb: 'Areas of plane figures and sectors of circles (π = 22/7), including composite shapes.',
  generators: [
    {
      id: 'circle-semi-quarter', level: 1,
      make(r, U) {
        const k = r.int(1, 4), R = 7 * k, t = r.int(0, 2); const full = 154 * k * k;
        const nm = ['circle', 'semicircle', 'quarter of a circle'][t], area = [full, full / 2, full / 4][t];
        return {
          q: `Find the area of a ${nm} of radius ${R} cm. (π = ${U.F(22, 7)}) Give the answer in cm².`, answer: U.fix(area, 2),
          distractors: [U.fix(full * 2, 2), U.fix(2 * 22 / 7 * R, 2), U.fix(area * 2 === full * 2 ? full / 2 : area * 2, 2), U.fix(area / 2, 2)],
          steps: [`Area of the full circle = π r² = ${U.F(22, 7)} × ${R} × ${R} = ${full} cm²`, t === 0 ? `Area = ${full} cm²` : `Area of the ${nm} = ${full} × ${t === 1 ? U.F(1, 2) : U.F(1, 4)} = ${U.fix(area, 2)} cm²`],
        };
      },
    },
    {
      id: 'basic-plane-figures', level: 1,
      make(r, U) {
        const k = r.int(0, 3); const a = r.int(3, 12), b = r.int(2, 14) * 2, h = r.int(3, 12), s = h + r.int(1, 4);
        const out = [
          { q: `A triangle has base ${b} cm and perpendicular height ${h} cm. Find its area in cm².`, ans: b * h / 2, ds: [b * h, b + h, b * h / 4], st: [`Area = ${U.F(1, 2)} × base × height`, `= ${U.F(1, 2)} × ${b} × ${h} = ${b * h / 2} cm²`] },
          { q: `A parallelogram has base ${b} cm, slant side ${s} cm and perpendicular height ${h} cm. Find its area in cm².`, ans: b * h, ds: [b * s, b * h / 2, 2 * (b + s)], st: [`Area = base × perpendicular height = ${b} × ${h}`, `= ${b * h} cm²`] },
          { q: `A trapezium has parallel sides ${a} cm and ${a + b} cm, and the perpendicular distance between them is ${h} cm. Find its area in cm².`, ans: (2 * a + b) * h / 2, ds: [(2 * a + b) * h, a * (a + b) * h / 2, (2 * a + b) * h / 4], st: [`Area = ${U.F(1, 2)} × (sum of parallel sides) × height`, `= ${U.F(1, 2)} × (${a} + ${a + b}) × ${h} = ${(2 * a + b) * h / 2} cm²`] },
          { q: `A rhombus has diagonals of length ${b} cm and ${2 * h} cm. Find its area in cm².`, ans: b * h, ds: [2 * b * h, b + 2 * h, b * h / 2], st: [`Area = ${U.F(1, 2)} × d₁ × d₂ = ${U.F(1, 2)} × ${b} × ${2 * h}`, `= ${b * h} cm²`] },
        ][k];
        return { q: out.q, answer: out.ans, distractors: out.ds, steps: out.st };
      },
    },
    {
      id: 'sector-area', level: 2,
      make(r, U) {
        const k = r.int(1, 4), R = 7 * k, th = r.pick([30, 45, 60, 72, 90, 120, 135, 150, 180, 240, 270]);
        const A = th / 360 * 154 * k * k;
        return {
          q: `A sector of a circle of radius ${R} cm has a central angle of ${th}°. Find its area to 2 decimal places. (π = ${U.F(22, 7)})`, answer: U.fixed(A, 2),
          distractors: [U.fixed(154 * k * k, 2), U.fixed(th / 360 * 44 * k, 2), U.fixed(th / 180 * 154 * k * k, 2), U.fixed(A / 2, 2)],
          steps: [`Area of sector = ${U.F('θ', 360)} × π r²`, `= ${U.F(th, 360)} × ${U.F(22, 7)} × ${R} × ${R}`, `= ${U.fixed(A, 2)} cm²`],
        };
      },
    },
    {
      id: 'sector-perimeter', level: 2,
      make(r, U) {
        const k = r.int(1, 4), R = 7 * k, th = r.pick([30, 45, 60, 90, 120, 180, 270, 72, 36]);
        const arc = th / 360 * 44 * k, P = 2 * R + arc;
        return {
          q: `A sector has radius ${R} cm and central angle ${th}°. Find its perimeter to 2 decimal places. (π = ${U.F(22, 7)})`, answer: U.fixed(P, 2),
          distractors: [U.fixed(arc, 2), U.fixed(R + arc, 2), U.fixed(2 * R + 2 * arc, 2), U.fixed(th / 360 * 154 * k * k + 2 * R, 2)],
          steps: [`Arc length = ${U.F('θ', 360)} × 2πr = ${U.F(th, 360)} × 2 × ${U.F(22, 7)} × ${R} = ${U.fixed(arc, 2)} cm`, `Perimeter = arc + 2 radii = ${U.fixed(arc, 2)} + ${2 * R}`, `= ${U.fixed(P, 2)} cm`],
        };
      },
    },
    {
      id: 'annulus-ring', level: 2,
      make(r, U) {
        const b = r.int(1, 7), a = b + r.int(1, 7), R = 7 * a, s = 7 * b, ans = 154 * (a * a - b * b);
        return {
          q: `A circular pond of radius ${s} m is surrounded by a circular path so that the outer radius is ${R} m. Find the area of the path in m². (π = ${U.F(22, 7)})`, answer: ans,
          distractors: [154 * (a - b) * (a - b), 154 * a * a, 154 * (a * a + b * b), 154 * b * b],
          steps: [`Outer circle: ${U.F(22, 7)} × ${R}² = ${154 * a * a} m²`, `Inner circle: ${U.F(22, 7)} × ${s}² = ${154 * b * b} m²`, `Path = ${154 * a * a} − ${154 * b * b} = ${ans} m²`],
        };
      },
    },
    {
      id: 'square-minus-quarter-circle', level: 3,
      make(r, U) {
        const k = r.int(1, 14), s = 7 * k; const sq = s * s, qc = 38.5 * k * k, ans = sq - qc;
        return {
          q: `ABCD is a square of side ${s} cm. A quarter circle with centre A and radius ${s} cm passes through B and D. Find the area of the region inside the square but outside the quarter circle. (π = ${U.F(22, 7)})`, answer: U.fixed(ans, 2),
          distractors: [U.fixed(qc, 2), U.fixed(sq - 2 * qc, 2), U.fixed(sq + qc, 2), U.fixed(sq - 154 * k * k, 2)],
          steps: [`Area of square = ${s} × ${s} = ${sq} cm²`, `Area of quarter circle = ${U.F(1, 4)} × ${U.F(22, 7)} × ${s}² = ${U.fixed(qc, 2)} cm²`, `Shaded area = ${sq} − ${U.fixed(qc, 2)} = ${U.fixed(ans, 2)} cm²`],
        };
      },
    },
    {
      id: 'window-composite', level: 3,
      make(r, U) {
        const m = r.int(1, 3), w = 14 * m, h = r.int(5, 20) * 2, semi = 77 * m * m, ans = w * h + semi;
        return {
          q: `A window is a rectangle ${w} cm wide and ${h} cm high, with a semicircle on top whose diameter is the ${w} cm side. Find the total area of the window in cm². (π = ${U.F(22, 7)})`, answer: ans,
          distractors: [w * h + 2 * semi, w * h + semi / 2, w * h + 154 * 4 * m * m, w * h],
          steps: [`Rectangle: ${w} × ${h} = ${w * h} cm²`, `Semicircle radius = ${w / 2} cm, area = ${U.F(1, 2)} × ${U.F(22, 7)} × ${w / 2}² = ${semi} cm²`, `Total = ${w * h} + ${semi} = ${ans} cm²`],
        };
      },
    },
    {
      id: 'find-central-angle', level: 3,
      make(r, U) {
        const k = r.int(1, 4), R = 7 * k, th = r.pick([30, 45, 60, 90, 120, 150, 180, 240, 270]); const A = th / 360 * 154 * k * k;
        return {
          q: `A sector of a circle of radius ${R} cm has area ${U.fixed(A, 2)} cm². Find the central angle of the sector. (π = ${U.F(22, 7)})`, answer: `${th}°`,
          distractors: [`${th / 2}°`, `${th * 2}°`, `${Math.round(th * 0.75)}°`, `${360 - th}°`],
          steps: [`Area of circle = ${U.F(22, 7)} × ${R}² = ${154 * k * k} cm²`, `Fraction of circle = ${U.fixed(A, 2)} ÷ ${154 * k * k} = ${U.F(th, 360)}`, `Angle = ${U.F(th, 360)} × 360° = ${th}°`],
        };
      },
    },
  ],
};
