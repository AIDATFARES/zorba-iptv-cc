import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zorba IPTV Free Trial: Test 50,000+ Channels on Your TV';
const description =
  'Zorba IPTV free trial: test the best IPTV subscription on your own TV with 50,000+ channels and 200,000+ VOD in 4K. No card, no commitment, just ask.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in three details', text: 'Give us your device, your player and the channels you want to check. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Tap send on WhatsApp', text: 'The form opens WhatsApp with your details already written.' },
  { icon: 'play', title: 'Test it, then decide', text: 'We reply with trial access, and you judge the picture on your own screen and connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Try Zorba IPTV at home before you pay"
        lead="The only test that matters happens in your living room: your TV, your internet line, the channels you really watch. Zorba IPTV (also written ZorbaIPTV or Zorba TV) offers a free trial on request, with no card and no strings. Choose a [plan](/pricing/) afterwards only if you like what you saw."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">What follows after you send</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Get ready: skim the <Link href="/blog/choose-iptv-plan/">plan picking guide</Link> and the <Link href="/installation/">install guide</Link> for your device.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Trial details</span>
            <h2 id="tfaq-title">Free trial questions</h2>
            <p>Missing something? <Link href="/contact/">Contact the team</Link> any time.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
