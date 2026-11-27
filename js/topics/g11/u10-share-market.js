const wc = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const Rs = (n) => `Rs. ${wc(Number.isInteger(n) ? n : (Math.round(n * 100) / 100).toFixed(2))}`;

export default {
  id: 'g11-u10', grade: 11, unit: 10, title: 'Share Market',
  blurb: 'Share prices, dividends, dividend yield, number of shares and company profit.',
  generators: [
    {
      id: 'share-cost', level: 1,
      make(r) {
        const n = r.int(2, 50) * 100, p = r.int(10, 300);
        return {
          q: `Find the cost of buying ${wc(n)} shares at Rs. ${p} each.`,
          answer: Rs(n * p),
          distractors: [Rs(n + p), Rs(n * p / 10), Rs(n * p * 10)],
          steps: [`Cost = number of shares × price`, `= ${wc(n)} × ${p} = ${wc(n * p)}`],
        };
      },
    },
    {
      id: 'shares-from-money', level: 1,
      make(r) {
        const p = r.int(5, 120), n = r.int(10, 400) * 10;
        return {
          q: `How many shares can be bought for ${Rs(n * p)} if the market price of a share is Rs. ${p}?`,
          answer: `${wc(n)}`,
          distractors: [`${wc(n * 10)}`, `${wc(n / 10)}`, `${wc(n + p)}`],
          steps: [`Number of shares = total money ÷ price`, `= ${wc(n * p)} ÷ ${p} = ${wc(n)}`],
        };
      },
    },
    {
      id: 'dividend-total', level: 2,
      make(r) {
        const n = r.int(5, 100) * 100, d = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]);
        return {
          q: `A company pays a dividend of Rs. ${d} per share. Find the dividend received by a person who owns ${wc(n)} shares.`,
          answer: Rs(n * d),
          distractors: [Rs(n / d), Rs(n + d), Rs(n * d * 10)],
          steps: [`Dividend = ${wc(n)} × ${d}`, `= ${wc(n * d)}`],
        };
      },
    },
    {
      id: 'dividend-yield', level: 2,
      make(r) {
        const p = r.pick([20, 25, 40, 50, 80, 100, 125, 200]), y = r.pick([2, 4, 5, 8, 10, 12.5]);
        const d = p * y / 100;
        if (d % 0.5) return this.make(r);
        return {
          q: `The market price of a share is Rs. ${p} and the annual dividend is Rs. ${d} per share. Find the dividend yield.`,
          answer: `${y}%`,
          distractors: [`${y * 2}%`, `${Math.round((y / 2) * 100) / 100}%`, `${y + 2}%`],
          steps: [`Yield = dividend ÷ market price × 100`, `= ${d}/${p} × 100 = ${y}%`],
        };
      },
    },
    {
      id: 'income-from-investment', level: 2,
      make(r) {
        const p = r.pick([25, 40, 50, 80, 100]), n = r.int(2, 40) * 50, d = r.pick([2, 3, 4, 5, 6]);
        return {
          q: `Nimal invests ${Rs(n * p)} in shares priced at Rs. ${p} each. The company pays Rs. ${d} dividend per share. Find his annual dividend income.`,
          answer: Rs(n * d),
          distractors: [Rs(n * p * d / 100), Rs(n * p + n * d), Rs(n * d / p)],
          steps: [`Number of shares = ${wc(n * p)} ÷ ${p} = ${wc(n)}`, `Dividend = ${wc(n)} × ${d} = ${wc(n * d)}`],
        };
      },
    },
    {
      id: 'dividend-per-share-from-profit', level: 3,
      make(r) {
        const n = r.int(2, 20) * 10000, d = r.pick([1, 2, 3, 4, 5]);
        const total = n * d;
        return {
          q: `A company has ${wc(n)} shares and distributes ${Rs(total)} as dividends. Find the dividend per share.`,
          answer: Rs(d),
          distractors: [Rs(d * 10), Rs(d + 1), Rs(Math.max(1, d - 1) / 2)],
          steps: [`Dividend per share = ${wc(total)} ÷ ${wc(n)}`, `= ${d}`],
        };
      },
    },
    {
      id: 'dividend-income-yield-price', level: 3,
      make(r) {
        const p = r.pick([40, 50, 60, 80, 100]), y = r.pick([5, 10, 15, 20]);
        const d = p * y / 100;
        const income = r.int(2, 30) * 1000;
        const shares = income / d;
        if (shares % 1) return this.make(r);
        return {
          q: `Shares priced at Rs. ${p} each give a dividend yield of ${y}%. A person wants an annual dividend income of ${Rs(income)}. How much must be invested?`,
          answer: Rs(shares * p),
          distractors: [Rs(income * y / 100), Rs(shares * d), Rs(income * p)],
          steps: [`Dividend per share = ${p} × ${y}/100 = ${d}`, `Shares = ${wc(income)} ÷ ${d} = ${wc(shares)}`, `Investment = ${wc(shares)} × ${p} = ${wc(shares * p)}`],
        };
      },
    },
    {
      id: 'gain-on-sale', level: 3,
      make(r) {
        const n = r.int(2, 30) * 100, b = r.int(20, 100), g = r.int(2, 25);
        return {
          q: `${wc(n)} shares were bought at Rs. ${b} each and later sold at Rs. ${b + g} each. Find the total gain (ignore charges).`,
          answer: Rs(n * g),
          distractors: [Rs(n * (b + g)), Rs(g), Rs(n * b)],
          steps: [`Gain per share = ${b + g} − ${b} = ${g}`, `Total gain = ${wc(n)} × ${g} = ${wc(n * g)}`],
        };
      },
    },
  ],
};
