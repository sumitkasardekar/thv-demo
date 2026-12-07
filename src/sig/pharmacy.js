module.exports = {
 look: { motif: 'plus', shape: 'soft', divider: 'wave', family: 'care' },
 sig: {
  type: 'track', kick: 'Track your order', title: 'Where is my medicine order?',
  sub: 'Enter the order number from your SMS. Orders in Gomti Nagar and Indira Nagar usually reach within 2 hours.',
  points: ['Every prescription checked by a registered pharmacist', 'Cold chain packing for insulin', 'Pay by UPI or cash on delivery'],
  label: 'Order number', sample: 'RX-20417', placeholder: 'e.g. RX-20417',
  stages: [
   ['Prescription received', 'Photo of your prescription received on WhatsApp at 10:12 am.', 'done'],
   ['Pharmacist checked', 'Medicines and doses matched with the prescription.', 'done'],
   ['Packed', 'Packed and sealed with the bill and dosage sticker.', 'done'],
   ['Out for delivery', 'Our rider is on the way. Expected by 12:30 pm.', 'now'],
   ['Delivered', 'Handed over at your door. Refill reminder set for next month.', 'next']
  ],
  note: 'Sample tracker for this demo website. Always take medicines as advised by your doctor.',
  cta: 'Upload a prescription'
 }
};
