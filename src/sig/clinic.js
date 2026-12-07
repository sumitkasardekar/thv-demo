module.exports = {
 look: { motif: 'plus', shape: 'soft', divider: 'curve' },
 sig: {
  type: 'schedule', kick: 'Doctor timings', title: 'See which doctor is in today',
  sub: 'Timings for both Nalam clinics in Anna Nagar and Velachery. Walk in or book a slot to cut your wait.',
  cols: ['Timing', 'Doctor', 'Speciality'],
  tabs: [
   { name: 'Mon to Wed', rows: [['7:00 to 11:00 am', 'Dr. S. Ramanathan (Anna Nagar)', 'General Medicine'], ['9:00 am to 1:00 pm', 'Dr. K. Priya (Velachery)', 'Paediatrics'], ['4:00 to 7:00 pm', 'Dr. M. Senthil Kumar', 'Diabetology'], ['5:00 to 9:00 pm', 'Dr. R. Lakshmi (Velachery)', 'General Medicine']] },
   { name: 'Thu to Sat', rows: [['7:00 to 11:00 am', 'Dr. S. Ramanathan (Anna Nagar)', 'General Medicine'], ['10:00 am to 1:00 pm', 'Dr. A. Meenakshi (Thu and Sat)', "Women's Health"], ['10:00 am to 1:00 pm', 'Dr. V. Karthik (Sat only)', 'Skin Care'], ['4:00 to 8:00 pm', 'Dr. K. Priya', 'Paediatrics'], ['5:00 to 9:00 pm', 'Mr. J. Arun, physiotherapist', 'Physiotherapy']] },
   { name: 'Sunday', rows: [['8:00 am to 1:00 pm', 'Dr. R. Lakshmi (Anna Nagar)', 'General Medicine'], ['9:00 am to 12:00 noon', 'Dr. K. Priya (Velachery)', 'Paediatrics and vaccinations'], ['Evening', 'Clinic closed', 'Call for home visit requests']] }
  ],
  cta: 'Book an appointment'
 }
};
