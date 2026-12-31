// Online shop sample (shared shop template, see src/shop.js). Brand, people and prices are made up.
module.exports = {
 shop: true,
 city: "Meerut",
 icon: "bi-headphones",
 brand: "Voltkart Gadgets",
 short: "Voltkart",
 tagline: "Phone accessories, audio and smart home gadgets, tested before we ship",
 p: "#1B3B8C", s: "#EDF1FB", a: "#C2410C", ink: "#0E1A38",
 font: "Sora",
 intro: "Chargers, cables, earphones, speakers, smart plugs, power banks and laptop accessories, checked by our team in Meerut before every dispatch. Clear specs, GST bills, warranty help and delivery across India.",
 cta: "Order on WhatsApp",
 stats: [["40,000+", "Orders shipped"], ["900+", "Products"], ["1 year", "Warranty on most items"], ["4.6/5", "Average rating"]],
 services: [
  ["Free shipping above ₹499", "Across India, in shock proof packing."],
  ["Cash on delivery", "Pay when the parcel arrives, on orders up to ₹10,000."],
  ["Tested before dispatch", "Every charger and power bank is checked before it is packed."],
  ["GST bill on every order", "Add your GSTIN at checkout for business orders."],
  ["Warranty help", "We handle warranty claims for you, start to end."],
  ["7 day replacement", "If an item is faulty on arrival, we replace it."]
 ],
 segTitle: "Shop by category",
 segPage: "categories",
 segments: [
  ["Chargers & Cables", "Fast chargers, cables and adapters."],
  ["Audio", "Earbuds, neckbands and speakers."],
  ["Power Banks", "Pocket size to laptop size."],
  ["Smart Home", "Smart plugs, bulbs and cameras."],
  ["Laptop & Desk", "Mice, keyboards, stands and hubs."],
  ["Phone Accessories", "Cases, screen guards and holders."]
 ],
 catIcons: ["bi-plug", "bi-earbuds", "bi-battery-charging", "bi-house-gear", "bi-laptop", "bi-phone"],
 // The first 8 products are featured on the home page.
 products: [
  { name: "65W USB C fast charger, 3 ports", cat: "Chargers & Cables", price: 1799, mrp: 2299, desc: "Charges a laptop, phone and earbuds together. BIS marked.", badge: "Popular", ph: 3 },
  { name: "Wireless earbuds with case", cat: "Audio", price: 1499, mrp: 1999, desc: "Up to 30 hours with the case, touch controls and a low latency game mode.", ph: 4 },
  { name: "20,000 mAh power bank, 22.5W", cat: "Power Banks", price: 1599, desc: "Charges most phones 3 to 4 times. Shows charge left on a small display.", badge: "Tested", ph: 5 },
  { name: "Smart plug, 16A with energy meter", cat: "Smart Home", price: 1099, desc: "Switch your geyser or AC on a schedule from your phone.", ph: 6 },
  { name: "Wireless mouse, silent click", cat: "Laptop & Desk", price: 549, desc: "Quiet clicks, 18 months on one AA battery.", ph: 7 },
  { name: "Portable speaker, 16W", cat: "Audio", price: 2499, mrp: 2999, desc: "Splash proof speaker with 12 hours of play and a strap.", badge: "New", ph: 8 },
  { name: "Braided USB C cable, 1.5 m", cat: "Chargers & Cables", price: 349, desc: "Nylon braid that does not tangle. Supports 60W charging." },
  { name: "Aluminium laptop stand", cat: "Laptop & Desk", price: 1299, desc: "Six height settings, folds flat into your bag." },
  { name: "Neckband earphones", cat: "Audio", price: 999, desc: "Magnetic earbuds, 25 hours of play and fast charging." },
  { name: "10,000 mAh slim power bank", cat: "Power Banks", price: 999, desc: "Pocket size with USB C in and out." },
  { name: "Wi Fi smart bulb, 9W", cat: "Smart Home", price: 599, desc: "Change brightness and colour from your phone or with voice." },
  { name: "Indoor Wi Fi camera, 2 MP", cat: "Smart Home", price: 2199, mrp: 2599, desc: "Night view, two way talk and memory card recording." },
  { name: "Car phone holder, magnetic", cat: "Phone Accessories", price: 499, desc: "Fits on the AC vent and holds your phone firmly." },
  { name: "Tempered glass screen guard, pack of 2", cat: "Phone Accessories", price: 299, desc: "Easy fit frame included. Tell us your phone model." },
  { name: "USB C hub, 7 in 1", cat: "Laptop & Desk", price: 2299, desc: "HDMI, card reader, two USB ports and 100W charging pass through." },
  { name: "Clear phone case with corner guards", cat: "Phone Accessories", price: 399, desc: "Soft case with raised edges for the camera." }
 ],
 ship: { free: 499, fee: 49, cod: 49, pin: "2" },
 steps: [
  ["Check the specs", "Read clear specs or ask us if it fits your phone or laptop."],
  ["Order your way", "Add to cart or send us a WhatsApp message."],
  ["Tested and packed", "We check the item and pack it in shock proof boxes."],
  ["Delivered fast", "In 2 to 6 working days across India."]
 ],
 reviews: [
  ["Asked on WhatsApp if the charger would work with my laptop. They checked and replied in 10 minutes.", "Customer, Delhi"],
  ["My earbuds stopped charging after 4 months. Voltkart sorted the warranty claim for me.", "Customer, Dehradun"],
  ["Ordered 25 power banks for our sales team with a GST bill. Smooth from start to end.", "Customer, Noida"]
 ],
 faqs: [
  ["How long does delivery take?", "Orders in Meerut and Delhi NCR reach in 1 to 3 days. Other cities take 3 to 6 working days."],
  ["What is your return policy?", "Faulty items can be replaced within 7 days of delivery. Unopened items can be returned within 7 days."],
  ["Do you offer cash on delivery?", "Yes, on orders up to ₹10,000 for most pin codes. A COD fee of ₹49 applies."],
  ["What does shipping cost?", "Shipping is free above ₹499. Below that, it is ₹49 anywhere in India."],
  ["How does warranty work?", "Most items carry a 1 year warranty from the maker. Message us with your order number and we handle the claim."],
  ["Will this work with my phone?", "Each product lists what it works with. If you are not sure, send us your phone or laptop model on WhatsApp."]
 ],
 extraTitle: "Offers",
 extraPage: "offers",
 jobs: [
  ["Combo deal", "Charger and cable together for ₹1,999", "This week"],
  ["Free screen guard", "With every phone case", "Till Sunday"],
  ["Office orders", "Special rates on 20 or more pieces", "On enquiry"],
  ["Student offer", "5% off laptop accessories with a college ID", "All year"]
 ],
 cases: [
  ["Sales team, Noida", "25 power banks and car chargers", "One GST bill and delivery to the office in 2 days"],
  ["Coaching centre, Meerut", "40 wireless mice and keyboards for a lab", "Tested before dispatch, set up in one afternoon"],
  ["Small hotel, Rishikesh", "Smart plugs for 16 room geysers", "Guests switch on hot water from the room"]
 ],
 locations: [["Store", "Abu Lane, Meerut"], ["Warehouse", "Partapur Industrial Area, Meerut"]],
 posts: [
  ["How many watts does my charger need?", "A simple guide for phones, tablets and laptops."],
  ["What does mAh mean on a power bank?", "How to work out how many charges you get."],
  ["Five smart plug ideas for your home", "Simple ways to switch things on a schedule."]
 ],
 clients: ["Noida Sales Hub", "Meerut Coaching Point", "Rishikesh River Stays", "Delhi Road Traders", "Ganga Nagar Offices", "Doon Valley Cafes"]
};
