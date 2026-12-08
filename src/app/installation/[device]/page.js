import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'Zorba IPTV installs on a Firestick or Fire TV in minutes: get a player from the Amazon Appstore, type your Xtream or M3U login and open 50,000+ channels.',
  'android-tv': 'Zorba IPTV works on Android TV and Google TV: install a player from Google Play, sign in once and watch live channels and 200,000+ VOD titles on the big screen.',
  'samsung-tv': 'Zorba IPTV plays on a Samsung Smart TV without extra hardware: choose a Tizen player in Smart Hub, add your playlist and stream in up to 4K with a TV guide.',
  'lg-tv': 'Zorba IPTV on an LG Smart TV: get a webOS player from the LG Content Store, connect your login and stream sport, news and films, with quick fixes.',
  'apple-tv': 'Zorba IPTV on Apple TV: install a tvOS player from the App Store, sign in with the Siri Remote and watch live channels and 4K films in a few easy steps.',
  mag: 'Zorba IPTV on a MAG box: send us the MAC address, type the portal URL, restart and the channel list loads with its TV guide. Includes error fixes.',
  iphone: 'Zorba IPTV for iPhone and iPad: install an App Store player, sign in and carry live TV and series with you, then AirPlay to the television when you are home.',
  android: 'Zorba IPTV on Android phones and tablets: install a Google Play player, sign in and watch channels and films anywhere, or cast the picture to your TV.',
  windows: 'Zorba IPTV on a Windows PC with a Microsoft Store player, or open your M3U link in VLC. Step-by-step setup for live channels and 4K films, with fixes.',
  mac: 'Zorba IPTV turns a MacBook or iMac into a TV: use a native Mac App Store player or VLC for 50,000+ live channels and 200,000+ titles, with simple steps.',
};

const guideTitle = (name) => {
  const long = `Zorba IPTV on ${name}: Easy Install Guide`;
  return long.length <= 60 ? long : `Zorba IPTV on ${name}: Install Guide`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `Zorba IPTV install guide for ${g.device.seoName || g.device.name}: add a player, type your login and watch 50,000+ channels, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Install guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Install guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Jump to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Walk me through it
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you start</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Install Zorba IPTV on {g.device.short}, step by step</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>If something goes wrong on {g.device.short}</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short}: questions we hear</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck on a step?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or browse the <Link href="/support/">help centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">More links</p>
              <ul>
                <li><Link href="/devices/">All devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#login-types">Xtream, M3U or MAG?</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch on ${g.device.short}?`}
        text="Pick a [Zorba IPTV plan](/pricing/) or [request a free trial](/free-trial/). Your login reaches you on WhatsApp as soon as the line is live."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Ask the team"
      />
    </>
  );
}
