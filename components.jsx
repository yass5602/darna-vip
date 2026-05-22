// DARNA VIP — shared components, icons, and the phone frame.
// All screens import from here.

// ────────────────────────────────────────────────────────────
// Icons — minimal Phosphor-inspired set, all stroke 1.5.
// ────────────────────────────────────────────────────────────
const ICONS = {
  home: 'M3 11L12 4l9 7v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm5 12l4 4',
  clock: 'M12 7v5l3 2 M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8',
  bell: 'M6 8a6 6 0 0 1 12 0v3l2 4H4l2-4zm3 9a3 3 0 0 0 6 0',
  star: 'M12 2l3 6.7 7.3.6-5.5 4.9 1.6 7.2L12 17.7l-6.4 3.7 1.6-7.2L1.7 9.3 9 8.7z',
  fork: 'M7 3v8a3 3 0 0 0 3 3v8 M14 3v6a2 2 0 0 1-2 2 M16 3v18',
  coffee: 'M3 8h13v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z M16 10h3a2 2 0 0 1 0 4h-3 M7 3v2 M11 3v2',
  car: 'M5 14l2-6h10l2 6m-14 0v4h2v-2h10v2h2v-4m-14 0h14 M7 14v-1 M17 14v-1',
  phone: 'M4 4l4-1 2 5-3 2a12 12 0 0 0 7 7l2-3 5 2-1 4a2 2 0 0 1-2 2A18 18 0 0 1 2 6a2 2 0 0 1 2-2z',
  pin: 'M12 22s7-7 7-13a7 7 0 1 0-14 0c0 6 7 13 7 13z M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  calendar: 'M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z M3 10h18 M8 3v4 M16 3v4',
  users: 'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21c0-4 3.1-7 7-7s7 3 7 7 M17 11a3 3 0 1 0 0-6 M22 19c0-3-2-5-5-5',
  check: 'M5 12l5 5 9-10',
  x: 'M6 6l12 12 M18 6L6 18',
  arrow_left: 'M19 12H5 M12 19l-7-7 7-7',
  arrow_right: 'M5 12h14 M12 5l7 7-7 7',
  arrow_up: 'M12 19V5 M5 12l7-7 7 7',
  cash: 'M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 9v0 M18 15v0',
  menu: 'M3 6h18 M3 12h18 M3 18h18',
  filter: 'M3 5h18l-7 8v6l-4-2v-4z',
  shield: 'M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z',
  globe: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18',
  plus: 'M12 5v14 M5 12h14',
  minus: 'M5 12h14',
  edit: 'M16 3l5 5-13 13H3v-5z',
  trash: 'M4 7h16 M9 7V4h6v3 M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13',
  chevron_right: 'M9 5l7 7-7 7',
  chevron_left: 'M15 5l-7 7 7 7',
  chevron_down: 'M5 9l7 7 7-7',
  chevron_up: 'M5 15l7-7 7 7',
  steering: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M12 15v6 M9.3 13.2L4 18 M14.7 13.2L20 18',
  flag: 'M5 21V4 M5 4h12l-3 4 3 4H5',
  hourglass: 'M6 3h12 M6 21h12 M7 3v4l5 5-5 5v4 M17 3v4l-5 5 5 5v4',
  warning: 'M12 3l10 18H2zM12 10v5 M12 18v0',
  table: 'M4 8h16v8H4z M8 16v4 M16 16v4 M8 4v4 M16 4v4',
  receipt: 'M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM8 8h8 M8 12h8 M8 16h5',
  signal: 'M2 13a15 15 0 0 1 20 0 M5 16a10 10 0 0 1 14 0 M8.5 19a5 5 0 0 1 7 0 M12 22h0',
  battery: 'M3 8h16v8H3z M20 11v2 M5 10h10v4H5z',
  wifi: 'M2 9a15 15 0 0 1 20 0 M5 12.5a10 10 0 0 1 14 0 M8.5 16a5 5 0 0 1 7 0 M12 19h0',
  facebook: 'M14 9V7a2 2 0 0 1 2-2h2v4h-2v2h2l-1 4h-3v6',
  apple: 'M16 3c0 2-1 4-3 4 0-2 1-4 3-4z M12 7c-1.5 0-2.5-1-4-1-2.5 0-4.5 2-4.5 5 0 3 2.5 8 4.5 8 1 0 1.5-1 3-1s2 1 3 1c2 0 4.5-5 4.5-7 0-2-1.5-3.5-3-3.5-1.5 0-2 1-3.5 1z',
  car_top: 'M6 4h12l1 7v8a1 1 0 0 1-1 1h-1v-2H7v2H6a1 1 0 0 1-1-1v-8z M7 11h10 M9 14h0 M15 14h0',
  ar: 'M3 7h4M3 7v4M21 7h-4M21 7v4M3 17h4M3 17v-4M21 17h-4M21 17v-4M9 8h6v8H9z',
  speech: 'M21 11.5a8.4 8.4 0 0 1-8.4 8.4c-1.4 0-2.6-.3-3.8-.9L3 21l1-5.2A8.4 8.4 0 1 1 21 11.5z',
  heart: 'M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z',
  power: 'M12 3v9 M6 6a8 8 0 1 0 12 0',
  log: 'M16 17l5-5-5-5 M21 12H9 M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4',
  diamond: 'M12 3l9 7-9 11-9-11z M3 10h18 M9 10l3-7 3 7',
  scroll: 'M5 3h11l3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 2-3z M8 9h7 M8 13h7 M8 17h4',
  sparkle: 'M12 3v6 M12 15v6 M3 12h6 M15 12h6 M6 6l3 3 M15 15l3 3 M6 18l3-3 M15 9l3-3',
};

function Icon({ name, size = 20, stroke = 1.5, fill = 'none', color = 'currentColor', style }) {
  const d = ICONS[name];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color}
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path d={d} />
    </svg>
  );
}

// ────────────────────────────────────────────────────────────
// Logo — DARNA medallion (D monogram in a gold-bordered circle)
// ────────────────────────────────────────────────────────────
function Medallion({ size = 44, color = '#C9A84C', bg = '#163344', border = 'rgba(201,168,76,0.42)' }) {
  return (
    <div className="medal" style={{ width: size, height: size, background: bg, borderColor: border }}>
      <svg width={size * 0.52} height={size * 0.52} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.4">
        {/* Decorative arched D inspired by Moorish arch */}
        <path d="M6 4h6a8 8 0 0 1 0 16H6z" strokeLinecap="round"/>
        <path d="M9 8h3a4 4 0 0 1 0 8H9z" strokeLinecap="round" opacity="0.55"/>
        <circle cx="12" cy="12" r="11" opacity="0.25" strokeDasharray="1.5 2.5"/>
      </svg>
    </div>
  );
}

function Logotype({ size = 'md', color = 'var(--r-gold)' }) {
  const cfg = size === 'lg'
    ? { ar: 28, fr: 9, ls: 5, gap: 4 }
    : size === 'sm'
    ? { ar: 14, fr: 6.5, ls: 3, gap: 2 }
    : { ar: 18, fr: 7.5, ls: 4, gap: 3 };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05, gap: cfg.gap }}>
      <span style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: cfg.ar, color, letterSpacing: 2 }}>DARNA</span>
      <span style={{ fontFamily: 'var(--sans)', fontWeight: 700, fontSize: cfg.fr, color, letterSpacing: cfg.ls, opacity: 0.55 }}>VIP · RESERVATION</span>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Phone frame — wraps a screen with iOS bezel + status bar.
// In "bare" mode (set via window.__phoneBare or PhoneModeCtx), the bezel is
// dropped — the screen fills its container. Used by the interactive demos
// when running on a real mobile (the actual device IS the bezel).
// ────────────────────────────────────────────────────────────
const PhoneModeCtx = React.createContext('full');

function StatusBar({ light, time = '20:45', tint }) {
  const color = tint || (light ? '#1A1812' : '#E8C97A');
  return (
    <div className={'status-bar ' + (light ? 'light' : 'dark')} style={{ color }}>
      <div className="time">{time}</div>
      <div className="notch" />
      <div className="right">
        <Icon name="signal" size={14} stroke={2.2} color={color} />
        <Icon name="wifi" size={14} stroke={2.2} color={color} />
        <Icon name="battery" size={20} stroke={1.7} color={color} />
      </div>
    </div>
  );
}

function PhoneFrame({ variant = 'royale', children, statusTime, statusTint, light }) {
  const mode = React.useContext(PhoneModeCtx);
  if (mode === 'bare') {
    return (
      <div className={'phone-screen ' + variant} style={{ width: '100%', height: '100%', borderRadius: 0 }}>
        <StatusBar light={light || variant === 'ivoire'} time={statusTime} tint={statusTint} />
        {children}
        <div className="home-indicator" />
      </div>
    );
  }
  return (
    <div className="phone">
      <div className={'phone-screen ' + variant}>
        <StatusBar light={light || variant === 'ivoire'} time={statusTime} tint={statusTint} />
        {children}
        <div className="home-indicator" />
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Section title (inside a screen) — gold lines + caps text
// ────────────────────────────────────────────────────────────
function SecTitle({ children, style }) {
  return (
    <div className="sec-title" style={style}>
      <div className="sec-title-line" />
      <span className="t-label-l gold" style={{ fontSize: 9.5, letterSpacing: 3 }}>{children}</span>
      <div className="sec-title-line" />
    </div>
  );
}

// Mini divider used inside cards/headers
function MiniLine({ w = 28, color }) {
  return <div style={{ width: w, height: 1, background: color || 'var(--r-gold-dim)' }} />;
}

// ────────────────────────────────────────────────────────────
// Tab bar (Client app)
// ────────────────────────────────────────────────────────────
function TabBar({ active = 'home', items, light, accent }) {
  const defaults = [
    { id: 'home', label: 'Accueil', icon: 'home' },
    { id: 'history', label: 'Réservations', icon: 'scroll' },
    { id: 'notif', label: 'Alertes', icon: 'bell' },
    { id: 'profile', label: 'Profil', icon: 'user' },
  ];
  const list = items || defaults;
  const ac = accent || 'var(--r-gold)';
  const muted = light ? 'rgba(26,24,18,0.45)' : 'var(--r-text-mute)';
  return (
    <div className="tab-bar" style={light ? { background: 'rgba(244,239,229,0.94)', borderTopColor: 'rgba(164,138,62,0.25)' } : {}}>
      {list.map((it) => (
        <div key={it.id} className={'tab-item' + (it.id === active ? ' active' : '')} style={{ color: it.id === active ? ac : muted }}>
          <Icon name={it.icon} size={20} />
          <span>{it.label}</span>
        </div>
      ))}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Placeholder image (for restaurant / café / dish photos)
// ────────────────────────────────────────────────────────────
function PhImg({ children, h = 120, style }) {
  return (
    <div className="ph-img" style={{ height: h, borderRadius: 10, ...style }}>
      <span>{children || 'photo'}</span>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Faux map (OSM-like) for tracking screen / merchant location etc.
// ────────────────────────────────────────────────────────────
function FauxMap({ height = 200, route = true, pinA = '12,14', pinB = '85,82', dark = true }) {
  const bg = dark ? '#0d2b3e' : '#E6DFD0';
  const lines = dark ? 'rgba(201,168,76,0.10)' : 'rgba(164,138,62,0.18)';
  const water = dark ? 'rgba(20,60,90,0.5)' : 'rgba(150,180,200,0.35)';
  return (
    <div style={{ position: 'relative', width: '100%', height, background: bg, borderRadius: 12, overflow: 'hidden' }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {/* "blocks" */}
        <path d="M0 30h100 M0 60h100 M0 80h100 M25 0v100 M55 0v100 M75 0v100" stroke={lines} strokeWidth="0.6" fill="none"/>
        <path d="M10 10h12v18h-12z M30 10h22v18h-22z M58 10h14v18h-14z M78 10h18v18h-18z" stroke={lines} strokeWidth="0.5" fill={dark ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.35)'}/>
        <path d="M10 35h12v23h-12z M30 35h22v23h-22z" stroke={lines} strokeWidth="0.5" fill={dark ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.35)'}/>
        <path d="M58 35h14v23h-14z M78 35h18v23h-18z M10 64h12v14h-12z M58 64h14v14h-14z" stroke={lines} strokeWidth="0.5" fill={dark ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.35)'}/>
        <path d="M78 64h18v32h-18z M30 64h22v32h-22z" stroke={lines} strokeWidth="0.5" fill={dark ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.35)'}/>
        {/* water */}
        <path d="M0 84h100v16H0z" fill={water}/>
        {route && (
          <path d={`M${pinA} Q 45 35, 60 50 T ${pinB}`} className="map-route" />
        )}
      </svg>
      {/* pin A */}
      <div style={{ position: 'absolute', left: `calc(${pinA.split(',')[0]}% - 10px)`, top: `calc(${pinA.split(',')[1]}% - 20px)` }}>
        <Pin small color="#E8C97A" />
      </div>
      {/* pin B */}
      <div style={{ position: 'absolute', left: `calc(${pinB.split(',')[0]}% - 10px)`, top: `calc(${pinB.split(',')[1]}% - 20px)` }}>
        <Pin color="#C9A84C" />
      </div>
    </div>
  );
}
function Pin({ color = '#C9A84C', small }) {
  const s = small ? 16 : 22;
  return (
    <svg width={s} height={s + 4} viewBox="0 0 24 28">
      <path d="M12 28s10-10 10-16a10 10 0 1 0-20 0c0 6 10 16 10 16z" fill={color} stroke="#0B2535" strokeWidth="1.2"/>
      <circle cx="12" cy="12" r="3.5" fill="#0B2535"/>
    </svg>
  );
}

// Avatar (generic monogram in gold ring)
function Avatar({ name = 'YK', size = 38, dark }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: dark ? '#143246' : 'var(--r-bg-3)',
      border: '1.2px solid rgba(201,168,76,0.45)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--serif)', fontWeight: 600,
      fontSize: size * 0.36,
      color: 'var(--r-gold-lt)',
      flexShrink: 0,
    }}>{name}</div>
  );
}

// Star rating row
function Stars({ value = 5, size = 14, color = 'var(--r-gold)' }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1,2,3,4,5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24"
          fill={i <= value ? color : 'transparent'}
          stroke={color} strokeWidth="1.4" strokeLinejoin="round">
          <path d={ICONS.star}/>
        </svg>
      ))}
    </div>
  );
}

Object.assign(window, {
  Icon, ICONS, Medallion, Logotype, PhoneFrame, StatusBar, PhoneModeCtx,
  SecTitle, MiniLine, TabBar, PhImg, FauxMap, Pin, Avatar, Stars,
});
