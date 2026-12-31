module.exports = {
 look: { motif: 'waves', shape: 'soft', divider: 'curve' },
 sig: {
  type: 'schedule', kick: 'Session times', title: 'Find a time that works for you',
  sub: 'Sessions are 50 minutes, at our centre near Swaraj Round or online. You can share as much or as little as you like when you book.',
  cols: ['Day', 'Times', 'Where'],
  tabs: [
   { name: 'Individual', rows: [['Monday to Friday', '9:30 am to 7:30 pm', 'Centre or online'], ['Saturday', '9:30 am to 2 pm', 'Centre or online'], ['Late evening', '8 pm and 8:45 pm, Tuesday and Thursday', 'Online only']] },
   { name: 'Couples and family', rows: [['Wednesday and Friday', '4 pm to 7 pm, 75 minutes', 'Centre'], ['Saturday', '10 am to 1 pm, 75 minutes', 'Centre or online']] },
   { name: 'Children and teens', rows: [['Monday, Wednesday, Friday', '4 pm to 6:30 pm, after school', 'Centre, with a parent for the first visit'], ['Saturday', '10 am to 12:30 pm', 'Centre']] },
   { name: 'Urgent help', rows: [['Any time', 'Call 112 for emergencies', 'Police, ambulance and fire'], ['Any time, free', 'Tele MANAS 14416', 'Mental health support in many Indian languages'], ['Hospital', 'Nearest hospital emergency department', 'If someone is in immediate danger']] }
  ],
  note: 'Sample timings for this demo website. This centre is not an emergency service. If you or someone else is in danger, call 112 or Tele MANAS on 14416.',
  cta: 'Book a first session'
 }
};
