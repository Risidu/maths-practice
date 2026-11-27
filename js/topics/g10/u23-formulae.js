// Grade 10 · Unit 23 · Formulae
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const LET = ['a', 'b', 'c', 'd', 'h', 'k', 'm', 'n', 'p', 'q', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
export default {
  id: 'g10-u23', grade: 10, unit: 23, title: 'Formulae',
  blurb: 'Substituting into formulae and changing the subject of a formula.',
  generators: [
    { id: 'subst-perimeter', level: 1, make(r, U) {
        const l = r.int(5, 40), b = r.int(2, 30);
        return { q: `The perimeter of a rectangle is P = 2(l + b). Find P when l = ${l} and b = ${b}.`, answer: 2 * (l + b),
          steps: [`P = 2(${l} + ${b})`, `= 2 × ${l + b} = ${2 * (l + b)}`] };
    } },
    { id: 'subst-motion', level: 1, make(r, U) {
        const u = r.int(1, 15), a = r.int(2, 9), t = r.int(2, 10);
        return { q: `Using v = u + at, find v when u = ${u}, a = ${a} and t = ${t}.`, answer: u + a * t,
          steps: [`v = ${u} + ${a} × ${t}`, `= ${u} + ${a * t} = ${u + a * t}`] };
    } },
    { id: 'subst-temp', level: 2, make(r, U) {
        const c = r.int(-4, 20) * 5, f = 9 * c / 5 + 32;
        return { q: `The formula F = ${U.F(9, 5)}C + 32 converts degrees Celsius (C) to Fahrenheit (F). Find F when C = ${U.num(c)}.`, answer: f,
          steps: [`F = ${U.F(9, 5)} × ${U.num(c)} + 32`, `= ${U.num(9 * c / 5)} + 32 = ${U.num(f)}`] };
    } },
    { id: 'subst-square', level: 2, make(r, U) {
        const u = r.int(1, 12), t = r.int(1, 8) * 2, a = r.int(1, 6) * 2, s = u * t + a * t * t / 2;
        return { q: `Using s = ut + ${U.F(1, 2)}at², find s when u = ${u}, t = ${t} and a = ${a}.`, answer: s,
          steps: [`s = ${u} × ${t} + ${U.F(1, 2)} × ${a} × ${t}²`, `= ${u * t} + ${U.F(1, 2)} × ${a} × ${t * t}`, `= ${u * t} + ${a * t * t / 2} = ${s}`] };
    } },
    { id: 'subject-linear', level: 2, make(r, U) {
        const [P, Q, R, S] = r.sample(LET, 4);
        const ans = `${R} = ${U.F(`${P} − ${Q}`, S)}`;
        return { q: `Make ${R} the subject of the formula ${P} = ${Q} + ${R}${S}.`, answer: ans,
          distractors: [`${R} = ${P} − ${U.F(Q, S)}`, `${R} = ${U.F(`${P} + ${Q}`, S)}`, `${R} = ${U.F(S, `${P} − ${Q}`)}`],
          steps: [`${P} = ${Q} + ${R}${S}`, `${P} − ${Q} = ${R}${S}   (subtract ${Q} from both sides)`, `${U.F(`${P} − ${Q}`, S)} = ${R}   (divide both sides by ${S})`] };
    } },
    { id: 'subject-ymxc', level: 2, make(r, U) {
        const [P, Q, R, S] = r.sample(LET, 4);
        const forms = [
          { f: `${P} = ${Q}${R} + ${S}`, s: R, ans: `${R} = ${U.F(`${P} − ${S}`, Q)}`, d: [`${R} = ${P} − ${U.F(S, Q)}`, `${R} = ${U.F(`${P} + ${S}`, Q)}`, `${R} = ${U.F(Q, `${P} − ${S}`)}`], st: [`${P} − ${S} = ${Q}${R}`, `${R} = ${U.F(`${P} − ${S}`, Q)}`] },
          { f: `${P} = 2(${Q} + ${R})`, s: Q, ans: `${Q} = ${U.F(P, 2)} − ${R}`, d: [`${Q} = ${U.F(P, 2)} + ${R}`, `${Q} = 2${P} − ${R}`, `${Q} = ${U.F(`${P} − ${R}`, 2)}`], st: [`${U.F(P, 2)} = ${Q} + ${R}`, `${Q} = ${U.F(P, 2)} − ${R}`] },
          { f: `${P} = ${U.F(1, 2)}${Q}${R}`, s: R, ans: `${R} = ${U.F(`2${P}`, Q)}`, d: [`${R} = ${U.F(P, `2${Q}`)}`, `${R} = ${U.F(`2${Q}`, P)}`, `${R} = 2${P}${Q}`], st: [`2${P} = ${Q}${R}`, `${R} = ${U.F(`2${P}`, Q)}`] },
        ];
        const o = r.pick(forms);
        return { q: `Make ${o.s} the subject of the formula ${o.f}.`, answer: o.ans, distractors: o.d, steps: o.st };
    } },
    { id: 'subject-square', level: 3, make(r, U) {
        const [P, Q, R, S] = r.sample(LET, 4);
        return { q: `Make ${S} the subject of the formula ${P}² = ${Q}² + 2${R}${S}.`, answer: `${S} = ${U.F(`${P}² − ${Q}²`, `2${R}`)}`,
          distractors: [`${S} = ${U.F(`${P} − ${Q}`, `2${R}`)}`, `${S} = ${U.F(`${P}² + ${Q}²`, `2${R}`)}`, `${S} = ${U.F(`2${R}`, `${P}² − ${Q}²`)}`],
          steps: [`${P}² − ${Q}² = 2${R}${S}   (subtract ${Q}²)`, `${S} = ${U.F(`${P}² − ${Q}²`, `2${R}`)}   (divide by 2${R})`] };
    } },
    { id: 'subject-sqrt', level: 3, make(r, U) {
        const [P, Q, R, S] = r.sample(LET, 4);
        const forms = [
          { f: `${P} = √(2${Q}${R})`, s: R, ans: `${R} = ${U.F(`${P}²`, `2${Q}`)}`, d: [`${R} = ${U.F(P, `2${Q}`)}`, `${R} = ${U.F(`2${Q}`, `${P}²`)}`, `${R} = ${P}² − 2${Q}`], st: [`Square both sides: ${P}² = 2${Q}${R}`, `${R} = ${U.F(`${P}²`, `2${Q}`)}`] },
          { f: `${P} = π${S}²`, s: S, ans: `${S} = √${U.F(P, 'π')}`, d: [`${S} = ${U.F(P, 'π')}`, `${S} = ${U.F(`√${P}`, 'π')}`, `${S} = √(${P}π)`], st: [`${S}² = ${U.F(P, 'π')}`, `${S} = √${U.F(P, 'π')}`] },
        ];
        const o = r.pick(forms);
        return { q: `Make ${o.s} the subject of the formula ${o.f}.`, answer: o.ans, distractors: o.d, steps: o.st };
    } },
    { id: 'find-after-change', level: 3, make(r, U) {
        const u = r.int(2, 12), a = r.int(2, 8), t = r.int(2, 9), v = u + a * t;
        return { q: `In v = u + at, v = ${v}, u = ${u} and t = ${t}. Find the value of a.`, answer: a,
          steps: [`a = ${U.F('v − u', 't')}`, `= ${U.F(`${v} − ${u}`, t)} = ${U.F(v - u, t)} = ${a}`] };
    } },
  ],
};
