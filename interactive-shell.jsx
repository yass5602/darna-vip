// DARNA VIP — Interactive shell (v2)
// - Mobile mode: phone-screen fills the device viewport (no bezel chrome),
//   actual device's status bar / home indicator act as the bezel.
// - Desktop mode: phone-with-bezel centered, chrome bar BELOW the phone (no
//   overlap with bottom CTA buttons).
// - Click zones are positioned in 390×840 design coordinates and scale with
//   the phone — they always land on the right button regardless of scale.
// - Tap ripple gives visual feedback so the demo feels alive.

const DESIGN_W = 390;
const DESIGN_H = 840;

// ────────────────────────────────────────────────────────────
// Mobile detection
// ────────────────────────────────────────────────────────────
function useIsMobile() {
  const [m, setM] = React.useState(() =>
    typeof window !== 'undefined' &&
    (window.innerWidth <= 720 || ('ontouchstart' in window && window.innerWidth <= 900))
  );
  React.useEffect(() => {
    const onR = () => setM(
      window.innerWidth <= 720 ||
      ('ontouchstart' in window && window.innerWidth <= 900)
    );
    window.addEventListener('resize', onR);
    window.addEventListener('orientationchange', onR);
    return () => {
      window.removeEventListener('resize', onR);
      window.removeEventListener('orientationchange', onR);
    };
  }, []);
  return m;
}

// ────────────────────────────────────────────────────────────
// Standard click-zone presets (coordinates inside the 390×840 phone-screen)
// All re-tuned to land precisely on the rendered buttons.
// ────────────────────────────────────────────────────────────
const ZONES = {
  // Back arrow / X icon in app-header (after 50px status bar, header starts ~6px)
  back:     { left: 0,   top: 50,  width: 90,  height: 60 },
  // Top-right icon in app-header (bell, heart, edit, phone…)
  topRight: { right: 0,  top: 50,  width: 90,  height: 60 },
  // Primary CTA at the very bottom (btn-gold-fill inside the bottom-padded
  // container of most screens). y = DESIGN_H − 32 (bottom pad) − 50 (button).
  primary:  { left: 14,  top: 752, right: 14, height: 56 },
  // Tab bar — items live at the bottom; the bar itself is ~78px tall.
  tab0:     { left: 0,   top: 762, width: 97,  height: 76 },
  tab1:     { left: 97,  top: 762, width: 97,  height: 76 },
  tab2:     { left: 194, top: 762, width: 97,  height: 76 },
  tab3:     { left: 291, top: 762, width: 99,  height: 76 },
};

// ────────────────────────────────────────────────────────────
// ClickZones — overlay positioned to match the phone-screen rect.
// ────────────────────────────────────────────────────────────
function ClickZones({ zones, nav, hint, onRipple }) {
  const triggerRipple = (e, dest) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onRipple({
      x: e.clientX - rect.left + rect.left,
      y: e.clientY - rect.top + rect.top,
      id: Date.now() + Math.random(),
    });
    nav(dest);
  };
  return (
    <div style={{ position: 'absolute', inset: 0, width: DESIGN_W, height: DESIGN_H, pointerEvents: 'none' }}>
      {Object.entries(zones).map(([key, target]) => {
        const isCustom = typeof target === 'object' && target.rect;
        const rect = isCustom ? target.rect : ZONES[key];
        const dest = isCustom ? target.target : target;
        if (!rect || !dest) return null;
        const style = {
          position: 'absolute', pointerEvents: 'auto', cursor: 'pointer',
          borderRadius: 14,
          ...rect,
          ...(hint ? {
            background: 'rgba(201,168,76,0.22)',
            outline: '1.5px dashed rgba(232,201,122,0.9)',
            outlineOffset: -2,
            boxShadow: 'inset 0 0 12px rgba(201,168,76,0.18)',
          } : {}),
          transition: 'background .15s',
        };
        return (
          <div key={key + JSON.stringify(rect)} style={style}
            onClick={(e) => { e.stopPropagation(); triggerRipple(e, dest); }}
            onPointerDown={(e) => { if (hint) e.currentTarget.style.background = 'rgba(201,168,76,0.45)'; }}
            onPointerUp={(e) => { if (hint) e.currentTarget.style.background = 'rgba(201,168,76,0.22)'; }}
            title={typeof dest === 'string' ? dest : ''}/>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Ripple — golden burst at tap point. Lives at the document level so it
// doesn't get clipped by the phone-screen overflow:hidden.
// ────────────────────────────────────────────────────────────
function Ripples({ items, onDone }) {
  return (
    <>
      <style>{`
        @keyframes dv-ripple { 0% { transform: translate(-50%,-50%) scale(0.2); opacity: .85; } 100% { transform: translate(-50%,-50%) scale(8); opacity: 0; } }
        .dv-ripple { position: fixed; width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid #E8C97A; background: rgba(201,168,76,0.25); pointer-events: none; animation: dv-ripple .5s ease-out forwards; z-index: 999; }
      `}</style>
      {items.map((r) => (
        <span key={r.id} className="dv-ripple" style={{ left: r.x, top: r.y }}
          onAnimationEnd={() => onDone(r.id)}/>
      ))}
    </>
  );
}

// ────────────────────────────────────────────────────────────
// PhoneStage — sizes & positions the phone for the current mode.
// ────────────────────────────────────────────────────────────
function PhoneStage({ mobile, children }) {
  const [scale, setScale] = React.useState(1);
  React.useEffect(() => {
    const compute = () => {
      const vw = window.innerWidth, vh = window.innerHeight;
      if (mobile) {
        // Fill viewport — scale 390×840 design canvas.
        setScale(Math.min(vw / DESIGN_W, vh / DESIGN_H));
      } else {
        // Centered with chrome bar below — reserve ~180px vertical.
        const padded = 410;  // outer phone w (with bezel)
        const tall = 860;    // outer phone h (with bezel)
        setScale(Math.max(0.5, Math.min((vh - 180) / tall, (vw - 80) / padded, 1)));
      }
    };
    compute();
    window.addEventListener('resize', compute);
    window.addEventListener('orientationchange', compute);
    return () => {
      window.removeEventListener('resize', compute);
      window.removeEventListener('orientationchange', compute);
    };
  }, [mobile]);

  if (mobile) {
    return (
      <div style={{ position: 'fixed', inset: 0, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ width: DESIGN_W, height: DESIGN_H, transform: `scale(${scale})`, transformOrigin: 'center center', position: 'relative' }}>
          {children}
        </div>
      </div>
    );
  }

  // Desktop: outer wrapper sized to scaled bezel-phone (410×860 outer).
  return (
    <div style={{ width: 410 * scale, height: 860 * scale, position: 'relative' }}>
      <div style={{ width: 410, height: 860, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'absolute', top: 0, left: 0 }}>
        {children}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// DemoChrome — controls + brand block.
// Desktop: full bar below the phone. Mobile: small floating cluster.
// ────────────────────────────────────────────────────────────
function DemoChrome({ mobile, role, label, screenIdx, total, hint, onToggleHint, onReset, onBack, canBack, children }) {
  if (mobile) {
    return (
      <>
        {children}
        {/* Compact floating cluster, bottom-right, above the home indicator */}
        <div style={{ position: 'fixed', bottom: 14, right: 14, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 50, pointerEvents: 'auto' }}>
          <MiniBtn onClick={onBack} disabled={!canBack} title="Retour">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5 M12 19l-7-7 7-7"/></svg>
          </MiniBtn>
          <MiniBtn onClick={onReset} title="Recommencer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8 M21 3v5h-5"/></svg>
          </MiniBtn>
          <MiniBtn onClick={onToggleHint} active={hint} title="Voir zones cliquables">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 1 1 5.8 1c0 2-3 2-3 3 M12 17h0"/></svg>
          </MiniBtn>
        </div>
      </>
    );
  }

  return (
    <div style={{
      minHeight: '100vh', width: '100vw',
      background: '#0B2535',
      backgroundImage:
        'repeating-linear-gradient(45deg, rgba(201,168,76,0.045) 0, rgba(201,168,76,0.045) 1px, transparent 1px, transparent 30px),' +
        'repeating-linear-gradient(-45deg, rgba(201,168,76,0.045) 0, rgba(201,168,76,0.045) 1px, transparent 1px, transparent 30px)',
      backgroundSize: '42px 42px',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '28px 20px 110px',
      gap: 22,
      color: '#E8C97A',
      fontFamily: "'Raleway', sans-serif",
      position: 'relative',
    }}>
      {/* Top-left brand */}
      <div style={{ position: 'absolute', top: 24, left: 28, display: 'flex', alignItems: 'center', gap: 14, zIndex: 10 }}>
        <a href="index.html" style={{ display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none', color: 'inherit' }}>
          <Medallion size={42}/>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#C9A84C', letterSpacing: 3, fontWeight: 700 }}>DARNA</span>
            <span style={{ fontSize: 8, letterSpacing: 3, color: 'rgba(232,201,122,0.55)', fontWeight: 700, textTransform: 'uppercase' }}>VIP · MAQUETTE</span>
          </div>
        </a>
      </div>

      {/* Top-right role badge */}
      <div style={{ position: 'absolute', top: 24, right: 28, zIndex: 10 }}>
        <div style={{ padding: '8px 14px', border: '1px solid rgba(201,168,76,0.45)', borderRadius: 30, background: 'rgba(201,168,76,0.10)', fontSize: 10, letterSpacing: 2.5, fontWeight: 700, textTransform: 'uppercase', color: '#C9A84C' }}>
          MODE {role}
        </div>
      </div>

      {/* Phone */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        {children}
      </div>

      {/* Chrome bar BELOW the phone (fixed at bottom, but with body padding-bottom 110px above to reserve room) */}
      <div style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'rgba(9,31,46,0.96)', backdropFilter: 'blur(14px)', border: '1px solid rgba(201,168,76,0.32)', borderRadius: 40, zIndex: 20, boxShadow: '0 10px 32px rgba(0,0,0,0.4)' }}>
        <MiniBtn onClick={onBack} disabled={!canBack}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5 M12 19l-7-7 7-7"/></svg>
        </MiniBtn>
        <div style={{ padding: '0 10px', textAlign: 'center', minWidth: 200 }}>
          <div style={{ fontSize: 9, letterSpacing: 2, color: 'rgba(232,201,122,0.55)', textTransform: 'uppercase', fontWeight: 700 }}>Écran {screenIdx + 1} / {total}</div>
          <div style={{ fontSize: 12, color: '#E8C97A', marginTop: 3, fontWeight: 600 }}>{label}</div>
        </div>
        <button onClick={onToggleHint}
          style={{ height: 34, padding: '0 14px', borderRadius: 20, border: '1px solid ' + (hint ? '#C9A84C' : 'rgba(201,168,76,0.3)'), background: hint ? 'rgba(201,168,76,0.20)' : 'rgba(201,168,76,0.04)', color: '#C9A84C', cursor: 'pointer', fontSize: 9.5, letterSpacing: 1.5, fontWeight: 700, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'inherit' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 1 1 5.8 1c0 2-3 2-3 3 M12 17h0"/></svg>
          {hint ? 'Zones visibles' : 'Voir zones'}
        </button>
        <MiniBtn onClick={onReset} title="Recommencer">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8 M21 3v5h-5"/></svg>
        </MiniBtn>
      </div>
    </div>
  );
}

function MiniBtn({ children, onClick, disabled, title, active }) {
  return (
    <button onClick={onClick} disabled={disabled} title={title}
      style={{
        width: 36, height: 36, borderRadius: '50%',
        border: '1px solid ' + (active ? '#C9A84C' : 'rgba(201,168,76,0.32)'),
        background: active ? 'rgba(201,168,76,0.25)' : 'rgba(9,31,46,0.92)',
        backdropFilter: 'blur(12px)',
        color: disabled ? 'rgba(201,168,76,0.3)' : '#C9A84C',
        cursor: disabled ? 'not-allowed' : 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
      }}>{children}</button>
  );
}

// ────────────────────────────────────────────────────────────
// Demo — top-level router
// ────────────────────────────────────────────────────────────
function Demo({ role, flow }) {
  const mobile = useIsMobile();
  const [history, setHistory] = React.useState([flow.initial]);
  const [hint, setHint] = React.useState(false);
  const [ripples, setRipples] = React.useState([]);
  const screen = history[history.length - 1];
  const def = flow.screens[screen];
  const idx = flow.order.indexOf(screen);

  const nav = React.useCallback((target) => {
    if (target === '__back') {
      setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
    } else if (target === '__reset') {
      setHistory([flow.initial]);
    } else if (flow.screens[target]) {
      setHistory((h) => [...h, target]);
    }
  }, [flow]);

  // Auto-advance support (e.g. splash)
  React.useEffect(() => {
    if (def && def.autoAdvance) {
      const t = setTimeout(() => nav(def.autoAdvance.to), def.autoAdvance.ms);
      return () => clearTimeout(t);
    }
  }, [screen]);

  // Keyboard nav
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Backspace' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        nav('__back');
      }
      if (e.key === '?' || (e.key === 'h' && (e.metaKey || e.ctrlKey))) setHint((h) => !h);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nav]);

  const onRipple = (r) => setRipples((rs) => [...rs, r]);
  const onRippleDone = (id) => setRipples((rs) => rs.filter((r) => r.id !== id));

  if (!def) return <div style={{ color: 'red', padding: 20 }}>Unknown screen: {screen}</div>;

  // The phone stage hosts: PhoneFrame screen + zones overlay sized to match
  // the inner phone-screen rect (390×840). In desktop mode there's a 10px
  // bezel inset, in mobile mode there's none — same math, different inset.
  const inset = mobile ? 0 : 10;
  const overlayRadius = mobile ? 0 : 36;

  return (
    <PhoneModeCtx.Provider value={mobile ? 'bare' : 'full'}>
      <DemoChrome
        mobile={mobile}
        role={role}
        label={def.label}
        screenIdx={Math.max(0, idx)}
        total={flow.order.length}
        hint={hint}
        onToggleHint={() => setHint((h) => !h)}
        onReset={() => setHistory([flow.initial])}
        canBack={history.length > 1}
        onBack={() => nav('__back')}>
        <PhoneStage mobile={mobile}>
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {def.render ? def.render() : <def.Component/>}
            <div style={{ position: 'absolute', top: inset, left: inset, right: inset, bottom: inset, borderRadius: overlayRadius, overflow: 'hidden', pointerEvents: 'none' }}>
              <ClickZones zones={def.zones || {}} nav={nav} hint={hint} onRipple={onRipple}/>
            </div>
          </div>
        </PhoneStage>
      </DemoChrome>
      <Ripples items={ripples} onDone={onRippleDone}/>
    </PhoneModeCtx.Provider>
  );
}

Object.assign(window, { Demo, ClickZones, PhoneStage, ZONES, useIsMobile });
