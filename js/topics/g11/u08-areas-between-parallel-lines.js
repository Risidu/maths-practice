const cm2 = (n) => `${n} cm²`;

export default {
  id: 'g11-u08', grade: 11, unit: 8, title: 'Areas of Plane Figures between Parallel Lines',
  blurb: 'Parallelograms and triangles on the same base between the same parallels; area relationships.',
  generators: [
    {
      id: 'triangle-half-parallelogram', level: 1,
      make(r) {
        const A = 4 * r.int(3, 100);
        return {
          q: `The area of parallelogram ABCD is ${A} cm². E is a point on DC. Find the area of triangle ABE.`,
          answer: cm2(A / 2),
          distractors: [cm2(A), cm2(2 * A), cm2(A / 4), cm2(A / 2 + 10)],
          steps: [`Triangle ABE and parallelogram ABCD are on the same base AB and between the same parallels AB and DC.`, `Triangle = ½ × parallelogram = ${A} ÷ 2 = ${A / 2} cm².`],
        };
      },
    },
    {
      id: 'parallelogram-from-triangle', level: 1,
      make(r) {
        const T = r.int(5, 150);
        return {
          q: `Triangle PQR has area ${T} cm². Parallelogram PQST is on the same base PQ and between the same parallels. Find the area of the parallelogram.`,
          answer: cm2(2 * T),
          distractors: [cm2(T), cm2(4 * T), cm2(T + 2), cm2(3 * T)],
          steps: [`Same base, same parallels: parallelogram = 2 × triangle.`, `= 2 × ${T} = ${2 * T} cm².`],
        };
      },
    },
    {
      id: 'equal-parallelograms', level: 1,
      make(r) {
        const A = r.int(10, 400);
        return {
          q: `Parallelograms ABCD and ABEF are on the same base AB and between the same parallel lines. The area of ABCD is ${A} cm². What is the area of ABEF?`,
          answer: cm2(A),
          distractors: [cm2(2 * A), cm2(A * 2 + 4), cm2(A + 12), cm2(3 * A)],
          steps: [`Parallelograms on the same base and between the same parallels have equal areas.`, `Area of ABEF = ${A} cm².`],
        };
      },
    },
    {
      id: 'triangle-area-between-parallels', level: 1,
      make(r) {
        const b = r.int(5, 30), h = r.int(4, 20);
        if ((b * h) % 2) return this.make(r);
        return {
          q: `AB = ${b} cm, and the perpendicular distance between the parallel lines AB and DC is ${h} cm. E is a point on DC. Find the area of triangle ABE.`,
          answer: cm2(b * h / 2),
          distractors: [cm2(b * h), cm2(b + h), cm2(b * h / 4), cm2(b * h / 2 + b)],
          steps: [`Area = ½ × base × height`, `= ½ × ${b} × ${h} = ${b * h / 2} cm².`],
        };
      },
    },
    {
      id: 'height-from-parallelogram-area', level: 2,
      make(r) {
        const b = r.int(4, 25), h = r.int(3, 18);
        return {
          q: `The area of parallelogram ABCD is ${b * h} cm² and AB = ${b} cm. Find the distance between AB and DC (in cm).`,
          answer: h,
          distractors: [b * h - b, b + h, b * h / 2, h + 2],
          steps: [`Area = base × height`, `${b * h} = ${b} × height`, `height = ${b * h} ÷ ${b} = ${h} cm.`],
        };
      },
    },
    {
      id: 'equal-bases-ratio', level: 2,
      make(r) {
        const m = r.int(1, 8), n = r.int(1, 8), k = r.int(2, 30);
        if (m === n) return this.make(r);
        return {
          q: `Triangles ABC and PQR lie between the same two parallel lines, with bases BC and QR on one of the lines. BC : QR = ${m} : ${n}. The area of triangle ABC is ${m * k} cm². Find the area of triangle PQR.`,
          answer: cm2(n * k),
          distractors: [cm2(m * k), cm2(m * n * k), cm2(n * k + m), cm2(n * k * 2)],
          steps: [`The height is the same, so areas are in the ratio of the bases.`, `Area ABC : Area PQR = ${m} : ${n}`, `Area PQR = ${m * k} × ${n} ÷ ${m} = ${n * k} cm².`],
        };
      },
    },
    {
      id: 'median-and-midpoint', level: 2,
      make(r) {
        const T = 8 * r.int(1, 50);
        return {
          q: `In triangle ABC, D is the midpoint of BC and E is the midpoint of AD. The area of triangle ABC is ${T} cm². Find the area of triangle ABE.`,
          answer: cm2(T / 4),
          distractors: [cm2(T / 2), cm2(T / 8), cm2(T * 3 / 4), cm2(T / 3)],
          steps: [`AD is a median, so area ABD = ½ × ${T} = ${T / 2} cm².`, `BE is a median of triangle ABD, so area ABE = ½ × ${T / 2} = ${T / 4} cm².`],
        };
      },
    },
    {
      id: 'diagonals-triangle-quarter', level: 2,
      make(r) {
        const A = 4 * r.int(2, 100);
        return {
          q: `The diagonals of parallelogram ABCD meet at O. The area of ABCD is ${A} cm². Find the area of triangle AOB.`,
          answer: cm2(A / 4),
          distractors: [cm2(A / 2), cm2(A / 3), cm2(A / 8), cm2(A / 4 + 5)],
          steps: [`A diagonal divides a parallelogram into two equal triangles: area ABD = ${A / 2} cm².`, `O is the midpoint of BD, so AO is a median of triangle ABD.`, `Area AOB = ${A / 2} ÷ 2 = ${A / 4} cm².`],
        };
      },
    },
    {
      id: 'remaining-triangle-area', level: 3,
      make(r) {
        const A = 2 * r.int(10, 100), a = r.int(2, A / 2 - 3);
        return {
          q: `ABCD is a parallelogram of area ${A} cm². E is a point on BC. The area of triangle ABE is ${a} cm². Find the area of triangle ECD.`,
          answer: cm2(A / 2 - a),
          distractors: [cm2(A / 2 + a), cm2(A - a), cm2(a), cm2(A / 2)],
          steps: [`Triangle AED and parallelogram ABCD are on the same base AD, between the same parallels: area AED = ${A / 2} cm².`, `Area ABE + area AED + area ECD = ${A}`, `${a} + ${A / 2} + area ECD = ${A}, so area ECD = ${A / 2 - a} cm².`],
        };
      },
    },
    {
      id: 'divided-base-ratio', level: 3,
      make(r) {
        const m = r.int(1, 7), n = r.int(1, 7), k = r.int(2, 20);
        if (m === n) return this.make(r);
        const T = (m + n) * k;
        return {
          q: `D is a point on side BC of triangle ABC such that BD : DC = ${m} : ${n}. The area of triangle ABC is ${T} cm². Find the area of triangle ABD.`,
          answer: cm2(m * k),
          distractors: [cm2(n * k), cm2(T / 2), cm2(m * k + n), cm2(m * T)],
          steps: [`Triangles ABD and ADC have the same height from A.`, `So their areas are in the ratio ${m} : ${n}.`, `Area ABD = ${m}/${m + n} × ${T} = ${m * k} cm².`],
        };
      },
    },
  ],
};
