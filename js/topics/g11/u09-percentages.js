const wc = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const Rs = (n) => `Rs. ${wc(Math.round(n * 100) / 100 % 1 === 0 ? Math.round(n) : (Math.round(n * 100) / 100).toFixed(2))}`;

export default {
  id: 'g11-u09', grade: 11, unit: 9, title: 'Percentages',
  blurb: 'Discounts, commission, taxes, interest, compound growth and depreciation.',
  generators: [
    {
      id: 'discount-price', level: 1,
      make(r) {
        const mp = r.int(4, 80) * 50, d = r.pick([5, 8, 10, 12, 15, 20, 25, 30]);
        const sp = mp * (100 - d) / 100;
        if (sp % 1 !== 0) return this.make(r);
        return {
          q: `A shirt is marked at ${Rs(mp)}. A discount of ${d}% is given. What is the selling price?`,
          answer: Rs(sp),
          distractors: [Rs(mp * d / 100), Rs(mp * (100 + d) / 100), Rs(mp - d)],
          steps: [`Discount = ${mp} × ${d}/100 = ${mp * d / 100}`, `Selling price = ${mp} − ${mp * d / 100} = ${sp}`],
        };
      },
    },
    {
      id: 'commission', level: 1,
      make(r) {
        const sales = r.int(20, 400) * 1000, c = r.pick([2, 2.5, 3, 4, 5, 6, 8]);
        const com = sales * c / 100;
        return {
          q: `An agent earns ${c}% commission on sales. Find the commission on sales worth ${Rs(sales)}.`,
          answer: Rs(com),
          distractors: [Rs(sales * (100 - c) / 100), Rs(com * 10), Rs(sales / c)],
          steps: [`Commission = ${wc(sales)} × ${c}/100`, `= ${wc(com)}`],
        };
      },
    },
    {
      id: 'vat-total', level: 2,
      make(r) {
        const p = r.int(10, 200) * 100, v = r.pick([8, 12, 15, 18]);
        const tax = p * v / 100;
        return {
          q: `The price of an item is ${Rs(p)} before VAT. VAT of ${v}% is added. What is the total price?`,
          answer: Rs(p + tax),
          distractors: [Rs(tax), Rs(p - tax), Rs(p + tax + v)],
          steps: [`VAT = ${wc(p)} × ${v}/100 = ${wc(tax)}`, `Total = ${wc(p)} + ${wc(tax)} = ${wc(p + tax)}`],
        };
      },
    },
    {
      id: 'simple-interest', level: 2,
      make(r) {
        const P = r.int(5, 100) * 1000, R = r.int(4, 15), T = r.int(1, 6);
        const I = P * R * T / 100;
        return {
          q: `Find the simple interest on ${Rs(P)} for ${T} year${T > 1 ? 's' : ''} at ${R}% per annum.`,
          answer: Rs(I),
          distractors: [Rs(P * R / 100), Rs(I + P), Rs(P * R * T / 1000)],
          steps: [`I = PRT/100`, `I = ${wc(P)} × ${R} × ${T} / 100 = ${wc(I)}`],
        };
      },
    },
    {
      id: 'compound-2yr', level: 2,
      make(r) {
        const P = r.int(2, 40) * 5000, R = r.pick([4, 5, 8, 10, 20]);
        const A = P * (1 + R / 100) ** 2;
        const CI = A - P;
        return {
          q: `Find the compound interest on ${Rs(P)} for 2 years at ${R}% per annum, compounded annually.`,
          answer: Rs(CI),
          distractors: [Rs(P * R * 2 / 100), Rs(A), Rs(P * R / 100)],
          steps: [`A = P(1 + R/100)² = ${wc(P)} × (1 + ${R}/100)²`, `A = ${A.toFixed(2)}`, `Interest = A − P = ${CI.toFixed(2)}`],
        };
      },
    },
    {
      id: 'compound-amount', level: 3,
      make(r) {
        const P = r.int(1, 20) * 10000, R = r.pick([5, 10, 20]), n = r.int(2, 3);
        const A = P * (1 + R / 100) ** n;
        return {
          q: `${Rs(P)} is invested for ${n} years at ${R}% per annum compound interest (annual). Find the final amount.`,
          answer: Rs(A),
          distractors: [Rs(P * (1 + R * n / 100)), Rs(P * (1 + R / 100) ** (n - 1)), Rs(P * (1 + R / 100) ** (n + 1))],
          steps: [`A = P(1 + R/100)ⁿ`, `A = ${wc(P)} × (1 + ${R}/100)^${n}`, `A = ${A.toFixed(2)}`],
        };
      },
    },
    {
      id: 'depreciation', level: 3,
      make(r) {
        const V = r.int(2, 30) * 50000, R = r.pick([5, 10, 20]), n = 2;
        const A = V * (1 - R / 100) ** n;
        return {
          q: `A machine costs ${Rs(V)} and loses ${R}% of its value each year (reducing balance). Find its value after 2 years.`,
          answer: Rs(A),
          distractors: [Rs(V * (1 - R * 2 / 100)), Rs(V * (1 + R / 100) ** 2), Rs(V * (1 - R / 100))],
          steps: [`Value = V(1 − R/100)ⁿ`, `= ${wc(V)} × (1 − ${R}/100)²`, `= ${A.toFixed(2)}`],
        };
      },
    },
    {
      id: 'find-rate-from-profit', level: 3,
      make(r) {
        const cost = r.int(4, 60) * 100, pct = r.pick([5, 10, 12, 15, 20, 25, 30, 40]);
        const sp = cost * (100 + pct) / 100;
        if (sp % 1) return this.make(r);
        return {
          q: `An article bought for ${Rs(cost)} is sold for ${Rs(sp)}. Find the profit percentage.`,
          answer: `${pct}%`,
          distractors: [`${pct + 5}%`, `${Math.max(1, pct - 5)}%`, `${pct * 2}%`],
          steps: [`Profit = ${sp} − ${cost} = ${sp - cost}`, `Profit % = ${sp - cost}/${cost} × 100 = ${pct}%`],
        };
      },
    },
  ],
};
