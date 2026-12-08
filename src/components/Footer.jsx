import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Not sure which plan suits you?</p>
            <p>Send us your device and the channels you follow, and a team member will reply on WhatsApp whenever you write.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Chat on WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">Zorba IPTV</Link> is an IPTV subscription with <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series for the TV, stick, phone or computer in your home. <Link href="/pricing/">Plans start at $35</Link>, with <Link href="/support/">help from the team</Link> at every hour.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} Zorba IPTV. All rights reserved. Also written ZorbaIPTV, Zorba-IPTV or Zorba TV.</p>
          <p>Names of devices, apps and channels belong to their owners and appear only to explain what works with the service.</p>
        </div>
      </div>
    </footer>
  );
}
