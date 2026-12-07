module.exports = {
 look: { motif: 'leaf', shape: 'round', divider: 'curve', family: 'studio', v: 0 },
 sig: {
  type: 'schedule', kick: 'Class timings', title: 'Find a class time that fits your week',
  sub: 'Small batches at our Pattom school, with separate slots for children and adults. Pick a course to see this term’s timings.',
  cols: ['Time', 'Class', 'Days and teacher'],
  tabs: [
   { name: 'Vocal', rows: [
    ['4:30 to 5:30 pm', 'Carnatic vocal, juniors (age 5 to 10)', 'Mon and Wed · Smt. Lakshmi Varma'],
    ['5:30 to 6:30 pm', 'Carnatic vocal, intermediate', 'Tue and Thu · Smt. Lakshmi Varma'],
    ['7:00 to 8:00 am', 'Carnatic vocal, adults', 'Sat and Sun · Sri. Harikrishnan']
   ] },
   { name: 'Instruments', rows: [
    ['4:30 to 5:30 pm', 'Veena', 'Tue and Fri · Smt. Radhika Menon'],
    ['5:30 to 6:30 pm', 'Violin', 'Mon and Thu · Sri. Anand Shankar'],
    ['10:00 to 11:00 am', 'Mridangam', 'Sat and Sun · Sri. Gopakumar'],
    ['6:30 to 7:30 pm', 'Keyboard and guitar', 'Wed and Fri · Mr. Joel Thomas']
   ] },
   { name: 'Dance', rows: [
    ['4:30 to 6:00 pm', 'Bharatanatyam, beginners', 'Mon, Wed, Fri · Smt. Divya Nair'],
    ['6:00 to 7:30 pm', 'Bharatanatyam, seniors', 'Tue and Thu · Smt. Divya Nair'],
    ['8:00 to 9:30 am', 'Mohiniyattam', 'Sat and Sun · Smt. Sreelekha Pillai']
   ] },
   { name: 'Online', rows: [
    ['7:00 to 8:00 pm IST', 'Carnatic vocal, live on video', 'Tue and Thu · Gulf and US friendly'],
    ['8:00 to 9:00 pm IST', 'Keyboard basics', 'Mon and Wed · Mr. Joel Thomas'],
    ['9:00 to 10:00 am IST', 'Bharatanatyam theory and practice', 'Sat · Smt. Divya Nair']
   ] }
  ],
  cta: 'Book a trial class'
 }
};
