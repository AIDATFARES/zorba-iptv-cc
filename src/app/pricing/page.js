import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'Zorba IPTV Prices – Plans from $35 for 3, 6 or 12 Months';
const description =
  'Zorba IPTV pricing: the best IPTV subscription from $35. Every plan has 50,000+ channels, 200,000+ VOD in 4K, up to 3 screens, a free trial and a 5-day refund.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="Zorba IPTV plans and prices, from $35"
        lead="Each Zorba IPTV plan is a single payment for 3, 6 or 12 months. Every card lists what is inside: 50,000+ [live channels](/channels/), 200,000+ VOD movies and series, 4K and Full HD, a TV guide, a free trial and help at any hour. Choose your screens first, then the length. Customers also search for us as ZorbaIPTV or Zorba TV."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Plans" title="Three lengths, one switch for screens" id="all-title" center>
            Flip the switch to compare one, two or three screens. Two screens are 10% cheaper than two single plans, and the 12-month card has the lowest monthly price.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="trial-title">
        <div className="container">
          <div className="trial-strip">
            <Icon name="gift" />
            <div>
              <h2 id="trial-title">Try Zorba IPTV before you spend a cent</h2>
              <p>Tell us your device and a few channels you follow, and a trial login arrives on WhatsApp, so you judge the picture on your own TV and broadband first. If a fault stays unsolved after you subscribe, the <Link href="/refund-policy/">refund policy</Link> explains what you can do.</p>
            </div>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Get a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Message us</WhatsAppButton>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 22 }}>
            Planning to sell to your own customers? The <Link href="/reseller/">reseller programme</Link> uses credit packs from {formatMoney(resellerConfig.packages[0].price)} instead of retail plans.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Plan and payment questions" id="pfaq-title">
            Looking for more? The [full FAQ](/faq/) also covers devices, setup and how the name is spelled.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Which plan is right for you?"
        text="Tell us who watches and how many screens play at once, and we suggest a plan. Or start with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Go to the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
