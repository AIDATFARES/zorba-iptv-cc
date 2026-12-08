'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Zorba IPTV mark: a white Z with a terracotta underline on an emerald rounded square.
 * Same drawing as public/brand/zorba-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="zb-logo__mark">
      <rect width="64" height="64" rx="14" fill="#0f5c4a" />
      <path d="M19 20h26L19 44h26" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="19" y="50" width="26" height="4" rx="2" fill="#e9a27c" />
    </svg>
  );
}

/** Zorba IPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="zb-logo" aria-label="Zorba IPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="zb-logo__text">
        <span className="zb-logo__name">Zorba</span>
        <span className="zb-logo__sub">&nbsp;IPTV</span>
      </span>
    </Link>
  );
}
