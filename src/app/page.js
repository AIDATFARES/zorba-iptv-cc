import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterMarquee from '@/components/PosterMarquee';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Zorba IPTV: Best IPTV Subscription for USA & Canada 2027';
const description =
  'Zorba IPTV (also typed ZorbaIPTV or Zorba TV) is the best IPTV subscription: 50,000+ channels and 200,000+ VOD in 4K for the USA, Canada and Europe. Free trial.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width lounge photo, soft dark overlay, copy on the left */}
      <section className="zb-hero" aria-labelledby="hero-title">
        <Image
          className="zb-hero__bg"
          src="/images/sections/zb-hero-lounge.webp"
          alt="An older couple sharing a bucket of popcorn on a grey sofa in a cosy lounge, enjoying a film streamed with Zorba IPTV"
          fill
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="zb-hero__shade" aria-hidden="true" />
        <div className="container zb-hero__inner">
          <div className="zb-hero__copy">
            <p className="zb-hero__pill">{homeFrom ? `IPTV subscription from ${homeFrom}` : 'The official Zorba IPTV website'}</p>
            <h1 id="hero-title">Zorba IPTV: live sport, big film nights and every channel in between</h1>
            <p className="lead">
              Zorba IPTV, also written ZorbaIPTV or Zorba TV, puts <Link href="/channels/">50,000+ live channels</Link> and a library of 200,000+ VOD films and series on the screens you already own. Streams reach 4K from servers with 99.9% uptime, played in a free app on any <Link href="/devices/">TV, stick, phone or computer</Link>, with an <Link href="/installation/">install guide</Link> for each one.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free
                </WhatsAppButton>
              )}
            </div>
            <ul className="zb-hero__points">
              <li><Icon name="spark" /> 4K and Full HD</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp help</li>
              {lowestMonthly && <li><Icon name="plans" /> From {lowestMonthly} a month</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Fact board: confirmed facts only */}
      <section className="specs" aria-label="Zorba IPTV key facts">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV subscription plans" title="Choose how long, then how many screens" id="plans-title" center>
            Every Zorba IPTV plan includes the full [channel line-up](/channels/), the VOD library, 4K and Full HD, the TV guide and [round-the-clock help](/support/). The longer the plan, the lower the price per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Live TV and on-demand, filed so you find it fast" id="cats-title">
            Sport, movies, news, family shows and world channels each get their own corner, so tonight’s match or the next episode is only a few taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Posters + player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="See the app before you subscribe" id="gallery-title">
            First a taste of the film and series library, then real captures of the player: live sport, local networks, movies and kids’ shows. All of it comes with one [Zorba IPTV plan](/pricing/); the [channels page](/channels/) shows how the groups are laid out. Tap a capture to enlarge it.
          </SectionHead>
          <PosterMarquee />
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Curious how it looks on your own TV?</p>
              <p>Check the <Link href="/pricing/">plans</Link>, see if your <Link href="/devices/">device</Link> is supported, or ask whether your favourite channel is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three steps" id="how-title" center>
            No engineer visit, no dish and no rented box. A [supported device](/devices/) and your home internet are all you need.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Screens in the home */}
      <section className="section section--alt" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">One login, every room</span>
              <h2 id="home-title">Pick the number of screens that matches your home</h2>
              <p className="lead">
                With two or three screens, the match can run in the living room, a series in the bedroom and a cartoon on a tablet, at the same moment and under a single Zorba IPTV login.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two separate one-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the app on as many devices as you like; the plan caps only simultaneous streams</span></li>
                <li><Icon name="check" /> <span>Not sure which length? Read the <Link href="/blog/choose-iptv-plan/">plan picking guide</Link></span></li>
              </ul>
            </div>
            <div className="media-frame media-frame--soft">
              <Image
                src="/images/sections/zb-remote-wall.webp"
                alt="A hand with a remote control pointing at a wall of channel thumbnails, showing the range of Zorba IPTV live channels"
                width={1400}
                height={952}
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="It plays on the screens already in your home" id="devices-title">
            Zorba IPTV runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and each has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Install guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Run your own IPTV business on Zorba IPTV</h2>
              <p className="lead">
                Buy credits in bulk, create customer lines in your own panel and set your own retail price. One credit pays for one month of one connection, with packages from {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller programme <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and follow lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the Zorba IPTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Answers before you decide" id="faq-title">
              The questions we get most, in a few lines each. The [complete FAQ](/faq/) and the [help centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two hands-on IPTV guides" id="blog-title">
            Two long, practical reads by the Zorba IPTV team. Find them on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to start watching with Zorba IPTV?"
        text="Pick a plan today, or [ask for a free trial](/free-trial/) and see the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'Choose a Zorba IPTV plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Free trial on WhatsApp"
      />
    </>
  );
}
