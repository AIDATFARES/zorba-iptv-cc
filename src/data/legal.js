import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; forms only prepare a
 * WhatsApp message). Bracketed placeholders mark details the operator still has
 * to add. While `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-08';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Zorba IPTV”, “we”, “us”)` : 'Zorba IPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Zorba IPTV – Terms of Service for Orders and Use',
    metaDescription: 'Zorba IPTV terms of service in plain English: how 3, 6 and 12-month IPTV plans are ordered, the 1 to 3 screen limit, household use and refunds.',
    description: 'The rules that apply when you visit this website or buy a Zorba IPTV plan.',
    sections: [
      { h: '1. Scope', p: [`These terms apply to every visit to ${domain} and to every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['Zorba IPTV is an internet television service. After your order is confirmed we send a login that you type into a compatible player app made by a third party. We do not build, sell or control those apps.', 'The channel and title list changes over time. If one channel is essential for you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website takes no payment.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team explains the ways to pay in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a set number of screens to stream together. You may install the player on more devices than that, but only the plan’s number can play at the same moment.', 'Plans are for private use in your own household. Reselling a line, or sharing it outside your home, needs the [reseller programme](/reseller/) and our agreement.'] },
      { h: '5. Fair use', p: ['Do not abuse the service, try to break it or use it to harm others. We may suspend a line that is shared publicly, used on more screens than paid for, or used unlawfully.'] },
      { h: '6. Availability', p: [facts.serverUptime ? `We aim for ${facts.serverUptime} server uptime, but no internet service is uninterrupted. Channels can change or pause because of their sources, and your own internet line matters as well.` : 'We work to keep the service available, but no internet service is uninterrupted.'] },
      { h: '7. Refunds', p: ['Refunds are governed by the [refund policy](/refund-policy/).'] },
      { h: '8. Liability', p: ['To the extent the law allows, we are not liable for indirect losses, or for faults caused by your devices, apps or internet connection. Nothing here limits rights you hold under consumer law.'] },
      { h: '9. Changes', p: ['We may update these terms. The date above shows the current version, and using the site afterwards means you accept the update.'] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Zorba IPTV – Privacy Policy: What We Keep and Why',
    metaDescription: 'Zorba IPTV privacy policy: no user accounts, no tracking cookies, forms that only open WhatsApp, the few subscription details we keep and your rights.',
    description: 'What this website and the Zorba IPTV team collect, why we collect it and what you can ask us to do.',
    sections: [
      { h: '1. The short version', p: ['This website has no customer accounts and sets no advertising or tracking cookies. Its forms do not send data to our servers: they only open WhatsApp with a message you can read before sending.'] },
      { h: '2. Who is responsible', p: [`The controller of your data is ${site.legalName || placeholder('Registered business name and address')}, operating ${domain}.`] },
      { h: '3. This website', p: ['The site may record basic technical information that every web server sees, such as your IP address and the pages you request, to keep it secure and working. We do not build visitor profiles from it.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your phone number, your profile name and what you write. We use that to answer you, handle orders and give support. WhatsApp itself is run by a separate company under its own privacy policy.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what we need: your contact number, your plan with start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. How long we keep it', p: ['Records are kept while they are needed to run the service and to meet legal duties, and are deleted afterwards.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It goes only to providers needed to operate the service, or where a law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['We may revise this policy. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Zorba IPTV – 5-Day Refund Policy for Technical Faults',
    metaDescription: 'Zorba IPTV refund policy: report a technical fault within 5 days of buying and, if support cannot fix it, ask for your money back. Steps and limits.',
    description: 'When a Zorba IPTV subscription qualifies for a refund, and how to ask for one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels before paying. A [free trial](/free-trial/) on request lets you test first.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell us within ${facts.refundWindowDays} days of purchase. If we cannot fix it in that time, you can ask for a refund.` : 'If a technical fault stops you using the service after activation, tell us promptly so we can try to fix it or agree a refund.'] },
      { h: '3. Cases without a refund', p: ['Refunds cover faults on our side that support cannot repair. They normally do not apply when the cause is an internet line below the recommended speed, an unsupported device, a login shared outside the household, or a change of mind after you have used the service.'] },
      { h: '4. We try to fix it first', p: ['Most issues, such as a [refused login](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved faster than a refund is processed. Please give the team a chance to help.'] },
      { h: '5. How a refund is paid', p: ['An approved refund goes back through the original payment method where possible. How long it takes depends on that method.'] },
      { h: '6. Your legal rights', p: ['This policy does not reduce any right you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Zorba IPTV – DMCA and Copyright Notice Policy',
    metaDescription: 'Zorba IPTV DMCA and copyright policy: how a rights holder files a notice, the 6 items it must contain, how counter-notices work and what repeat reports mean.',
    description: 'How rights holders can report a copyright concern to Zorba IPTV, and how counter-notices work.',
    sections: [
      { h: '1. Our position', p: ['Zorba IPTV respects the rights of content owners and expects its customers to do the same. We review every copyright notice and act on valid ones, which may mean removing or blocking the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include: 1) your name and contact details, 2) a description of the work, 3) where the material appears, 4) a statement of good-faith belief that the use is unauthorised, 5) a statement that your notice is accurate and you are authorised to act, 6) your signature.`] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that the removal was an error and your signature.'] },
      { h: '4. Repeat reports', p: ['We may suspend or end the subscriptions of users who repeatedly infringe copyright.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
