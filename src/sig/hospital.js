module.exports = {
 look: { motif: 'plus', shape: 'sharp', divider: 'slant', v: 1 },
 sig: {
  type: 'schedule', kick: 'OPD timings', title: 'When is your doctor in the OPD?',
  sub: 'Regular OPD timings at Orangewood, Dharampeth. Emergency and casualty stay open 24 hours, all days.',
  cols: ['Timing', 'Doctor', 'Days'],
  tabs: [
   { name: 'Medicine', rows: [['9:00 am to 1:00 pm', 'Dr. P. Deshmukh, MD Medicine', 'Mon to Sat'], ['5:00 to 8:00 pm', 'Dr. S. Wankhede, MD Medicine', 'Mon to Sat'], ['10:00 am to 12:00 noon', 'Dr. P. Deshmukh, diabetes and BP review', 'Sunday']] },
   { name: 'Orthopaedics', rows: [['10:00 am to 2:00 pm', 'Dr. A. Kalmegh, MS Ortho', 'Mon, Wed, Fri'], ['6:00 to 8:00 pm', 'Dr. R. Bhoyar, MS Ortho', 'Tue, Thu, Sat'], ['11:00 am to 1:00 pm', 'Physiotherapy unit', 'Mon to Sat']] },
   { name: 'Gynaecology', rows: [['10:00 am to 1:00 pm', 'Dr. M. Joshi, MS Obs and Gynae', 'Mon to Sat'], ['4:00 to 7:00 pm', 'Dr. S. Gawande, DGO', 'Mon to Fri'], ['9:00 to 11:00 am', 'Antenatal clinic', 'Wed and Sat']] },
   { name: 'Paediatrics', rows: [['9:30 am to 12:30 pm', 'Dr. N. Thakre, MD Paediatrics', 'Mon to Sat'], ['5:30 to 8:00 pm', 'Dr. N. Thakre, MD Paediatrics', 'Mon to Fri'], ['10:00 am to 12:00 noon', 'Vaccination clinic', 'Tue and Fri']] },
   { name: 'Surgery', rows: [['11:00 am to 2:00 pm', 'Dr. V. Kale, MS General Surgery', 'Mon to Sat'], ['6:00 to 8:00 pm', 'Dr. V. Kale, MS General Surgery', 'Tue and Thu']] }
  ],
  cta: 'Book an OPD slot'
 }
};
