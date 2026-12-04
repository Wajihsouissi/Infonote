import { RevealText } from './RevealText';
import { useId, useState, type CSSProperties } from 'react';
import { ArrowRight, FileText, Folder, Network, PanelRight, Sparkles, type LucideIcon } from '../../beta/src/shared/icons';
import { Button } from '../../beta/src/shared/ui/controls/button/Button';
import { makeIcon } from '../../beta/src/shared/icons/createIcon';
import { FeatureGhostIcon } from './FeatureGhostIcon';
import glyphs from './assets/pricing-solar-glyphs.json';
import './pricing-section.css';

// Exact Solar Bold Duotone bodies, rendered by the app's own duotone renderer.
const HandHeart = makeIcon('SolarHandHeart', glyphs['hand-heart']);
const PriceTag = makeIcon('SolarPriceTag', glyphs['tag-price']);
const PaymentCard = makeIcon('SolarCard', glyphs['card']);

// Each feature uses the icon it has elsewhere on the page and one of the app's
// own accent hues (already tuned for both themes).
const included: { label: string; icon: LucideIcon; tone: string }[] = [
  { label: 'Rich block notes', icon: FileText, tone: 'var(--a-citrine)' },
  { label: 'Infinite, nested canvases', icon: Network, tone: 'var(--a-jade)' },
  { label: 'Side, center and fullscreen peeks', icon: PanelRight, tone: 'var(--a-azure)' },
  { label: 'Chnk it AI with the notes you choose', icon: Sparkles, tone: 'var(--a-violet)' },
  { label: 'Local-first saving', icon: Folder, tone: 'var(--a-amber)' },
  { label: 'No card required', icon: PaymentCard, tone: 'var(--a-magenta)' },
];

const PRESETS = [2, 5, 10, 20];
const MIN_DONATION = 1;
const MAX_DONATION = 1000;

// A payment link with an `{amount}` placeholder, for example
// https://paypal.me/<name>/{amount}EUR. Without it the donate button stays off.
const DONATE_URL = (import.meta.env.VITE_DONATE_URL as string | undefined)?.trim() || '';

const euros = (amount: number) => new Intl.NumberFormat('en-IE', {
  style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(amount) ? 0 : 2, maximumFractionDigits: 2,
}).format(amount);

/** Reads "7", "7.5" or "7,50". Returns null for anything that is not a usable amount. */
function parseAmount(text: string): number | null {
  const value = text.trim().replace(',', '.');
  if (!/^\d{1,4}(\.\d{1,2})?$/.test(value)) return null;
  const amount = Number(value);
  return amount >= MIN_DONATION && amount <= MAX_DONATION ? amount : null;
}

function donationLink(amount: number) {
  const value = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  return DONATE_URL.replace(/\{amount\}/g, value);
}

function DonationBox() {
  const [preset, setPreset] = useState<number | null>(5);
  const [custom, setCustom] = useState('');
  const hintId = useId();
  const usingCustom = custom.trim() !== '';
  const amount = usingCustom ? parseAmount(custom) : preset;
  const customInvalid = usingCustom && amount === null;

  return <article className="feature-card pricing-donate" aria-labelledby="pricing-donate-title" style={{ '--feature-accent': 'var(--site-tone-rose)' } as CSSProperties}>
    <FeatureGhostIcon icon={HandHeart}/>
    <div className="pricing-card-content">
      <div className="pricing-donate-top">
        <span className="pricing-donate-icon" aria-hidden="true"><HandHeart size={24}/></span>
        <span className="pricing-optional">Optional</span>
      </div>
      <RevealText as="h3" id="pricing-donate-title">Want to chip in?</RevealText>
      <RevealText as="p" className="pricing-donate-intro">Chnk it is free and independent. If it helps you think, a small donation helps it grow.</RevealText>
      <fieldset className="pricing-amounts">
        <legend>Choose an amount</legend>
        <div className="pricing-amount-grid">
          {PRESETS.map(value => <label key={value} className="pricing-amount">
            <input type="radio" name="pricing-donation" value={value} checked={!usingCustom && preset === value} onChange={() => { setPreset(value); setCustom(''); }}/>
            <span>{euros(value)}</span>
          </label>)}
        </div>
      </fieldset>
      <label className="pricing-custom" data-active={usingCustom} data-invalid={customInvalid}>
        <span className="pricing-custom-label">Or enter your own</span>
        <span className="pricing-custom-field">
          <span aria-hidden="true">€</span>
          <input type="text" inputMode="decimal" autoComplete="off" placeholder="Custom amount" value={custom} aria-invalid={customInvalid} aria-describedby={customInvalid ? hintId : undefined} onChange={event => setCustom(event.target.value)}/>
        </span>
      </label>
      <p className="pricing-custom-hint" id={hintId} aria-live="polite">{customInvalid ? `Enter an amount from ${euros(MIN_DONATION)} to ${euros(MAX_DONATION)}.` : ''}</p>
      <Button className="pricing-donate-button" variant="secondary" size="lg" fullWidth disabled={!DONATE_URL || amount === null} leadingIcon={<HandHeart size={18}/>} onClick={() => {
        if (amount !== null && DONATE_URL) window.open(donationLink(amount), '_blank', 'noopener,noreferrer');
      }}>{amount === null ? 'Donate' : `Donate ${euros(amount)}`}</Button>
      <p className="pricing-donate-note">{DONATE_URL ? 'Chnk it stays free either way.' : 'Donations open soon. Chnk it stays free either way.'}</p>
    </div>
  </article>;
}

export function PricingSection({ onJoinWaitlist }: { onJoinWaitlist: () => void }) {
  return <section className="pricing-section page-section" id="pricing" aria-labelledby="pricing-title">
    <div className="pricing-heading">
      <RevealText as="h2" id="pricing-title">One plan.<br/>It’s free.</RevealText>
      <RevealText as="p">No card. No catch. Join the waitlist and get every beta feature when your spot opens.</RevealText>
    </div>
    <div className="pricing-grid">
      <article className="feature-card pricing-plan" aria-labelledby="pricing-plan-title" style={{ '--feature-accent': 'var(--site-tone-rose)' } as CSSProperties}>
        <FeatureGhostIcon icon={PriceTag}/>
        <div className="pricing-card-content">
          <div className="pricing-plan-top">
            <div className="pricing-brand"><span><Sparkles size={21}/></span>Chnk it Beta</div>
            <span className="pricing-badge"><span aria-hidden="true"/>Waitlist open</span>
          </div>
          <p className="pricing-price">
            <span className="pricing-amount-value">€0</span>
            <span className="pricing-price-terms"><strong>Free</strong><small>Nothing to pay. Nothing to cancel.</small></span>
          </p>
          <RevealText as="h3" id="pricing-plan-title">Everything in the beta.<br/>Free.</RevealText>
          <ul className="pricing-included">
            {included.map(({ label, icon: Icon, tone }) => <li key={label} style={{ '--pricing-tone': tone } as CSSProperties}><span className="pricing-feature-icon" aria-hidden="true"><Icon size={17}/></span>{label}</li>)}
          </ul>
          <div className="pricing-plan-action">
            <Button variant="primary" size="lg" onClick={onJoinWaitlist} trailingIcon={<ArrowRight size={17}/>}>Join the waitlist</Button>
            <span>Free to join. Free to use.</span>
          </div>
        </div>
      </article>
      <DonationBox/>
    </div>
  </section>;
}
