/**
 * Zorba IPTV pricing configuration (every price on the site is read from here).
 *
 * - `price: null` shows "Price on request" and the CTA opens WhatsApp for that exact plan.
 * - `enabled: false` hides a duration everywhere (cards, table, order form).
 * - `compareAtPrice` is only rendered when it is a real previous price AND greater than `price`.
 * - "Save X% vs N-month plan" is CALCULATED against the shortest enabled plan of the same device count — never typed in.
 * - `badges` are optional labels; keep them truthful.
 *
 * 1-device prices from the owner playbook.
 * 2 devices = 2 × the 1-device price, with 10% off the 3-, 6- and 12-month plans (owner playbook).
 * 3 devices = 3 × the 1-device price (owner playbook).
 * 1-month and 24-month plans removed by the owner (playbook) (disabled, prices kept).
 */

export const pricingConfig = {
  currency: 'USD',
  currencySymbol: '$',
  deviceOptions: [1, 2, 3],
  defaultDevices: 1,

  durations: [
    { id: '1-month', months: 1, label: '1 Month', enabled: false },
    { id: '3-months', months: 3, label: '3 Months', enabled: true },
    { id: '6-months', months: 6, label: '6 Months', enabled: true },
    { id: '12-months', months: 12, label: '12 Months', enabled: true },
    { id: '24-months', months: 24, label: '24 Months', enabled: false },
  ],

  /** prices[devices][durationId] */
  prices: {
    1: {
      '1-month': { price: 14.99, compareAtPrice: null },
      '3-months': { price: 35.0, compareAtPrice: null },
      '6-months': { price: 49.99, compareAtPrice: null },
      '12-months': { price: 69.99, compareAtPrice: null },
      '24-months': { price: 119.99, compareAtPrice: null },
    },
    2: {
      '1-month': { price: 29.98, compareAtPrice: null },
      '3-months': { price: 63.0, compareAtPrice: 70.0 }, // 2 × 35 = 70, minus 10%
      '6-months': { price: 89.98, compareAtPrice: 99.98 }, // 2 × 49.99 = 99.98, minus 10%
      '12-months': { price: 125.98, compareAtPrice: 139.98 }, // 2 × 69.99 = 139.98, minus 10%
      '24-months': { price: 239.98, compareAtPrice: null },
    },
    3: {
      '1-month': { price: 44.97, compareAtPrice: null },
      '3-months': { price: 105.0, compareAtPrice: null },
      '6-months': { price: 149.97, compareAtPrice: null },
      '12-months': { price: 209.97, compareAtPrice: null },
      '24-months': { price: 359.97, compareAtPrice: null },
    },
  },

  /** Visual highlight. Set to a duration id, or null for none. */
  highlightedDuration: '12-months',
  badges: {
    '12-months': 'Recommended',
  },

  /**
   * Features included in every plan. Items with `requires` only show when that
   * fact in config/site.js is confirmed true.
   */
  features: [
    { text: '50,000+ live channels from many countries' },
    { text: '200,000+ VOD movies and series', requires: 'vodCount' },
    { text: '4K Ultra HD and Full HD picture', requires: 'maxQuality' },
    { text: 'TV guide (EPG) with now and next', requires: 'epgAvailable' },
    { text: 'Xtream Codes, M3U or MAG portal login' },
    { text: 'Smart TV, Fire TV, MAG, phone and PC apps' },
    { text: 'Real people on WhatsApp, 24/7', requires: 'supportHours' },
    { text: 'Catch-up on selected channels', requires: 'catchUpAvailable' },
  ],
};

/**
 * Reseller credit packages (owner playbook).
 * 1 credit = 1 month of service for one client connection.
 */
export const resellerConfig = {
  enabled: true,
  creditMeaning: '1 credit = 1 month of service for one client connection',
  packages: [
    { credits: 120, price: 399 },
    { credits: 240, price: 799 },
    { credits: 360, price: 1199 },
    { credits: 480, price: 1599 },
    { credits: 600, price: 1999 },
  ],
};
