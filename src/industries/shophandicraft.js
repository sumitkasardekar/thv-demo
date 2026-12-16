// Online shop sample (shared shop template, see src/shop.js). Brand, people and prices are made up.
module.exports = {
 shop: true,
 city: "Jaipur",
 icon: "bi-palette2",
 brand: "Kalaghar Crafts",
 short: "Kalaghar",
 tagline: "Handmade decor and gifts from artisans across India",
 p: "#1E4E79", s: "#EEF3F9", a: "#C2410C", ink: "#0F1F33",
 font: "Fraunces",
 intro: "Blue pottery, brass, dhokra, paintings, rugs and lamps, made by hand in artisan clusters from Jaipur to Bastar. Order online or on WhatsApp, packed safely for delivery across India.",
 cta: "Order on WhatsApp",
 stats: [["7,800+", "Homes decorated"], ["150+", "Artisan families"], ["18", "Craft clusters"], ["4.7/5", "Average rating"]],
 services: [
  ["Free shipping above ₹1,999", "Across India, with bubble wrap and a double box for fragile items."],
  ["Cash on delivery", "Pay when the parcel reaches you, on orders up to ₹10,000."],
  ["Breakage cover", "If anything arrives broken, send a photo and we send a new one."],
  ["Gift wrapping", "Handmade paper wrap and a note in your words."],
  ["Custom sizes", "Rugs, paintings and lamps made to your size on request."],
  ["Corporate gifting", "Gifts for clients and staff with your logo card."]
 ],
 segTitle: "Shop by category",
 segPage: "categories",
 segments: [
  ["Brass & Metal", "Urlis, dhokra and hammered copper."],
  ["Pottery & Ceramics", "Blue pottery and terracotta."],
  ["Wall Art", "Madhubani, pattachitra and hangings."],
  ["Textiles & Rugs", "Dhurries, kantha and cushion covers."],
  ["Lamps & Lighting", "Lanterns, diyas and table lamps."],
  ["Gifts & Pooja", "Thalis, coasters and gift sets."]
 ],
 catIcons: ["bi-brightness-alt-high", "bi-cup", "bi-easel", "bi-suit-diamond", "bi-lamp", "bi-gift"],
 // The first 8 products are featured on the home page.
 products: [
  { name: "Blue pottery vase, 10 inch", cat: "Pottery & Ceramics", price: 1299, mrp: 1499, desc: "Hand-painted Jaipur blue pottery with a floral pattern.", badge: "Popular", ph: 1 },
  { name: "Dhokra elephant, 6 inch", cat: "Brass & Metal", price: 1799, desc: "Lost-wax cast by artisan families in Bastar. Each piece is a little different.", badge: "Handmade" },
  { name: "Madhubani painting, 12 x 16 inch", cat: "Wall Art", price: 2499, desc: "Natural colours on handmade paper, painted in Bihar." },
  { name: "Block print cotton dhurrie, 4 x 6 ft", cat: "Textiles & Rugs", price: 2999, mrp: 3499, desc: "Flat-woven and hand block printed. Easy to wash." },
  { name: "Brass urli bowl, 10 inch", cat: "Brass & Metal", price: 2199, desc: "For floating flowers and diyas at the entrance.", badge: "Popular" },
  { name: "Akash kandil, festive lantern", cat: "Lamps & Lighting", price: 699, desc: "Hanging paper and cloth lantern with a long tail, for Diwali and weddings.", ph: 5 },
  { name: "Brass pooja thali set", cat: "Gifts & Pooja", price: 1499, desc: "Thali, diya, bell and kumkum box in a gift box.", badge: "Gift pick" },
  { name: "Terracotta planter pair", cat: "Pottery & Ceramics", price: 699, desc: "Two hand-painted pots for balconies and windows." },
  { name: "Pattachitra wall plate", cat: "Wall Art", price: 1499, desc: "Painted on a cloth base by artists in Odisha." },
  { name: "Mirror work wall hanging", cat: "Wall Art", price: 1199, desc: "Embroidered panel with small mirrors and tassels." },
  { name: "Kantha throw", cat: "Textiles & Rugs", price: 1899, desc: "Layers of old cotton saris joined with running stitch." },
  { name: "Sanganeri cushion covers, set of 2", cat: "Textiles & Rugs", price: 899, desc: "16 x 16 inch, hand block printed cotton." },
  { name: "Brass diya set of 5", cat: "Lamps & Lighting", price: 899, desc: "Solid brass diyas for festivals and daily pooja.", ph: 3 },
  { name: "Mosaic glass tea light holder", cat: "Lamps & Lighting", price: 599, desc: "Hand-set coloured glass pieces that glow when the candle is lit.", ph: 4 },
  { name: "Hand-painted ceramic table lamp", cat: "Lamps & Lighting", price: 2799, mrp: 3199, desc: "Ceramic base with a cotton shade. Bulb not included." },
  { name: "Marble inlay coasters, set of 4", cat: "Gifts & Pooja", price: 799, desc: "White marble with a coloured stone inlay pattern." },
  { name: "Hammered copper bottle, 1 litre", cat: "Brass & Metal", price: 999, desc: "Hand-hammered finish with a screw cap." }
 ],
 ship: { free: 1999, fee: 99, cod: 49, pin: "3" },
 steps: [
  ["Pick a piece", "Browse online or ask us for more photos on WhatsApp."],
  ["Order your way", "Add to cart or send us a WhatsApp message."],
  ["Packed for the road", "Bubble wrap, foam corners and a double box."],
  ["Delivered to your door", "In 2 to 7 working days across India."]
 ],
 reviews: [
  ["The blue pottery vase is the first thing guests notice. It came wrapped like a gift.", "Customer, Kolkata"],
  ["We ordered 40 brass diya sets for our clients. Each one had our card inside.", "Office manager, Gurugram"],
  ["The dhurrie size was made to fit our hall. Took two weeks, worth the wait.", "Customer, Chandigarh"]
 ],
 faqs: [
  ["How long does delivery take?", "Orders in Rajasthan reach in 2 to 3 days. Other cities take 4 to 7 working days."],
  ["What is your return policy?", "Return unused items in the original packing within 7 days. Custom-size and personalised pieces cannot be returned."],
  ["Do you offer cash on delivery?", "Yes, on orders up to ₹10,000 for most pin codes. A small COD fee of ₹49 applies."],
  ["What if something arrives broken?", "Send a photo of the item and the box within 48 hours. We send a new piece at no cost."],
  ["What does shipping cost?", "Shipping is free above ₹1,999. Below that, it is ₹99 anywhere in India."],
  ["Will my piece look exactly like the photo?", "Handmade pieces vary a little in colour and shape. That is part of their charm."]
 ],
 extraTitle: "Offers",
 extraPage: "offers",
 jobs: [
  ["Diwali decor week", "12% off on lamps and diyas", "Till Sunday"],
  ["Free gift wrapping", "On every order above ₹999", "All year"],
  ["Buy 3 wall art pieces", "Get the lowest priced one at half price", "This month"],
  ["Corporate gift rates", "Special prices on 25 or more pieces", "On enquiry"]
 ],
 cases: [
  ["Boutique hotel, Udaipur", "Lamps, rugs and wall art for 22 rooms", "Every room styled in one order"],
  ["Office Diwali gifts, Gurugram", "40 brass diya sets with logo cards", "Delivered to each client before Dhanteras"],
  ["New home, Kolkata", "Pooja corner and living room decor", "Planned over a video call and shipped in one box"]
 ],
 locations: [["Craft studio", "Johari Bazaar, Jaipur"], ["Warehouse", "Sitapura Industrial Area, Jaipur"]],
 posts: [
  ["How to care for brass and copper", "Simple home cleaning with lemon, salt and tamarind."],
  ["Five Indian crafts to know", "Blue pottery, dhokra, madhubani, kantha and pattachitra."],
  ["Styling a pooja corner in a small flat", "Ideas that fit a shelf or a wall niche."]
 ],
 clients: ["Lakeview Heritage Hotel", "Northstar Consulting", "Saffron Table Restaurant", "Aangan Cafés", "Brightline Architects", "Vatika Events"]
};
