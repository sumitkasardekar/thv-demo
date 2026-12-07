module.exports = {
 look: { motif: 'grid', shape: 'sharp', divider: 'slant', v: 1 },
 sig: {
  type: 'compare', kick: 'Plant capabilities', title: 'Which shop fits your part?',
  sub: 'Capacity, tolerance, batch size and lead time for each shop across our Sector 24 and IMT Faridabad plants. Send a drawing and we confirm in 3 days.',
  rows: ['Capacity', 'Material and thickness', 'Typical tolerance', 'Typical parts', 'Minimum batch', 'First samples', 'Repeat orders'],
  cols: [
   { name: 'Press Shop', price: 'Part price plus one-time tool cost', tag: 'Most chosen', vals: ['20 to 400 tonne presses, 14 lines', 'CRCA, HR, GI 0.5 to 8 mm', '±0.1 mm on pierced holes', 'Brackets, reinforcements, chassis parts', '1,000 pieces', '5 to 6 weeks with new tool', '10 to 15 days'] },
   { name: 'Sheet Metal Fabrication', price: 'No tooling for most parts', vals: ['3 kW fibre laser, 160 tonne CNC brake', 'MS, GI, SS, aluminium up to 12 mm', '±0.2 mm cut, ±0.5° bend', 'Panels, enclosures, guards', '50 pieces', '7 to 10 days', '7 to 12 days'] },
   { name: 'Welded Assemblies', price: 'Fixture cost shared on volume', vals: ['6 MIG cells, spot and projection welders', 'Pressed and fabricated parts', '±0.5 mm on fixture', 'Frames, sub-assemblies, seat structures', '200 sets', '3 to 4 weeks with fixture', '10 days'] },
   { name: 'Contract Manufacturing', price: 'Per kit, as per BOM', vals: ['Kitting, painting and packing for line', 'Your BOM, our sourcing', 'As per drawing and PPAP', 'Sub-assemblies, ready-to-fit kits', '500 kits a month', '6 to 8 weeks', 'Weekly JIT schedule'] }
  ],
  cta: 'Send drawing for costing'
 }
};
