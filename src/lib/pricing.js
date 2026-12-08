import { pricingConfig } from '@/config/pricing';
import { facts } from '@/config/site';

export function activeDurations() {
  return pricingConfig.durations.filter((d) => d.enabled);
}

export function getPrice(devices, durationId) {
  return pricingConfig.prices?.[devices]?.[durationId] ?? { price: null, compareAtPrice: null };
}

export function formatMoney(amount) {
  if (amount == null) return null;
  const { currency, currencySymbol } = pricingConfig;
  if (currency) {
    try {
      const whole = Number.isInteger(amount);
      return new Intl.NumberFormat('en', { style: 'currency', currency, minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 }).format(amount);
    } catch {
      /* fall through */
    }
  }
  return `${currencySymbol ?? ''}${amount.toFixed(2)}`;
}

/** Only return a real discount: both prices set and compareAt > price. */
export function getDiscount(devices, durationId) {
  const { price, compareAtPrice } = getPrice(devices, durationId);
  if (price == null || compareAtPrice == null || compareAtPrice <= price) return null;
  return { compareAt: compareAtPrice, saved: Math.round((compareAtPrice - price) * 100) / 100 };
}

/**
 * Saving per month vs the shortest enabled plan, for the same device count.
 * Calculated, never typed. Returns { pct, baseMonths } or null.
 */
export function savingsVsShortest(devices, durationId) {
  const active = activeDurations();
  const dur = active.find((d) => d.id === durationId);
  const base = active.reduce((a, d) => (a == null || d.months < a.months ? d : a), null);
  if (!dur || !base || dur.months <= base.months) return null;
  const p = getPrice(devices, durationId).price;
  const b = getPrice(devices, base.id).price;
  if (p == null || b == null) return null;
  const pct = Math.round((1 - p / dur.months / (b / base.months)) * 100);
  return pct > 0 ? { pct, baseMonths: base.months } : null;
}

/** Lowest total price among enabled plans for a device count. */
export function lowestPlanPrice(devices = 1) {
  const ps = activeDurations().map((d) => getPrice(devices, d.id).price).filter((p) => p != null);
  return ps.length ? Math.min(...ps) : null;
}

/** A fact counts as confirmed when it is true or a non-empty value. */
const confirmed = (v) => v === true || (typeof v === 'string' && v.length > 0) || (typeof v === 'number' && v > 0);

export function planFeatures() {
  return pricingConfig.features.filter((f) => !f.requires || confirmed(facts[f.requires]));
}

export function hasAnyPrice() {
  return Object.values(pricingConfig.prices).some((byDur) =>
    Object.values(byDur).some((p) => p.price != null),
  );
}
