'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { facts } from '@/config/site';
import { supportedDevices } from '@/data/devices';
import { activeDurations, formatMoney, getPrice } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

/**
 * Order request form. Collects plan, devices, device type and name, then opens
 * a prefilled WhatsApp message. It does NOT take payment or activate anything.
 */
export default function OrderForm() {
  const durations = activeDurations();
  const deviceList = supportedDevices();
  const [plan, setPlan] = useState(durations[0]?.id);
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [deviceType, setDeviceType] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const qp = p.get('plan');
    const qd = Number(p.get('devices'));
    if (durations.some((d) => d.id === qp)) setPlan(qp);
    if (pricingConfig.deviceOptions.includes(qd)) setDevices(qd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const duration = durations.find((d) => d.id === plan);
  const price = formatMoney(getPrice(devices, plan).price);

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!deviceType) errs.deviceType = 'Please choose the device you will watch on.';
    if (name.trim().length < 2) errs.name = 'Please type your name.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(errs.deviceType ? 'order-device-legend' : 'order-name')?.focus();
      return;
    }
    const msg = [
      'Hello Zorba IPTV, I would like to place an order.',
      '',
      `Length: ${duration.label}`,
      `Screens: ${devices}`,
      `Device: ${deviceType}`,
      price ? `Price shown: ${price}` : null,
      `My name: ${name.trim()}`,
      note.trim() ? `Extra: ${note.trim()}` : null,
      '',
      'Could you confirm the total, how to pay and the next step?',
    ]
      .filter((l) => l !== null)
      .join('\n');
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  return (
    <form className="order-layout" onSubmit={onSubmit} noValidate>
      <div>
        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">1</span>
            <h2>1. How long?</h2>
          </legend>
          <div className="option-grid">
            {durations.map((d) => {
              const p = formatMoney(getPrice(devices, d.id).price);
              return (
                <label key={d.id} className="option">
                  <input type="radio" name="plan" value={d.id} checked={plan === d.id} onChange={() => setPlan(d.id)} />
                  <span className="option__title">{d.label}</span>
                  <span className="option__sub">{p ?? 'Ask for the price'}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">2</span>
            <h2>2. How many screens?</h2>
          </legend>
          <div className="option-grid">
            {pricingConfig.deviceOptions.map((n) => (
              <label key={n} className="option">
                <input type="radio" name="devices" value={n} checked={devices === n} onChange={() => setDevices(n)} />
                <span className="option__title">{n} device{n > 1 ? 's' : ''}</span>
                <span className="option__sub">{n} stream{n > 1 ? 's' : ''} at once</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="card order-step" aria-describedby={errors.deviceType ? 'order-device-err' : undefined}>
          <legend className="order-step__head" id="order-device-legend" tabIndex={-1}>
            <span className="step__n" aria-hidden="true">3</span>
            <h2>3. Which device?</h2>
          </legend>
          <div className="option-grid">
            {deviceList.map((d) => (
              <label key={d.slug} className="option">
                <input type="radio" name="deviceType" value={d.name} checked={deviceType === d.name} onChange={() => setDeviceType(d.name)} />
                <span className="option__title">{d.short}</span>
              </label>
            ))}
            <label className="option">
              <input type="radio" name="deviceType" value="Other device" checked={deviceType === 'Other device'} onChange={() => setDeviceType('Other device')} />
              <span className="option__title">Other</span>
            </label>
          </div>
          {errors.deviceType && <p id="order-device-err" className="field__error" style={{ marginTop: 12 }}>{errors.deviceType}</p>}
        </fieldset>

        <fieldset className="card order-step">
          <legend className="order-step__head">
            <span className="step__n" aria-hidden="true">4</span>
            <h2>Your details</h2>
          </legend>
          <div className="form">
            <div className="field">
              <label htmlFor="order-name">Name <span className="req" aria-hidden="true">*</span></label>
              <input
                id="order-name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'order-name-err' : undefined}
                required
              />
              {errors.name && <span id="order-name-err" className="field__error">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="order-note">Anything else we should know? (optional)</label>
              <textarea id="order-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} placeholder="e.g. your TV model or channels to check" />
            </div>
          </div>
        </fieldset>
      </div>

      <aside className="card order-summary" aria-label="Your order">
        <h2 style={{ fontSize: '1.2rem' }}>Your order</h2>
        <dl>
          <dt>Length</dt>
          <dd>{duration?.label}</dd>
          <dt>Screens</dt>
          <dd>{devices}</dd>
          <dt>Device</dt>
          <dd>{deviceType ? deviceList.find((d) => d.name === deviceType)?.short || 'Other' : '—'}</dd>
          <dt>Total</dt>
          <dd>{price ?? 'On request'}</dd>
        </dl>
        <button type="submit" className="btn btn--wa btn--lg btn--block">
          <Icon name="whatsapp" /> Place the order on WhatsApp
        </button>
        <p className="form__note" style={{ marginTop: 14 }} aria-live="polite">
          {opened
            ? 'WhatsApp has opened with your order written out. Press send and the Zorba IPTV team replies with the next step.'
            : `No payment happens on this website. The Zorba IPTV team confirms the price${facts.paymentMethods.length ? '' : ', the way to pay'} and the activation with you on WhatsApp.`}
        </p>
        {facts.paymentMethods.length > 0 && <p className="form__note">Accepted payment methods: {facts.paymentMethods.join(', ')}.</p>}
        <p className="form__note">
          Before you order, take a look at the <Link href="/refund-policy/">refund policy</Link> and the <Link href="/terms-of-service/">terms</Link>.
        </p>
      </aside>
    </form>
  );
}
