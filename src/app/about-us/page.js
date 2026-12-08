import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zorba IPTV – About the Team Behind the Service';
const description =
  'Zorba IPTV (also ZorbaIPTV or Zorba TV) is a best-value IPTV service for the USA, Canada and Europe: 50,000+ channels, 200,000+ VOD, free trial, 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, install guides and [policies](/terms-of-service/) are all public, so you decide with the full picture.' },
  { icon: 'devices', title: 'No new equipment', text: 'Zorba IPTV plays on the [devices already in your home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [install guide](/installation/) covers a single device, so you read only the steps that apply.' },
  { icon: 'chat', title: 'People, not scripts', text: 'Your message reaches a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="The team behind Zorba IPTV"
        lead="Zorba IPTV (also written ZorbaIPTV, Zorba-IPTV or Zorba TV) is a [4K IPTV service](/features/) for people who want live TV, sport and films when it suits them, with no cable contract, no dish and no technical know-how needed."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/zb-mercy-film.webp" alt="Zorba IPTV player playing a thriller with the movie categories listed beside it" width={1920} height={951} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What Zorba IPTV gives you</h2>
            <p>
              Zorba IPTV delivers live channels and an on-demand library over your internet line, in up to 4K. Put a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the whole line-up opens, sorted by genre and country.
            </p>
            <h2>How it is meant to work</h2>
            <p>
              Hardly any home shares one screen today. The match runs in the lounge, a drama plays on a tablet and the news is on a phone, often at the same time. Zorba IPTV is built around that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Zorba IPTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="What matters to us" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Built for the USA, Canada and Europe</h2>
            <p>
              Zorba IPTV serves viewers in the USA, Canada and Europe, with national and local channels from those regions alongside packages from the rest of the world. After something specific? See the <Link href="/channels/">channels page</Link> or send us your list.
            </p>
            <h2>For resellers</h2>
            <p>
              Independent sellers can offer Zorba IPTV to their own customers through the <Link href="/reseller/">reseller programme</Link>, with a personal panel and credit packs.
            </p>
            <h2>Content owners</h2>
            <p>
              Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">See plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/zb-sky-sports.webp" alt="Zorba IPTV player with a live football match from a UK sports channel group" width={1920} height={951} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Ask us before you buy" text="Send a WhatsApp message first. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
