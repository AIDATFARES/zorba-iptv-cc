import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zorba IPTV Reseller Panel: Credit Packs From $399';
const description =
  'Zorba IPTV reseller panel: credit packs from $399, your own client panel and your own prices. Sell 50,000+ channels and 200,000+ VOD in 4K with 24/7 backup.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create customer lines', text: 'Add a customer in a few clicks, pick the length and screens, then pass on the login.' },
  { icon: 'clock', title: 'Renew early', text: 'Extend running lines before they end, so no customer is left without channels.' },
  { icon: 'doc', title: 'Every login type', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, depending on the customer’s device.' },
  { icon: 'coins', title: 'A clear balance', text: 'See your remaining credits and what a new line costs before you create it.' },
  { icon: 'gift', title: 'Trial lines', text: 'Let prospects test before paying, as Zorba IPTV does for its own viewers.' },
  { icon: 'chat', title: 'Backup from the team', text: 'Write to the Zorba IPTV team on WhatsApp day or night about anything the panel cannot handle.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Watch a demo', text: 'See the panel in action and ask your questions before spending anything.' },
  { title: 'Choose a pack', text: 'Select a credit package above and send the request on WhatsApp.' },
  { title: 'Get panel access', text: 'We confirm payment and send you the reseller login.' },
  { title: 'Make your first line', text: 'Set up a customer line, hand over the login and point them to the free install guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller programme', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller programme"
        title="Sell Zorba IPTV as your own service"
        lead="Every Zorba IPTV reseller receives a personal panel and a credit balance. You create customer lines, renew them and choose your own prices. Your customers watch the same 50,000+ channels in 4K and use the same [install guides](/installation/) as direct viewers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">See credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits become customer lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you create or renew a line, so you know your cost before every sale.
          </SectionHead>
          <div className="grid grid--3">
            {creditTable.map((r) => (
              <div key={r.months} className="card">
                <h3>Cost of a {r.label} line</h3>
                <ul className="check-list">
                  {[1, 2, 3].map((n) => (
                    <li key={n}><Icon name="check" /> <span>{n} screen{n > 1 ? 's' : ''}: <strong>{r.months * n} credits</strong></span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packages" title="Choose your starting balance" id="packs-title">
            Bigger packages lower the price of each credit. Every package is confirmed and paid in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          <ul className="pack-cards" aria-label="All credit packages">
            {packs.map((p) => (
              <li key={p.credits} className="card pack-card">
                <h3>{p.credits} credits</h3>
                <p className="pack-card__price">{formatMoney(p.price)}</p>
                <p className="muted">{formatMoney(Math.round((p.price / p.credits) * 100) / 100)} per credit</p>
                <a className="btn btn--secondary btn--block" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                  Order on WhatsApp<span className="sr-only">: {p.credits} credits (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Work out your margin" id="calc-title">
            Type how many single-screen customers you expect and the monthly price you plan to charge. The figures update as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What the panel lets you do" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="From demo to first customer in four steps" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your customers can use the public <Link href="/installation/">install guides</Link> and the <Link href="/support/">help centre</Link> for free. Buying only for your own home? The <Link href="/pricing/">standard plans</Link> suit you better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Questions from resellers" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start reselling Zorba IPTV"
        text="Ask for a demo or order your first credit pack on WhatsApp. We reply day and night."
        primary={{ href: '#packs', label: 'Choose a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Talk to the reseller team"
      />
    </>
  );
}
