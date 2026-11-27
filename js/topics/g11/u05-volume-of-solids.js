// Grade 11 · Unit 5 · Volume of Solids   (π = 22/7)
const D = (a, w, r, U, dp = 2) => {
  const A = U.num(U.round(a, dp), dp);
  const s = [...new Set(w.filter(Number.isFinite).map((x) => U.num(U.round(x, dp), dp)))].filter((x) => x !== A);
  const f = U.numDistractors(a, r, { int: Number.isInteger(a), dp, count: 4, positive: a > 0 });
  return [...new Set([...s, ...f])].filter((x) => x !== A);
};
const PI = (U) => `π = ${U.F(22, 7)}`;
const pi = 22 / 7;
const R7 = [7, 14, 21, 3.5, 10.5];

export default {
  id: 'g11-u05', grade: 11, unit: 5, title: 'Volume of Solids',
  blurb: 'Volumes of cylinders, cones, spheres, hemispheres and composite solids; melting and recasting.',
  generators: [
    { id: 'cylinder-volume', level: 1, make(r, U) {
      const rad = r.pick(R7), h = r.int(2, 20); const V = U.round(pi * rad * rad * h, 2);
      return { q: `Find the volume of a cylinder of radius ${rad} cm and height ${h} cm. (${PI(U)})`, answer: V,
        distractors: D(V, [2 * pi * rad * h, pi * rad * h, pi * rad * rad * h / 3, 2 * pi * rad * rad * h], r, U),
        steps: [`Volume = πr²h`, `= ${U.F(22, 7)} × ${rad} × ${rad} × ${h}`, `= ${U.num(V)} cm³`] };
    } },
    { id: 'cone-volume', level: 1, make(r, U) {
      const rad = r.pick([7, 14, 21]), h = 3 * r.int(1, 8); const V = U.round(pi * rad * rad * h / 3, 2);
      return { q: `Find the volume of a cone of base radius ${rad} cm and vertical height ${h} cm. (${PI(U)})`, answer: V,
        distractors: D(V, [pi * rad * rad * h, pi * rad * rad * h / 2, 2 * pi * rad * rad * h / 3, pi * rad * h / 3], r, U),
        steps: [`Volume of a cone = ${U.F(1, 3)}πr²h`, `= ${U.F(1, 3)} × ${U.F(22, 7)} × ${rad}² × ${h}`, `= ${U.num(V)} cm³`] };
    } },
    { id: 'sphere-volume', level: 2, make(r, U) {
      const rad = 3.5 * r.int(1, 24); const V = U.round((4 / 3) * pi * rad ** 3, 2);
      return { q: `Find the volume of a sphere of radius ${rad} cm. (${PI(U)})`, answer: V,
        distractors: D(V, [4 * pi * rad * rad, (2 / 3) * pi * rad ** 3, (4 / 3) * pi * rad * rad, pi * rad ** 3], r, U),
        steps: [`Volume of a sphere = ${U.F(4, 3)}πr³`, `= ${U.F(4, 3)} × ${U.F(22, 7)} × ${rad}³`, `= ${U.num(V)} cm³`] };
    } },
    { id: 'hemisphere-volume', level: 2, make(r, U) {
      const rad = 3.5 * r.int(1, 24); const V = U.round((2 / 3) * pi * rad ** 3, 2);
      return { q: `Find the volume of a solid hemisphere of radius ${rad} cm. (${PI(U)})`, answer: V,
        distractors: D(V, [(4 / 3) * pi * rad ** 3, 2 * pi * rad * rad, (1 / 3) * pi * rad ** 3, (2 / 3) * pi * rad * rad], r, U),
        steps: [`Volume of a hemisphere = ${U.F(2, 3)}πr³`, `= ${U.F(2, 3)} × ${U.F(22, 7)} × ${rad}³`, `= ${U.num(V)} cm³`] };
    } },
    { id: 'find-height', level: 2, make(r, U) {
      const rad = r.pick(R7), h = r.int(3, 24); const V = U.round(pi * rad * rad * h, 2);
      return { q: `The volume of a cylinder of radius ${rad} cm is ${U.num(V)} cm³. Find its height. (${PI(U)})`, answer: h,
        distractors: D(h, [h * 2, h / 2, h + rad, h * 3], r, U),
        steps: [`πr²h = ${U.num(V)}`, `h = ${U.num(V)} ÷ (${U.F(22, 7)} × ${rad}²)`, `h = ${h} cm`] };
    } },
    { id: 'melt-recast', level: 3, make(r, U) {
      const small = r.int(1, 4), k = r.int(2, 5); const big = small * k;
      return { q: `A solid metal sphere of radius ${big} cm is melted and recast into small solid spheres each of radius ${small} cm. How many small spheres are made?`, answer: k ** 3,
        distractors: D(k ** 3, [k, k * k, 3 * k, k ** 3 / 2, k ** 3 + k], r, U),
        steps: [`Volume of big sphere = ${U.F(4, 3)}π × ${big}³; volume of a small sphere = ${U.F(4, 3)}π × ${small}³`, `Number = (${big} ÷ ${small})³ = ${k}³`, `= ${k ** 3}`] };
    } },
    { id: 'water-rise', level: 3, make(r, U) {
      const R = r.pick([14, 7, 21]); const full = r.bool(); const rad = full ? R : R / 2;
      const hc = full ? 3 * r.int(2, 8) : 12 * r.int(1, 4);
      const rise = (pi * rad * rad * hc / 3) / (pi * R * R);
      return { q: `A cylindrical container of radius ${R} cm holds some water. A solid metal cone of base radius ${rad} cm and height ${hc} cm is completely submerged in it. By how many centimetres does the water level rise?`, answer: U.round(rise, 2),
        distractors: D(U.round(rise, 2), [rise * 3, hc / 2, (pi * rad * rad * hc) / (pi * R * R), rise + 1], r, U),
        steps: [`Volume of water displaced = volume of cone = ${U.F(1, 3)} × π × ${rad}² × ${hc}`, `Rise = volume ÷ (π × ${R}²)`, `= ${U.num(U.round(rise, 2))} cm`] };
    } },
    { id: 'cone-on-hemisphere', level: 3, make(r, U) {
      const rad = r.pick([21, 10.5]), h = r.int(3, 20);
      const V = U.round((2 / 3) * pi * rad ** 3 + (1 / 3) * pi * rad * rad * h, 2);
      return { q: `An ice-cream is a solid cone of height ${h} cm standing on a hemisphere. Both have radius ${rad} cm. Find the total volume. (${PI(U)})`, answer: V,
        distractors: D(V, [(4 / 3) * pi * rad ** 3 + (1 / 3) * pi * rad * rad * h, (2 / 3) * pi * rad ** 3 + pi * rad * rad * h, (2 / 3) * pi * rad ** 3, (1 / 3) * pi * rad * rad * h], r, U),
        steps: [`Hemisphere: ${U.F(2, 3)}πr³ = ${U.num(U.round((2 / 3) * pi * rad ** 3, 2))}`, `Cone: ${U.F(1, 3)}πr²h = ${U.num(U.round((1 / 3) * pi * rad * rad * h, 2))}`, `Total = ${U.num(V)} cm³`] };
    } },
  ],
};
