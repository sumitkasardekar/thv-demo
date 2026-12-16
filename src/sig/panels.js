module.exports = {
 look: { motif: 'grid', shape: 'soft', divider: 'wave' },
 sig: {
  type: 'quiz', kick: 'Panel finder', title: 'Not sure which panel you need?',
  sub: 'Answer three quick questions about your plant or building. We suggest the panel type to ask for, so your quote request is clear from day one.',
  points: ['Built to your single line diagram', 'Factory tested with a report for every panel', 'Design team at SIPCOT Hosur reviews every request'],
  questions: [
   { q: 'What is the panel for?', options: [['Main supply for the whole plant or building', 0], ['Starting and running many motors', 1], ['Running one machine with sensors and drives', 2], ['Cutting the power factor penalty on our bill', 3]] },
   { q: 'What do you need to control?', options: [['Incoming power and feeders to each section', 0], ['Pumps, fans, blowers and conveyors', 1], ['Speed, sequence and alarms of a machine', 2], ['Capacitor banks that switch on their own', 3]] },
   { q: 'Who will use it day to day?', options: [['Our maintenance electrician', 0], ['Our plant operators', 1], ['Our machine operator through a touch screen', 2], ['Nobody, it should work on its own', 3]] }
  ],
  results: [
   ['Main LT panel or PCC', 'A power control centre with ACB or MCCB incomers and outgoing feeders. Share your SLD and load list and we size the busbars and breakers.'],
   ['Motor control centre (MCC)', 'One panel with a starter feeder for each motor, DOL, star delta or soft starter. Send your motor list with kW ratings.'],
   ['PLC and VFD control panel', 'A panel with PLC, HMI and drives, wired and programmed to run your machine. Share your process steps and I/O list.'],
   ['APFC panel', 'An automatic power factor panel with detuned reactors. Send your last three electricity bills and we size it for you.']
  ],
  cta: 'Send your SLD'
 }
};
