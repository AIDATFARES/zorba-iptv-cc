'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import Icon from './Icon';
import { supportedDevices } from '@/data/devices';
import { whatsappUrl } from '@/lib/whatsapp';

const regions = ['United States', 'Canada', 'United Kingdom', 'Ireland', 'France', 'Germany', 'Spain', 'Italy', 'Netherlands', 'Belgium', 'Portugal', 'Switzerland', 'Austria', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Poland', 'Other European country', 'Somewhere else'];
const players = ['No app yet, please recommend one', 'IPTV Smarters Pro', 'TiviMate', 'IBO Player', 'XCIPTV', 'Smart IPTV', 'GSE Smart IPTV', 'VLC (M3U playlist)', 'MAG box (portal)', 'Other'];
const loginTypes = [
  { id: 'xtream', label: 'Xtream Codes', sub: 'Server address, username, password' },
  { id: 'm3u', label: 'M3U link', sub: 'A single link most apps accept' },
  { id: 'mag', label: 'MAG portal', sub: 'MAG set-top boxes only' },
  { id: 'unsure', label: 'Not sure', sub: 'We choose the best fit' },
];

function openWhatsApp(lines) {
  const msg = lines.filter((l) => l !== null && l !== undefined).join('\n');
  window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer');
}

function Field({ id, label, required, error, hint, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} {required ? <span className="req" aria-hidden="true">*</span> : <span className="field__opt">(optional)</span>}
      </label>
      {children}
      {hint && !error && <span className="field__hint" id={`${id}-hint`}>{hint}</span>}
      {error && <span className="field__error" id={`${id}-err`}>{error}</span>}
    </div>
  );
}

/** Free-trial request. Validates, then opens WhatsApp with every answer filled in. */
export function TrialForm() {
  const id = useId();
  const devices = supportedDevices();
  const [v, setV] = useState({ name: '', region: '', device: '', player: players[0], login: 'unsure', note: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (v.name.trim().length < 2) errs.name = 'Please type your first name.';
    if (!v.region) errs.region = 'Please choose the country you watch from.';
    if (!v.device) errs.device = 'Please choose your main device.';
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
    openWhatsApp([
      'Hello Zorba IPTV, could I get a free trial?',
      '',
      `My name: ${v.name.trim()}`,
      `Country: ${v.region}`,
      `Device: ${v.device}`,
      `App: ${v.player}`,
      `Login type: ${loginTypes.find((l) => l.id === v.login)?.label}`,
      v.note.trim() ? `Channels to test: ${v.note.trim()}` : null,
    ]);
    setSent(true);
  };

  const err = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${k}-err` } : {});

  return (
    <form className="card form-card" onSubmit={submit} noValidate>
      <h2 className="form-card__title">Ask for your free trial</h2>
      <p className="form__note">Fields marked <span className="req">*</span> are required. When you press send, WhatsApp opens with your details already written; this website stores nothing.</p>
      <div className="form">
        <div className="form-row">
          <Field id={`${id}-name`} label="First name" required error={errors.name}>
            <input id={`${id}-name`} autoComplete="given-name" value={v.name} onChange={set('name')} {...err('name')} />
          </Field>
          <Field id={`${id}-region`} label="Country you watch from" required error={errors.region}>
            <select id={`${id}-region`} value={v.region} onChange={set('region')} {...err('region')}>
              <option value="">Choose a country</option>
              {regions.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
        </div>
        <div className="form-row">
          <Field id={`${id}-device`} label="Main device" required error={errors.device}>
            <select id={`${id}-device`} value={v.device} onChange={set('device')} {...err('device')}>
              <option value="">Choose a device</option>
              {devices.map((d) => <option key={d.slug}>{d.name}</option>)}
              <option>Other device</option>
            </select>
          </Field>
          <Field id={`${id}-player`} label="Player app (if you already use one)" hint="No app yet? Keep the first option and we will recommend one.">
            <select id={`${id}-player`} value={v.player} onChange={set('player')} aria-describedby={`${id}-player-hint`}>
              {players.map((p) => <option key={p}>{p}</option>)}
            </select>
          </Field>
        </div>
        <fieldset className="field">
          <legend>Which login do you prefer?</legend>
          <div className="option-grid">
            {loginTypes.map((l) => (
              <label key={l.id} className="option">
                <input type="radio" name={`${id}-login`} value={l.id} checked={v.login === l.id} onChange={set('login')} />
                <span className="option__title">{l.label}</span>
                <span className="option__sub">{l.sub}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <Field id={`${id}-note`} label="Channels, leagues or shows you want to test">
          <textarea id={`${id}-note`} value={v.note} onChange={set('note')} maxLength={400} placeholder="For example: Premier League, NBA, local news, cartoons" />
        </Field>
        <button type="submit" className="btn btn--wa btn--lg btn--block">
          <Icon name="whatsapp" /> Send my trial request
        </button>
        <p className="form__note" aria-live="polite">
          {sent ? 'Your request is waiting in WhatsApp. Press send and we answer with trial access.' : <>By sending, you agree to the <Link href="/terms-of-service/">terms</Link> and <Link href="/privacy-policy/">privacy policy</Link>.</>}
        </p>
      </div>
    </form>
  );
}

const topics = ['Which plan to pick', 'Free trial', 'Installing on a device', 'Picture or buffering problem', 'Renewal or extra screen', 'Reseller programme', 'Another question'];

/** Contact form → prefilled WhatsApp message. */
export function ContactForm() {
  const id = useId();
  const [v, setV] = useState({ name: '', topic: '', device: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (v.name.trim().length < 2) errs.name = 'Please type your name.';
    if (!v.topic) errs.topic = 'Please choose a topic.';
    if (v.message.trim().length < 10) errs.message = 'Please add a short message (at least 10 characters).';
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
    openWhatsApp([
      `Hi Zorba IPTV, this is ${v.name.trim()}.`,
      `About: ${v.topic}`,
      v.device.trim() ? `Device: ${v.device.trim()}` : null,
      '',
      v.message.trim(),
    ]);
    setSent(true);
  };
  const err = (k) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${k}-err` } : {});

  return (
    <form className="card form-card" onSubmit={submit} noValidate>
      <h2 className="form-card__title">Write to the Zorba IPTV team</h2>
      <div className="form">
        <div className="form-row">
          <Field id={`${id}-name`} label="Your name" required error={errors.name}>
            <input id={`${id}-name`} autoComplete="name" value={v.name} onChange={set('name')} {...err('name')} />
          </Field>
          <Field id={`${id}-topic`} label="Topic" required error={errors.topic}>
            <select id={`${id}-topic`} value={v.topic} onChange={set('topic')} {...err('topic')}>
              <option value="">Choose a topic</option>
              {topics.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
        </div>
        <Field id={`${id}-device`} label="Your device and app">
          <input id={`${id}-device`} value={v.device} onChange={set('device')} placeholder="For example: Fire TV Stick 4K with TiviMate" />
        </Field>
        <Field id={`${id}-message`} label="Message" required error={errors.message}>
          <textarea id={`${id}-message`} value={v.message} onChange={set('message')} maxLength={800} {...err('message')} />
        </Field>
        <button type="submit" className="btn btn--wa btn--lg btn--block">
          <Icon name="whatsapp" /> Open WhatsApp
        </button>
        <p className="form__note" aria-live="polite">
          {sent ? 'Your message is waiting in WhatsApp. Press send to reach the team.' : 'Pressing the button opens WhatsApp with your message written out. This website stores nothing.'}
        </p>
      </div>
    </form>
  );
}
