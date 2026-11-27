import * as U from '../../lib/util.js';

export default {
  id: 'g11-u14', grade: 11, unit: 14, title: 'Equiangular Triangles',
  blurb: 'Similar (equiangular) triangles, ratios of sides, perimeters and areas.',
  generators: [
    {
      id: 'third-angle', level: 1,
      make(r) {
        const a = r.int(30, 80), b = r.int(30, 80);
        if (180 - a - b < 15) return this.make(r);
        return {
          q: `In triangle ABC, ∠A = ${a}° and ∠B = ${b}°. Triangle PQR is equiangular to ABC with ∠P = ${a}° and ∠Q = ${b}°. Find ∠R.`,
          answer: 180 - a - b,
          distractors: [180 - a, 180 - b, a + b, 90 - a],
          steps: [`Angle sum of a triangle = 180°`, `∠R = 180° − ${a}° − ${b}° = ${180 - a - b}°`],
        };
      },
    },
    {
      id: 'scale-side', level: 1,
      make(r) {
        const m = r.int(2, 8), k = r.int(2, 4), n = r.int(3, 9);
        return {
          q: `Triangles ABC and PQR are equiangular with ∠A = ∠P and ∠B = ∠Q. AB = ${m} cm, PQ = ${k * m} cm and BC = ${n} cm. Find QR.`,
          answer: n * k,
          distractors: [n + (k * m - m), n * m, k * m + n, n + k],
          steps: [`PQ : AB = ${k * m} : ${m} = ${k} : 1`, `QR = ${n} × ${k} = ${n * k} cm`],
        };
      },
    },
    {
      id: 'parallel-line-segment', level: 2,
      make(r) {
        const a = r.int(2, 6), b = r.int(2, 8), t = r.int(1, 3);
        return {
          q: `In triangle ABC, D lies on AB and E lies on AC with DE ∥ BC. AD = ${a} cm, DB = ${b} cm and AE = ${a * t} cm. Find EC in cm.`,
          answer: b * t,
          distractors: [b, a * t + b, a * t, b * t + a],
          steps: [`DE ∥ BC, so AD/DB = AE/EC`, `${a}/${b} = ${a * t}/EC`, `EC = ${b} × ${a * t} ÷ ${a} = ${b * t} cm`],
        };
      },
    },
    {
      id: 'area-ratio', level: 2,
      make(r) {
        const m = r.int(2, 5), n = m + r.int(1, 3), t = r.int(1, 5);
        return {
          q: `Two similar triangles have corresponding sides ${m} cm and ${n} cm. The area of the smaller triangle is ${t * m * m} cm². Find the area of the larger triangle in cm².`,
          answer: t * n * n,
          distractors: [t * m * n, t * m * m + (n - m), t * m * m * n, t * n],
          steps: [`Ratio of areas = (${m})² : (${n})² = ${m * m} : ${n * n}`, `Area = ${t * m * m} × ${n * n} ÷ ${m * m} = ${t * n * n} cm²`],
        };
      },
    },
    {
      id: 'area-to-perimeter', level: 3,
      make(r) {
        const m = r.int(2, 6), n = m + r.int(1, 3), t = r.int(1, 4), s = r.int(2, 6);
        if (U.gcd(m, n) > 1) return this.make(r);
        return {
          q: `The areas of two similar triangles are ${t * m * m} cm² and ${t * n * n} cm². The perimeter of the smaller triangle is ${m * s} cm. Find the perimeter of the larger triangle in cm.`,
          answer: n * s,
          distractors: [n * n * s, m * s + (n * n - m * m) * t, t * n * s, n * s + m],
          steps: [`Ratio of areas = ${t * m * m} : ${t * n * n} = ${m * m} : ${n * n}`, `Ratio of sides = ${m} : ${n}`, `Perimeter = ${m * s} × ${n} ÷ ${m} = ${n * s} cm`],
        };
      },
    },
    {
      id: 'shadow-height', level: 2,
      make(r) {
        const h = r.int(2, 6), s = r.int(2, 5), k = r.int(3, 9);
        return {
          q: `At the same time of day, a vertical pole ${h} m high casts a shadow ${s} m long. A tree casts a shadow ${s * k} m long. Find the height of the tree in m.`,
          answer: h * k,
          distractors: [h + s * k - s, s * k, h * s * k, h * k + s],
          steps: [`The triangles are equiangular, so height : shadow is the same`, `${h}/${s} = H/${s * k}`, `H = ${h} × ${s * k} ÷ ${s} = ${h * k} m`],
        };
      },
    },
    {
      id: 'perimeter-from-side', level: 2,
      make(r) {
        const a = r.int(3, 8), b = a + r.int(1, 6), t = r.int(3, 6);
        return {
          q: `Triangles ABC and PQR are equiangular. AB = ${a} cm corresponds to PQ = ${b} cm. The perimeter of triangle ABC is ${a * t} cm. Find the perimeter of PQR.`,
          answer: b * t,
          distractors: [a * t + (b - a), a * t * b, b + a * t, b * t - a],
          steps: [`PQ/AB = ${b}/${a}`, `Perimeter of PQR = ${a * t} × ${b} ÷ ${a} = ${b * t} cm`],
        };
      },
    },
    {
      id: 'midline-segment', level: 2,
      make(r) {
        const a = r.int(2, 6), b = r.int(1, 5), t = r.int(1, 4);
        const bc = (a + b) * t;
        return {
          q: `In triangle ABC, D is on AB and E is on AC with DE ∥ BC. AD = ${a} cm, DB = ${b} cm and BC = ${bc} cm. Find DE in cm.`,
          answer: a * t,
          distractors: [b * t, bc - a, bc - b, a + b],
          steps: [`Triangles ADE and ABC are equiangular`, `DE/BC = AD/AB = ${a}/${a + b}`, `DE = ${bc} × ${a} ÷ ${a + b} = ${a * t} cm`],
        };
      },
    },
    {
      id: 'perimeter-scale-factor', level: 3,
      make(r) {
        const x = r.pick([2, 4, 6]), y = r.int(3, 8), z = r.int(3, 8);
        if (x >= y + z || y >= x + z || z >= x + y) return this.make(r);
        const k = r.pick([1.5, 2, 2.5, 3]);
        return {
          q: `Triangle ABC has sides AB = ${x} cm, BC = ${y} cm and CA = ${z} cm. Triangle DEF is equiangular to ABC with DE = ${U.num(k * x)} cm corresponding to AB. Find the perimeter of triangle DEF in cm.`,
          answer: k * (x + y + z),
          distractors: [x + y + z + (k * x - x), k * x + y + z, (x + y + z) * k * k, k + x + y + z],
          steps: [`Scale factor = ${U.num(k * x)} ÷ ${x} = ${k}`, `Perimeter of ABC = ${x + y + z} cm`, `Perimeter of DEF = ${k} × ${x + y + z} = ${U.num(k * (x + y + z))} cm`],
        };
      },
    },
  ],
};
