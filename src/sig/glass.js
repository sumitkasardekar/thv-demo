module.exports = {
 look: { motif: 'grid', shape: 'soft', divider: 'curve' },
 sig: {
  type: 'calc', kick: 'Glass cost estimate', title: 'What will your glass partition or railing cost?',
  sub: 'Enter the width and height, pick the glass and the number of doors. We work out the glass area, weight and an approximate price.',
  points: ['Toughened glass cut and polished to your size', 'Site measurement free within Ahmedabad and Gandhinagar', 'Final price only after our team measures'],
  inputs: [
   { id: 'wid', label: 'Width', kind: 'range', min: 2, max: 40, step: 0.5, value: 12, unit: 'ft' },
   { id: 'hei', label: 'Height', kind: 'range', min: 2, max: 12, step: 0.5, value: 8, unit: 'ft' },
   { id: 'mm', label: 'Glass', kind: 'select', options: [['8 mm toughened, clear', 8], ['10 mm toughened, clear', 10], ['12 mm toughened, clear', 12]], value: 10 },
   { id: 'doors', label: 'Glass doors', kind: 'chips', options: [['No door', 0], ['1 door', 1], ['2 doors', 2]], value: 1 }
  ],
  outputs: [
   { label: 'Glass area', expr: 'Math.round(wid * hei)', fmt: 'num', unit: 'sq ft' },
   { label: 'Approx. glass weight', expr: 'Math.round(wid * hei * 0.0929 * mm * 2.5)', fmt: 'num', unit: 'kg' },
   { label: 'Glass and fitting', expr: 'Math.round(wid * hei * (mm === 8 ? 240 : mm === 10 ? 290 : 340))', fmt: 'inr' },
   { label: 'Door hardware (hinges or floor spring, handle, lock)', expr: 'doors * 14500', fmt: 'inr' },
   { label: 'Approx. total before GST', expr: 'o[2] + o[3]', fmt: 'inr', big: true }
  ],
  note: 'Sample tool for this demo website. Rates are examples for clear toughened glass with standard fittings. Frosting, film, tinted glass and site conditions change the price.',
  cta: 'Get a site measurement',
  extra: [
   {
    type: 'photos', id: 'projects', kick: 'Project gallery', title: 'Recent work across Ahmedabad',
    sub: 'Railings, windows, cabins and facades for homes, offices and builders. Tap a group to filter.',
    filters: ['Residential', 'Commercial', 'Facade'],
    items: [
     ['Glass staircase railing, Bodakdev bungalow', 0, 3],
     ['Balcony glass railings, Gota apartments', 0, 7],
     ['Aluminium windows, Satellite flat', 0, 2],
     ['Sliding doors to the deck, Bopal villa', 0, 8],
     ['Glass cabins, SG Highway office', 1, 4],
     ['Window wall, Prahlad Nagar office', 1, 9],
     ['Curtain wall, office tower', 2, 5],
     ['Glass facade, showroom building', 2, 1],
     ['Structural glazing, Sindhu Bhavan Road', 2, 11]
    ],
    note: 'Sample photos for this demo website. They are free stock photos, not actual Paneview projects.'
   },
   {
    type: 'guide', id: 'glass-guide', kick: 'Glass type guide', title: 'Toughened, laminated or DGU?',
    sub: 'The three glass types we fit most, side by side. Our team confirms the right one at the site visit.',
    corner: 'Glass type',
    cols: ['Strength', 'Safety when broken', 'Sound and heat', 'Typical uses', 'Sample price per sq ft'],
    rows: [
     ['Toughened', 'About 4 to 5 times stronger than normal glass of the same thickness', 'Breaks into small blunt pieces', 'Same as normal glass', 'Doors, partitions, cabins, shower panels, tables', '₹180 to ₹260 (sample)'],
     ['Laminated', 'Like normal glass, or stronger when made with toughened sheets', 'Pieces stay stuck to the film and the pane stays in place', 'Cuts more noise, film blocks most UV', 'Railings, skylights, shopfronts, glass over walkways', '₹260 to ₹450 (sample)'],
     ['DGU (double glazed)', 'Depends on the two sheets used', 'Same as the sheets used, toughened or laminated', 'Cuts the most heat and outside noise of the three', 'AC offices, west facing rooms, facades, bedrooms on busy roads', '₹450 to ₹750 (sample)']
    ],
    cta: 'Ask which glass suits you',
    note: 'Sample prices for this demo website, for clear glass before GST and fitting. Thickness, size and site conditions change the price.'
   },
   {
    type: 'leadform', id: 'builders', kick: 'Builders and architects', title: 'Send us your project',
    sub: 'Share your drawings or a few details. We reply with a site visit plan, glass and section suggestions and a project quote.',
    points: ['One team from measurement to fitting', 'Supply floor by floor as per your site schedule', 'Samples and section details on request'],
    fields: [
     { name: 'firm', label: 'Firm name', auto: 'organization', req: true },
     { name: 'type', label: 'Project type', options: ['Residential tower', 'Bungalows or villas', 'Office or IT park', 'Showroom or mall', 'Hospital or hotel', 'Other'] },
     { name: 'city', label: 'Project city', auto: 'address-level2' },
     { name: 'area', label: 'Approx. glass area (sq ft)', type: 'number', mode: 'numeric' },
     { name: 'phone', label: 'Phone', type: 'tel', auto: 'tel', req: true }
    ],
    cta: 'Request a project quote',
    done: 'Thank you. This is a demo website, so nothing was sent. On a real website this goes to the owner by email and WhatsApp.'
   },
   {
    type: 'areas', id: 'areas', kick: 'Where we work', title: 'Project areas in Ahmedabad and Gujarat',
    sub: 'Showroom on Sindhu Bhavan Road, workshop at Odhav GIDC and store at Naroda GIDC. Our fitters travel across Gujarat for project work.',
    groups: [
     ['Ahmedabad', ['SG Highway', 'Prahlad Nagar', 'Bodakdev', 'Satellite', 'Vastrapur', 'Bopal and South Bopal', 'Shela', 'Gota', 'Chandkheda', 'Navrangpura', 'Naroda', 'Odhav']],
     ['Across Gujarat', ['Gandhinagar and GIFT City', 'Sanand', 'Kalol', 'Mehsana', 'Anand', 'Vadodara', 'Rajkot', 'Surat']]
    ],
    map: 'Google Map with the showroom, workshop and recent project sites appears here on the real website'
   }
  ]
 }
};
