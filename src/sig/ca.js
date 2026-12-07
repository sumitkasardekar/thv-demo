module.exports = {
 look: { motif: 'lines', shape: 'sharp', divider: 'none', v: 0 },
 sig: {
  type: 'schedule', kick: 'Compliance calendar', title: 'Never miss a GST, TDS or ITR date again',
  sub: 'The dates our Karol Bagh team tracks for clients every month. Pick a tab to see what is due and who it applies to.',
  cols: ['Due date', 'What is due', 'Who it applies to'],
  tabs: [
   { name: 'Monthly', rows: [
    ['7th of next month', 'TDS and TCS deposit (March TDS by 30 April)', 'Firms and employers who deduct TDS'],
    ['11th of next month', 'GSTR-1 outward supplies', 'GST taxpayers filing monthly'],
    ['15th of next month', 'PF and ESI contributions', 'Employers registered under PF and ESI'],
    ['20th of next month', 'GSTR-3B summary return and tax payment', 'GST taxpayers filing monthly'],
    ['25th of next month', 'GST payment in PMT-06', 'Quarterly (QRMP) filers, first two months']
   ] },
   { name: 'Quarterly', rows: [
    ['15 Jun, 15 Sep, 15 Dec, 15 Mar', 'Advance tax instalments (15%, 45%, 75%, 100%)', 'Anyone with tax above ₹10,000 after TDS'],
    ['13th after the quarter', 'GSTR-1 under QRMP', 'Small taxpayers up to ₹5 crore turnover'],
    ['22nd or 24th after the quarter', 'GSTR-3B under QRMP (date depends on state)', 'Small taxpayers up to ₹5 crore turnover'],
    ['18th after the quarter', 'CMP-08 tax payment', 'GST composition dealers'],
    ['31 Jul, 31 Oct, 31 Jan, 31 May', 'TDS returns, Form 24Q and 26Q', 'Employers and firms that deduct TDS']
   ] },
   { name: 'Yearly', rows: [
    ['15 June', 'Form 16 to employees', 'All employers who deduct salary TDS'],
    ['31 July', 'Income tax return, non-audit cases', 'Salaried people, pensioners, small traders'],
    ['30 September', 'Tax audit report (Form 3CA or 3CB with 3CD)', 'Businesses and professionals needing audit'],
    ['31 October', 'Income tax return, audit cases', 'Companies and audited firms'],
    ['31 December', 'GSTR-9 annual return and belated or revised ITR', 'GST taxpayers above ₹2 crore, late ITR filers']
   ] }
  ],
  note: 'Dates as per current rules. The government sometimes extends them, so check with us before you file.',
  cta: 'Get reminders from our team'
 }
};
