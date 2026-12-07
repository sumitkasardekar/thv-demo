module.exports = {
 look: { motif: 'bubbles', shape: 'round', divider: 'curve' },
 sig: {
  type: 'compare', kick: 'Polymer guide', title: 'Not sure which plastic your part needs?',
  sub: 'The four materials we mould most at Ambad MIDC, compared on what matters for a working part. Our engineers help you pick before the mould is made.',
  rows: ['Heat it can take', 'Strength and stiffness', 'Impact', 'Flame rated grade', 'Finish', 'Typical uses', 'Cost per part'],
  cols: [
   { name: 'PP', vals: ['Up to 100°C', 'Medium', 'Good, filled grades better', 'V2 grades', 'Satin, easy to colour', 'Covers, crates, appliance parts, living hinges', 'Lowest'] },
   { name: 'ABS', tag: 'Most chosen', vals: ['Up to 85°C', 'Good', 'Very good', 'V0 grades', 'Gloss, paintable, can be plated', 'Housings, panels, switch plates, auto trims', 'Moderate'] },
   { name: 'Nylon 66, 30% glass', vals: ['Up to 230°C', 'Very high', 'Good', 'V0 grades', 'Matt, glass may show', 'Brackets, fan blades, under-bonnet parts, gears', 'Higher'] },
   { name: 'Polycarbonate', vals: ['Up to 125°C', 'High', 'Excellent', 'V0 and V2 grades', 'Clear or coloured, high gloss', 'Lens covers, meter bodies, device housings', 'Higher'] }
  ],
  cta: 'Ask our engineers'
 }
};
