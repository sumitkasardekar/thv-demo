// Online shop sample (shared shop template, see src/shop.js). Brand, people and prices are made up.
module.exports = {
 shop: true,
 city: "Jalandhar",
 icon: "bi-handbag",
 brand: "Saanjh Studio",
 short: "Saanjh",
 tagline: "Everyday cotton and linen clothing, designed and stitched in Punjab",
 p: "#3B3355", s: "#F1EFF7", a: "#B5462A", ink: "#17142A",
 font: "DM Sans",
 intro: "Shirts, kurtas, co-ord sets, tees and trousers in cotton and linen, designed in our Jalandhar studio and stitched in small batches by our own team. Sizes XS to 3XL, honest fabric details and easy exchanges.",
 cta: "Order on WhatsApp",
 stats: [["50,000+", "Orders shipped"], ["4 years", "Designing in Jalandhar"], ["38", "Tailors on our team"], ["4.6/5", "Average rating"]],
 services: [
  ["Free shipping above ₹999", "Across India, in recycled paper mailers."],
  ["Cash on delivery", "Pay when the parcel arrives, on orders up to ₹6,000."],
  ["Free size exchange", "Exchange for another size within 15 days."],
  ["Sizes XS to 3XL", "Every design in eight sizes with a clear size chart."],
  ["Fabric details on every page", "GSM, weave and wash care, written plainly."],
  ["New drops every month", "Small batches, so popular colours sell out."]
 ],
 segTitle: "Shop by category",
 segPage: "categories",
 segments: [
  ["Shirts", "Linen and cotton, relaxed and regular fits."],
  ["Kurtas", "Short and long kurtas for men and women."],
  ["Co-ord Sets", "Matching tops and bottoms."],
  ["T-shirts", "Heavy cotton tees and polos."],
  ["Trousers", "Chinos, linen pants and joggers."],
  ["Dresses", "Easy cotton dresses for daily wear."]
 ],
 catIcons: ["bi-person-badge", "bi-person-standing-dress", "bi-columns-gap", "bi-person", "bi-person-walking", "bi-flower2"],
 // The first 8 products are featured on the home page.
 products: [
  { name: "Linen shirt, relaxed fit, sage", cat: "Shirts", price: 1799, mrp: 2199, desc: "Pure linen, 150 GSM, with coconut shell buttons. Gets softer with each wash.", badge: "Popular", ph: 3 },
  { name: "Cotton co-ord set, rust", cat: "Co-ord Sets", price: 2499, desc: "Boxy shirt and wide leg pants in breathable cotton slub.", badge: "New drop", ph: 4 },
  { name: "Heavy cotton tee, off white", cat: "T-shirts", price: 799, desc: "240 GSM combed cotton with a dropped shoulder.", ph: 5 },
  { name: "Short kurta, indigo block print", cat: "Kurtas", price: 1399, mrp: 1599, desc: "Hand block printed cotton with a band collar.", badge: "Handmade", ph: 6 },
  { name: "Linen pants, drawstring", cat: "Trousers", price: 1699, desc: "Relaxed fit with deep pockets and an elastic back.", ph: 7 },
  { name: "Tiered cotton dress, mustard", cat: "Dresses", price: 1999, desc: "Midi length with pockets and adjustable straps.", ph: 8 },
  { name: "Oxford shirt, regular fit, blue", cat: "Shirts", price: 1499, desc: "Classic cotton oxford with a button down collar." },
  { name: "Long kurta, white chikan", cat: "Kurtas", price: 1899, desc: "Light cotton with hand embroidery from Lucknow." },
  { name: "Polo tee, pique cotton, navy", cat: "T-shirts", price: 999, desc: "Two button placket and ribbed collar." },
  { name: "Stretch chinos, khaki", cat: "Trousers", price: 1599, mrp: 1899, desc: "Cotton with a little stretch, slim tapered fit." },
  { name: "Joggers, french terry, grey", cat: "Trousers", price: 1299, desc: "Soft looped cotton with zip pockets." },
  { name: "Linen co-ord set, sand", cat: "Co-ord Sets", price: 3299, desc: "Short sleeve shirt and matching shorts in pure linen." },
  { name: "Shirt dress, striped", cat: "Dresses", price: 1899, desc: "Cotton shirt dress with a tie belt." },
  { name: "Graphic tee, Punjab fields print", cat: "T-shirts", price: 899, desc: "Screen printed in water based inks on soft cotton." },
  { name: "Nehru collar kurta, olive", cat: "Kurtas", price: 1599, desc: "Cotton linen blend, straight hem, side slits." },
  { name: "Cuban collar shirt, printed", cat: "Shirts", price: 1599, desc: "Rayon with a camp collar, for holidays and evenings." }
 ],
 ship: { free: 999, fee: 79, cod: 49, pin: "1" },
 steps: [
  ["Find your size", "Use the size chart or send us your usual size on WhatsApp."],
  ["Order your way", "Add to cart or send us a WhatsApp message."],
  ["Checked and packed", "Each piece is checked, folded and packed in a paper mailer."],
  ["At your door", "In 2 to 6 working days across India."]
 ],
 reviews: [
  ["The linen shirt fits exactly as the size chart said. Already ordered a second colour.", "Customer, Delhi"],
  ["I exchanged my co-ord set for a size up. The new one reached in four days.", "Customer, Pune"],
  ["Heavy tees that hold their shape after many washes. Good value.", "Customer, Chandigarh"]
 ],
 faqs: [
  ["How long does delivery take?", "Orders in Punjab and Delhi NCR reach in 1 to 3 days. Other cities take 3 to 6 working days."],
  ["What is your return policy?", "Exchange for another size within 15 days. Unworn items with tags can be returned within 7 days for a refund."],
  ["Do you offer cash on delivery?", "Yes, on orders up to ₹6,000 for most pin codes. A COD fee of ₹49 applies."],
  ["What does shipping cost?", "Shipping is free above ₹999. Below that, it is ₹79 anywhere in India."],
  ["How do I find my size?", "Each product has a size chart in inches. Measure a shirt that fits you well and compare, or ask us on WhatsApp."],
  ["Will linen shrink?", "Our linen is pre washed. It may shrink a little if dried on high heat, so dry it in shade."]
 ],
 extraTitle: "Offers",
 extraPage: "offers",
 jobs: [
  ["New drop", "Linen summer edit is live", "This week"],
  ["Buy 2 tees", "Get 10% off the pair", "All year"],
  ["End of season", "Up to 30% off on last sizes", "Till stocks last"],
  ["Team wear", "Custom tees and shirts for 30 or more", "On enquiry"]
 ],
 cases: [
  ["Startup, Gurugram", "Custom printed tees for 60 staff", "Sizes collected on a form and delivered in 10 days"],
  ["Wedding, Amritsar", "Matching kurtas for 18 family members", "Three colours, all sizes, one delivery"],
  ["Cafe chain, Chandigarh", "Linen aprons and shirts for 4 outlets", "Repeat orders every season"]
 ],
 locations: [["Design studio", "Model Town, Jalandhar"], ["Stitching unit", "Focal Point, Jalandhar"]],
 posts: [
  ["How to care for linen clothes", "Wash, dry and iron tips that keep linen soft."],
  ["What does GSM mean on a t-shirt?", "How fabric weight changes how a tee feels."],
  ["Five ways to wear a co-ord set", "Wear it together or mix the pieces."]
 ],
 clients: ["Gurugram Startup Hub", "Amritsar Wedding Co", "Chandigarh Brew Cafes", "Model Town Gym", "Doaba Cricket Club", "Jalandhar Design School"]
};
