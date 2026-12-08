'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import Icon from './Icon';
import { mainNav, mobileExtraNav } from '@/data/navigation';
import { whatsappUrl } from '@/lib/whatsapp';
import { whatsappMessages } from '@/config/site';

function isActive(pathname, item) {
  if (item.href === '/') return pathname === '/';
  if (item.children) return item.children.some((c) => pathname.startsWith(c.href));
  return pathname.startsWith(item.href);
}

/** Desktop dropdown: opens on hover, click and keyboard; closes on Esc or outside click. */
function NavDropdown({ item, pathname }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const btnRef = useRef(null);
  const hovered = useRef(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); } };
    document.addEventListener('pointerdown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <li
      ref={ref}
      className={`zb-nav__drop${open ? ' is-open' : ''}`}
      onMouseEnter={() => { hovered.current = true; setOpen(true); }}
      onMouseLeave={() => { hovered.current = false; setOpen(false); }}
      onBlur={(e) => { if (!ref.current?.contains(e.relatedTarget)) setOpen(false); }}
    >
      <button
        ref={btnRef}
        type="button"
        className="zb-nav__link"
        aria-expanded={open}
        aria-controls="zb-help-menu"
        data-active={isActive(pathname, item) || undefined}
        onClick={() => setOpen((v) => (hovered.current ? true : !v))}
      >
        {item.label} <Icon name="chevron" width="14" height="14" />
      </button>
      <div id="zb-help-menu" className="zb-nav__panel">
        <ul>
          {item.children.map((c) => (
            <li key={c.href}>
              <Link href={c.href} aria-current={pathname === c.href ? 'page' : undefined}>
                <strong>{c.label}</strong>
                <span>{c.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Header() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const mobileLinks = [
    ...mainNav.flatMap((i) => (i.children ? i.children : [i])),
    ...mobileExtraNav,
  ].filter((l, i, arr) => arr.findIndex((x) => x.href === l.href) === i);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' menu-open' : ''}`}>
      <div className="container site-header__inner">
        <Logo onNavigate={() => setOpen(false)} />
        <nav aria-label="Main" className="zb-nav">
          <ul className="zb-nav__links">
            {mainNav.map((item) =>
              item.children ? (
                <NavDropdown key={item.label} item={item} pathname={pathname} />
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className="zb-nav__link" aria-current={isActive(pathname, item) ? 'page' : undefined}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="zb-nav__actions">
          <a className="btn btn--wa-outline btn--sm hide-mobile" href={whatsappUrl(whatsappMessages.header)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href="/pricing/" className="btn btn--primary btn--sm hide-mobile">
            View plans
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} inert={!open ? true : undefined}>
        <nav aria-label="Mobile">
          <ul>
            {mobileLinks.map((item, i) => (
              <li key={item.href} style={{ '--i': i }}>
                <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={() => setOpen(false)}>
                  {item.label} <Icon name="arrow" width="18" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/pricing/" className="btn btn--primary btn--lg" onClick={() => setOpen(false)}>View plans</Link>
        <a className="btn btn--wa btn--lg" href={whatsappUrl(whatsappMessages.header)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Chat on WhatsApp
        </a>
      </div>
    </header>
  );
}
