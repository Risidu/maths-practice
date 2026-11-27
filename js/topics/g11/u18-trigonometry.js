import * as U from '../../lib/util.js';

const rad = (d) => (d * Math.PI) / 180;
const f2 = (x) => U.fixed(x, 2);
const f1 = (x) => U.fixed(x, 1);
const tri = (la, lb, lc, ang) => `<svg viewBox="0 0 200 150"><polygon points="20,130 170,130 170,30" fill="none" stroke="currentColor" stroke-width="2"/><rect x="158" y="118" width="12" height="12" fill="none" stroke="currentColor"/><text x="85" y="146" fill="currentColor" font-size="12">${la}</text><text x="176" y="85" fill="currentColor" font-size="12">${lb}</text><text x="84" y="70" fill="currentColor" font-size="12">${lc}</text><text x="38" y="126" fill="currentColor" font-size="12">${ang}</text></svg>`;

export default {
  id: 'g11-u18', grade: 11, unit: 18, title: 'Trigonometry',
  blurb: 'sin, cos and tan of acute angles, finding sides and angles, elevation and depression.',
  generators: [
    {
      id: 'ratio-from-sides', level: 1,
      make(r) {
        const [a, b, c] = r.pick(U.triples.slice(0, 7)), k = r.int(1, 3);
        const which = r.pick(['sin', 'cos', 'tan']);
        const A = a * k, B = b * k, C = c * k;
        const ans = which === 'sin' ? U.fr(A, C) : which === 'cos' ? U.fr(B, C) : U.fr(A, B);
        const all = [U.fr(A, C), U.fr(B, C), U.fr(A, B), U.fr(B, A), U.fr(C, A)];
        const dis = [...new Set(all.filter((x) => x !== ans))];
        return {
          q: `In triangle ABC, ∠B = 90°, AB = ${B} cm, BC = ${A} cm and AC = ${C} cm. Find ${which} A.`,
          answer: ans,
          distractors: dis.slice(0, 3).length === 3 ? dis.slice(0, 3) : [...dis, '1', '0'].slice(0, 3),
          steps: [`Opposite to A is BC = ${A}; adjacent is AB = ${B}; hypotenuse = ${C}`, which === 'sin' ? `sin A = opposite/hypotenuse = ${A}/${C}` : which === 'cos' ? `cos A = adjacent/hypotenuse = ${B}/${C}` : `tan A = opposite/adjacent = ${A}/${B}`],
        };
      },
    },
    {
      id: 'standard-angles', level: 1,
      make(r) {
        const vals = [['sin 30°', 0.5], ['cos 60°', 0.5], ['tan 45°', 1], ['sin 90°', 1], ['cos 0°', 1], ['sin 0°', 0], ['cos 90°', 0], ['sin 45° × sin 45°', 0.5]];
        const a = r.pick(vals); let b = r.pick(vals);
        if (a === b) b = vals[(vals.indexOf(a) + 3) % vals.length];
        const op = r.pick(['+', '×', '−']);
        const v = op === '+' ? a[1] + b[1] : op === '×' ? a[1] * b[1] : a[1] - b[1];
        return {
          q: `Find the value of ${a[0]} ${op} ${b[0]}.`,
          answer: v,
          steps: [`${a[0]} = ${a[1]} and ${b[0]} = ${b[1]}`, `${a[1]} ${op} ${b[1]} = ${U.num(v)}`],
        };
      },
    },
    {
      id: 'find-side-sin', level: 2,
      make(r) {
        const ang = r.int(20, 70), h = r.int(5, 40);
        const x = h * Math.sin(rad(ang));
        return {
          q: `In a right-angled triangle the hypotenuse is ${h} cm and one acute angle is ${ang}°. Find the side opposite this angle, correct to 2 decimal places.`,
          answer: `${f2(x)} cm`,
          distractors: [`${f2(h * Math.cos(rad(ang)))} cm`, `${f2(h / Math.sin(rad(ang)))} cm`, `${f2(h * Math.tan(rad(ang)))} cm`],
          steps: [`sin ${ang}° = opposite/hypotenuse`, `opposite = ${h} × sin ${ang}°`, `= ${h} × ${Math.sin(rad(ang)).toFixed(4)} = ${f2(x)} cm`],
        };
      },
    },
    {
      id: 'find-side-tan', level: 2,
      make(r) {
        const ang = r.int(20, 65), adj = r.int(5, 40);
        const x = adj * Math.tan(rad(ang));
        return {
          q: `In a right-angled triangle, an acute angle is ${ang}° and the side adjacent to it is ${adj} cm. Find the opposite side, correct to 2 decimal places.`,
          answer: `${f2(x)} cm`,
          distractors: [`${f2(adj / Math.tan(rad(ang)))} cm`, `${f2(adj * Math.sin(rad(ang)))} cm`, `${f2(adj * Math.cos(rad(ang)))} cm`],
          figure: tri(`${adj} cm`, '?', '', `${ang}°`),
          steps: [`tan ${ang}° = opposite/adjacent`, `opposite = ${adj} × tan ${ang}°`, `= ${adj} × ${Math.tan(rad(ang)).toFixed(4)} = ${f2(x)} cm`],
        };
      },
    },
    {
      id: 'find-angle', level: 2,
      make(r) {
        const a = r.int(3, 20), b = r.int(a + 1, 30);
        const ang = (Math.atan(a / b) * 180) / Math.PI;
        const w = r.pick(['tan', 'sin']);
        const ang2 = (Math.asin(a / b) * 180) / Math.PI;
        const ans = w === 'tan' ? ang : ang2;
        return {
          q: w === 'tan' ? `In a right-angled triangle the side opposite angle θ is ${a} cm and the adjacent side is ${b} cm. Find θ correct to 1 decimal place.` : `In a right-angled triangle the side opposite angle θ is ${a} cm and the hypotenuse is ${b} cm. Find θ correct to 1 decimal place.`,
          answer: `${f1(ans)}°`,
          distractors: [`${f1(90 - ans)}°`, `${f1(w === 'tan' ? ang2 : ang)}°`, `${f1((Math.acos(a / b) * 180) / Math.PI)}°`],
          steps: w === 'tan' ? [`tan θ = ${a}/${b} = ${(a / b).toFixed(4)}`, `θ = tan⁻¹(${(a / b).toFixed(4)}) = ${f1(ans)}°`] : [`sin θ = ${a}/${b} = ${(a / b).toFixed(4)}`, `θ = sin⁻¹(${(a / b).toFixed(4)}) = ${f1(ans)}°`],
        };
      },
    },
    {
      id: 'elevation-height', level: 3,
      make(r) {
        const d = r.int(10, 80), ang = r.int(20, 60);
        const h = d * Math.tan(rad(ang));
        return {
          q: `From a point ${d} m from the foot of a vertical tower, the angle of elevation of the top is ${ang}°. Find the height of the tower, correct to 1 decimal place.`,
          answer: `${f1(h)} m`,
          distractors: [`${f1(d / Math.tan(rad(ang)))} m`, `${f1(d * Math.sin(rad(ang)))} m`, `${f1(d * Math.cos(rad(ang)))} m`],
          steps: [`tan ${ang}° = height/${d}`, `height = ${d} × tan ${ang}° = ${d} × ${Math.tan(rad(ang)).toFixed(4)}`, `= ${f1(h)} m`],
        };
      },
    },
    {
      id: 'depression-distance', level: 3,
      make(r) {
        const h = r.int(10, 60), ang = r.int(15, 55);
        const d = h / Math.tan(rad(ang));
        return {
          q: `From the top of a cliff ${h} m high, the angle of depression of a boat is ${ang}°. Find the horizontal distance of the boat from the cliff, correct to 1 decimal place.`,
          answer: `${f1(d)} m`,
          distractors: [`${f1(h * Math.tan(rad(ang)))} m`, `${f1(h / Math.sin(rad(ang)))} m`, `${f1(h * Math.sin(rad(ang)))} m`],
          steps: [`Angle of depression = angle of elevation from the boat = ${ang}°`, `tan ${ang}° = ${h}/d`, `d = ${h} ÷ ${Math.tan(rad(ang)).toFixed(4)} = ${f1(d)} m`],
        };
      },
    },
    {
      id: 'ladder-angle', level: 3,
      make(r) {
        const [a, b, c] = r.pick(U.triples.slice(0, 5)), k = r.int(1, 3);
        const ang = (Math.atan(b / a) * 180) / Math.PI;
        return {
          q: `A ladder ${c * k} m long rests against a wall and its foot is ${a * k} m from the wall. Find the angle the ladder makes with the ground, correct to 1 decimal place.`,
          answer: `${f1(ang)}°`,
          distractors: [`${f1(90 - ang)}°`, `${f1((Math.asin(a / c) * 180) / Math.PI + 5)}°`, `${f1((Math.atan(a / b) * 180) / Math.PI + 2)}°`],
          steps: [`cos θ = adjacent/hypotenuse = ${a * k}/${c * k} = ${(a / c).toFixed(4)}`, `θ = cos⁻¹(${(a / c).toFixed(4)}) = ${f1(ang)}°`],
        };
      },
    },
  ],
};
