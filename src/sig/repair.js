module.exports = {
 look: { motif: 'hex', shape: 'round', divider: 'curve' },
 sig: {
  type: 'track', kick: 'Track your repair', title: 'Where is my phone or laptop?',
  sub: 'Enter the job number from your repair slip to see where your device is.',
  points: ['SMS and WhatsApp update at every step', 'No extra work without your yes', 'Warranty card with every repair'],
  label: 'Job number', sample: 'FP-48213', placeholder: 'For example FP-48213',
  stages: [
   ['Received', 'Laptop received at MI Road, charger kept with it', 'done'],
   ['Checked', 'Charging port faulty, quote of ₹1,800 sent', 'done'],
   ['Approved', 'You approved the quote on WhatsApp', 'done'],
   ['Repairing', 'New port being fitted and tested', 'now'],
   ['Ready', 'We message you when it is ready to collect or deliver', 'next']
  ],
  note: 'Sample tracker for this demo website. Job numbers and status are examples.',
  cta: 'Book a repair'
 }
};
