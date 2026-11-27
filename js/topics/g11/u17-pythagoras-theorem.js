import * as U from '../../lib/util.js';

const T = U.triples;
const svgRt = (a, b, c, la, lb, lc) => {
  const sa = 130, sb = 130 * (b / a > 2 ? 2 : b / a);
  const w = Math.min(160, Math.max(70, 130 * a / Math.max(a, b))), h = Math.min(110, Math.max(50, 130 * b / Math.max(a, b)));
  return `<svg viewBox="0 0 200 150"><polygon points="20,130 ${20 + w},130 20,${130 - h}" fill="none" stroke="currentColor" stroke-width="2"/><rect x="20" y="118" width="12" height="12" fill="none" stroke="currentColor"/><text x="${20 + w / 2 - 8}" y="146" fill="currentColor" font-size="12">${la}</text><text x="2" y="${130 - h / 2}" fill="currentColor" font-size="12">${lb}</text><text x="${20 + w / 2 + 6}" y="${130 - h / 2 - 4}" fill="currentColor" font-size="12">${lc}</text></svg>`;
};

export default {
  id: 'g11-u17', grade: 11, unit: 17, title: "Pythagoras' Theorem",
  blurb: 'Hypotenuse and shorter sides, converse of the theorem, word problems and surds.',
  generators: [
    {
      id: 'find-hypotenuse', level: 1,
      make(r) {
        const [a, b, c] = r.pick(T), k = r.int(1, 3);
        return {
          q: `In a right-angled triangle the two shorter sides are ${a * k} cm and ${b * k} cm. Find the hypotenuse.`,
          answer: `${c * k} cm`,
          distractors: [`${(a + b) * k} cm`, `${(b - a) * k} cm`, `${c * k + 2} cm`],
          figure: svgRt(a, b, c, `${a * k}`, `${b * k}`, '?'),
          steps: [`c² = a² + b²`, `c² = ${(a * k) ** 2} + ${(b * k) ** 2} = ${(c * k) ** 2}`, `c = ${c * k} cm`],
        };
      },
    },
    {
      id: 'find-short-side', level: 1,
      make(r) {
        const [a, b, c] = r.pick(T), k = r.int(1, 3);
        return {
          q: `The hypotenuse of a right-angled triangle is ${c * k} cm and one side is ${a * k} cm. Find the other side.`,
          answer: `${b * k} cm`,
          distractors: [`${(c - a) * k} cm`, `${(c + a) * k} cm`, `${b * k + 1} cm`],
          steps: [`b² = c² − a²`, `b² = ${(c * k) ** 2} − ${(a * k) ** 2} = ${(b * k) ** 2}`, `b = ${b * k} cm`],
        };
      },
    },
    {
      id: 'is-right-angled', level: 2,
      make(r) {
        const [a, b, c] = r.pick(T.slice(0, 8)), yes = r.bool();
        const c2 = yes ? c : c + r.pick([1, 2, -1]);
        return {
          q: `A triangle has sides ${a} cm, ${b} cm and ${c2} cm. Is it right-angled?`,
          answer: yes ? 'Yes' : 'No',
          distractors: yes ? ['No', 'Cannot be decided', 'Only if isosceles'] : ['Yes', 'Cannot be decided', 'Only if isosceles'],
          steps: [`${a}² + ${b}² = ${a * a + b * b}`, `${c2}² = ${c2 * c2}`, yes ? `They are equal, so it is right-angled (converse of Pythagoras).` : `They are not equal, so it is not right-angled.`],
        };
      },
    },
    {
      id: 'rectangle-diagonal', level: 2,
      make(r) {
        const [a, b, c] = r.pick(T), k = r.int(1, 3);
        return {
          q: `A rectangle is ${a * k} cm long and ${b * k} cm wide. Find the length of its diagonal.`,
          answer: `${c * k} cm`,
          distractors: [`${(a + b) * k} cm`, `${a * b * k} cm`, `${c * k - 1} cm`],
          steps: [`Diagonal² = ${(a * k) ** 2} + ${(b * k) ** 2} = ${(c * k) ** 2}`, `Diagonal = ${c * k} cm`],
        };
      },
    },
    {
      id: 'ladder', level: 2,
      make(r) {
        const [a, b, c] = r.pick(T.slice(0, 5)), k = r.int(1, 2);
        return {
          q: `A ladder ${c * k} m long leans against a vertical wall. Its foot is ${a * k} m from the wall. How high up the wall does it reach?`,
          answer: `${b * k} m`,
          distractors: [`${(c - a) * k} m`, `${(c + a) * k} m`, `${c * k} m`],
          steps: [`h² = ${(c * k) ** 2} − ${(a * k) ** 2} = ${(b * k) ** 2}`, `h = ${b * k} m`],
        };
      },
    },
    {
      id: 'surd-hypotenuse', level: 3,
      make(r) {
        const a = r.int(1, 8), b = r.int(1, 8);
        const s = a * a + b * b;
        if (U.isPerfectSquare(s)) return this.make(r);
        return {
          q: `The sides of a right-angled triangle (other than the hypotenuse) are ${a} cm and ${b} cm. Find the hypotenuse, leaving your answer as a surd in simplest form.`,
          answer: `${U.surd(s)} cm`,
          distractors: [`${a + b} cm`, `${U.surd(Math.abs(a * a - b * b) || 2)} cm`, `${U.surd(s + 1)} cm`],
          steps: [`c² = ${a}² + ${b}² = ${s}`, `c = √${s} = ${U.surd(s)} cm`],
        };
      },
    },
    {
      id: 'isosceles-height', level: 3,
      make(r) {
        const [a, b, c] = r.pick(T.slice(0, 5)), k = r.int(1, 3);
        return {
          q: `An isosceles triangle has equal sides of ${c * k} cm and a base of ${2 * a * k} cm. Find its height from the apex to the base.`,
          answer: `${b * k} cm`,
          distractors: [`${a * k} cm`, `${(c - a) * k} cm`, `${(b + a) * k} cm`],
          steps: [`The height bisects the base: half-base = ${a * k} cm`, `h² = ${(c * k) ** 2} − ${(a * k) ** 2} = ${(b * k) ** 2}`, `h = ${b * k} cm`],
        };
      },
    },
    {
      id: 'two-right-triangles', level: 3,
      make(r) {
        const k = r.int(1, 8), sw = r.bool();
        const p = (sw ? 4 : 3) * k, q = (sw ? 3 : 4) * k, s = 12 * k;
        return {
          q: `In the figure, AB = ${p} cm, BC = ${q} cm, ∠ABC = 90°, CD = ${s} cm and ∠ACD = 90°. Find AD.`,
          answer: `${13 * k} cm`,
          distractors: [`${17 * k} cm`, `${p + q + s} cm`, `${12 * k} cm`],
          steps: [`AC² = ${p}² + ${q}² = ${(5 * k) ** 2}, so AC = ${5 * k} cm`, `AD² = AC² + CD² = ${(5 * k) ** 2} + ${s ** 2} = ${(13 * k) ** 2}`, `AD = ${13 * k} cm`],
        };
      },
    },
  ],
};
