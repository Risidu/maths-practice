// Grade 10 · Unit 1 · Perimeter (arc length, perimeter of sectors and composite figures; π = 22/7)
const PI = 22 / 7;
const ANG = [30, 45, 60, 72, 90, 120, 135, 180, 240, 270];

// build {answer, distractors}; extras = likely-mistake values, filler = fixed neighbours
function A(U, a, extras, { suf = '', dp = 0, min = 0 } = {}) {
  const f = (v) => U.fix(v, dp) + suf;
  const out = [];
  const add = (v) => { if (!Number.isFinite(v) || v <= min) return; const s = f(v); if (s !== f(a) && !out.includes(s)) out.push(s); };
  extras.forEach(add);
  [10, -10, 5, -5, 2, -2, 20, -20, 1, -1, 15, -15, 30, -30].forEach((d) => add(a + d * (dp ? 0.5 : 1)));
  return { answer: f(a), distractors: out.slice(0, 3) };
}
const arc = (th, r) => (th / 360) * 2 * PI * r;

export default {
  id: 'g10-u01', grade: 10, unit: 1, title: 'Perimeter',
  blurb: 'Arc length of a sector, perimeter of sectors and of figures containing semicircles and sectors.',
  generators: [
    {
      id: 'arc-length', level: 1,
      make(r, U) {
        const R = 7 * r.int(1, 6), th = r.pick(ANG), L = arc(th, R);
        return {
          q: `A sector of a circle has radius ${R} cm and angle at the centre ${th}°. Find its arc length. (Take π = ${U.F(22, 7)}; give the answer in cm, correct to 2 decimal places if needed.)`,
          ...A(U, L, [L / 2, L * 2, (th / 360) * PI * R * R], { dp: 2 }),
          steps: [`Arc length = ${U.F('θ', 360)} × 2πr`, `= ${U.F(th, 360)} × 2 × ${U.F(22, 7)} × ${R}`, `= ${U.fix(L, 2)} cm`],
        };
      },
    },
    {
      id: 'semicircle-perimeter', level: 1,
      make(r, U) {
        const d = 7 * r.int(2, 40), P = (PI * d) / 2 + d;
        return {
          q: `Find the perimeter of a semicircular lamina of diameter ${d} cm. (π = ${U.F(22, 7)})`,
          ...A(U, P, [(PI * d) / 2, PI * d + d, PI * d]),
          steps: [`Curved part = ½ × πd = ½ × ${U.F(22, 7)} × ${d} = ${U.fix((PI * d) / 2, 2)} cm`, `Add the diameter: ${U.fix((PI * d) / 2, 2)} + ${d}`, `Perimeter = ${U.fix(P, 2)} cm`],
        };
      },
    },
    {
      id: 'major-arc', level: 3,
      make(r, U) {
        const R = 7 * r.int(1, 5), th = r.pick([30, 45, 60, 90, 120]), L = arc(360 - th, R);
        return {
          q: `In a circle of radius ${R} cm, a minor sector has angle ${th}° at the centre. Find the length of the major arc. (π = ${U.F(22, 7)})`,
          ...A(U, L, [arc(th, R), arc(th, R) * 2, 2 * PI * R], { dp: 2 }),
          steps: [`Angle of the major sector = 360° − ${th}° = ${360 - th}°`, `Arc length = ${U.F(360 - th, 360)} × 2 × ${U.F(22, 7)} × ${R}`, `= ${U.fix(L, 2)} cm`],
        };
      },
    },
    {
      id: 'sector-perimeter', level: 2,
      make(r, U) {
        const R = 7 * r.int(1, 6), th = r.pick(ANG.slice(0, 8)), L = arc(th, R), P = L + 2 * R;
        return {
          q: `Find the perimeter of a sector of radius ${R} cm and angle ${th}° at the centre. (π = ${U.F(22, 7)})`,
          ...A(U, P, [L, L + R, L * 2 + 2 * R], { dp: 2 }),
          steps: [`Arc length = ${U.F(th, 360)} × 2 × ${U.F(22, 7)} × ${R} = ${U.fix(L, 2)} cm`, `Perimeter = arc + 2 radii = ${U.fix(L, 2)} + ${2 * R}`, `= ${U.fix(P, 2)} cm`],
        };
      },
    },
    {
      id: 'angle-from-arc', level: 2,
      make(r, U) {
        const R = 7 * r.int(1, 6), th = r.pick([30, 40, 60, 72, 90, 120, 150, 180, 210, 270]), L = arc(th, R);
        return {
          q: `The arc of a sector of radius ${R} cm has length ${U.fix(L, 2)} cm. Find the angle at the centre. (π = ${U.F(22, 7)})`,
          ...A(U, th, [th * 2, th / 2, 360 - th], { suf: '°' }),
          steps: [`Arc length = ${U.F('θ', 360)} × 2πr`, `${U.fix(L, 2)} = ${U.F('θ', 360)} × 2 × ${U.F(22, 7)} × ${R}`, `θ = ${U.fix(L, 2)} × 360 ÷ ${U.fix(2 * PI * R, 2)}`, `θ = ${th}°`],
        };
      },
    },
    {
      id: 'radius-from-arc', level: 2,
      make(r, U) {
        const k = r.int(1, 6), R = 7 * k, th = r.pick([60, 90, 120, 180, 270]), L = arc(th, R);
        return {
          q: `A sector with angle ${th}° at the centre has an arc length of ${U.fix(L, 2)} cm. Find the radius. (π = ${U.F(22, 7)})`,
          ...A(U, R, [R * 2, R / 2, R + 7], { suf: ' cm' }),
          steps: [`Arc length = ${U.F(th, 360)} × 2 × ${U.F(22, 7)} × r`, `${U.fix(L, 2)} = ${U.fix((th / 360) * 2 * PI, 4)} × r`, `r = ${R} cm`],
        };
      },
    },
    {
      id: 'running-track', level: 2,
      make(r, U) {
        const k = r.int(2, 8), d = 7 * k, Ls = r.int(40, 120), P = 2 * Ls + PI * d;
        return {
          q: `A running track consists of two straight parts, each ${Ls} m long, joined by two semicircular ends of diameter ${d} m. Find the length of one lap. (π = ${U.F(22, 7)})`,
          ...A(U, P, [Ls * 2 + (PI * d) / 2, Ls * 2 + PI * d + 2 * d, Ls + PI * d]),
          steps: [`The two semicircles make one circle: circumference = πd = ${U.F(22, 7)} × ${d} = ${PI * d} m`, `Straight parts = 2 × ${Ls} = ${2 * Ls} m`, `One lap = ${2 * Ls} + ${PI * d} = ${P} m`],
        };
      },
    },
    {
      id: 'rectangle-semicircle', level: 2,
      make(r, U) {
        const w = 14 * r.int(1, 3), l = r.int(w / 2 + 3, 50), P = 2 * l + w + (PI * w) / 2;
        return {
          q: `A figure is formed by a rectangle ${l} cm by ${w} cm with a semicircle drawn outwards on one of its sides of length ${w} cm (the diameter of the semicircle). Find the perimeter of the figure. (π = ${U.F(22, 7)})`,
          ...A(U, P, [2 * l + 2 * w + (PI * w) / 2, 2 * l + w + PI * w, 2 * l + 2 * w]),
          steps: [`The side of length ${w} cm covered by the semicircle is not part of the boundary`, `Boundary = ${l} + ${l} + ${w} + semicircle arc`, `Semicircle arc = ½ × ${U.F(22, 7)} × ${w} = ${(PI * w) / 2} cm`, `Perimeter = ${2 * l + w} + ${(PI * w) / 2} = ${P} cm`],
        };
      },
    },
    {
      id: 'square-minus-quarter', level: 3,
      make(r, U) {
        const k = r.int(1, 6), R = 7 * k, a = R + 7 * r.int(1, 8), P = 4 * a - 2 * R + (PI * R) / 2;
        return {
          q: `A quarter of a circle of radius ${R} cm, centred at corner A, is cut off from a square lamina ABCD of side ${a} cm. Find the perimeter of the remaining lamina. (π = ${U.F(22, 7)})`,
          ...A(U, P, [4 * a + (PI * R) / 2, 4 * a - 2 * R, 4 * a - 2 * R + PI * R]),
          steps: [`Two sides at A each lose ${R} cm: they become ${a - R} cm each`, `The other two sides are ${a} cm each: ${2 * (a - R)} + ${2 * a} = ${4 * a - 2 * R} cm`, `Quarter-circle arc = ¼ × 2 × ${U.F(22, 7)} × ${R} = ${(PI * R) / 2} cm`, `Perimeter = ${4 * a - 2 * R} + ${(PI * R) / 2} = ${P} cm`],
        };
      },
    },
    {
      id: 'radius-from-sector-perimeter', level: 3,
      make(r, U) {
        const th = r.pick([90, 60, 120, 180]), unit = { 90: 7, 60: 21, 120: 21, 180: 7 }[th];
        const k = r.int(1, 3), R = unit * k, P = arc(th, R) + 2 * R;
        return {
          q: `The perimeter of a sector with angle ${th}° at the centre is ${U.fix(P, 2)} cm. Find its radius. (π = ${U.F(22, 7)})`,
          ...A(U, R, [R * 2, R / 2, R + unit], { suf: ' cm' }),
          steps: [`Perimeter = arc + 2r = ${U.F(th, 360)} × 2 × ${U.F(22, 7)} × r + 2r`, `= ${U.fix((th / 360) * 2 * PI + 2, 4)} r`, `r = ${U.fix(P, 2)} ÷ ${U.fix((th / 360) * 2 * PI + 2, 4)} = ${R} cm`],
        };
      },
    },
  ],
};
