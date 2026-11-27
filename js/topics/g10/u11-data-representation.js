// Grade 10 · Unit 11 · Data Representation (pie charts: drawing and reading)
const TOTALS = [12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90]; // all divide 360
const SPORTS = ['Cricket', 'Volleyball', 'Football', 'Netball', 'Elle', 'Swimming', 'Badminton', 'Athletics'];

function pie(angles, labels) {
  const cx = 60, cy = 60, R = 50; let a0 = -90; let s = '';
  angles.forEach((a, i) => {
    const a1 = a0 + a, rad = (d) => (d * Math.PI) / 180;
    const x0 = cx + R * Math.cos(rad(a0)), y0 = cy + R * Math.sin(rad(a0));
    const x1 = cx + R * Math.cos(rad(a1)), y1 = cy + R * Math.sin(rad(a1));
    s += `<path d="M${cx} ${cy}L${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 ${a > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    const m = rad((a0 + a1) / 2);
    s += `<text x="${(cx + 0.62 * R * Math.cos(m)).toFixed(1)}" y="${(cy + 0.62 * R * Math.sin(m) + 4).toFixed(1)}" font-size="11" text-anchor="middle" fill="currentColor">${labels[i]}</text>`;
    a0 = a1;
  });
  return `<svg viewBox="0 0 120 120" role="img">${s}</svg>`;
}
const partition = (r, N, k) => { // k positive counts summing to N
  const cuts = r.sample(Array.from({ length: N - 1 }, (_, i) => i + 1), k - 1).sort((a, b) => a - b);
  const out = []; let prev = 0; for (const c of [...cuts, N]) { out.push(c - prev); prev = c; } return out;
};

export default {
  id: 'g10-u11', grade: 10, unit: 11, title: 'Data Representation',
  blurb: 'Drawing and reading pie charts: sector angles, percentages and quantities.',
  generators: [
    {
      id: 'sector-angle', level: 1,
      make(r) {
        const N = r.pick(TOTALS), names = r.sample(SPORTS, 4), cnt = partition(r, N, 4), i = r.int(0, 3);
        const ans = cnt[i] * 360 / N, u = 360 / N;
        return {
          q: `The favourite sports of ${N} students are: ${names.map((n, j) => `${n} ${cnt[j]}`).join(', ')}.\nA pie chart is drawn for this data. Find the angle of the sector for ${names[i]}.`,
          answer: ans,
          distractors: [ans + u, ans - u > 0 ? ans - u : ans + 2 * u, 360 - ans, Math.round(cnt[i] * 100 / N)],
          steps: [`Total = ${N}`, `Angle = ${cnt[i]}/${N} × 360° = ${cnt[i]} × ${u}°`, `= ${ans}°`],
        };
      },
    },
    {
      id: 'percent-to-angle', level: 1,
      make(r) {
        const k = r.int(1, 19), p = 5 * k, ans = 18 * k;
        return {
          q: `In a pie chart, a sector represents ${p}% of the data. What is the angle of the sector?`,
          answer: `${ans}°`,
          distractors: [`${3 * p}°`, `${4 * p}°`, `${360 - ans}°`, `${ans + 18}°`],
          steps: [`The whole circle (360°) is 100%.`, `Angle = ${p}/100 × 360°`, `= ${ans}°`],
        };
      },
    },
    {
      id: 'angle-to-count', level: 2,
      make(r) {
        const N = r.pick(TOTALS), c = r.int(2, N - 1), th = c * 360 / N;
        return {
          q: `A pie chart shows how ${N} students travel to school. The sector for "bus" has an angle of ${th}°. How many students travel by bus?`,
          answer: c,
          distractors: [c + 1, c - 1, N - c, Math.round(th / 10)],
          steps: [`Number = ${th}/360 × ${N}`, `= ${c}`],
        };
      },
    },
    {
      id: 'missing-angle', level: 2,
      make(r) {
        const a = 5 * r.int(6, 20), b = 5 * r.int(6, 20), c = 5 * r.int(4, 15), d = 360 - a - b - c;
        if (d < 30) return this.make(r);
        return {
          q: `A pie chart has four sectors. The angles of three sectors are ${a}°, ${b}° and ${c}°. Find the angle of the fourth sector.`,
          figure: pie([a, b, c, d], [`${a}°`, `${b}°`, `${c}°`, '?']),
          answer: `${d}°`,
          distractors: [`${a + b + c}°`, `${d + 10}°`, `${Math.abs(180 - a - b - c) || d + 20}°`, `${d - 10}°`],
          steps: [`Angles in a pie chart add up to 360°.`, `${a} + ${b} + ${c} = ${a + b + c}`, `Fourth angle = 360° − ${a + b + c}° = ${d}°`],
        };
      },
    },
    {
      id: 'total-from-sector', level: 2,
      make(r) {
        const N = r.pick(TOTALS), c = r.int(2, N - 1), th = c * 360 / N;
        return {
          q: `In a pie chart, the sector for rice farmers has an angle of ${th}° and represents ${c} people. How many people does the whole pie chart represent?`,
          answer: N,
          distractors: [N + 5, N - c, c * 10, N * 2],
          steps: [`${c} people ↔ ${th}°`, `Total = ${c} × 360 ÷ ${th}`, `= ${N}`],
        };
      },
    },
    {
      id: 'angle-to-percent', level: 2,
      make(r) {
        const k = r.int(1, 19), th = 18 * k, p = 5 * k;
        return {
          q: `A sector of a pie chart has an angle of ${th}°. What percentage of the data does it represent?`,
          answer: `${p}%`,
          distractors: [`${th / 3}%`, `${th / 4}%`, `${100 - p}%`, `${p + 10}%`],
          steps: [`Percentage = ${th}/360 × 100`, `= ${p}%`],
        };
      },
    },
    {
      id: 'angle-list', level: 3,
      make(r) {
        const N = r.pick(TOTALS), names = r.sample(SPORTS, 4), cnt = partition(r, N, 4);
        if (new Set(cnt).size < 4) return this.make(r);
        const u = 360 / N, ang = cnt.map((c) => c * u), fmt = (l) => l.map((v) => `${v}°`).join(', ');
        return {
          q: `${N} students were asked for their favourite sport: ${names.map((n, j) => `${n} ${cnt[j]}`).join(', ')}.\nWhich list gives the sector angles for these sports in order, for a pie chart?`,
          answer: fmt(ang),
          distractors: [fmt([ang[1], ang[2], ang[3], ang[0]]), fmt([ang[1], ang[0], ang[2], ang[3]]), fmt([ang[0] - 10, ang[1], ang[2], ang[3] + 10]), fmt(cnt.map((c) => Math.round(c * 100 / N)))],
          steps: [`Angle = count/${N} × 360° = count × ${u}°`, ...names.map((n, j) => `${n}: ${cnt[j]} × ${u} = ${ang[j]}°`)],
        };
      },
    },
    {
      id: 'difference-two-sectors', level: 3,
      make(r) {
        const N = r.pick(TOTALS), c1 = r.int(3, N - 3), c2 = r.int(1, c1 - 1);
        if (c1 + c2 >= N) return this.make(r);
        const u = 360 / N;
        return {
          q: `In a pie chart for ${N} students, the sector for cricket has an angle of ${c1 * u}° and the sector for football has an angle of ${c2 * u}°. How many more students like cricket than football?`,
          answer: c1 - c2,
          distractors: [c1 + c2, c1, (c1 - c2) * u, c1 - c2 + 1],
          steps: [`Cricket: ${c1 * u}/360 × ${N} = ${c1}`, `Football: ${c2 * u}/360 × ${N} = ${c2}`, `Difference = ${c1} − ${c2} = ${c1 - c2}`],
        };
      },
    },
  ],
};
