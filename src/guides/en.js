// Free guides, English. hi.js and gu.js follow exactly the same shape and keys.
// Every fact here should stay true for any business; no promises of results.
module.exports = {
  lang: 'en',
  ui: {
    kick: 'Free guide',
    index: 'Free guides for small businesses',
    indexLead: 'Simple, step-by-step guides to get your business found and contacted online. Free to read, no sign-up.',
    steps: 'Step by step',
    tips: 'Tips that help',
    donts: 'Avoid these',
    time: 'Time needed',
    read: 'Read the guide',
    other: 'More free guides',
    helpTitle: 'Want us to do it for you?',
    helpText: 'We set this up as part of a website or as a fixed-price add-on, with GST shown upfront.',
    helpBtn: 'See prices',
    waBtn: 'Ask on WhatsApp',
    langs: 'Read this guide in',
    note: 'This guide is general information. App menus and Google pages change over time, so names of buttons may differ slightly on your phone.'
  },
  guides: [
    {
      slug: 'google-maps',
      icon: 'bi-geo-alt',
      title: 'How to get your business on Google Maps',
      desc: 'Create your free Google Business Profile so customers find your shop, timings and phone number on Google Search and Maps.',
      time: 'About 30 minutes, plus a few days for verification',
      intro: 'When someone searches "near me", Google shows businesses with a Google Business Profile first on the map. The profile is free, and you can create it yourself from your phone.',
      steps: [
        ['Sign in with a Google account', 'Use a Gmail account that you will keep for the business. Open google.com/business on your phone or computer and tap Manage now.'],
        ['Enter your business name', 'Type your real business name exactly as it is on your board. Do not add extra words like "best" or your city. Google can suspend profiles that do this.'],
        ['Choose your category', 'Pick the category that describes your main business, for example "Dentist" or "Hardware store". You can add more categories later.'],
        ['Add your location or service area', 'If customers visit you, add your shop address and place the pin correctly on the map. If you visit customers at home, add the areas you serve instead.'],
        ['Add your phone number and website', 'Use the number you answer during working hours. If you do not have a website yet, you can skip this and add it later.'],
        ['Verify your business', 'Google asks you to prove the business is yours. It may offer a phone call, SMS, email, a short video of your shop, or a postcard. The options depend on your business, and verification can take a few days.'],
        ['Complete your profile', 'Add opening hours, holiday hours, at least 5 clear photos (outside, inside, products or work), a short description and your products or services. Complete profiles are easier for customers to trust.']
      ],
      tips: [
        'Keep the same name, address and phone number on your website, WhatsApp and Google profile.',
        'Add new photos every month, such as new stock, recent work or your team.',
        'Reply to every review, good or bad, politely and within a few days.',
        'Update your hours before festivals and holidays so customers do not find you closed.'
      ],
      donts: [
        'Do not create two profiles for the same shop.',
        'Do not use a virtual office or a P.O. box as your address.',
        'Do not pay anyone who promises to put you "first on Google". Nobody can promise a position.'
      ],
      service: 'gbp'
    },
    {
      slug: 'whatsapp-catalogue',
      icon: 'bi-whatsapp',
      title: 'How to set up a WhatsApp Business catalogue',
      desc: 'Show your products or services with photos and prices inside WhatsApp, and share one link that opens your full catalogue.',
      time: 'About 1 hour for 20 items',
      intro: 'Many customers would rather message than call. A WhatsApp Business catalogue lets them see what you sell, with photos and prices, without waiting for you to send pictures one by one.',
      steps: [
        ['Install WhatsApp Business', 'Download the free WhatsApp Business app from the Play Store or App Store. You can move your existing business number to it; your chats stay.'],
        ['Fill in your business profile', 'Add your business name, category, address, hours, a short description and your logo or shop photo as the profile picture.'],
        ['Open the catalogue', 'In the app, open the menu, go to Business tools (called Tools on some phones) and tap Catalogue.'],
        ['Add your first item', 'Tap Add new item. Add clear photos, the item name, the price (optional), a short description and, if you have one, a link to the item on your website.'],
        ['Group items into collections', 'Put similar items together, for example "Cakes" and "Cookies", or "Hair" and "Skin". Customers find things faster.'],
        ['Share your catalogue link', 'From the catalogue screen, use the share option to copy your catalogue link. Put it in your WhatsApp status, on your website and in replies to new customers.']
      ],
      tips: [
        'Use real photos taken in daylight on a plain background.',
        'Write prices clearly. If a price changes often, write "from" with a starting price.',
        'Set up quick replies for common questions like timings, delivery areas and payment options.',
        'Hide items that are out of stock instead of deleting them, so you can show them again later.'
      ],
      donts: [
        'Do not list items that WhatsApp does not allow, such as medicines that need a prescription. Items are checked against WhatsApp\'s commerce rules.',
        'Do not send bulk messages to people who have not messaged you first. It can get your number blocked.',
        'Do not copy photos from other websites; use your own.'
      ],
      service: 'wa'
    },
    {
      slug: 'google-reviews',
      icon: 'bi-star-half',
      title: 'How to get more Google reviews, the right way',
      desc: 'Simple ways to ask happy customers for Google reviews, reply to every review and stay within Google\'s rules.',
      time: '10 minutes to set up, then a habit',
      intro: 'Most people read reviews before they choose a business. You cannot buy good reviews, but you can make it very easy for happy customers to leave one.',
      steps: [
        ['Get your review link', 'Open your Google Business Profile and look for "Ask for reviews" or "Get more reviews". Copy the short link it gives you.'],
        ['Make a QR code', 'Turn the link into a QR code and print it on a small card at your counter, on bills or on your delivery bags.'],
        ['Ask at the right moment', 'Ask when the customer is happy: after a good meal, a finished job or a successful treatment. Keep it simple: "It would really help us if you could share a review on Google."'],
        ['Send the link on WhatsApp', 'Send a short thank-you message with the link the same day, while the experience is fresh.'],
        ['Reply to every review', 'Thank people by name for good reviews. For bad reviews, apologise for the experience, stay calm, and offer to fix it on a call. Other customers read your replies.']
      ],
      tips: [
        'Ask every customer, not only the ones you think will be happy.',
        'Make it part of your routine, for example in the message you send with the bill.',
        'Use what reviewers say to improve your service, and thank them when you do.'
      ],
      donts: [
        'Do not pay for reviews or offer discounts or gifts in return for reviews. This is against Google\'s rules.',
        'Do not write reviews for your own business or ask your staff or family to do it.',
        'Do not argue with unhappy reviewers in public replies.'
      ],
      service: 'reviews'
    }
  ]
};
