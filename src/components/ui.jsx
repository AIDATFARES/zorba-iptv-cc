import Link from 'next/link';
import { Fragment } from 'react';
import Icon from './Icon';
import WhatsAppButton from './WhatsAppButton';

/** Inline JSON-LD script. */
export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** Visible breadcrumbs. Pair with breadcrumbLd() for structured data. */
export function Breadcrumbs({ items }) {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {all.map((it, i) => (
          <li key={it.path}>
            {i === all.length - 1 ? <span aria-current="page">{it.name}</span> : <Link href={it.path}>{it.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHead({ eyebrow, title, children, center = false, as: H = 'h2', id }) {
  return (
    <div className={`section-head${center ? ' section-head--center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <H id={id}>{title}</H>
      {children && <p>{typeof children === 'string' ? <RichText text={children} /> : children}</p>}
    </div>
  );
}

/** Link the first plain "Zorba IPTV" mention (outside existing links) to the homepage. */
export function linkBrandHome(text = '') {
  let done = false;
  return text.replace(/(\[[^\]]*\]\([^)]*\))|\bZorba IPTV\b/g, (m, link) => {
    if (link || done) return m;
    done = true;
    return `[${m}](/)`;
  });
}

export function PageHero({ breadcrumbs, eyebrow, title, lead, children, narrow = false }) {
  return (
    <section className="page-hero">
      <div className="container" style={narrow ? { maxWidth: 940 } : undefined}>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{typeof lead === 'string' ? <RichText text={linkBrandHome(lead)} /> : lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title, text, primary = { href: '/pricing/', label: 'Explore subscription plans' }, whatsappMessage, whatsappLabel = 'Ask on WhatsApp' }) {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta-band">
                    <h2>{title}</h2>
          {text && <p><RichText text={text} /></p>}
          <div className="btn-row btn-row--center">
            {primary && (
              <Link href={primary.href} className="btn btn--primary btn--lg">
                {primary.label} <Icon name="arrow" />
              </Link>
            )}
            {whatsappMessage && (
              <WhatsAppButton message={whatsappMessage} size="lg">
                {whatsappLabel}
              </WhatsAppButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Notice({ children, variant = 'warn' }) {
  return (
    <div className={`notice${variant === 'info' ? ' notice--info' : ''}`} role="note">
      <Icon name={variant === 'info' ? 'info' : 'alert'} />
      <p>{children}</p>
    </div>
  );
}

/** Renders text with [label](/path/) links. Internal paths use next/link. */
export function RichText({ text, selfPath }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href, bold] = m;
    if (bold) {
      parts.push(<strong key={m.index}>{bold}</strong>);
      last = m.index + m[0].length;
      continue;
    }
    if (selfPath && href.split(/[?#]/)[0] === selfPath) {
      parts.push(label);
      last = m.index + m[0].length;
      continue;
    }
    parts.push(
      href.startsWith('/') ? (
        <Link key={m.index} href={href}>{label}</Link>
      ) : href.startsWith('#') ? (
        <a key={m.index} href={href}>{label}</a>
      ) : (
        <a key={m.index} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.map((p, i) => <Fragment key={i}>{p}</Fragment>);
}

export function IconCard({ icon, title, text, as: H = 'h3' }) {
  return (
    <div className="card card--hover">
      <div className="icon-badge">
        <Icon name={icon} />
      </div>
      <H>{title}</H>
      <p><RichText text={text} /></p>
    </div>
  );
}
