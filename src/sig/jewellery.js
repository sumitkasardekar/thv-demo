module.exports = {
 look: { motif: 'spark', shape: 'sharp', divider: 'zigzag', family: 'editorial' },
 sig: {
  type: 'calc', kick: 'Gold price calculator', title: 'Know the price before you visit',
  sub: "Pick the purity, the weight and the kind of work. We add making charge and GST, just like your bill at Johari Bazaar.",
  points: ['Every piece is BIS hallmarked with HUID', 'Making charge shown upfront on the bill', 'Old gold exchange at today\'s rate'],
  inputs: [
   { id: 'rate', label: "Purity (today's sample rate per gram)", kind: 'chips', options: [['22K at ₹11,950', 11950], ['18K at ₹9,780', 9780]], value: 11950 },
   { id: 'weight', label: 'Gold weight', kind: 'range', min: 2, max: 100, step: 1, value: 10, unit: 'g' },
   { id: 'making', label: 'Making charge', kind: 'select', options: [['Plain chains and coins, 8%', 8], ['Machine-made bangles, 12%', 12], ['Handcrafted designs, 16%', 16], ['Kundan and jadau work, 22%', 22]], value: 12 }
  ],
  outputs: [
   { label: 'Gold value', expr: 'Math.round(rate * weight)', fmt: 'inr' },
   { label: 'Making charge', expr: 'Math.round(o[0] * making / 100)', fmt: 'inr' },
   { label: 'GST at 3%', expr: 'Math.round((o[0] + o[1]) * 0.03)', fmt: 'inr' },
   { label: 'Total price', expr: 'o[0] + o[1] + o[2]', fmt: 'inr', big: true }
  ],
  note: 'Sample tool for this demo website. Gold rates change daily; the rate on the day of billing applies. Stones are priced separately.',
  cta: 'Ask for today\'s rate'
 }
};
