'use client';

import { useId, useState } from 'react';
import { usePathname } from 'next/navigation';
import Icon from './Icon';
import { RichText } from './ui';

/** Accessible accordion (button + region, aria-expanded/controls). */
export default function FaqAccordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  const base = useId().replace(/:/g, '');
  const pathname = usePathname();

  return (
    <div className="faq">
      {items.map((item, i) => {
        const isOpen = open === i;
        const qid = `${base}-q${i}`;
        const aid = `${base}-a${i}`;
        return (
          <div key={item.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button
                type="button"
                id={qid}
                className="faq-q"
                aria-expanded={isOpen}
                aria-controls={aid}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{item.q}</span>
                <span className="faq-q__icon">
                  <Icon name="plus" />
                </span>
              </button>
            </h3>
            <div id={aid} role="region" aria-labelledby={qid} className="faq-a" inert={!isOpen ? true : undefined}>
              <div>
                <p>
                  <RichText text={item.a} selfPath={pathname} />
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
