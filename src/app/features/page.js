import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zorba IPTV Features: 4K, TV Guide, VOD & Up to 3 Screens';
const description =
  'Zorba IPTV features at a glance: 50,000+ channels, 200,000+ VOD in 4K, a TV guide, three login types, 1 to 3 screens and 24/7 help. The best IPTV subscription.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels that are quick to browse',
    text: 'Channels are filed by genre or country, each with its name and the programme airing now. Jump from sport to news to entertainment with the remote, and pin your favourites to the top.',
    points: ['50,000+ live channels', 'Now and next shown in the guide', 'Favourites and recently watched in most apps'],
    image: '/images/player/zb-champions-replay.webp',
    alt: 'Zorba IPTV player with a Champions League replay open in the preview and the list of replay channels beside it',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when live TV is not enough',
    text: 'Films and series sit in their own sections with covers and scores. Episodes are divided by season, and most apps resume at the minute where you stopped.',
    points: ['Movies and full series', 'Artwork, scores and short synopses', 'Resume where you left off in most apps'],
    image: '/images/player/zb-mercy-film.webp',
    alt: 'Zorba IPTV player playing a film from the on-demand library with the movie categories on the left',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One account for the TV, the laptop and the phone',
    text: 'Install the app on every device at home. Your plan decides how many can stream together, so a match, a drama and a cartoon can run side by side.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG boxes, phones and computers', 'One install guide per device'],
    image: '/images/player/zb-ny-live.webp',
    alt: 'Zorba IPTV player with a list of local network channels beside a live camera feed',
    w: 1920,
    h: 958,
    raw: true,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="Everything a Zorba IPTV subscription gives you"
        lead="One Zorba IPTV subscription brings live channels, a 200,000+ title VOD library, a TV guide and three login styles. Here is what each part means in daily use, so you know what you are buying before you look at the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight things in every Zorba IPTV plan" id="all-features-title">
            All eight come with every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? '' : ' split--reverse'}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--soft">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in" id="login-title">
            We send the login that fits your device. The [login types article](/support/getting-started/#login-types) describes each one.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, username and password. It loads channel groups, the TV guide and the on-demand library together, which is why most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and linked to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Test every feature on your own TV"
        text="Request a [free trial](/free-trial/), or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
