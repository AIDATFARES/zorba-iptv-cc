/**
 * Zorba IPTV — central business configuration.
 *
 * Every statement the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * rather than guessing. Only enter facts that are true for Zorba IPTV.
 */

export const site = {
  name: 'Zorba IPTV',
  shortName: 'Zorba IPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['ZorbaIPTV', 'Zorba TV', 'Zorba-IPTV', 'Zorba IPTV service', 'Zorba IPTV subscription', 'Zorba', 'zorba-iptv.cc'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-08',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.zorba-iptv.cc',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live sport, news, films and series in up to 4K on the TV, phone or computer you already have.',
  description:
    'Zorba IPTV (also written ZorbaIPTV or Zorba TV): the best IPTV subscription for the USA, Canada and Europe, with 50,000+ channels, 200,000+ VOD titles in 4K, a free trial and 24/7 help.',
  ogImage: '/og/zorba-share.png',
  themeColor: '#0f5c4a',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hello Zorba IPTV, could you walk me through your IPTV plans?',
  header: 'Hi Zorba IPTV, I have a question before I order.',
  support: 'Hi Zorba IPTV, I need some help with my setup.',
  help: (topic) => `Hi Zorba IPTV, I read "${topic}" in your help centre and I still need a hand.`,
  installation: (device) => `Hi Zorba IPTV, can you help me install the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello Zorba IPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. How do we continue?`,
  planPrice: (planLabel, devices, price) =>
    `Hello Zorba IPTV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. How do we continue?`,
  channels: 'Hi Zorba IPTV, can you check whether a few channels I watch are in your line-up?',
  category: (name) => `Hi Zorba IPTV, I would like to know more about your ${name} section.`,
  freeTrial: 'Hello Zorba IPTV, I would like to test the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hello Zorba IPTV, I am interested in the ${credits}-credit reseller package (${price}).`
      : 'Hello Zorba IPTV, I would like details about your reseller program.',
  resellerDemo: 'Hello Zorba IPTV, could I see a demo of the reseller panel before buying credits?',
  footer: 'Hi Zorba IPTV, I have a question for the team.',
};
