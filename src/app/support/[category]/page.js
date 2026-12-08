import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { whatsappUrl } from '@/lib/whatsapp';
import { getHelpCategory, helpCategories } from '@/data/help';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, plainText, webPageLd } from '@/lib/jsonld';

export const dynamicParams = false;

export function generateStaticParams() {
  return helpCategories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const c = getHelpCategory(category);
  if (!c) return {};
  return buildMetadata({ title: c.seoTitle, description: c.metaDescription, path: `/support/${c.id}/` });
}

export default async function HelpCategoryPage({ params }) {
  const { category } = await params;
  const c = getHelpCategory(category);
  if (!c) notFound();
  const path = `/support/${c.id}/`;
  const crumbs = [
    { name: 'Support', path: '/support/' },
    { name: c.title, path },
  ];
  const faq = {
    '@type': 'FAQPage',
    mainEntity: c.articles.map((a) => ({ '@type': 'Question', name: a.title, acceptedAnswer: { '@type': 'Answer', text: plainText(a.body.join(' ')) } })),
  };

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: c.seoTitle, description: c.metaDescription }), breadcrumbLd(crumbs), faq)} />
      <PageHero breadcrumbs={crumbs} eyebrow={`Help centre · ${c.articles.length} answers`} title={`Zorba IPTV support: ${c.title.toLowerCase()}`} lead={`${c.intro} Scroll through the page or jump to the answer you are after.`} />
      <section className="section">
        <div className="container help-layout">
          <nav className="help-toc" aria-label="Articles in this topic">
            <p className="help-toc__title">In this topic</p>
            <ol>
              {c.articles.map((a) => (
                <li key={a.slug}><a href={`#${a.slug}`}>{a.title}</a></li>
              ))}
            </ol>
            <p className="help-toc__title" style={{ marginTop: 24 }}>More topics</p>
            <ul>
              {helpCategories.filter((o) => o.id !== c.id).map((o) => (
                <li key={o.id}><Link href={`/support/${o.id}/`}>{o.title}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="help-articles">
            {c.articles.map((a) => (
              <article key={a.slug} id={a.slug} className="card help-article">
                <h2>{a.title}</h2>
                {a.body.map((p) => (
                  <p key={p}><RichText text={p} selfPath={path} /></p>
                ))}
                <a className="text-link help-article__ask" href={whatsappUrl(whatsappMessages.help(a.title))} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" /> Not solved? Ask on WhatsApp<span className="sr-only"> (opens WhatsApp in a new tab)</span>
                </a>
              </article>
            ))}
            <div className="help-more">
              <div>
                <h2>Need more help?</h2>
                <p>Search the <Link href="/support/">help centre</Link>, read the <Link href="/faq/">FAQ</Link> or send us a message.</p>
              </div>
              <WhatsAppButton message={whatsappMessages.support}>Talk to support</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
