/** Marketing blocks. Every claim in this file must stay true for Zorba IPTV. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & shows' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, week in and week out', text: 'League games, cup nights and international tournaments, with the kick-off times shown in the guide so a fixture never catches you off guard.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'American leagues', text: 'NFL, NBA, MLB and NHL on the national sports networks, plus extra game channels that appear around the busiest fixtures.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and combat sport', text: 'Grand Prix weekends, boxing nights and MMA cards each have a folder, so Saturday evening needs no hunting.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A 200,000+ title VOD library', text: 'Recent releases and old favourites, each with artwork, a score and a short synopsis you can read before pressing play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets by season', text: 'Series are split into seasons and episodes, so you can begin at the pilot or pick up right after the last episode you saw.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf for 4K', text: 'Ultra HD channels and titles share one group, with Full HD versions close by for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News from morning to midnight', text: 'National and international bulletins all day, and live coverage when a big story breaks.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major US networks with their local affiliates, grouped by city and showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music and lifestyle', text: 'Nature, travel, cooking, reality and music channels for the evenings when no match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoon and kids channels sit in their own folder, and many players let you keep that folder apart from the grown-up groups.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and all-ages films in the on-demand library, ready for a rainy Sunday.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy in homes where more than one language is spoken.' },
];

export const steps = [
  { n: 1, title: 'Choose a plan', text: 'Pick 3, 6 or 12 months and one, two or three screens on the [pricing page](/pricing/), or begin with a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send the WhatsApp message', text: `The order form writes the text for you. Once payment is arranged, your [Xtream, M3U or MAG login](${LOGIN}) arrives in the same chat.`, href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and watch', text: 'Follow the [guide for your device](/installation/), type the login and the list loads. If anything is unclear, a person answers on WhatsApp.', href: '/installation/', cta: 'Find your guide' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All captures' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'News & TV' },
  { id: 'vod', label: 'Movies & shows' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'sky-sports', cat: 'sport', tag: 'Football', image: S('zb-sky-sports'), title: 'A live football match from a UK sports group', text: 'A match plays in the preview while the group of sports channels, each with its current programme, runs down the left.' },
  { id: 'mercy-film', cat: 'vod', tag: 'Film', image: S('zb-mercy-film'), title: 'A film in the full-screen player', text: 'A thriller on screen with the playback bar below it and the movie categories listed in the side column.' },
  { id: 'nba-night', cat: 'sport', tag: 'Basketball', image: S('zb-nba-night'), title: 'An NBA package with a channel per game', text: 'Each game in the basketball group has its own numbered channel, and a live court is open in the preview.' },
  { id: 'ny-live', cat: 'live', tag: 'Local TV', image: S('zb-ny-live'), title: 'Local network feeds by city', text: 'A list of New York and Atlanta network affiliates beside a live camera feed, with a note when a channel has no guide data.' },
  { id: 'snoopy-kids', cat: 'vod', tag: 'Kids', image: S('zb-snoopy-kids'), title: 'A children’s film under a kids folder', text: 'An animated special playing in the player, with the kids and family categories shown on the left.' },
  { id: 'champions-replay', cat: 'sport', tag: 'Football', image: S('zb-champions-replay'), title: 'Champions League replay channels', text: 'A numbered list of replay channels for the competition, with a match open in the preview window.' },
  { id: 'nbc-shows', cat: 'live', tag: 'US networks', image: S('zb-nbc-shows'), title: 'An NBC network group with local stations', text: 'Dozens of NBC affiliates listed by city, each marked with its programme now and next, and a show playing above.' },
  { id: 'spider-film', cat: 'vod', tag: 'Film', image: S('zb-spider-film'), title: 'A superhero film from the 4K movies folder', text: 'A scene from an action film in the player, with the 4K movies category highlighted in the list.' },
  { id: 'outcome-film', cat: 'vod', tag: 'Drama', image: S('zb-outcome-film'), title: 'A new drama in the on-demand section', text: 'A recent drama playing from the Apple-style movies category, with the title and playback controls visible.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: 'Up to 4K picture', text: 'Many channels and titles stream in 4K Ultra HD and the rest in Full HD. What reaches your screen also depends on the source, your TV and [your connection](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A guide in the player', text: 'In supported apps the [EPG](/support/troubleshooting/#empty-guide) lists what is on now and next, so you stop flicking through channels to find the game.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Add a player app to a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login styles', text: `Xtream Codes, M3U link or MAG portal, whichever your app wants. The [login types article](${LOGIN}) explains them in everyday words.` },
  { icon: 'grid', title: 'A line-up that is easy to scan', text: 'Sport, news, movies, kids and world TV are sorted by type and country, so the [channel line-up](/channels/) reads quickly.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'You decide how many screens play together. The app can be installed anywhere; the [plan](/pricing/) limits only simultaneous streams.' },
  { icon: 'chat', title: 'Help from a real person', text: 'Write to the [support team](/support/) on WhatsApp at any hour. Someone looks at your setup and answers with a fix, not a canned reply.' },
  { icon: 'gift', title: 'Try it before you pay', text: 'Request a [free trial](/free-trial/) and check the picture on your own TV and broadband first.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'A [free trial](/free-trial/) lets you test Zorba IPTV on your own screen before you order.' },
  { icon: 'plans', title: 'The price you see is the price', text: '[Every plan card](/pricing/) shows length, screens and the full total. No contract, no add-ons later.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Aimed at viewers in the USA, Canada and Europe, with channels gathered from all over the world.' },
];
