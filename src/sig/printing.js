module.exports = {
 look: { motif: 'dots', shape: 'round', divider: 'zigzag' },
 sig: {
  type: 'calc', kick: 'Print price calculator', title: 'Price your print job in a few taps',
  sub: 'Pick the item, quantity, sides and finish. Prices are for our standard paper, with design help free on orders above ₹2,000.',
  points: ['Printed at our Naraina unit, collect from Chawri Bazar', 'Free delivery in Delhi on orders above ₹3,000', 'Proof on WhatsApp before we print'],
  inputs: [
   { id: 'item', label: 'Item', kind: 'select', options: [['Visiting cards, 350 GSM', 1], ['Flyers A5, 130 GSM', 2], ['Letterheads A4, 100 GSM', 3], ['Brochures A4 tri-fold', 4], ['Product stickers, round 2 in', 5]], value: 2 },
   { id: 'qty', label: 'Quantity', kind: 'range', min: 100, max: 10000, step: 100, value: 1000 },
   { id: 'sides', label: 'Printing', kind: 'chips', options: [['One side', 1], ['Both sides', 2]], value: 2 },
   { id: 'finish', label: 'Finish', kind: 'select', options: [['No lamination', 0], ['Matt lamination', 1], ['Gloss lamination', 2], ['Spot UV', 3]], value: 0 }
  ],
  outputs: [
   { label: 'Per piece', expr: '"₹" + (([1.2, 2.4, 3.2, 9, 1.8][item - 1] * (sides === 2 ? 1.35 : 1) + [0, 0.6, 0.5, 1.5][finish] * (item === 1 ? 0.5 : 1)) * Math.max(0.55, 1 - Math.log10(qty / 100) * 0.2)).toFixed(2)', fmt: 'text' },
   { label: 'Total', expr: 'Math.max(350, Math.round(([1.2, 2.4, 3.2, 9, 1.8][item - 1] * (sides === 2 ? 1.35 : 1) + [0, 0.6, 0.5, 1.5][finish] * (item === 1 ? 0.5 : 1)) * Math.max(0.55, 1 - Math.log10(qty / 100) * 0.2) * qty))', fmt: 'inr', big: true },
   { label: 'Ready in', expr: 'qty <= 500 && finish === 0 ? "Next working day" : qty > 5000 || finish === 3 ? "4 working days" : "2 working days"', fmt: 'text' }
  ],
  note: 'Sample prices before GST. Final rate depends on artwork, paper and current paper prices.',
  cta: 'Send artwork for a quote'
 }
};
