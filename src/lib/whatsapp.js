import { site } from '@/config/site';

/** Build a wa.me link (works on desktop web/app and mobile) with an optional prefilled message. */
export function whatsappUrl(message) {
  const base = `https://wa.me/${site.contact.whatsappDigits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
