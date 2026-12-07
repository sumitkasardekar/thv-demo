module.exports = {
 look: { motif: 'tri', shape: 'sharp', divider: 'zigzag', v: 1 },
 sig: {
  type: 'compare', kick: 'Course levels', title: 'Which course level is right for me?',
  sub: 'Every trade at Kovai Skill Works comes in three levels. Compare time, practice hours and fees side by side.',
  rows: ['Duration', 'Hands-on machine hours', 'Projects you build', 'Placement help', 'Weekend batch', 'Fee (CNC operator)'],
  cols: [
   { name: 'Certificate', vals: ['2 months', '120 hours', '3 small jobs', 'Job leads only', 'yes', '₹18,000'] },
   { name: 'Advanced', tag: 'Most chosen', vals: ['4 months', '260 hours', '6 real job orders', 'Interviews with partner companies', 'yes', '₹34,000'] },
   { name: 'Diploma', vals: ['9 months', '600 hours', 'Final project plus 1 month industry training', 'Full placement support till you join', 'no', '₹68,000'] }
  ],
  note: 'Sample fees for this demo website. Electrician, welding and AutoCAD fees differ slightly. Instalments available.',
  cta: 'Book a free demo class'
 }
};
