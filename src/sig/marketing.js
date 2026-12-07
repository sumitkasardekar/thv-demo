module.exports = {
 look: { motif: 'spark', shape: 'pill', divider: 'wave', v: 1 },
 sig: {
  type: 'calc', kick: 'Ad returns calculator', title: 'What can my ad budget bring in?',
  sub: 'Set your monthly budget, cost per click and conversion rate. See clicks, leads and the sales value they can add up to.',
  points: ['Typical Bengaluru clicks cost ₹12 to ₹40 on Google', 'Landing pages that convert 3% to 8% of visitors', 'Monthly report with real numbers, not vanity likes'],
  inputs: [
   { id: 'budget', label: 'Monthly ad budget', kind: 'range', min: 10000, max: 500000, step: 5000, value: 50000, pre: '₹' },
   { id: 'cpc', label: 'Cost per click', kind: 'range', min: 5, max: 80, step: 1, value: 18, pre: '₹' },
   { id: 'conv', label: 'Conversion rate', kind: 'range', min: 1, max: 15, step: 0.5, value: 4, unit: '%' },
   { id: 'aov', label: 'Average order or deal value', kind: 'range', min: 200, max: 50000, step: 100, value: 2500, pre: '₹' }
  ],
  outputs: [
   { label: 'Clicks a month', expr: 'Math.round(budget / cpc)', fmt: 'num' },
   { label: 'Leads or orders', expr: 'Math.max(1, Math.round(o[0] * conv / 100))', fmt: 'num' },
   { label: 'Cost per lead', expr: 'Math.round(budget / o[1])', fmt: 'inr' },
   { label: 'Revenue a month', expr: 'o[1] * aov', fmt: 'inr', big: true },
   { label: 'Return on ad spend', expr: 'Math.round(o[3] / budget * 10) / 10', fmt: 'dec', unit: 'x' }
  ],
  note: 'Sample tool for this demo website. Real results depend on your offer, website and competition.',
  cta: 'Get a free ads audit'
 }
};
