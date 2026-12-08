export const faqCategories = [
  {
    id: 'basics',
    title: 'About Zorba IPTV',
    items: [
      { q: 'What is Zorba IPTV in plain words?', a: 'Zorba IPTV is a paid streaming service for live television and on-demand films and series. Instead of a dish or a cable box, the picture travels over your home internet to a free player app. Install the app on a TV, stick, phone or computer, sign in with the details we send, and the channel list opens. Each popular device has its own [setup guide](/installation/).' },
      { q: 'How do I write the name: Zorba IPTV, ZorbaIPTV or Zorba TV?', a: 'All three are the same service. Customers type Zorba IPTV, ZorbaIPTV, Zorba-IPTV or Zorba TV, and the team answers to every one of them. The only official website is zorba-iptv.cc.' },
      { q: 'What is included in every subscription?', a: 'Each plan unlocks 50,000+ live channels, 200,000+ VOD films and series, 4K and Full HD picture and a built-in TV guide. Plans differ in two ways only: how long they last and how many screens may play together. The [channels page](/channels/) shows how the line-up is sorted.' },
      { q: 'Is there a free trial?', a: 'Yes. Ask for a [free trial](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and your own broadband before paying anything.' },
      { q: 'Where can I use it?', a: 'The service is built for homes in the USA, Canada and Europe, and the line-up also carries channels from many other regions. If you live elsewhere, [write to us first](/contact/) and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan last?', a: 'You can pick 3, 6 or 12 months for one, two or three screens. The [pricing page](/pricing/) puts the full price and the monthly equivalent side by side on every card.' },
      { q: 'What do you mean by a screen?', a: 'A screen is one device streaming at a given moment. The player can sit on every device you own; the plan only caps how many of them play together.' },
      { q: 'Is a two-screen plan cheaper than buying two single plans?', a: 'Yes. Two screens of the same length cost 10% less than two separate one-screen plans, which helps a shared household.' },
      { q: 'Can I add a screen or extend my plan later?', a: 'In most cases you can. Send your current plan on [WhatsApp](/contact/) and the team explains how to add a screen or lengthen the subscription.' },
      { q: 'Will my plan renew by itself?', a: 'No. This website stores no card details and takes no payment, so nothing renews silently. You choose when to renew, in the chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'Which devices can play it?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, plus Windows and Mac computers. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app should I choose?', a: 'It depends on your hardware. When you order, we name a player that runs well on your model. The [login types article](/support/getting-started/#login-types) explains what each kind of app asks you to type.' },
      { q: 'Can I watch while travelling?', a: 'Yes. The login works on any internet connection, as long as you keep within the number of screens in your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How do I receive my login?', a: 'After the order is confirmed we send an Xtream Codes login, an M3U link or a MAG portal address in the same WhatsApp chat. The [login types article](/support/getting-started/#login-types) shows when each one is used.' },
      { q: 'Is installation complicated?', a: 'No. You install one player, type the login and wait for the list to load, which takes a few minutes. Follow the [guide for your device](/installation/) or ask us to talk you through it.' },
      { q: 'Is the TV guide included?', a: 'Yes, the EPG comes with every plan and shows what is on now and next in players that support it. If it looks blank, the [empty guide fix](/support/troubleshooting/#empty-guide) normally solves it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Choose a plan on the pricing page or in the [order form](/order/). The team then confirms the payment steps and activates your line in the chat. Nothing is paid on this website.' },
      { q: 'What if it does not work on my setup?', a: 'If a technical fault stops you watching and support cannot repair it within 5 days of purchase, you can ask for a refund. Conditions are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How much internet speed do I need?', a: 'Plan on roughly 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable is steadier than Wi-Fi. The [buffering article](/blog/fix-iptv-buffering/) walks through the checks one by one.' },
      { q: 'One channel will not open. What should I try?', a: 'Open two other channels to rule out your connection, close and reopen the app, then [send us the channel name](/contact/). More ideas are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any hour. A real person replies to WhatsApp messages about setup, playback and your account, day and night.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial really cost nothing?', a: 'Nothing at all: no charge and no card details. You pay only if you later pick a [plan](/pricing/).' },
  { q: 'What can I try during the trial?', a: 'Test access to the same line-up that paying customers use, so you can open live channels, the TV guide and a 4K title on your own TV and connection.' },
  { q: 'How many days does it run?', a: 'The team tells you the exact length in the chat when it sends the access. It is meant to give you enough time to try your favourite channels at the hours you really watch.' },
  { q: 'What should I test?', a: 'Open the channels you watch most, start a 4K title, look at the TV guide and run the app on the device you will actually use. If anything stutters, the [buffering article](/blog/fix-iptv-buffering/) helps.' },
  { q: 'How do I request it?', a: 'Fill in the short form on this page. It opens WhatsApp with your answers already written, and you only press send.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month of one client connection. A 12-month, one-screen line takes 12 credits; a 3-month, two-screen line takes 6.' },
  { q: 'Who decides the retail price?', a: 'You do, based on your own market. The [profit calculator](/reseller/#calculator) gives a quick view of your margin.' },
  { q: 'How do I get panel access?', a: 'Pick a credit package and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are their first point of contact, and Zorba IPTV backs you up on WhatsApp day and night. Your customers can also read the public [setup guides](/installation/).' },
];
