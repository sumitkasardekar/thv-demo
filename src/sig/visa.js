module.exports = {
 look: { motif: 'lines', shape: 'soft', divider: 'slant', family: 'editorial' },
 sig: {
  type: 'track', kick: 'File status', title: 'Where is your visa file right now?',
  sub: 'Enter your Sutlej Visa file number to see each step. We also send updates on WhatsApp from our Ferozepur Road office.',
  points: ['A named file manager for every applicant', 'Every paper checked before submission', 'The embassy decides on every visa, we never promise approval'],
  label: 'File number', sample: 'SV-26-3184', placeholder: 'e.g. SV-26-3184',
  stages: [
   ['Checklist sent', 'Canada visitor visa checklist for 2 applicants sent on WhatsApp on 2 December.', 'done'],
   ['Documents checked', 'Bank statements, ITRs and property papers checked. Invitation letter added on 9 December.', 'done'],
   ['Form and cover letter', 'Online forms filled with you and the cover letter signed on 11 December.', 'done'],
   ['Biometrics', 'VFS biometrics slot booked for 18 December, 10:30 am. Bring your passports.', 'now'],
   ['With the embassy', 'The file is with the visa office. Processing times are set by them.', 'next'],
   ['Decision', 'The embassy sends its decision. We help you collect your passport.', 'next']
  ],
  note: 'Sample tool for this demo website. The file number and dates are examples. Only the embassy or consulate decides on a visa.',
  cta: 'Talk to your file manager'
 }
};
