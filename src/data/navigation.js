/**
 * Site navigation. An item with `children` becomes a dropdown on desktop
 * (and a plain list of links inside the mobile menu).
 */
export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/features/', label: 'Features' },
  { href: '/channels/', label: 'Channels' },
  { href: '/installation/', label: 'Install Guides' },
  { href: '/reseller/', label: 'Reseller' },
  {
    label: 'Support',
    href: '/support/',
    children: [
      { href: '/support/', label: 'Help centre', text: 'Answers for logins, playback and setup' },
      { href: '/faq/', label: 'FAQ', text: 'Quick answers before you buy' },
      { href: '/devices/', label: 'Devices', text: 'Every screen the service plays on' },
      { href: '/blog/', label: 'Blog', text: 'Long-form IPTV how-tos' },
      { href: '/contact/', label: 'Contact', text: 'Message the team any time' },
    ],
  },
];

/** Extra links shown only in the mobile menu. */
export const mobileExtraNav = [
  { href: '/free-trial/', label: 'Free trial' },
  { href: '/about-us/', label: 'About us' },
];

export const footerNav = [
  {
    title: 'Explore',
    links: [
      { href: '/pricing/', label: 'Prices & plans' },
      { href: '/free-trial/', label: 'Free trial' },
      { href: '/features/', label: 'Features' },
      { href: '/channels/', label: 'Channels' },
      { href: '/devices/', label: 'Devices' },
      { href: '/order/', label: 'Order online' },
    ],
  },
  {
    title: 'Install',
    links: [
      { href: '/installation/firestick/', label: 'Firestick' },
      { href: '/installation/samsung-tv/', label: 'Samsung TV' },
      { href: '/installation/lg-tv/', label: 'LG TV' },
      { href: '/installation/apple-tv/', label: 'Apple TV' },
      { href: '/installation/mag/', label: 'MAG box' },
      { href: '/installation/', label: 'Every install guide' },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '/support/', label: 'Help centre' },
      { href: '/faq/', label: 'FAQ' },
      { href: '/blog/', label: 'Blog' },
      { href: '/contact/', label: 'Contact' },
      { href: '/reseller/', label: 'Reseller panel' },
      { href: '/about-us/', label: 'About us' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/terms-of-service/', label: 'Terms of Service' },
      { href: '/privacy-policy/', label: 'Privacy Policy' },
      { href: '/refund-policy/', label: 'Refund Policy' },
      { href: '/dmca/', label: 'DMCA' },
    ],
  },
];
