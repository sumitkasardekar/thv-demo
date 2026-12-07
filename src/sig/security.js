module.exports = {
 look: { motif: 'hex', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'calc', kick: 'Guard planner', title: 'How many guards does your site need?',
  sub: 'Enter the number of posts and how long each must be manned. We add relievers for weekly offs and show the monthly cost.',
  points: ['8 hour shifts, PSARA licensed agency', 'Wages as per Maharashtra minimum wages, PF and ESIC included', 'Field officer visits from Baner, Chakan or Kharadi'],
  inputs: [
   { id: 'posts', label: 'Guard posts on site', kind: 'range', min: 1, max: 40, step: 1, value: 3 },
   { id: 'shifts', label: 'Shifts per day', kind: 'chips', options: [['1 shift', 1], ['2 shifts', 2], ['3 shifts, 24 hours', 3]], value: 3 },
   { id: 'days', label: 'Days per week', kind: 'chips', options: [['6 days', 6], ['7 days', 7]], value: 7 },
   { id: 'sup', label: 'Supervisor', kind: 'select', options: [['No supervisor', 0], ['Day supervisor', 1], ['Supervisor every shift', 2]], value: 0 }
  ],
  outputs: [
   { label: 'Guards needed', expr: 'Math.ceil(posts * shifts * (days === 7 ? 7 / 6 : 1))', fmt: 'num', big: true },
   { label: 'Of which relievers', expr: 'o[0] - posts * shifts', fmt: 'num' },
   { label: 'Supervisors', expr: 'sup === 0 ? 0 : sup === 1 ? 1 : shifts', fmt: 'num' },
   { label: 'Monthly cost before GST', expr: 'o[0] * 21500 + o[2] * 26500', fmt: 'inr' },
   { label: 'Cost per post', expr: 'Math.round(o[3] / posts)', fmt: 'inr' }
  ],
  note: 'Sample estimate. Final rates depend on site, guard grade and current minimum wages. GST at 18% extra.',
  cta: 'Book a site visit'
 }
};
