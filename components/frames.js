import Image from 'next/image';
import Icon from '@/components/Icon';

export function hostOf(item) {
  if (!item) return '';
  try {
    if (item.project_url) return new URL(item.project_url).hostname.replace(/^www\./, '');
  } catch {}
  if (item.app_store_url) return 'apps.apple.com';
  if (item.google_play_url) return 'play.google.com';
  return '';
}

/* Browser window with a screenshot inside (pans down on hover) */
export function BrowserFrame({ url, src, alt = '', sizes = '50vw', priority = false, className = '' }) {
  return (
    <div className={`bframe ${className}`}>
      <div className="bframe-bar">
        <span className="bframe-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="bframe-url">
          <Icon name="lock" size={11} stroke={2.2} />
          <span>{url}</span>
        </span>
      </div>
      <div className="bframe-view">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}

const AppleGlyph = (
  <svg viewBox="0 0 24 24" fill="currentColor" focusable="false" aria-hidden="true">
    <path d="M15.36 12.45c.02 2.02 1.77 2.69 1.79 2.7-.01.05-.28.96-.92 1.91-.55.82-1.13 1.63-2.03 1.65-.88.02-1.17-.52-2.18-.52-1.02 0-1.34.5-2.16.54-.86.03-1.52-.87-2.08-1.69-1.15-1.67-2.03-4.72-.85-6.79.58-1.03 1.63-1.68 2.76-1.7.86-.02 1.68.58 2.18.58.5 0 1.45-.72 2.44-.62.41.02 1.58.17 2.32 1.27-.06.03-1.38.81-1.37 2.67Zm-1.99-5.69c.46-.56.78-1.33.69-2.1-.67.03-1.49.44-1.97 1-.43.5-.81 1.28-.71 2.03.75.06 1.52-.38 1.99-.93Z" />
  </svg>
);

const PlayGlyph = (
  <svg viewBox="0 0 24 24" fill="currentColor" focusable="false" aria-hidden="true">
    <path d="M3.6 2.86 13.73 13 3.63 23.1c-.4-.2-.63-.57-.63-1.11V3.98c0-.53.21-.91.6-1.12Z" opacity=".85" />
    <path d="M16.88 16.14 6.24 22.3 14.56 14l2.32 2.14Z" opacity=".7" />
    <path d="M16.93 7.81 14.56 10 6.2 1.69l10.73 6.12Z" />
    <path d="m21 11.98-4.07 2.35L14.1 11.7l2.83-2.62L21 11.41c.67.39.67 1.18 0 1.57Z" opacity=".9" />
  </svg>
);

/* Visit / App Store / Google Play buttons for a portfolio item */
export function ProjectLinks({ item, visitLabel, className = '' }) {
  if (!item) return null;
  const stop = (e) => e.stopPropagation();
  return (
    <div className={`plinks ${className}`}>
      {item.project_url && (
        <a className="plink plink-visit" href={item.project_url} target="_blank" rel="noreferrer" onClick={stop}>
          {visitLabel}
          <Icon name="arrowUpRight" size={15} className="flip-rtl" />
        </a>
      )}
      {item.app_store_url && (
        <a className="plink plink-store" href={item.app_store_url} target="_blank" rel="noreferrer" onClick={stop} aria-label={`${item.title} — App Store`}>
          {AppleGlyph}
          <span>App Store</span>
        </a>
      )}
      {item.google_play_url && (
        <a className="plink plink-store" href={item.google_play_url} target="_blank" rel="noreferrer" onClick={stop} aria-label={`${item.title} — Google Play`}>
          {PlayGlyph}
          <span>Google Play</span>
        </a>
      )}
    </div>
  );
}

/* Phone shell for the illustrated screens */
export function Phone({ children, className = '' }) {
  return (
    <div className={`phone ${className}`} aria-hidden="true">
      <div className="phone-body">
        <div className="phone-screen">
          {children}
          <span className="phone-notch" />
        </div>
      </div>
    </div>
  );
}

/* A real app screen inside the phone shell */
export function PhoneShot({ src, alt = '', sizes = '290px', className = '' }) {
  return (
    <Phone className={className}>
      <Image src={src} alt={alt} fill sizes={sizes} className="phone-img" />
    </Phone>
  );
}

/* Three real screens fanned out: side phones tilt back behind the centre one */
export function PhoneFan({ shots, alt = '' }) {
  const [left, center, right] = shots;
  return (
    <div className="phone-fan" dir="ltr">
      <div className="fan-side fan-left">
        <PhoneShot src={left} alt={alt} sizes="240px" />
      </div>
      <div className="fan-side fan-right">
        <PhoneShot src={right} alt={alt} sizes="240px" />
      </div>
      <div className="fan-center">
        <PhoneShot src={center} alt={alt} sizes="290px" />
      </div>
    </div>
  );
}

const pop = (n) => ({ '--i': n });
const Bar = ({ w = '60%', o = 0.15 }) => <span className="ui-bar" style={{ width: w, opacity: o }} />;

/* EMSHY — walking & rewards (drawn, not captured) */
export function EmshyScreen() {
  return (
    <div className="ui ui-emshy">
      <div className="ui-head pop" style={pop(0)}>
        <span className="ui-logo">E</span>
        <strong>EMSHY</strong>
        <span className="ui-points">
          <Icon name="sparkle" size={12} /> 1,240
        </span>
      </div>

      <div className="emshy-ring pop" style={pop(1)}>
        <svg viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" className="ring-bg" />
          <circle cx="60" cy="60" r="50" className="ring-fg" pathLength="1" />
        </svg>
        <div className="emshy-ring-c">
          <strong>8,452</strong>
          <small>/ 10,000 steps</small>
        </div>
      </div>

      <div className="emshy-bars pop" style={pop(2)}>
        {[46, 70, 52, 88, 64, 96, 74].map((h, i) => (
          <i key={i} style={{ '--h': `${h}%`, '--i': i }} />
        ))}
      </div>

      <div className="emshy-coupon pop" style={pop(3)}>
        <span className="emshy-coupon-ic">
          <Icon name="ticket" size={18} />
        </span>
        <div>
          <strong>-20% Coupon</strong>
          <Bar w="70%" o={0.25} />
        </div>
        <span className="emshy-coupon-go">Redeem</span>
      </div>

      <div className="emshy-merchant pop" style={pop(4)}>
        <span className="emshy-merchant-ic">
          <Icon name="store" size={16} />
        </span>
        <div style={{ flex: 1 }}>
          <Bar w="55%" o={0.3} />
          <Bar w="35%" o={0.18} />
        </div>
        <span className="ui-chip">+120 pts</span>
      </div>
    </div>
  );
}

/* Pure Suite — multi-tenant menus & storefronts */
export function PureScreen() {
  const items = [
    { c: '#fdd702', p: '7,500' },
    { c: '#2ee59d', p: '12,000' },
    { c: '#ff6b8b', p: '5,250' },
    { c: '#7cc4ff', p: '9,000' },
  ];
  return (
    <div className="ui ui-pure">
      <div className="pure-tenants pop" style={pop(0)}>
        {['Restaurant', 'Café', 'Store'].map((t, i) => (
          <span key={t} className={i === 0 ? 'on' : ''}>
            {t}
          </span>
        ))}
      </div>
      <div className="pure-hero pop" style={pop(1)}>
        <span className="pure-logo">P</span>
        <div>
          <strong>Pure Kitchen</strong>
          <Bar w="80%" o={0.35} />
        </div>
      </div>
      <div className="pure-cats pop" style={pop(2)}>
        {['All', 'Burgers', 'Drinks', 'Sweets'].map((c, i) => (
          <span key={c} className={i === 1 ? 'on' : ''}>
            {c}
          </span>
        ))}
      </div>
      <div className="pure-grid">
        {items.map((it, i) => (
          <div key={i} className="pure-item pop" style={pop(3 + i)}>
            <span className="pure-thumb" style={{ background: it.c }} />
            <Bar w="80%" o={0.3} />
            <div className="pure-price">
              <strong>{it.p}</strong>
              <span>+</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ON-Field — football bookings, lineups & stats (drawn, colours from the real app) */
export function OnFieldScreen() {
  // 4-3-3 lineup, positions in % of the pitch
  const players = [
    [50, 90], [18, 70], [39, 74], [61, 74], [82, 70],
    [28, 48], [50, 54], [72, 48], [20, 22], [50, 16], [80, 22],
  ];
  return (
    <div className="ui ui-onfield">
      <div className="ui-head pop" style={pop(0)}>
        <span className="of-logo">OF</span>
        <strong>ON-FIELD</strong>
        <span className="of-avatar">CM</span>
      </div>

      <div className="of-match pop" style={pop(1)}>
        <div className="of-match-top">
          <span className="of-open">
            <i /> Open
          </span>
          <span className="of-count">11 / 14</span>
        </div>
        <strong>Friday Match</strong>
        <div className="of-match-meta">
          <span>06:35 PM</span>
          <span>Stadium 3</span>
        </div>
      </div>

      <div className="of-pitch pop" style={pop(2)}>
        <span className="of-line of-mid" />
        <span className="of-circle" />
        <span className="of-box of-box-top" />
        <span className="of-box of-box-bot" />
        {players.map(([x, y], i) => (
          <span key={i} className="of-player" style={{ left: `${x}%`, top: `${y}%`, '--i': i }} />
        ))}
      </div>

      <div className="of-stat pop" style={pop(3)}>
        <div className="of-stat-row">
          <span>58%</span>
          <small>Possession</small>
          <span>42%</span>
        </div>
        <div className="of-stat-bar">
          <i />
        </div>
      </div>

      <span className="of-book pop" style={pop(4)}>
        Book your spot
      </span>
    </div>
  );
}

export const SCREENS = { emshy: EmshyScreen, pure: PureScreen, onfield: OnFieldScreen };
