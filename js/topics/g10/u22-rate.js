// Grade 10 · Unit 22 · Rate
export default {
  id: 'g10-u22', grade: 10, unit: 22, title: 'Rate',
  blurb: 'Speed, distance and time, converting kmh⁻¹ and ms⁻¹, and trains passing posts and bridges.',
  generators: [
    { id: 'speed', level: 1, make(r, U) {
        const v = r.int(4, 25) * 5, t = r.int(2, 6), d = v * t;
        return { q: `A bus travels ${d} km in ${t} hours at a uniform speed. Find its speed in kmh⁻¹.`, answer: v,
          steps: ['Speed = Distance ÷ Time', `= ${d} ÷ ${t} = ${v} kmh⁻¹`] };
    } },
    { id: 'distance', level: 1, make(r, U) {
        const v = r.int(2, 15), t = r.int(10, 90);
        return { q: `A bird flies at a uniform speed of ${v} ms⁻¹. How far does it fly in ${t} seconds? (in metres)`, answer: v * t,
          steps: ['Distance = Speed × Time', `= ${v} × ${t} = ${v * t} m`] };
    } },
    { id: 'time', level: 1, make(r, U) {
        const v = r.pick([30, 40, 45, 50, 60, 75, 80]), t = r.int(2, 6), d = v * t;
        return { q: `How many hours does a car take to travel ${d} km at a uniform speed of ${v} kmh⁻¹?`, answer: t,
          steps: ['Time = Distance ÷ Speed', `= ${d} ÷ ${v} = ${t} hours`] };
    } },
    { id: 'kmh-to-ms', level: 2, make(r, U) {
        const ms = r.int(2, 30), kmh = ms * 18 / 5;
        if (!Number.isInteger(kmh) && !Number.isInteger(kmh * 10)) return this.make(r, U);
        return { q: `Express ${U.num(kmh)} kmh⁻¹ in ms⁻¹.`, answer: ms,
          steps: [`${U.num(kmh)} km = ${U.num(kmh)} × 1000 m, 1 hour = 3600 s`, `Speed = ${U.num(kmh * 1000)} ÷ 3600 = ${ms} ms⁻¹`, 'Shortcut: multiply kmh⁻¹ by 5/18.'] };
    } },
    { id: 'ms-to-kmh', level: 2, make(r, U) {
        const ms = r.int(2, 40), kmh = ms * 18 / 5;
        return { q: `A cyclist moves at ${ms} ms⁻¹. Find the speed in kmh⁻¹.`, answer: U.num(kmh),
          distractors: [U.num(ms * 5 / 18), U.num(ms * 3.6 + 10), U.num(ms * 6)],
          steps: [`In 1 hour (3600 s) the cyclist travels ${ms} × 3600 = ${ms * 3600} m`, `= ${U.num(ms * 3.6)} km`, `Speed = ${U.num(kmh)} kmh⁻¹`] };
    } },
    { id: 'train-signpost', level: 2, make(r, U) {
        const kmh = r.pick([36, 54, 72, 90, 108]), ms = kmh * 5 / 18, t = r.int(3, 10), L = ms * t;
        return { q: `A train travelling at a uniform speed of ${kmh} kmh⁻¹ takes ${t} seconds to pass a signpost. Find the length of the train in metres.`, answer: L,
          steps: [`Speed = ${kmh} × 5/18 = ${ms} ms⁻¹`, 'Distance = Speed × Time', `= ${ms} × ${t} = ${L} m`] };
    } },
    { id: 'train-bridge', level: 3, make(r, U) {
        const kmh = r.pick([36, 54, 72, 90]), ms = kmh * 5 / 18, t = r.int(8, 30), total = ms * t, L = r.int(4, 15) * 10;
        const B = total - L; if (B <= 0) return this.make(r, U);
        return { q: `A train ${L} m long travels at ${kmh} kmh⁻¹ and takes ${t} seconds to completely cross a bridge. Find the length of the bridge in metres.`, answer: B,
          steps: [`Speed = ${ms} ms⁻¹`, `Distance travelled in ${t} s = ${ms} × ${t} = ${total} m`, 'Distance = length of train + length of bridge', `Bridge = ${total} − ${L} = ${B} m`] };
    } },
    { id: 'meeting-vehicles', level: 3, make(r, U) {
        const v1 = r.int(4, 14) * 5, v2 = r.int(4, 14) * 5, t = r.int(2, 5), d = (v1 + v2) * t;
        return { q: `Two towns are ${d} km apart. A bus leaves one town at ${v1} kmh⁻¹ and a van leaves the other at the same time at ${v2} kmh⁻¹, travelling towards each other. After how many hours do they meet?`, answer: t,
          steps: ['They approach each other at a combined speed.', `Combined speed = ${v1} + ${v2} = ${v1 + v2} kmh⁻¹`, `Time = ${d} ÷ ${v1 + v2} = ${t} hours`] };
    } },
    { id: 'average-speed', level: 3, make(r, U) {
        const v1 = r.pick([30, 40, 60, 80]), v2 = r.pick([20, 50, 70, 90]), t1 = r.int(1, 4), t2 = r.int(1, 4);
        const d1 = v1 * t1, d2 = v2 * t2, avg = (d1 + d2) / (t1 + t2);
        return { q: `A journey has two parts: ${t1} hour(s) at ${v1} kmh⁻¹, then ${t2} hour(s) at ${v2} kmh⁻¹. Find the average speed for the whole journey in kmh⁻¹ (to 1 decimal place if needed).`, answer: U.num(U.round(avg, 1)),
          distractors: [...new Set([U.num(U.round(avg, 1) + 5), U.num(U.round(avg, 1) - 4), U.num(U.round(avg, 1) + 2.5), U.num(U.round(avg, 1) - 7), U.num(U.round(avg + 10, 1))])].filter((d) => d !== U.num(U.round(avg, 1))).slice(0, 3),
          steps: [`Total distance = ${d1} + ${d2} = ${d1 + d2} km`, `Total time = ${t1} + ${t2} = ${t1 + t2} h`, `Average speed = ${d1 + d2} ÷ ${t1 + t2} = ${U.num(U.round(avg, 1))} kmh⁻¹`] };
    } },
  ],
};
