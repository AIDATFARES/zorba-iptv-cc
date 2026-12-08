import { devices } from './devices';

/**
 * Install guides, one per supported device. The steps stay player-neutral: the Zorba IPTV
 * team tells each customer which login type applies (Xtream Codes, M3U or MAG portal)
 * and which player currently runs best on that hardware.
 */

const LOGIN = '/support/getting-started/#login-types';
const BUFFER = '/blog/fix-iptv-buffering/';

const loginStep = {
  title: 'Type in your Zorba IPTV login',
  body: `Use the [login type](${LOGIN}) from our WhatsApp message: Xtream Codes (server address, username, password) or an M3U link. Enter it field by field. Logins are case-sensitive, and a stray space after the password is the most common reason a sign-in is refused.`,
};

const firstLoadStep = {
  title: 'Let the list load, then star your favourites',
  body: 'The first time you sign in, the app downloads the channel list and the TV guide, which can take a minute or two. Once it settles, open a group, start a channel and mark the ones you watch most so they rise to the top.',
};

const sharedRequirements = [
  'An active Zorba IPTV plan or trial, with the login we sent on WhatsApp',
  'A steady internet line (on a TV, a network cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says my login is wrong',
    a: 'Type the details by hand instead of pasting them. Look for capital letters, a zero that is really the letter O, and a server address that must start with http:// and end with its port number. Still refused? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: `Restart the device and the router, use a cable if possible and pause large downloads on the network. Make sure you stay within the screens of [your plan](/pricing/). The [buffering article](${BUFFER}) lists every check in order.`,
  },
  {
    q: 'The TV guide shows nothing',
    a: 'Guide data can need a few minutes after the first sign-in. If it stays empty, choose Refresh EPG or Update guide in the player settings. The [empty guide fix](/support/troubleshooting/#empty-guide) has more detail.',
  },
];

const deviceGuides = {
  firestick: {
    intro: `A Fire TV Stick can turn nearly any HDMI television into a Zorba IPTV screen. You install one player from the Amazon Appstore, type your [login](${LOGIN}) once, and the channels are ready every time the TV wakes up.`,
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV television signed in to an Amazon account'],
    steps: [
      { title: 'Open Find and choose Search', body: 'On the Fire TV home screen move to Find, then Search. You can also hold the microphone button on the remote and say the name of the player we suggested.' },
      { title: 'Download the player', body: 'On the app page press Get or Download and wait until the button changes to Open. If you are unsure which player to pick, [ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player stutters or closes on its own', a: 'Go to Settings, Applications, Manage Installed Applications, choose the player, then Clear cache and Force stop. Restart the stick from Settings, My Fire TV. A nearly full stick is the usual culprit, so remove apps you never open.' },
    ],
  },
  'android-tv': {
    intro: 'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield all take their players from Google Play. After sign-in, Zorba IPTV behaves like any other channel app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV open the Apps tab and select Search for apps. On older Android TV models, start the Play Store from the app row.' },
      { title: 'Install the player', body: 'Search for the player we named, or the one mentioned on the [getting started page](/support/getting-started/), then press Install and Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its opening screen', a: 'Open Settings, Apps, select the player and clear its cache and data. Restart from Settings, System, Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro: 'Samsung Smart TVs run Tizen and offer several IPTV players in their store. Some accept your Zorba IPTV login directly on the TV; others show a device code that you activate on the player website. [LG owners](/installation/lg-tv/) follow a very similar path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, choose Apps and use the magnifier to look for the player we named.' },
      { title: 'Install and open it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate or sign in', body: 'Either type the [login](' + LOGIN + ') on the TV, or send us the device code on WhatsApp and we add the playlist for you.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The store does not show the player', a: 'Older Samsung models only list apps built for their Tizen version. [Tell us the model number](/contact/) and we suggest a player that fits it, or a Fire TV Stick as a simple alternative.' },
    ],
  },
  'lg-tv': {
    intro: 'LG televisions run webOS and install IPTV players from the LG Content Store. Once a player is in place, Zorba IPTV plays without any extra box, in the same way as on a [Samsung TV](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV with webOS, online and signed in to an LG account'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the remote and choose LG Content Store from the app row, then use Search to look for the player we named.' },
      { title: 'Install the app', body: 'Select Install and wait for the progress bar to finish, then press Launch.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app is missing from the store', a: 'Very old webOS versions only get a limited choice of apps. Send us the TV model on [WhatsApp](/contact/) and we advise a player or an external stick.' },
    ],
  },
  'apple-tv': {
    intro: 'Apple TV 4K and HD run tvOS, which has several polished IPTV players. With the Siri Remote you will have Zorba IPTV running in a few minutes, and many of the same apps also exist for [iPhone and iPad](/installation/iphone/).',
    requirements: ['An Apple TV HD or 4K signed in to an Apple ID'],
    steps: [
      { title: 'Open the App Store on the Apple TV', body: 'Choose the App Store tile on the home screen and search for the player we named.' },
      { title: 'Get the app', body: 'Press Get, confirm with your Apple ID if asked, and open the app once it has downloaded.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Typing the login with the remote is slow', a: 'On the Apple TV keyboard screen you can type from a nearby iPhone, which shows a keyboard prompt. That is far quicker than the on-screen letters.' },
    ],
  },
  mag: {
    intro: 'MAG boxes need no app. The box loads a portal address and recognises you by its MAC address, so setup means giving us the MAC and typing one address into the settings. Details on portals are in the [login types article](' + LOGIN + ').',
    requirements: ['A MAG box connected to the TV and the internet', 'The MAC address printed on the label under the box'],
    steps: [
      { title: 'Send us the MAC address', body: 'Read the MAC address on the sticker (it starts with 00:1A:79) and send it to us on [WhatsApp](/contact/) so we can link it to your plan.' },
      { title: 'Open the box settings', body: 'On the box press the Settings button on the remote, then choose System settings, Servers and Portals.' },
      { title: 'Type the portal address', body: 'Enter the portal name and the portal URL we sent you, save, and restart the box when it asks.' },
      { title: 'Check the channel list', body: 'After the reboot the box loads the portal and lists your channels. Give it a minute on the first start.' },
    ],
    troubleshooting: [
      { q: 'The box shows a portal error', a: 'Check that the URL is typed exactly, with no spaces, and that the box is online. If it still fails, send us a photo of the screen and the MAC address.' },
    ],
  },
  iphone: {
    intro: 'iPhone and iPad run the same kind of players as the Apple TV. That makes it easy to take Zorba IPTV with you, and to send the picture to a TV through [Apple TV](/installation/apple-tv/) or AirPlay at home.',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS, signed in to an Apple ID'],
    steps: [
      { title: 'Find a player in the App Store', body: 'Open the App Store, tap Search and enter the name of the player we suggested.' },
      { title: 'Install it', body: 'Tap Get, confirm with Face ID or your password and open the app.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The picture drops when I leave Wi-Fi', a: 'On mobile data the stream depends on signal strength. Try a lower quality inside the player settings, or move closer to a Wi-Fi network.' },
    ],
  },
  android: {
    intro: 'Android phones and tablets use the same players as [Android TV](/installation/android-tv/). Install one from Google Play, add your Zorba IPTV login, and the list is in your pocket.',
    requirements: ['An Android phone or tablet signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'Tap the Play Store icon, search for the player we named and tap Install.' },
      { title: 'Launch the app', body: 'Open it when the download ends and allow any permission it asks for, such as network access.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app is killed in the background', a: 'Some phones stop apps to save battery. In the phone settings, exclude the player from battery optimisation so playback is not interrupted.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can watch Zorba IPTV with a Microsoft Store player or by opening the playlist in a desktop player such as VLC. Both routes take only a few minutes.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, sign in as described in the next step. In VLC choose Media, Open Network Stream, paste your [M3U link](${LOGIN}) and press Play.` },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays just one channel', a: 'Open View, Playlist (Ctrl + L) to show every channel and move between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac you can watch Zorba IPTV in a native Mac App Store player, or open the playlist in VLC just as you would on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac running a recent macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, type your Zorba IPTV login. In VLC choose File, Open Network, paste your [M3U link](${LOGIN}) and click Open.` },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC open Window, Playlist to list every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'Apps from outside the App Store may need approval in System Settings, Privacy and Security. Download only from the App Store or the developer site, and [ask us](/contact/) if you doubt a source.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which app is best for ${d.short}?`,
          a: 'Apps change fast, so the [Zorba IPTV team](/contact/) names one that works well on your exact model right now. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. How many can stream at the same moment depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
