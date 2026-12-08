/**
 * Zorba IPTV help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'First steps',
    seoTitle: 'Zorba IPTV – First Steps: Order, Login, First Channel',
    metaDescription: 'Zorba IPTV: the best IPTV subscription starts with one WhatsApp message, an Xtream, M3U or MAG login and a free player app for 50,000+ channels.',
    intro: 'Your first day with the service: how an order works, which login you receive, what kind of app to install and how to reach the first channel.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How an order works',
        body: [
          'Pick a length and a number of screens on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already written, so all that is left is pressing send.',
          'A member of the Zorba IPTV team replies in that chat, confirms the total and the way to pay, and then switches your line on. No payment is ever taken on this website.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: which login do I get?',
        body: [
          'An **Xtream Codes** login has three parts: a server address, a username and a password. Most current players prefer it, because it brings in the channel groups, the guide, films and series in one go.',
          'An **M3U link** is a single web address holding the whole playlist. It suits VLC, older apps and some Smart TV players. A **MAG portal** is an address typed into a MAG box, which identifies your box by its MAC address.',
          'Tell us which device you own and we send the login that fits. Every [device guide](/installation/) shows where each detail goes.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Zorba IPTV is watched in player apps built by independent developers. The best choice depends on your hardware, so the team names a player that currently works well on your model.',
          'Once it is installed, open the [guide for your device](/installation/). The player can be on any number of devices; your plan only limits how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Open the player, choose the login type we sent and enter the details exactly as written. Wait while the channel list and guide download; on a slow line this can take a few minutes.',
          'When the groups appear, start any channel to confirm playback, then star your favourites. If the list stays empty, see [the login error article](/support/troubleshooting/#login-error).',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Asking for the free trial',
        body: [
          'Go to the [free trial page](/free-trial/), tell us your device, your player and a couple of channels you care about, and press send. WhatsApp opens with the text ready.',
          'We answer with test access. Use it on the TV you will really watch on, at the hours you usually watch, and decide afterwards whether to pick a [plan](/pricing/).',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Fixing problems',
    seoTitle: 'Zorba IPTV: Fix Buffering, Login Errors and a Blank Guide',
    metaDescription: 'Zorba IPTV fixes for the #1 IPTV service: stop buffering, solve a refused login, refill an empty TV guide or wake a dead channel, with 24/7 WhatsApp help.',
    intro: 'Short remedies for the problems we hear most. When none of them works, the team answers on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Open two or three different channels. If all of them stall, the cause is almost always your connection or Wi-Fi, so move closer to the router or plug in a cable and close other downloads.',
          'If only one channel stalls, note its name and send it to us. The [buffering article](/blog/fix-iptv-buffering/) lists seven checks in a sensible order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Retype the details instead of pasting them. Look for capital letters, a zero that is the letter O, and a space at the end. A server address must begin with http:// and finish with its port.',
          'Check that your plan has not run past its end date and that you are not streaming on more screens than it allows. Still stuck? [Send a screenshot](/contact/) of the error.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data can take a few minutes to download after the first sign-in, so give it time on a slow line.',
          'If it stays blank, use Refresh EPG or Update guide in the player settings and restart the app. Not every player shows a guide for every group; tell us your app and we check.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel will not start',
        body: [
          'Test a few other channels first. If they work, the problem is limited to that channel, and sources occasionally have short outages.',
          'Send us the channel name and the time you tried on [WhatsApp](/contact/). The team checks it and, if needed, points you to a working alternative.',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache, then restart the device. If it still closes, uninstall the player and install it again; your login does not disappear, you type it once more.',
          'On a Fire TV Stick, free some storage by removing apps you never use. Ask us for a different player if one app keeps failing on your model.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payment',
    seoTitle: 'Zorba IPTV – Billing Help: Renewals, Screens and Refunds',
    metaDescription: 'Zorba IPTV billing help for the best IPTV subscription: renew a plan, add a screen and use the 5-day refund window. Plans from $35, no automatic renewal.',
    intro: 'Renewing, adding a screen, asking for a refund and keeping your login to yourself.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Nothing renews by itself. When your plan is close to its end date, message the team and choose a new length from the [pricing page](/pricing/); the extra time is added to your line.',
          'Renew a few days early and your channels never go dark.',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen for another room? Send your current plan on [WhatsApp](/contact/) and we explain the price to add a screen for the time you have left.',
          'Remember that two screens on the same length cost 10% less than two separate single-screen plans.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault prevents you watching and support cannot fix it, you may ask for a refund within 5 days of purchase. The full terms are in the [refund policy](/refund-policy/).',
          'Contact us first; most faults, such as a [refused login](/support/troubleshooting/#login-error), are solved in minutes.',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login belongs to your household. Do not post it online or give it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
