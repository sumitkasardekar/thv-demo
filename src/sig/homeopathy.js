module.exports = {
 look: { motif: 'dots', shape: 'round', divider: 'curve' },
 sig: {
  type: 'schedule', kick: 'Doctor timings', title: 'See which doctor is in today',
  sub: 'Timings for both Sanjeevani clinics in Bistupur and Kadma. Book a slot to keep your wait short.',
  cols: ['Timing', 'Doctor', 'Clinic'],
  tabs: [
   { name: 'Mon to Wed', rows: [['9:00 am to 1:00 pm', 'Dr. A. Banerjee, BHMS', 'Bistupur'], ['10:00 am to 1:00 pm', 'Dr. R. Mahato, BHMS', 'Kadma'], ['5:00 to 8:30 pm', 'Dr. S. Sinha, BHMS (lady doctor)', 'Bistupur']] },
   { name: 'Thu to Sat', rows: [['9:00 am to 1:00 pm', 'Dr. A. Banerjee, BHMS', 'Bistupur'], ['11:00 am to 2:00 pm', 'Dr. P. Kumari, BHMS (lady doctor)', 'Kadma'], ['5:00 to 8:30 pm', 'Dr. R. Mahato, BHMS', 'Bistupur'], ['7:00 to 9:00 pm', 'Online video consultations', 'Online']] },
   { name: 'Sunday', rows: [['9:00 am to 12:00 noon', 'Dr. S. Sinha, BHMS', 'Bistupur, by appointment'], ['Evening', 'Clinics closed', 'WhatsApp to book Monday']] }
  ],
  note: 'Sample timings for this demo website. A consultation does not promise any result; your doctor explains what to expect.',
  cta: 'Book a consultation'
 }
};
