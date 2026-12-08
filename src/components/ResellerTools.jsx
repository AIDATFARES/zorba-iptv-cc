'use client';

import { useId, useState } from 'react';
import Icon from './Icon';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const packs = resellerConfig.packages;
const perCredit = (p) => p.price / p.credits;

/** Pick a credit pack and see the total, the cost per credit and what it covers. */
export function PackPicker() {
  const [i, setI] = useState(Math.min(1, packs.length - 1));
  const id = useId();
  const pack = packs[i];
  const msg = whatsappMessages.reseller(pack.credits, formatMoney(pack.price));

  return (
    <div className="pack">
      <div className="pack__left">
        <label htmlFor={`${id}-range`} className="pack__label">Credits you want</label>
        <div className="pack__chips" role="group" aria-label="Select a credit package">
          {packs.map((p, n) => (
            <button key={p.credits} type="button" className={`chip${n === i ? ' chip--active' : ''}`} aria-pressed={n === i} onClick={() => setI(n)}>
              {p.credits} credits
            </button>
          ))}
        </div>
        <input
          id={`${id}-range`}
          className="range"
          type="range"
          min={0}
          max={packs.length - 1}
          step={1}
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          aria-valuetext={`${pack.credits} credits for ${formatMoney(pack.price)}`}
          style={{ '--fill': `${(i / (packs.length - 1)) * 100}%` }}
        />
        <dl className="pack__facts">
          <div><dt>Worth</dt><dd>{pack.credits} single-screen months</dd></div>
          <div><dt>Covers</dt><dd>{Math.floor(pack.credits / 12)} one-screen yearly clients</dd></div>
          <div><dt>Or</dt><dd>{Math.floor(pack.credits / 3)} one-screen clients for 3 months</dd></div>
        </dl>
      </div>
      <div className="pack__right" aria-live="polite">
        <span className="pack__kicker"><Icon name="coins" /> You pay</span>
        <span className="pack__price">{formatMoney(pack.price)}</span>
        <span className="pack__per">{formatMoney(Math.round(perCredit(pack) * 100) / 100)} per credit</span>
        <a className="btn btn--wa btn--block" href={whatsappUrl(msg)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Buy {pack.credits} credits<span className="sr-only"> on WhatsApp (opens in a new tab)</span>
        </a>
        <p className="pack__note">{resellerConfig.creditMeaning}. Payment and panel access are arranged in the chat.</p>
      </div>
    </div>
  );
}

/** Estimate monthly margin from client count and the reseller's own price. */
export function ProfitCalculator() {
  const id = useId();
  const [clients, setClients] = useState(25);
  const [charge, setCharge] = useState(15);
  const [packIdx, setPackIdx] = useState(0);
  const pack = packs[packIdx];
  const cost = perCredit(pack); // cost of one client-month
  const revenue = clients * charge;
  const spend = clients * cost;
  const margin = revenue - spend;
  const months = Math.floor(pack.credits / Math.max(clients, 1));

  const num = (setter, min, max) => (e) => {
    const v = Number(e.target.value);
    if (Number.isNaN(v)) return;
    setter(Math.max(min, Math.min(max, v)));
  };

  return (
    <div className="calc">
      <div className="calc__inputs">
        <div className="field">
          <label htmlFor={`${id}-clients`}>Clients you expect (one screen each)</label>
          <input id={`${id}-clients`} type="number" inputMode="numeric" min={1} max={600} value={clients} onChange={num(setClients, 1, 600)} />
          <input className="range" type="range" min={1} max={200} value={Math.min(clients, 200)} onChange={num(setClients, 1, 600)} aria-label="Clients slider" style={{ '--fill': `${(Math.min(clients, 200) / 200) * 100}%` }} />
        </div>
        <div className="field">
          <label htmlFor={`${id}-charge`}>Price you charge per client each month (USD)</label>
          <input id={`${id}-charge`} type="number" inputMode="decimal" min={1} max={100} step="0.5" value={charge} onChange={num(setCharge, 1, 100)} />
          <span className="field__hint">You set your own prices. This is only an example.</span>
        </div>
        <div className="field">
          <label htmlFor={`${id}-pack`}>Credit pack you plan to buy</label>
          <select id={`${id}-pack`} value={packIdx} onChange={(e) => setPackIdx(Number(e.target.value))}>
            {packs.map((p, n) => (
              <option key={p.credits} value={n}>{p.credits} credits — {formatMoney(p.price)}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="calc__out" aria-live="polite">
        <div className="calc__row"><span>Monthly income</span><strong>{formatMoney(Math.round(revenue * 100) / 100)}</strong></div>
        <div className="calc__row"><span>Credits used ({clients})</span><strong>−{formatMoney(Math.round(spend * 100) / 100)}</strong></div>
        <div className="calc__row calc__row--total"><span>Estimated monthly margin</span><strong className={margin < 0 ? 'is-neg' : ''}>{formatMoney(Math.round(margin * 100) / 100)}</strong></div>
        <p className="calc__note">
          {months > 0 ? `This pack covers these clients for roughly ${months} month${months > 1 ? 's' : ''}.` : 'This pack has fewer credits than your client count for one month.'} Treat it as an estimate: your own costs and taxes are not included.
        </p>
      </div>
    </div>
  );
}
