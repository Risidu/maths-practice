// Grade 11 · Unit 4 · Surface Area of Solids   (π = 22/7)
const D = (a, w, r, U, dp = 2) => {
  const A = U.num(U.round(a, dp), dp);
  const s = [...new Set(w.filter(Number.isFinite).map((x) => U.num(U.round(x, dp), dp)))].filter((x) => x !== A);
  const f = U.numDistractors(a, r, { int: Number.isInteger(a), dp, count: 4, positive: a > 0 });
  return [...new Set([...s, ...f])].filter((x) => x !== A);
};
const PI = (U) => `π = ${U.F(22, 7)}`;
const R7 = [7, 14, 21, 3.5, 10.5];
const TRI = [[7, 24, 25], [14, 48, 50], [21, 28, 35], [21, 20, 29], [28, 45, 53], [35, 12, 37]];
const pi = 22 / 7;

export default {
  id: 'g11-u04', grade: 11, unit: 4, title: 'Surface Area of Solids',
  blurb: 'Surface areas of cylinders, cones, spheres, hemispheres and composite solids.',
  generators: [
    { id: 'cylinder-csa', level: 1, make(r, U) {
      const rad = r.pick(R7), h = r.int(2, 20); const A = 2 * pi * rad * h;
      return { q: `The radius of a cylinder is ${rad} cm and its height is ${h} cm. Find its curved surface area. (${PI(U)})`, answer: U.round(A, 2),
        distractors: D(U.round(A, 2), [pi * rad * rad * h, pi * rad * h, 2 * pi * rad * (rad + h), 2 * pi * rad * rad], r, U),
        steps: [`Curved surface area = 2πrh`, `= 2 × ${U.F(22, 7)} × ${rad} × ${h}`, `= ${U.num(U.round(A, 2))} cm²`] };
    } },
    { id: 'cylinder-total', level: 2, make(r, U) {
      const rad = r.pick(R7), h = r.int(2, 20); const A = 2 * pi * rad * (rad + h);
      return { q: `A closed cylinder has radius ${rad} cm and height ${h} cm. Find its total surface area. (${PI(U)})`, answer: U.round(A, 2),
        distractors: D(U.round(A, 2), [2 * pi * rad * h, 2 * pi * rad * rad, pi * rad * (rad + h), 2 * pi * rad * (2 * rad + h)], r, U),
        steps: [`Total surface area = 2πrh + 2πr² = 2πr(h + r)`, `= 2 × ${U.F(22, 7)} × ${rad} × (${h} + ${rad})`, `= ${U.num(U.round(A, 2))} cm²`] };
    } },
    { id: 'sphere-sa', level: 1, make(r, U) {
      const rad = 3.5 * r.int(1, 24); const A = 4 * pi * rad * rad;
      return { q: `Find the surface area of a sphere of radius ${rad} cm. (${PI(U)})`, answer: U.round(A, 2),
        distractors: D(U.round(A, 2), [2 * pi * rad * rad, pi * rad * rad, 4 * pi * rad, (4 / 3) * pi * rad ** 3], r, U),
        steps: [`Surface area of a sphere = 4πr²`, `= 4 × ${U.F(22, 7)} × ${rad} × ${rad}`, `= ${U.num(U.round(A, 2))} cm²`] };
    } },
    { id: 'hemisphere-sa', level: 2, make(r, U) {
      const rad = r.pick(R7); const curved = r.bool();
      const A = (curved ? 2 : 3) * pi * rad * rad;
      return { q: `A solid hemisphere has radius ${rad} cm. Find its ${curved ? 'curved surface area' : 'total surface area (including the flat circular face)'}. (${PI(U)})`, answer: U.round(A, 2),
        distractors: D(U.round(A, 2), [4 * pi * rad * rad, (curved ? 3 : 2) * pi * rad * rad, pi * rad * rad, (curved ? 4 : 5) * pi * rad * rad], r, U),
        steps: curved ? [`Curved surface area of a hemisphere = 2πr²`, `= 2 × ${U.F(22, 7)} × ${rad}²`, `= ${U.num(U.round(A, 2))} cm²`] : [`Total surface area = curved part 2πr² + flat face πr² = 3πr²`, `= 3 × ${U.F(22, 7)} × ${rad}²`, `= ${U.num(U.round(A, 2))} cm²`] };
    } },
    { id: 'cone-csa', level: 1, make(r, U) {
      const rad = r.pick([7, 14, 21]), l = r.int(rad + 1, rad + 20); const A = pi * rad * l;
      return { q: `A cone has base radius ${rad} cm and slant height ${l} cm. Find its curved surface area. (${PI(U)})`, answer: U.round(A, 2),
        distractors: D(U.round(A, 2), [2 * pi * rad * l, pi * rad * rad, pi * rad * (rad + l), pi * rad * l / 3], r, U),
        steps: [`Curved surface area of a cone = πrl`, `= ${U.F(22, 7)} × ${rad} × ${l}`, `= ${U.num(U.round(A, 2))} cm²`] };
    } },
    { id: 'cone-from-height', level: 3, make(r, U) {
      const [rad, h, l] = r.pick(TRI); const total = r.bool();
      const A = total ? pi * rad * (rad + l) : pi * rad * l;
      return { q: `A cone has base radius ${rad} cm and vertical height ${h} cm. Find its ${total ? 'total surface area' : 'curved surface area'}. (${PI(U)})`, answer: U.round(A, 2),
        distractors: D(U.round(A, 2), [total ? pi * rad * l : pi * rad * (rad + l), pi * rad * h, pi * rad * (rad + h), 2 * pi * rad * l], r, U),
        steps: [`Slant height l = √(r² + h²) = √(${rad}² + ${h}²) = √${rad * rad + h * h} = ${l} cm`, total ? `Total surface area = πr(r + l) = ${U.F(22, 7)} × ${rad} × (${rad} + ${l})` : `Curved surface area = πrl = ${U.F(22, 7)} × ${rad} × ${l}`, `= ${U.num(U.round(A, 2))} cm²`] };
    } },
    { id: 'cylinder-hemisphere', level: 3, make(r, U) {
      const rad = r.pick(R7), h = r.int(3, 18); const A = pi * rad * (2 * h + 3 * rad);
      return { q: `A solid is made by placing a hemisphere of radius ${rad} cm on top of a cylinder of the same radius and height ${h} cm. The bottom face is flat. Find the total surface area of the solid. (${PI(U)})`, answer: U.round(A, 2),
        distractors: D(U.round(A, 2), [pi * rad * (2 * h + 4 * rad), pi * rad * (2 * h + 2 * rad), pi * rad * (2 * h + 5 * rad), 2 * pi * rad * (h + rad)], r, U),
        steps: [`Curved surface of cylinder = 2πrh`, `Curved surface of hemisphere = 2πr²; flat circular base = πr²`, `Total = 2πrh + 2πr² + πr² = πr(2h + 3r)`, `= ${U.F(22, 7)} × ${rad} × (${2 * h} + ${3 * rad}) = ${U.num(U.round(A, 2))} cm²`] };
    } },
    { id: 'find-radius-or-height', level: 3, make(r, U) {
      if (r.bool()) {
        const rad = r.pick(R7); const A = U.round(4 * pi * rad * rad, 2);
        return { q: `The surface area of a sphere is ${U.num(A)} cm². Find its radius. (${PI(U)})`, answer: rad,
          distractors: D(rad, [rad * 2, rad / 2, rad * rad, rad + 7], r, U),
          steps: [`4πr² = ${U.num(A)}`, `r² = ${U.num(A)} × 7 ÷ (4 × 22) = ${U.num(rad * rad)}`, `r = ${U.num(rad)} cm`] };
      }
      const rad = r.pick([7, 14, 21, 3.5, 10.5]), h = r.int(3, 20); const A = U.round(2 * pi * rad * h, 2);
      return { q: `The curved surface area of a cylinder is ${U.num(A)} cm² and its radius is ${rad} cm. Find its height. (${PI(U)})`, answer: h,
        distractors: D(h, [h * 2, h / 2, h + 7, h + rad], r, U),
        steps: [`2πrh = ${U.num(A)}`, `h = ${U.num(A)} ÷ (2 × ${U.F(22, 7)} × ${rad})`, `h = ${h} cm`] };
    } },
  ],
};
