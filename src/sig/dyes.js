module.exports = {
 look: { motif: 'hex', shape: 'sharp', divider: 'curve' },
 sig: {
  type: 'compare', kick: 'Dye guide', title: 'Which dye suits your fibre and process?',
  sub: 'The four dye classes we make at Tarapur, compared on what matters in the dye house. Our lab helps you choose and sends a free sample with the data sheet.',
  rows: ['Fibres', 'Dyeing method', 'Temperature', 'Wash fastness', 'Light fastness', 'Shade range', 'Typical buyers'],
  cols: [
   { name: 'Reactive', tag: 'Most ordered', vals: ['Cotton, viscose, linen', 'Exhaust, cold pad batch, printing', '30 to 80°C', 'Very good', 'Good', 'Bright, full range', 'Cotton mills, processing houses'] },
   { name: 'Acid', vals: ['Wool, nylon, silk, leather', 'Exhaust in acid bath', '80 to 100°C', 'Good', 'Good to very good', 'Bright, full range', 'Hosiery, carpets, tanneries'] },
   { name: 'Disperse', vals: ['Polyester, acetate, blends', 'High temperature or thermosol', '120 to 130°C', 'Very good', 'Very good', 'Full range, deep blacks', 'Polyester mills, printers'] },
   { name: 'Direct', vals: ['Cotton, paper', 'Simple exhaust', '90 to 95°C', 'Fair', 'Fair to good', 'Medium shades', 'Paper, low cost cotton goods'] }
  ],
  note: 'General guide. Results depend on your water, machine and recipe. Ask our lab for a lab dip on your fabric.',
  cta: 'Ask our lab'
 }
};
