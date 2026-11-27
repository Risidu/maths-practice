// Grade 10 · Unit 10 · Inverse Proportions
const NAMES = ['Nimal', 'Kamala', 'Saman', 'Fathima', 'Ravi', 'Nadeeka'];
const divisors = (n) => { const o = []; for (let i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; };

export default {
  id: 'g10-u10', grade: 10, unit: 10, title: 'Inverse Proportions',
  blurb: 'Quantities that vary inversely: workers and days, speed and time, and the relation xy = k.',
  generators: [
    {
      id: 'workers-days', level: 1,
      make(r, U) {
        const w = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), d = r.pick([6, 8, 10, 12, 15, 20, 24, 30]), total = w * d;
        const w2 = r.pick(divisors(total).filter((x) => x !== w && x <= 40 && x > 1)); const ans = total / w2;
        return { q: `${w} workers can complete a job in ${d} days. How many days will ${w2} workers (working at the same rate) take to complete it?`, answer: ans, distractors: [d * w2 / w, d + (w2 - w), d - (w2 - w) > 0 ? d - (w2 - w) : d + 2], steps: [`More workers means fewer days (inverse proportion), so workers × days is constant.`, `${w} × ${d} = ${total}`, `Days = ${total} ÷ ${w2} = ${ans}`] };
      },
    },
    {
      id: 'hostel-food', level: 1,
      make(r, U) {
        const n = r.pick([8, 10, 12, 15, 20, 24, 30]), d = r.pick([4, 5, 6, 8, 10, 12]), total = n * d;
        const m = r.pick(divisors(total).filter((x) => x !== n && x >= 2 && x <= 60)); const ans = total / m;
        return { q: `A hostel has enough food for ${n} students for ${d} days. For how many days will the same food last ${m} students?`, answer: ans, distractors: [d * m / n, d + (m - n), Math.abs(d - (m - n)) || d + 3], steps: [`Total food = ${n} × ${d} = ${total} student-days.`, `Days = ${total} ÷ ${m} = ${ans}`] };
      },
    },
    {
      id: 'tabulated-inverse', level: 2,
      make(r, U) {
        const k = r.pick([12, 18, 20, 24, 30, 36, 40, 48, 60, 72]); const xs = r.sample(divisors(k).filter((x) => x <= 12), 3).sort((a, b) => a - b);
        const t = (ys) => `x: ${xs.join(', ')}  |  y: ${ys.join(', ')}`;
        const c = r.int(2, 5), c2 = r.int(2, 9), M = Math.max(...xs) * 3 + r.int(1, 5);
        const bad = [xs.map((x) => c * x), xs.map((x) => x + c2), xs.map((x) => M - 2 * x)];
        return { q: `The x-values in a table are ${xs.join(', ')}. In which table of y-values is y inversely proportional to x?`, answer: t(xs.map((x) => k / x)), distractors: bad.map(t), steps: [`For an inverse proportion, x × y is the same for every pair.`, `Correct table: ${xs.map((x) => `${x} × ${k / x}`).join(', ')} are all ${k}.`, `In the other tables the product x × y changes.`] };
      },
    },
    {
      id: 'find-y-given-k', level: 2,
      make(r, U) {
        const k = r.pick([24, 36, 48, 60, 72, 90, 120, 144]); const ds = divisors(k).filter((x) => x >= 2 && x <= 24);
        const a = r.pick(ds); let c = r.pick(ds); if (c === a) c = k / a === a ? a : k / a; if (c === a) return this.make(r, U);
        const b = k / a, ans = k / c;
        return { q: `y is inversely proportional to x. When x = ${a}, y = ${b}. Find y when x = ${c}.`, answer: ans, distractors: [b * c / a, b + (c - a), k * c], steps: [`xy = k, so k = ${a} × ${b} = ${k}.`, `y = ${U.F(k, 'x')} = ${U.F(k, c)} = ${ans}`] };
      },
    },
    {
      id: 'formula-choice', level: 2,
      make(r, U) {
        const a = r.int(2, 9), b = r.int(2, 9), k = a * b; if (a === b) return this.make(r, U);
        return { q: `y varies inversely as x. When x = ${a}, y = ${b}. Which relation connects x and y?`, answer: `y = ${U.F(k, 'x')}`, distractors: [`y = ${U.fr(b, a)}x`, `y = ${U.F(a + b, 'x')}`, `y = ${U.F(a, 'x')}`, `y = ${U.F(b, 'x')}`], steps: [`For inverse variation y = ${U.F('k', 'x')}, so xy = k.`, `k = ${a} × ${b} = ${k}`, `y = ${U.F(k, 'x')}`] };
      },
    },
    {
      id: 'speed-time', level: 2,
      make(r, U) {
        const s1 = r.pick([30, 40, 45, 50, 60, 75, 80]), t1 = r.pick([2, 3, 4, 5, 6, 8]), D = s1 * t1;
        const s2 = r.pick([20, 24, 30, 40, 48, 50, 60, 64, 80, 96, 100].filter((s) => (D % s === 0) && s !== s1)); if (!s2) return this.make(r, U);
        const nm = r.pick(NAMES), ans = D / s2;
        return { q: `${nm} travels between two towns in ${t1} hours at a constant speed of ${s1} km/h. How many hours will the journey take at ${s2} km/h?`, answer: ans, distractors: [t1 * s2 / s1, t1 + (s2 - s1) / 10, D], steps: [`Distance is fixed, so speed × time is constant (inverse proportion).`, `${s1} × ${t1} = ${D} km`, `Time = ${D} ÷ ${s2} = ${ans} hours`] };
      },
    },
    {
      id: 'more-people-join', level: 3,
      make(r, U) {
        const n = r.pick([4, 6, 8, 10, 12]), m = r.pick([2, 4, 6, 8, 12]), g = U.gcd(n, n + m), f = (n / g) * r.int(1, 3), rem = ((n + m) * f) / n, d1 = r.int(2, 6), d = d1 + rem;
        if (d > 60 || !Number.isInteger(rem)) return this.make(r, U);
        return { q: `A camp has food for ${n} people for ${d} days. After ${d1} days, ${m} more people join. For how many more days will the remaining food last?`, answer: f, distractors: [rem, d, f + 1, d - f], steps: [`Food left after ${d1} days = ${n} × (${d} − ${d1}) = ${n * rem} person-days.`, `New number of people = ${n} + ${m} = ${n + m}`, `Days = ${n * rem} ÷ ${n + m} = ${f}`] };
      },
    },
    {
      id: 'speed-time-minutes', level: 3,
      make(r, U) {
        const s1 = r.pick([40, 60, 80]), t1 = r.pick([1.5, 2.5, 3, 4.5]), D = s1 * t1;
        const opts = [30, 40, 45, 48, 50, 60, 72, 80, 90, 100, 120].filter((s) => s !== s1 && Number.isInteger(D * 60 / s)); const s2 = r.pick(opts); const ans = D * 60 / s2;
        return { q: `A bus takes ${U.num(t1)} hours for a journey at an average speed of ${s1} km/h. How many minutes would the same journey take at ${s2} km/h?`, answer: ans, distractors: [t1 * 60 * s2 / s1, D / s2, ans / 60 * 100], steps: [`Distance = ${s1} × ${U.num(t1)} = ${U.num(D)} km`, `Time at ${s2} km/h = ${U.num(D)} ÷ ${s2} hours`, `= ${U.num(D)} × 60 ÷ ${s2} = ${ans} minutes`] };
      },
    },
  ],
};
