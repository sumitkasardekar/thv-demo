module.exports = {
 look: { motif: 'arcs', shape: 'round', divider: 'curve', v: 1 },
 sig: {
  type: 'calc', kick: 'Diamond estimate', title: 'What would a diamond like this cost?',
  sub: 'Move the carat slider and pick colour, clarity and cut. We show an indicative price for a natural round diamond with a lab report.',
  points: ['Based on current Johari Bazaar trade rates', 'IGI or GIA certificate available on request', 'See the stone at our trading office before you buy'],
  inputs: [
   { id: 'ct', label: 'Carat weight', kind: 'range', min: 0.1, max: 5, step: 0.05, value: 1, unit: 'ct' },
   { id: 'col', label: 'Colour', kind: 'select', options: [['D to F, colourless', 1.6], ['G to H, near colourless', 1.25], ['I to J, faint tint', 0.95], ['K to M, visible tint', 0.7]], value: 1.25 },
   { id: 'cla', label: 'Clarity', kind: 'select', options: [['IF to VVS', 1.5], ['VS1 to VS2', 1.2], ['SI1 to SI2', 0.9], ['I1', 0.55]], value: 1.2 },
   { id: 'cut', label: 'Cut', kind: 'chips', options: [['Excellent', 1.15], ['Very good', 1], ['Good', 0.88]], value: 1.15 }
  ],
  outputs: [
   { label: 'Price per carat', expr: 'Math.round(290000 * Math.pow(ct, 0.7) * col * cla * cut / 500) * 500', fmt: 'inr' },
   { label: 'Estimated price', expr: 'Math.round(o[0] * ct / 1000) * 1000', fmt: 'inr', big: true },
   { label: 'Likely range', expr: '"₹" + Math.round(o[1] * 0.9).toLocaleString("en-IN") + " to ₹" + Math.round(o[1] * 1.1).toLocaleString("en-IN")', fmt: 'text' }
  ],
  note: 'Estimate only, for natural diamonds before GST. The real price depends on the stone, its certificate and the day rate.',
  cta: 'Ask for stones like this'
 }
};
