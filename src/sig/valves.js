module.exports = {
 look: { motif: 'rings', shape: 'sharp', divider: 'curve' },
 sig: {
  type: 'compare', kick: 'Valve guide', title: 'Which valve does your line need?',
  sub: 'The four valve types we make most at Chakan, compared on what matters at site. Send your line details and our engineers suggest the type, class and material.',
  rows: ['Good for', 'Tight shut off', 'Flow control', 'Pressure loss', 'Sizes we make', 'Materials', 'Typical lead time'],
  cols: [
   { name: 'Ball valve', tag: 'Most chosen', vals: ['Quick on and off, water, air, oil, chemicals', 'yes', 'no', 'Very low', '½ to 8 inch', 'WCB, CF8, CF8M', '1 week from stock'] },
   { name: 'Gate valve', vals: ['Fully open or shut lines, steam and oil', 'yes', 'no', 'Low', '2 to 24 inch', 'WCB, A105, CF8M', '4 to 6 weeks'] },
   { name: 'Globe valve', vals: ['Throttling, steam and boiler feed', 'yes', 'yes', 'Higher', '½ to 12 inch', 'WCB, A105, CF8M', '4 to 6 weeks'] },
   { name: 'Butterfly valve', vals: ['Large water and air lines, pump houses', 'yes', 'yes', 'Low', '2 to 24 inch', 'Ductile iron, CF8M disc', '2 to 4 weeks'] }
  ],
  note: 'General guide for this demo website. The right valve depends on fluid, pressure, temperature and your project specification.',
  cta: 'Send your valve list'
 }
};
