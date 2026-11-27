// Grade 10 · Unit 29 · Surface Area and Volume  (cylinder & right triangular prism; π = 22/7)
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const rad = (r) => r.pick([7, 14, 21, 3.5, 10.5]);
export default {
  id: 'g10-u29', grade: 10, unit: 29, title: 'Surface Area and Volume',
  blurb: 'Surface area and volume of a right circular cylinder and a right triangular prism (π = 22/7).',
  generators: [
    { id: 'cyl-csa', level: 1, make(r, U) {
        const R = rad(r), h = r.int(2, 20), A = 2 * 22 / 7 * R * h;
        return { q: `Find the curved surface area of a cylinder of radius ${U.num(R)} cm and height ${h} cm. (π = ${U.F(22, 7)})`, answer: U.num(A),
          distractors: D(U.num(A), [U.num(U.round(A / 2, 2)), U.num(U.round(22 / 7 * R * R * h, 2)), U.num(U.round(A + 2 * 22 / 7 * R * R, 2)), U.num(U.round(A * 2, 2))]),
          steps: ['Curved surface area = 2πrh', `= 2 × ${U.F(22, 7)} × ${U.num(R)} × ${h}`, `= ${U.num(A)} cm²`] };
    } },
    { id: 'cyl-volume', level: 1, make(r, U) {
        const R = rad(r), h = r.int(2, 20), V = 22 / 7 * R * R * h;
        return { q: `Find the volume of a cylinder of radius ${U.num(R)} cm and height ${h} cm. (π = ${U.F(22, 7)})`, answer: U.num(V),
          distractors: D(U.num(V), [U.num(U.round(2 * 22 / 7 * R * h, 2)), U.num(U.round(V * 3, 2)), U.num(U.round(22 / 7 * R * h, 2)), U.num(U.round(V + 100, 2))]),
          steps: ['Volume = πr²h', `= ${U.F(22, 7)} × ${U.num(R)}² × ${h}`, `= ${U.num(V)} cm³`] };
    } },
    { id: 'cyl-total-sa', level: 2, make(r, U) {
        const R = rad(r), h = r.int(2, 15), A = 2 * 22 / 7 * R * (R + h);
        return { q: `Find the total surface area of a closed cylinder of radius ${U.num(R)} cm and height ${h} cm. (π = ${U.F(22, 7)})`, answer: U.num(A),
          distractors: D(U.num(A), [U.num(U.round(2 * 22 / 7 * R * h, 2)), U.num(U.round(22 / 7 * R * (R + h), 2)), U.num(U.round(2 * 22 / 7 * R * R, 2)), U.num(U.round(A + 22 / 7 * R * R, 2)), U.num(U.round(A + 10, 2)), U.num(U.round(A * 2, 2))]),
          steps: ['Total surface area = 2πr(r + h)', `= 2 × ${U.F(22, 7)} × ${U.num(R)} × (${U.num(R)} + ${h})`, `= ${U.num(A)} cm²`] };
    } },
    { id: 'prism-volume', level: 2, make(r, U) {
        const [a, b] = r.pick(U.triples.filter((t) => t[2] <= 20)), L = r.int(4, 20), V = a * b / 2 * L;
        return { q: `The cross-section of a right prism is a right-angled triangle with perpendicular sides ${a} cm and ${b} cm. The length of the prism is ${L} cm. Find its volume.`, answer: V,
          distractors: D(U.num(V), [U.num(a * b * L), U.num((a + b) * L), U.num(a * b / 2 + L), U.num(V + 2 * L)]),
          steps: [`Area of the triangle = ${U.F(1, 2)} × ${a} × ${b} = ${a * b / 2} cm²`, 'Volume = cross-section area × length', `= ${a * b / 2} × ${L} = ${V} cm³`] };
    } },
    { id: 'prism-sa', level: 2, make(r, U) {
        const [a, b, c] = r.pick(U.triples.filter((t) => t[2] <= 20)), L = r.int(4, 15), A = a * b + (a + b + c) * L;
        return { q: `A right prism has a triangular cross-section with sides ${a} cm, ${b} cm and ${c} cm (right-angled between ${a} and ${b}), and length ${L} cm. Find its total surface area.`, answer: A,
          distractors: D(U.num(A), [U.num(a * b / 2 + (a + b + c) * L), U.num(a * b + (a + b) * L), U.num(a * b + c * L), U.num(A + a * b)]),
          steps: [`Two triangular ends: 2 × ${U.F(1, 2)} × ${a} × ${b} = ${a * b} cm²`, `Three rectangular faces: (${a} + ${b} + ${c}) × ${L} = ${(a + b + c) * L} cm²`, `Total = ${a * b} + ${(a + b + c) * L} = ${A} cm²`] };
    } },
    { id: 'cyl-height', level: 3, make(r, U) {
        const R = rad(r), h = r.int(3, 25), V = 22 / 7 * R * R * h;
        return { q: `A cylinder of radius ${U.num(R)} cm has volume ${U.num(V)} cm³. Find its height. (π = ${U.F(22, 7)})`, answer: h,
          steps: ['V = πr²h', `${U.num(V)} = ${U.F(22, 7)} × ${U.num(R)}² × h`, `h = ${U.num(V)} ÷ ${U.num(22 / 7 * R * R)} = ${h} cm`] };
    } },
    { id: 'cyl-radius', level: 3, make(r, U) {
        const R = r.pick([7, 14, 21]), h = r.int(2, 12), V = 22 / 7 * R * R * h;
        return { q: `A cylinder of height ${h} cm has volume ${U.num(V)} cm³. Find its radius. (π = ${U.F(22, 7)})`, answer: R,
          steps: ['V = πr²h', `r² = ${U.num(V)} ÷ (${U.F(22, 7)} × ${h}) = ${R * R}`, `r = ${R} cm`] };
    } },
    { id: 'tank-litres', level: 3, make(r, U) {
        const R = r.pick([7, 14, 21]) , h = r.int(1, 8) * 50 / 10 * 10 / 10 * 5, V = 22 / 7 * R * R * h, L = V / 1000;
        return { q: `A cylindrical tank has base radius ${R} cm and height ${U.num(h)} cm. How many litres of water can it hold? (π = ${U.F(22, 7)}, 1 litre = 1000 cm³)`, answer: U.num(L),
          distractors: D(U.num(L), [U.num(U.round(V, 2)), U.num(U.round(L * 10, 2)), U.num(U.round(L / 10, 2)), U.num(U.round(L * 2, 2))]),
          steps: [`Volume = ${U.F(22, 7)} × ${R}² × ${U.num(h)} = ${U.num(V)} cm³`, `Litres = ${U.num(V)} ÷ 1000 = ${U.num(L)}`] };
    } },
    { id: 'paint-cost', level: 3, make(r, U) {
        const R = r.pick([3.5, 7, 10.5]), h = r.int(2, 9), rate = r.int(2, 9) * 50, A = 2 * 22 / 7 * R * h, cost = A * rate;
        return { q: `The curved surface of a cylindrical pillar of radius ${U.num(R)} m and height ${h} m is to be painted at Rs. ${rate} per m². Find the cost. (π = ${U.F(22, 7)})`, answer: U.rs(cost),
          distractors: D(U.rs(cost), [U.rs(cost / 2), U.rs(cost * 2), U.rs(U.round(22 / 7 * R * R * h * rate, 2)), U.rs(cost + rate)]),
          steps: [`Curved surface area = 2 × ${U.F(22, 7)} × ${U.num(R)} × ${h} = ${U.num(A)} m²`, `Cost = ${U.num(A)} × ${rate} = ${U.rs(cost)}`] };
    } },
  ],
};
