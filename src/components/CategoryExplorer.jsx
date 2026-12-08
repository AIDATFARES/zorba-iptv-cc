'use client';

import { useId, useState } from 'react';
import Icon from './Icon';
import { categories, categoryTabs } from '@/data/content';
import { whatsappMessages } from '@/config/site';
import { whatsappUrl } from '@/lib/whatsapp';

/** Tabbed grid of content sections (12 cards = four full rows of three). Arrow keys move between tabs. */
export default function CategoryExplorer({ headingLevel: H = 'h3' }) {
  const [tab, setTab] = useState('all');
  const base = useId().replace(/:/g, '');
  const items = tab === 'all' ? categories : categories.filter((c) => c.tab === tab);

  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const idx = categoryTabs.findIndex((t) => t.id === tab);
    const next = categoryTabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + categoryTabs.length) % categoryTabs.length];
    setTab(next.id);
    document.getElementById(`${base}-tab-${next.id}`)?.focus();
  };

  return (
    <div className="bento">
      <div className="bento__tabs" role="tablist" aria-label="Content sections" onKeyDown={onKey}>
        {categoryTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`${base}-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`${base}-panel`}
            tabIndex={tab === t.id ? 0 : -1}
            className={`chip${tab === t.id ? ' chip--active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${tab}`}>
        <ul className={`bento__grid${tab === 'all' ? '' : ' bento__grid--few'}`} key={tab}>
          {items.map((c, i) => (
            <li key={c.id} className={`bento__card bento__card--${c.tone}`} style={{ '--i': i }}>
              <div className="bento__head">
                <span className="bento__icon"><Icon name={c.icon} /></span>
                <H className="bento__title">{c.title}</H>
              </div>
              <p>{c.text}</p>
              <a className="bento__link" href={whatsappUrl(whatsappMessages.category(c.title.toLowerCase()))} target="_blank" rel="noopener noreferrer">
                Ask us about it <Icon name="arrow" />
                <span className="sr-only"> ({c.title}, opens WhatsApp in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
