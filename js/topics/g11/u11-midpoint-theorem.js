export default {
  id: 'g11-u11', grade: 11, unit: 11, title: 'The Midpoint Theorem',
  blurb: 'Line joining midpoints of two sides of a triangle, and the converse; trapezium midlines.',
  generators: [
    {
      id: 'midline-length', level: 1,
      make(r) {
        const bc = r.int(4, 40) * 2;
        return {
          q: `In triangle ABC, D and E are the midpoints of AB and AC. If BC = ${bc} cm, find DE.`,
          answer: `${bc / 2} cm`,
          distractors: [`${bc * 2} cm`, `${bc} cm`, `${bc / 2 + 2} cm`],
          steps: [`DE joins midpoints of AB and AC`, `By the midpoint theorem DE = ½ BC = ${bc / 2} cm`],
        };
      },
    },
    {
      id: 'base-from-midline', level: 1,
      make(r) {
        const de = r.int(3, 30);
        return {
          q: `In triangle ABC, P and Q are the midpoints of AB and AC. PQ = ${de} cm. Find BC.`,
          answer: `${de * 2} cm`,
          distractors: [`${de / 2} cm`, `${de} cm`, `${de * 3} cm`],
          steps: [`PQ = ½ BC`, `BC = 2 × ${de} = ${de * 2} cm`],
        };
      },
    },
    {
      id: 'parallel-angle', level: 2,
      make(r) {
        const b = r.int(30, 80);
        return {
          q: `D and E are the midpoints of AB and AC in triangle ABC. If ∠ABC = ${b}°, find ∠ADE.`,
          answer: `${b}°`,
          distractors: [`${180 - b}°`, `${b / 2}°`, `${90 - b}°`],
          steps: [`DE ∥ BC (midpoint theorem)`, `∠ADE and ∠ABC are corresponding angles`, `∠ADE = ${b}°`],
        };
      },
    },
    {
      id: 'perimeter-medial', level: 2,
      make(r) {
        const a = r.int(3, 20) * 2, b = r.int(3, 20) * 2, c = r.int(3, 20) * 2;
        if (a + b <= c || a + c <= b || b + c <= a) return this.make(r);
        return {
          q: `In triangle ABC, AB = ${a} cm, BC = ${b} cm and CA = ${c} cm. The midpoints of the three sides are joined to form a smaller triangle. Find its perimeter.`,
          answer: `${(a + b + c) / 2} cm`,
          distractors: [`${a + b + c} cm`, `${(a + b + c) / 4} cm`, `${(a + b + c) * 2} cm`],
          steps: [`Each side of the small triangle is half of a side of ABC`, `Perimeter = ½ × (${a} + ${b} + ${c}) = ${(a + b + c) / 2} cm`],
        };
      },
    },
    {
      id: 'trapezium-midline', level: 2,
      make(r) {
        const a = r.int(3, 20), b = r.int(a + 1, 30);
        if ((a + b) % 2) return this.make(r);
        return {
          q: `In trapezium ABCD, AB ∥ DC, AB = ${a} cm and DC = ${b} cm. P and Q are the midpoints of AD and BC. Find PQ.`,
          answer: `${(a + b) / 2} cm`,
          distractors: [`${b - a} cm`, `${(b - a) / 2} cm`, `${a + b} cm`],
          steps: [`PQ ∥ AB and PQ = ½(AB + DC)`, `= ½(${a} + ${b}) = ${(a + b) / 2} cm`],
        };
      },
    },
    {
      id: 'algebra-midline', level: 3,
      make(r) {
        const k = r.int(2, 8), c = r.int(1, 9);
        const x = r.int(2, 12);
        const bc = 2 * (k * x + c);
        return {
          q: `In triangle ABC, D and E are midpoints of AB and AC. DE = (${k}x + ${c}) cm and BC = ${bc} cm. Find x.`,
          answer: x,
          distractors: [x + 1, x * 2, Math.max(1, x - 1)],
          steps: [`BC = 2 DE`, `${bc} = 2(${k}x + ${c})`, `${k}x + ${c} = ${bc / 2}`, `x = ${x}`],
        };
      },
    },
    {
      id: 'quadrilateral-mid-parallelogram', level: 3,
      make(r) {
        const p = r.int(3, 20), q = r.int(3, 20);
        return {
          q: `The midpoints of the sides of a quadrilateral ABCD are joined in order to form a new quadrilateral. The diagonals of ABCD are AC = ${p * 2} cm and BD = ${q * 2} cm. Find the perimeter of the new quadrilateral.`,
          answer: `${(p + q) * 2} cm`,
          distractors: [`${p + q} cm`, `${(p + q) * 4} cm`, `${p * q} cm`],
          steps: [`Each side of the new figure is half a diagonal (midpoint theorem)`, `Sides are ${p}, ${q}, ${p}, ${q}`, `Perimeter = ${(p + q) * 2} cm`],
        };
      },
    },
    {
      id: 'median-segment', level: 3,
      make(r) {
        const ab = r.int(5, 40) * 2;
        return {
          q: `In triangle ABC, D is the midpoint of AB and DE ∥ BC meets AC at E. If AB = ${ab} cm, find AD and say what point E is.`,
          answer: `AD = ${ab / 2} cm; E is the midpoint of AC`,
          distractors: [`AD = ${ab / 2} cm; E divides AC in ratio 1 : 2`, `AD = ${ab} cm; E is the midpoint of AC`, `AD = ${ab / 3} cm; E is the midpoint of AC`],
          steps: [`D is the midpoint, so AD = ½ AB = ${ab / 2} cm`, `By the converse of the midpoint theorem, a line through the midpoint of one side parallel to the base bisects the other side`],
        };
      },
    },
  ],
};
