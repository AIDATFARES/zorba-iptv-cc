import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = {
  title: { absolute: 'Zorba IPTV: Page Not Found (404)' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code" aria-hidden="true">4<span><Icon name="tv" /></span>4</p>
      <h1>No signal on this page</h1>
      <p className="lead">The address may be old or mistyped. Choose one of these pages to get back on air.</p>
      <div className="btn-row btn-row--center" style={{ marginTop: 28 }}>
        <Link href="/" className="btn btn--primary">Go to the homepage <Icon name="arrow" /></Link>
        <Link href="/pricing/" className="btn btn--secondary">Plans</Link>
        <Link href="/support/" className="btn btn--ghost">Help centre</Link>
      </div>
    </section>
  );
}
