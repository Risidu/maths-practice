// Grade 11 · Unit 25 · Probability
const colours = ['red', 'blue', 'green', 'white', 'yellow', 'black'];
const fo = (U, list) => list.map(([n, d]) => U.fr(n, d));
const uniq = (arr) => [...new Set(arr)];

export default {
  id: 'g11-u25',
  grade: 11,
  unit: 25,
  title: 'Probability',
  blurb: 'Simple probability, complement, mutually exclusive and independent events, with and without replacement.',
  generators: [
    {
      id: 'simple-bag', level: 1,
      make(r, U) {
        const [c1, c2, c3] = r.sample(colours, 3);
        const a = r.int(2, 9), b = r.int(2, 9), c = r.int(1, 8), n = a + b + c;
        const pick = r.pick([[c1, a], [c2, b], [c3, c]]);
        const ans = U.fr(pick[1], n);
        return {
          q: `A bag contains ${a} ${c1} balls, ${b} ${c2} balls and ${c} ${c3} balls. One ball is taken at random. Find the probability that it is ${pick[0]}.`,
          answer: ans,
          distractors: uniq(fo(U, [[n - pick[1], n], [1, n], [pick[1] + 1, n], [pick[1], n + 1], [pick[1] - 1, n]])).filter((x) => x !== ans),
          steps: [`Total balls = ${a} + ${b} + ${c} = ${n}`, `P(${pick[0]}) = ${U.F(pick[1], n)}${U.gcd(pick[1], n) > 1 ? ` = ${ans}` : ''}`],
        };
      },
    },
    {
      id: 'complement', level: 1,
      make(r, U) {
        const d = r.int(5, 40), n = r.int(1, d - 1);
        const ans = U.fr(d - n, d);
        return {
          q: `The probability that it rains tomorrow is ${U.fr(n, d)}. What is the probability that it does not rain?`,
          answer: ans,
          distractors: uniq(fo(U, [[n, d], [d - n, d + 1], [1, d], [n + 1, d], [d, d - n]])).filter((x) => x !== ans),
          steps: ['P(not A) = 1 − P(A)', `= 1 − ${U.fr(n, d)} = ${ans}`],
        };
      },
    },
    {
      id: 'relative-frequency', level: 1,
      make(r, U) {
        const total = r.pick([20, 40, 50, 60, 80, 100, 120, 150, 200]);
        const k = r.int(3, total - 3);
        const ans = U.fr(k, total);
        return {
          q: `A spinner was spun ${total} times and landed on the shaded region ${k} times. Estimate the probability of landing on the shaded region.`,
          answer: ans,
          distractors: uniq(fo(U, [[total - k, total], [k + 1, total], [1, total], [k, total + k], [k - 1, total]])).filter((x) => x !== ans),
          steps: ['Estimated probability = number of times it happened ÷ number of trials', `= ${U.F(k, total)}${U.gcd(k, total) > 1 ? ` = ${ans}` : ''}`],
        };
      },
    },
    {
      id: 'mutually-exclusive', level: 2,
      make(r, U) {
        const [c1, c2, c3] = r.sample(colours, 3);
        const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9), n = a + b + c;
        const ans = U.fr(a + b, n);
        return {
          q: `A box contains ${a} ${c1}, ${b} ${c2} and ${c} ${c3} marbles. One marble is chosen at random. Find the probability that it is ${c1} or ${c2}.`,
          answer: ans,
          distractors: uniq(fo(U, [[a * b, n * n], [a, n], [a + b, n + 1], [c, n], [(a * b), n]])).filter((x) => x !== ans),
          steps: ['The two events cannot happen together, so add the probabilities.', `P(${c1} or ${c2}) = ${U.F(a, n)} + ${U.F(b, n)} = ${U.F(a + b, n)}${U.gcd(a + b, n) > 1 ? ` = ${ans}` : ''}`],
        };
      },
    },
    {
      id: 'two-dice-sum', level: 2,
      make(r, U) {
        const s = r.int(2, 12);
        let ways = 0;
        for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) ways++;
        const ans = U.fr(ways, 36);
        return {
          q: `Two fair dice are rolled. Find the probability that the sum of the two numbers is ${s}.`,
          answer: ans,
          distractors: uniq(fo(U, [[ways + 1, 36], [ways, 12], [ways - 1 || 2, 36], [1, 36], [ways, 6], [ways + 2, 36]])).filter((x) => x !== ans),
          steps: ['There are 6 × 6 = 36 equally likely outcomes.', `Outcomes with sum ${s}: ${ways}`, `P = ${U.F(ways, 36)}${U.gcd(ways, 36) > 1 ? ` = ${ans}` : ''}`],
        };
      },
    },
    {
      id: 'independent-and', level: 2,
      make(r, U) {
        const d1 = r.int(3, 9), n1 = r.int(1, d1 - 1), d2 = r.int(3, 9), n2 = r.int(1, d2 - 1);
        const ans = U.fr(n1 * n2, d1 * d2);
        return {
          q: `The probability that Nimal wins a game is ${U.fr(n1, d1)} and the probability that Kamala wins a different game is ${U.fr(n2, d2)}. The games are independent. Find the probability that both of them win.`,
          answer: ans,
          distractors: uniq(fo(U, [[n1 * d2 + n2 * d1, d1 * d2], [n1 + n2, d1 + d2], [n1 * n2, d1 + d2], [n1 * d2, d1 * n2 + 1]])).filter((x) => x !== ans),
          steps: ['For independent events, P(both) = P(first) × P(second).', `= ${U.fr(n1, d1)} × ${U.fr(n2, d2)} = ${U.F(n1 * n2, d1 * d2)}${U.gcd(n1 * n2, d1 * d2) > 1 ? ` = ${ans}` : ''}`],
        };
      },
    },
    {
      id: 'without-replacement', level: 3,
      make(r, U) {
        const [c1, c2] = r.sample(colours, 2);
        const a = r.int(2, 8), b = r.int(2, 8), n = a + b;
        const ans = U.fr(a * (a - 1), n * (n - 1));
        return {
          q: `A bag contains ${a} ${c1} and ${b} ${c2} balls. Two balls are taken out one after the other without replacement. Find the probability that both are ${c1}.`,
          answer: ans,
          distractors: uniq(fo(U, [[a * a, n * n], [a * b, n * (n - 1)], [a * (a - 1), n * n], [2 * a * (a - 1), n * (n - 1)], [a, n]])).filter((x) => x !== ans),
          steps: [`P(first is ${c1}) = ${U.F(a, n)}`, `After one ${c1} ball is removed, ${a - 1} ${c1} balls remain out of ${n - 1}: ${U.F(a - 1, n - 1)}`, `P(both) = ${U.F(a, n)} × ${U.F(a - 1, n - 1)} = ${ans}`],
        };
      },
    },
    {
      id: 'with-replacement-one-each', level: 3,
      make(r, U) {
        const [c1, c2] = r.sample(colours, 2);
        const a = r.int(2, 8), b = r.int(2, 8), n = a + b;
        const ans = U.fr(2 * a * b, n * n);
        return {
          q: `A bag contains ${a} ${c1} and ${b} ${c2} balls. A ball is taken, its colour noted and it is put back. Then a second ball is taken. Find the probability that one ball is ${c1} and the other is ${c2} (in either order).`,
          answer: ans,
          distractors: uniq(fo(U, [[a * b, n * n], [2 * a * b, n * (n - 1)], [a * b, n * (n - 1)], [a + b, n * n], [4 * a * b, n * n]])).filter((x) => x !== ans),
          steps: [`${c1} then ${c2}: ${U.F(a, n)} × ${U.F(b, n)} = ${U.F(a * b, n * n)}`, `${c2} then ${c1}: ${U.F(b, n)} × ${U.F(a, n)} = ${U.F(a * b, n * n)}`, `Add: ${U.F(2 * a * b, n * n)}${U.gcd(2 * a * b, n * n) > 1 ? ` = ${ans}` : ''}`],
        };
      },
    },
    {
      id: 'at-least-one', level: 3,
      make(r, U) {
        const m = r.pick([2, 3, 4, 5, 6, 8]), k = r.int(2, 4);
        const what = m === 2 ? ['A fair coin is tossed', 'a head'] : m === 6 ? ['A fair die is rolled', 'a six'] : [`A fair spinner with ${m} equal sectors (one of them shaded) is spun`, 'the shaded sector'];
        const den = m ** k, num = m ** k - (m - 1) ** k;
        const ans = U.fr(num, den);
        return {
          q: `${what[0]} ${k} times. Find the probability of getting ${what[1]} at least once.`,
          answer: ans,
          distractors: uniq(fo(U, [[(m - 1) ** k, den], [k, m * k], [1, den], [num - 1, den], [num + 1, den], [k, m], [1, m]])).filter((x) => x !== ans),
          steps: [`P(not ${what[1]}) on one try = ${U.F(m - 1, m)}`, `P(never) = (${U.F(m - 1, m)})^${k} = ${U.F((m - 1) ** k, den)}`, `P(at least once) = 1 − ${U.F((m - 1) ** k, den)} = ${ans}`],
        };
      },
    },
  ],
};
