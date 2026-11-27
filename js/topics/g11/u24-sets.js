// Grade 11 · Unit 24 · Sets
const L = (arr) => '{' + arr.join(', ') + '}';
const names = ['Nimal', 'Kamala', 'Saman', 'Fathima', 'Ravi'];

export default {
  id: 'g11-u24',
  grade: 11,
  unit: 24,
  title: 'Sets',
  blurb: 'Venn diagrams, set operations, number of elements and subsets, for two and three sets.',
  generators: [
    {
      id: 'union-count', level: 1,
      make(r, U) {
        const a = r.int(8, 40), b = r.int(8, 40), ab = r.int(1, Math.min(a, b) - 1);
        return {
          q: `In a set ξ, n(A) = ${a}, n(B) = ${b} and n(A ∩ B) = ${ab}. Find n(A ∪ B).`,
          answer: a + b - ab,
          distractors: [a + b, a + b + ab, a - ab + b - ab, Math.max(a, b)],
          steps: ['n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', `= ${a} + ${b} − ${ab} = ${a + b - ab}`],
        };
      },
    },
    {
      id: 'intersection-count', level: 1,
      make(r, U) {
        const a = r.int(10, 40), b = r.int(10, 40), ab = r.int(1, Math.min(a, b) - 1);
        const u = a + b - ab;
        return {
          q: `n(A) = ${a}, n(B) = ${b} and n(A ∪ B) = ${u}. Find n(A ∩ B).`,
          answer: ab,
          distractors: [a + b + u, u - a, a + b, u - Math.max(a, b)],
          steps: ['n(A ∩ B) = n(A) + n(B) − n(A ∪ B)', `= ${a} + ${b} − ${u} = ${ab}`],
        };
      },
    },
    {
      id: 'complement-count', level: 1,
      make(r, U) {
        const a = r.int(5, 40), t = a + r.int(3, 40);
        return {
          q: `The universal set ξ has ${t} elements and n(A) = ${a}. Find n(A′), the number of elements not in A.`,
          answer: t - a,
          distractors: [t + a, a, t - a + 1, t - a - 1],
          steps: ["n(A′) = n(ξ) − n(A)", `= ${t} − ${a} = ${t - a}`],
        };
      },
    },
    {
      id: 'only-one-set', level: 2,
      make(r, U) {
        const total = r.int(25, 60);
        const onlyA = r.int(2, 14), onlyB = r.int(2, 14), both = r.int(2, 12), neither = r.int(1, 8);
        const t = onlyA + onlyB + both + neither;
        const sub = r.pick([['cricket', 'volleyball'], ['tea', 'coffee'], ['volleyball', 'netball'], ['rice', 'bread']]);
        const askOnly = r.bool();
        const a = onlyA + both, b = onlyB + both;
        return {
          q: `In a group of ${t} students, ${a} like ${sub[0]}, ${b} like ${sub[1]} and ${both} like both. How many like ${askOnly ? `only ${sub[0]}` : `neither ${sub[0]} nor ${sub[1]}`}?`,
          answer: askOnly ? onlyA : neither,
          distractors: askOnly ? [a, onlyB, a + both, t - a] : [both, t - a, t - b, a + b - both],
          steps: askOnly ? [`Only ${sub[0]} = ${a} − ${both} = ${onlyA}`] : [`Like at least one = ${a} + ${b} − ${both} = ${a + b - both}`, `Neither = ${t} − ${a + b - both} = ${neither}`],
        };
      },
    },
    {
      id: 'subset-count', level: 1,
      make(r, U) {
        const n = r.int(2, 9);
        const proper = r.bool();
        const v = 2 ** n - (proper ? 1 : 0);
        return {
          q: `A set has ${n} elements. How many ${proper ? 'proper subsets' : 'subsets'} does it have?`,
          answer: v,
          distractors: [2 * n, n * n, 2 ** n + (proper ? 0 : -1), 2 ** (n - 1), 2 ** n + 1].filter((d) => d !== v),
          steps: [`Number of subsets = 2ⁿ = 2^${n} = ${2 ** n}`, proper ? `Proper subsets exclude the set itself: ${2 ** n} − 1 = ${v}` : 'Includes the empty set and the set itself.'],
        };
      },
    },
    {
      id: 'list-intersection', level: 2,
      make(r, U) {
        const p = r.pick([2, 3, 4, 5, 6]);
        let q = r.pick([2, 3, 4, 5, 6, 8, 9]);
        if (p === q || p % q === 0 || q % p === 0) return this.make(r, U);
        const n = r.pick([30, 36, 40, 45, 48, 50, 60]);
        const xs = Array.from({ length: n }, (_, i) => i + 1);
        const A = xs.filter((x) => x % p === 0), B = xs.filter((x) => x % q === 0);
        const inter = A.filter((x) => B.includes(x));
        const uni = xs.filter((x) => A.includes(x) || B.includes(x));
        if (inter.length < 2) return this.make(r, U);
        const first = (arr) => (arr.length > 8 ? L(arr.slice(0, 8)).replace('}', ', ...}') : L(arr));
        const aOnly = A.filter((x) => !B.includes(x));
        return {
          q: `ξ = {1, 2, 3, ..., ${n}}. A = {multiples of ${p}} and B = {multiples of ${q}}. Which is the set A ∩ B?`,
          answer: first(inter),
          distractors: [first(uni), first(aOnly), first(B), first(A)],
          steps: [`A = ${first(A)}`, `B = ${first(B)}`, `A ∩ B contains the numbers in both sets: ${first(inter)} (multiples of ${U.lcm(p, q)})`],
        };
      },
    },
    {
      id: 'three-set-union', level: 3,
      make(r, U) {
        const [a1, b1, c1, ab, bc, ac, abc] = Array.from({ length: 7 }, () => r.int(1, 9));
        const A = a1 + ab + ac + abc, B = b1 + ab + bc + abc, C = c1 + bc + ac + abc;
        const AB = ab + abc, BC = bc + abc, AC = ac + abc;
        const u = A + B + C - AB - BC - AC + abc;
        return {
          q: `n(A) = ${A}, n(B) = ${B}, n(C) = ${C}, n(A ∩ B) = ${AB}, n(B ∩ C) = ${BC}, n(A ∩ C) = ${AC} and n(A ∩ B ∩ C) = ${abc}. Find n(A ∪ B ∪ C).`,
          answer: u,
          distractors: [u - abc, u - 2 * abc, A + B + C - AB - BC - AC - abc, A + B + C - AB - BC - AC + 2 * abc, A + B + C],
          steps: ['n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)', `= ${A} + ${B} + ${C} − ${AB} − ${BC} − ${AC} + ${abc}`, `= ${u}`],
        };
      },
    },
    {
      id: 'only-in-A-of-three', level: 3,
      make(r, U) {
        const [a1, b1, c1, ab, bc, ac, abc] = Array.from({ length: 7 }, () => r.int(1, 9));
        const A = a1 + ab + ac + abc, AB = ab + abc, AC = ac + abc;
        return {
          q: `In a Venn diagram of three sets, n(A) = ${A}, n(A ∩ B) = ${AB}, n(A ∩ C) = ${AC} and n(A ∩ B ∩ C) = ${abc}. How many elements are in A only (not in B and not in C)?`,
          answer: a1,
          distractors: [A - AB - AC, A - AB, A - abc, A - AB - AC + 2 * abc],
          steps: ['A only = n(A) − n(A∩B) − n(A∩C) + n(A∩B∩C)', `(the region A∩B∩C was subtracted twice, so add it back once)`, `= ${A} − ${AB} − ${AC} + ${abc} = ${a1}`],
        };
      },
    },
    {
      id: 'class-survey-three', level: 3,
      make(r, U) {
        const who = r.pick(names);
        const [a1, b1, c1, ab, bc, ac, abc] = Array.from({ length: 7 }, () => r.int(1, 8));
        const neither = r.int(1, 6);
        const total = a1 + b1 + c1 + ab + bc + ac + abc + neither;
        const exactlyTwo = ab + bc + ac;
        return {
          q: `A survey of ${total} students about three games (A, B and C) showed: only A ${a1}, only B ${b1}, only C ${c1}, A and B only ${ab}, B and C only ${bc}, A and C only ${ac}, all three ${abc}. How many students play none of the three games?`,
          answer: neither,
          distractors: [neither + abc, neither + exactlyTwo, total - (a1 + b1 + c1), exactlyTwo],
          steps: [`Students playing at least one game = ${a1} + ${b1} + ${c1} + ${ab} + ${bc} + ${ac} + ${abc} = ${total - neither}`, `None = ${total} − ${total - neither} = ${neither}`],
        };
      },
    },
  ],
};
