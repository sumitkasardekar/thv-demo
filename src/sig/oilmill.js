module.exports = {
 look: { motif: 'arcs', shape: 'soft', divider: 'slant' },
 sig: {
  type: 'compare', kick: 'Choose your oil', title: 'Cold pressed, refined or mustard: which one suits your kitchen?',
  sub: 'How our three kinds of oil differ in taste, use, packs and price, side by side. Rates are for a 15 litre tin at our Perundurai mill this week.',
  rows: ['How it is made', 'Taste and smell', 'Use it for', 'Frying', 'Packs', 'Who buys it most', '15 litre tin'],
  cols: [
   { name: 'Cold pressed groundnut', price: 'Wooden ghani, filtered only', tag: 'Most chosen', vals: ['Crushed slowly on wooden ghanis, settled 3 days, cloth filtered', 'Strong groundnut smell, golden colour', 'Daily cooking, chutney, tempering', 'Shallow frying', '1 litre, 5 litre, 15 litre', 'Homes, organic stores, South Indian hotels', '₹3,950'] },
   { name: 'Refined groundnut', price: 'From our refinery line', vals: ['Expeller pressed, then refined, bleached and deodorised', 'Light colour, mild smell', 'Deep frying, snacks, sweets', 'yes', '1 litre, 15 litre, 190 litre barrel', 'Hotels, caterers, snack makers', '₹2,980'] },
   { name: 'Kachi ghani mustard', price: 'Pressed from Rajasthan seed', vals: ['Cold pressed in one pass, filtered', 'Sharp and pungent', 'Pickles, fish, north Indian curries', 'Heat till it smokes, then cook', '1 litre bottle, 15 kg tin', 'North Indian hotels, pickle makers', '₹2,760'] }
  ],
  cta: 'Ask for today\'s rate',
  note: 'Sample comparison for this demo website. Prices are examples and move with seed prices.'
 }
};
