// Grade 10 · Unit 14 · Percentages (rates, customs duty, VAT, income tax, interest)
const D = (ans, ...lists) => [...new Set(lists.flat())].filter((d) => d !== ans).slice(0, 3);
const CUST = [5, 10, 12, 15, 20, 25, 30, 40, 50, 60];
export default {
  id: 'g10-u14', grade: 10, unit: 14, title: 'Percentages',
  blurb: 'Rates, customs duty, VAT, income tax, percentage change and interest.',
  generators: [
    { id: 'rates-quarter', level: 1, make(r, U) {
        const V = r.int(5, 60) * 2000, p = r.int(2, 9), annual = V * p / 100, q = annual / 4;
        return { q: `The assessed annual value of a house is ${U.rs(V)}. Annual rates of ${p}% are charged on it. Find the rates that have to be paid for one quarter.`,
          answer: U.rs(q), distractors: D(U.rs(q), [U.rs(annual), U.rs(annual / 12), U.rs(q * 2), U.rs(annual * 4)]),
          steps: [`Annual rates = ${U.rs(V)} × ${p}/100 = ${U.rs(annual)}`, `A year has 4 quarters.`, `Rates for a quarter = ${U.rs(annual)} ÷ 4 = ${U.rs(q)}`] };
    } },
    { id: 'percent-change', level: 1, make(r, U) {
        const a = r.int(4, 80) * 50, p = r.pick([5, 10, 12, 15, 20, 25, 30, 40]), b = a * (100 + p) / 100;
        return { q: `The price of an article rises from ${U.rs(a)} to ${U.rs(b)}. Find the percentage increase of the price.`,
          answer: `${p}%`, distractors: D(`${p}%`, [`${100 + p}%`, `${p + 5}%`, `${Math.max(1, p - 5)}%`, `${p * 2}%`]),
          steps: [`Increase = ${U.rs(b)} − ${U.rs(a)} = ${U.rs(b - a)}`, `Percentage increase = (${U.num(b - a)} ÷ ${U.num(a)}) × 100%`, `= ${p}%`] };
    } },
    { id: 'rates-percent', level: 2, make(r, U) {
        const V = r.int(5, 40) * 2000, p = r.int(2, 10), Q = V * p / 400;
        return { q: `A shop has an assessed annual value of ${U.rs(V)}. The quarterly rates payable are ${U.rs(Q)}. Find the percentage of the assessed annual value charged as rates.`,
          answer: `${p}%`, distractors: D(`${p}%`, [`${p * 4}%`, `${p / 4}%`, `${p + 1}%`, `${p + 2}%`]),
          steps: [`Rates for the year = ${U.rs(Q)} × 4 = ${U.rs(Q * 4)}`, `Percentage = (${U.num(Q * 4)} ÷ ${U.num(V)}) × 100%`, `= ${p}%`] };
    } },
    { id: 'customs-total', level: 1, make(r, U) {
        const V = r.int(2, 60) * 10000, p = r.pick(CUST), duty = V * p / 100, tot = V + duty;
        return { q: `Customs duty of ${p}% has to be paid when an item worth ${U.rs(V)} is imported. Find the total cost of the item with the duty included.`,
          answer: U.rs(tot), distractors: D(U.rs(tot), [U.rs(duty), U.rs(V - duty), U.rs(V + p), U.rs(tot + V / 10)]),
          steps: [`Customs duty = ${U.rs(V)} × ${p}/100 = ${U.rs(duty)}`, `Total cost = ${U.rs(V)} + ${U.rs(duty)} = ${U.rs(tot)}`] };
    } },
    { id: 'customs-reverse', level: 2, make(r, U) {
        const V = r.int(10, 200) * 1000, p = r.pick(CUST), X = V * (100 + p) / 100;
        return { q: `The value of a machine with ${p}% customs duty added to it is ${U.rs(X)}. Find the value of the machine without the duty.`,
          answer: U.rs(V), distractors: D(U.rs(V), [U.rs(U.round(X * (100 - p) / 100, 2)), U.rs(U.round(X - p, 2)), U.rs(U.round(X / 2, 2)), U.rs(X - V)]),
          steps: [`Value without duty is 100%; with duty it is ${100 + p}%.`, `${100 + p}% → ${U.rs(X)}`, `100% → ${U.rs(X)} ÷ ${100 + p} × 100 = ${U.rs(V)}`] };
    } },
    { id: 'vat', level: 2, make(r, U) {
        const p = r.pick([8, 11, 12, 15, 18]), E = r.int(10, 200) * 100, vat = E * p / 100, I = E + vat;
        if (r.bool()) {
          return { q: `VAT of ${p}% is added to the price of an article. If its price without VAT is ${U.rs(E)}, find the price with VAT.`,
            answer: U.rs(I), distractors: D(U.rs(I), [U.rs(vat), U.rs(E - vat), U.rs(E + p), U.rs(I + vat)]),
            steps: [`VAT = ${U.rs(E)} × ${p}/100 = ${U.rs(vat)}`, `Price with VAT = ${U.rs(E)} + ${U.rs(vat)} = ${U.rs(I)}`] };
        }
        return { q: `The price of a mobile phone including VAT of ${p}% is ${U.rs(I)}. Find the amount of VAT included in the price.`,
          answer: U.rs(vat), distractors: D(U.rs(vat), [U.rs(U.round(I * p / 100, 2)), U.rs(E), U.rs(U.round(I / p, 2)), U.rs(U.round(vat * 2, 2))]),
          steps: [`Price without VAT = ${U.rs(I)} × 100 ÷ ${100 + p} = ${U.rs(E)}`, `VAT = ${U.rs(I)} − ${U.rs(E)} = ${U.rs(vat)}`] };
    } },
    { id: 'simple-interest', level: 2, make(r, U) {
        const P = r.int(5, 100) * 1000, p = r.int(2, 12), t = r.int(2, 5), I = P * p * t / 100;
        return { q: `Rs. ${U.withCommas(P)} is deposited in a bank at a simple interest rate of ${p}% per annum. Find the interest earned in ${t} years.`,
          answer: U.rs(I), distractors: D(U.rs(I), [U.rs(P * p / 100), U.rs(P + I), U.rs(I * 2), U.rs(P * p * t / 1000)]),
          steps: [`Interest for one year = ${U.rs(P)} × ${p}/100 = ${U.rs(P * p / 100)}`, `Interest for ${t} years = ${U.rs(P * p / 100)} × ${t} = ${U.rs(I)}`] };
    } },
    { id: 'income-tax', level: 3, make(r, U) {
        const F = r.pick([500000, 600000, 750000]), w = 500000, p1 = r.pick([4, 5, 6]), p2 = p1 + r.pick([2, 3, 4]), p3 = p2 + 4;
        const x = r.int(1, 4) * 100000, inc = F + w + x, t1 = w * p1 / 100, t2 = x * p2 / 100, tax = t1 + t2;
        return { q: `The annual income tax rates are:\nFirst ${U.rs(F)}: tax free\nNext ${U.rs(w)}: ${p1}%\nNext ${U.rs(w)}: ${p2}%\nBalance: ${p3}%\nFind the annual income tax payable by a person whose annual income is ${U.rs(inc)}.`,
          answer: U.rs(tax), distractors: D(U.rs(tax), [U.rs(inc * p2 / 100), U.rs((inc - F) * p2 / 100), U.rs(t1), U.rs(t1 + x * p3 / 100), U.rs(tax + t1)]),
          steps: [`Tax-free part: first ${U.rs(F)}`, `Next ${U.rs(w)} at ${p1}% = ${U.rs(t1)}`, `Remaining ${U.rs(x)} at ${p2}% = ${U.rs(t2)}`, `Total tax = ${U.rs(t1)} + ${U.rs(t2)} = ${U.rs(tax)}`] };
    } },
    { id: 'compound-interest', level: 3, make(r, U) {
        const P = r.int(1, 20) * 10000, p = r.pick([5, 8, 10, 20]), a1 = P * (100 + p) / 100, a2 = P * (100 + p) * (100 + p) / 10000;
        const simple = P + P * p * 2 / 100;
        return { q: `Rs. ${U.withCommas(P)} is invested for 2 years at an annual compound interest rate of ${p}%. Find the total amount at the end of 2 years.`,
          answer: U.rs(a2), distractors: D(U.rs(a2), [U.rs(simple), U.rs(a1), U.rs(a2 - P), U.rs(a1 + P * p / 50)]),
          steps: [`After year 1: ${U.rs(P)} × ${100 + p}/100 = ${U.rs(a1)}`, `After year 2: ${U.rs(a1)} × ${100 + p}/100 = ${U.rs(a2)}`, `Amount = ${U.rs(a2)}`] };
    } },
  ],
};
