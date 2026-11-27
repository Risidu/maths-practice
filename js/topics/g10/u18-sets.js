// Grade 10 · Unit 18 · Sets
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const S = (a) => (a.length ? `{${a.join(', ')}}` : '{ }');
const uniq = (a) => [...new Set(a)].sort((x, y) => x - y);
const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const randSet = (r, lo, hi, n) => uniq(r.sample(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i), n));
export default {
  id: 'g10-u18', grade: 10, unit: 18, title: 'Sets',
  blurb: 'Set notation, union, intersection, complement and counting elements of two sets using Venn diagrams.',
  generators: [
    { id: 'list-set-builder', level: 1, make(r) {
        const lo = r.int(0, 20), hi = lo + r.int(8, 22);
        const kind = r.pick(['prime', 'even', 'odd', 'mult3', 'mult5', 'square']);
        const desc = { prime: 'a prime number', even: 'an even number', odd: 'an odd number', mult3: 'a multiple of 3', mult5: 'a multiple of 5', square: 'a perfect square' }[kind];
        const f = { prime: isPrime, even: (n) => n % 2 === 0, odd: (n) => n % 2 === 1, mult3: (n) => n % 3 === 0, mult5: (n) => n % 5 === 0, square: (n) => Number.isInteger(Math.sqrt(n)) }[kind];
        const all = Array.from({ length: hi - lo - 1 }, (_, i) => lo + 1 + i), ans = all.filter(f);
        if (ans.length < 2) return this.make(r);
        const wrongA = all.filter((n) => !f(n)).slice(0, 2), wrongB = ans.slice(1), wrongC = [...ans, f(lo) ? lo : hi + (kind === 'prime' ? 1 : 0)].filter((n) => n !== undefined);
        return { q: `Write A = { x : x is ${desc}, ${lo} < x < ${hi} } by listing its elements.`, answer: S(ans),
          distractors: D(S(ans), [S(uniq([...ans.slice(0, -1), ...wrongA.slice(0, 1)])), S(wrongB), S(uniq([...ans, lo + (kind === 'even' ? 0 : 1)])), S(uniq([...ans, ...wrongA]))]),
          steps: [`Find the numbers between ${lo} and ${hi} (not including ${lo} and ${hi}) that are ${desc}.`, `A = ${S(ans)}`] };
    } },
    { id: 'count-elements-integers', level: 1, make(r) {
        const a = r.int(-5, 8), b = a + r.int(4, 20), incl = r.pick([[true, true], [false, true], [true, false], [false, false]]);
        const lo = a + (incl[0] ? 0 : 1), hi = b - (incl[1] ? 0 : 1), n = hi - lo + 1;
        const sym = (t) => (t ? '≤' : '<');
        return { q: `Set A = { x : x is an integer, ${a < 0 ? '−' + (-a) : a} ${sym(incl[0])} x ${sym(incl[1])} ${b} }. Find n(A), the number of elements in A.`, answer: n,
          distractors: D(String(n), [String(n + 1), String(n - 1), String(b - a), String(n + 2)]),
          steps: [`The smallest integer in A is ${lo} and the largest is ${hi}.`, `n(A) = ${hi} − (${lo}) + 1 = ${n}`] };
    } },
    { id: 'intersection', level: 1, make(r) {
        const a = randSet(r, 1, 20, r.int(4, 7)), b = randSet(r, 1, 20, r.int(4, 7));
        const inter = a.filter((x) => b.includes(x));
        if (!inter.length || inter.length === a.length) return this.make(r);
        const un = uniq([...a, ...b]);
        return { q: `A = ${S(a)} and B = ${S(b)}. Find A ∩ B.`, answer: S(inter),
          distractors: D(S(inter), [S(un), S(uniq([...inter, a.find((x) => !b.includes(x))])), S(a.filter((x) => !b.includes(x))), S(inter.slice(1)), S(uniq([...inter, b.find((x) => !a.includes(x))]))]),
          steps: ['A ∩ B is the set of elements that belong to both A and B.', `A ∩ B = ${S(inter)}`] };
    } },
    { id: 'union', level: 1, make(r) {
        const a = randSet(r, 1, 18, r.int(3, 6)), b = randSet(r, 1, 18, r.int(3, 6));
        const un = uniq([...a, ...b]), inter = a.filter((x) => b.includes(x));
        if (un.length === a.length + b.length || !inter.length) return this.make(r);
        return { q: `A = ${S(a)} and B = ${S(b)}. Find A ∪ B.`, answer: S(un),
          distractors: D(S(un), [S([...a, ...b].sort((x, y) => x - y)), S(inter), S(a), S(un.slice(0, -1)), S(uniq([...un, un[un.length - 1] + 1]))]),
          steps: ['A ∪ B has all the elements that belong to A or B (or both); a repeated element is written once.', `A ∪ B = ${S(un)}`] };
    } },
    { id: 'complement-count', level: 2, make(r) {
        const e = r.int(20, 60), a = r.int(5, e - 4);
        return { q: `In a universal set ε with n(ε) = ${e}, a subset A has n(A) = ${a}. Find n(A′), the number of elements not in A.`, answer: e - a,
          distractors: D(String(e - a), [String(e + a), String(a), String(e - a + 1), String(e - a - 1)]),
          steps: ['A and A′ together make up the whole universal set.', `n(A′) = n(ε) − n(A) = ${e} − ${a} = ${e - a}`] };
    } },
    { id: 'union-formula', level: 2, make(r) {
        const x = r.int(2, 12), y = r.int(2, 12), z = r.int(1, 10), nA = x + y, nB = y + z;
        const mode = r.int(0, 2);
        if (mode === 0) return { q: `n(A) = ${nA}, n(B) = ${nB} and n(A ∩ B) = ${y}. Find n(A ∪ B).`, answer: x + y + z,
          distractors: D(String(x + y + z), [String(nA + nB), String(x + y + z + y), String(x + z), String(nA + nB - y + 1)]),
          steps: ['n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', `= ${nA} + ${nB} − ${y} = ${x + y + z}`] };
        if (mode === 1) return { q: `n(A) = ${nA}, n(A ∩ B) = ${y} and n(A ∪ B) = ${x + y + z}. Find n(B).`, answer: nB,
          distractors: D(String(nB), [String(nB + y), String(z), String(nB - 1), String(x + y + z - nA)]),
          steps: ['n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', `${x + y + z} = ${nA} + n(B) − ${y}`, `n(B) = ${x + y + z} − ${nA} + ${y} = ${nB}`] };
        return { q: `n(A) = ${nA}, n(B) = ${nB} and n(A ∪ B) = ${x + y + z}. Find n(A ∩ B).`, answer: y,
          distractors: D(String(y), [String(y + 1), String(x), String(z), String(nA + nB), String(y + 2)]),
          steps: ['n(A ∩ B) = n(A) + n(B) − n(A ∪ B)', `= ${nA} + ${nB} − ${x + y + z} = ${y}`] };
    } },
    { id: 'two-set-word-problem', level: 2, make(r) {
        const names = [['football', 'cricket'], ['tea', 'coffee'], ['Sinhala', 'English'], ['rice', 'bread'], ['dancing', 'singing']];
        const [p, c] = r.pick(names), both = r.int(3, 12), onlyP = r.int(3, 14), onlyC = r.int(3, 14), none = r.int(1, 8);
        const total = onlyP + onlyC + both + none, nP = onlyP + both, nC = onlyC + both;
        const ask = r.int(0, 3);
        const items = [[`like ${p} only`, onlyP], [`like ${c} only`, onlyC], [`like at least one of the two`, onlyP + onlyC + both], [`like exactly one of the two`, onlyP + onlyC]];
        const [txt, val] = items[ask];
        return { q: `In a group of ${total} students, ${nP} like ${p}, ${nC} like ${c} and ${none} like neither. How many students ${txt}?`, answer: val,
          distractors: D(String(val), [String(val + both), String(val + none), String(nP + nC), String(val - 1), String(val + 1)]),
          steps: [`Students liking at least one = ${total} − ${none} = ${total - none}.`, `Liking both: ${nP} + ${nC} − ${total - none} = ${both}.`, `Only ${p} = ${nP} − ${both} = ${onlyP}; only ${c} = ${nC} − ${both} = ${onlyC}.`, `Number who ${txt} = ${val}.`] };
    } },
    { id: 'venn-region-regions', level: 3, make(r) {
        const only1 = r.int(2, 15), both = r.int(2, 12), only2 = r.int(2, 15), out = r.int(0, 10);
        const total = only1 + both + only2 + out;
        const which = r.int(0, 3);
        const lab = ['A ∩ B′', 'A′ ∩ B', '(A ∪ B)′', 'A ∪ B′'];
        const vals = [only1, only2, out, only1 + both + out];
        return { q: `In a Venn diagram, n(ε) = ${total}, n(A ∩ B) = ${both}, n(A) = ${only1 + both} and n(B) = ${only2 + both}. Find n(${lab[which]}).`, answer: vals[which],
          distractors: D(String(vals[which]), [String(vals[which] + both), String(only1 + only2), String(vals[which] + 1), String(total - vals[which]), String(vals[which] + 2)]),
          steps: [`Only A = ${only1 + both} − ${both} = ${only1}; only B = ${only2 + both} − ${both} = ${only2}.`, `Neither = ${total} − (${only1} + ${both} + ${only2}) = ${out}.`, `n(${lab[which]}) = ${vals[which]}`] };
    } },
  ],
};
