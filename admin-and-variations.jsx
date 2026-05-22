// DARNA VIP — ADMIN web dashboard (3 screens) + Home variations (2)

// ════════════════════════════════════════════════════════════
// Admin sidebar
// ════════════════════════════════════════════════════════════
function AdminSidebar({ active = 'dashboard' }) {
  const items = [
    { id: 'dashboard', label: 'Vue globale', icon: 'home' },
    { id: 'bookings', label: 'Réservations', icon: 'calendar' },
    { id: 'fleet', label: 'Flotte chauffeurs', icon: 'car' },
    { id: 'estabs', label: 'Établissements', icon: 'fork' },
    { id: 'users', label: 'Clients', icon: 'users' },
    { id: 'revenue', label: 'Activité & CA', icon: 'receipt' },
  ];
  const tools = [
    { id: 'notif', label: 'Notifications', icon: 'bell' },
    { id: 'settings', label: 'Paramètres', icon: 'shield' },
  ];
  return (
    <div style={{ width: 230, padding: '24px 16px', background: 'rgba(9,31,46,0.85)', borderRight: '1px solid var(--r-border)', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 8px' }}>
        <Medallion size={36}/>
        <Logotype size="sm"/>
      </div>

      <div style={{ height: 1, background: 'var(--r-border)', margin: '0 -16px' }}/>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div className="t-label muted" style={{ fontSize: 8, padding: '0 8px 6px' }}>OPÉRATIONS</div>
        {items.map((it) => <SideItem key={it.id} {...it} active={it.id === active}/>)}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 'auto' }}>
        <div className="t-label muted" style={{ fontSize: 8, padding: '0 8px 6px' }}>OUTILS</div>
        {tools.map((it) => <SideItem key={it.id} {...it} active={it.id === active}/>)}
        <div style={{ height: 1, background: 'var(--r-border)', margin: '10px 0' }}/>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 8px' }}>
          <Avatar name="AD" size={32}/>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, color: 'var(--r-gold-lt)', fontWeight: 600 }}>Amine D.</div>
            <div style={{ fontSize: 9, color: 'var(--r-text-mute)' }}>admin · ops</div>
          </div>
          <Icon name="log" size={14} color="var(--r-text-mute)"/>
        </div>
      </div>
    </div>
  );
}
function SideItem({ icon, label, active }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 8, background: active ? 'var(--r-gold-dim)' : 'transparent', border: '1px solid ' + (active ? 'var(--r-gold)' : 'transparent'), color: active ? 'var(--r-gold)' : 'var(--r-text-2)' }}>
      <Icon name={icon} size={15}/>
      <span style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: 0.3 }}>{label}</span>
    </div>
  );
}

// Admin top bar (search + date + actions)
function AdminTopbar({ title, subtitle, right }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '20px 28px', borderBottom: '1px solid var(--r-border)', gap: 20 }}>
      <div style={{ flex: 1 }}>
        <div className="t-label gold" style={{ fontSize: 9 }}>{subtitle || 'DARNA VIP · TABLEAU DE BORD'}</div>
        <div className="t-display gold-lt" style={{ fontSize: 22, marginTop: 4 }}>{title}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', border: '1px solid var(--r-border)', borderRadius: 30, background: 'rgba(255,255,255,0.04)', minWidth: 240 }}>
        <Icon name="search" size={14} color="var(--r-gold)"/>
        <span style={{ fontSize: 11, color: 'var(--r-text-mute)', flex: 1 }}>Rechercher une réservation, client…</span>
        <span style={{ fontFamily: 'var(--mono)', fontSize: 9, padding: '2px 6px', border: '1px solid var(--r-border)', borderRadius: 4, color: 'var(--r-text-mute)' }}>⌘K</span>
      </div>
      {right}
      <div style={{ position: 'relative' }}>
        <Icon name="bell" size={18} color="var(--r-gold)"/>
        <span style={{ position: 'absolute', top: -3, right: -3, width: 8, height: 8, borderRadius: '50%', background: '#E76A56', border: '1.5px solid #0B2535' }}/>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// A01 — DASHBOARD GLOBAL
// ════════════════════════════════════════════════════════════
function A01_Dashboard() {
  return (
    <div className="admin-shell">
      <AdminSidebar active="dashboard"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <AdminTopbar title="Vue d'ensemble · vendredi 23 mai"
          right={<div className="chip solid" style={{ padding: '6px 12px' }}><span className="pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--r-gold)' }}/>EN DIRECT</div>}/>

        <div className="scroll" style={{ flex: 1, padding: '20px 28px 28px', overflow: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            <KPI label="Réservations · ce soir" value="38" delta="+12% vs ven. dern." icon="calendar"/>
            <KPI label="Couverts confirmés"     value="142" delta="76% de capacité" icon="users"/>
            <KPI label="Missions chauffeur"     value="22" delta="4 en cours" icon="car" live/>
            <KPI label="Revenus estimés"        value="318 400" unit="DZD" delta="+8% vs semaine dern." icon="receipt"/>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, marginTop: 14 }}>
            <div className="card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div className="t-label gold" style={{ fontSize: 9 }}>FLOTTE EN TEMPS RÉEL</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 15, color: 'var(--r-gold-lt)', marginTop: 4, fontWeight: 600 }}>5 chauffeurs · Alger ouest</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <div className="chip" style={{ padding: '4px 10px' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: '#6EBE82' }}/>3 dispo</div>
                  <div className="chip" style={{ padding: '4px 10px' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--r-gold)' }}/>2 en mission</div>
                </div>
              </div>
              <div style={{ marginTop: 14, borderRadius: 12, overflow: 'hidden', border: '1px solid var(--r-border)' }}>
                <FauxMap height={260}/>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, marginTop: 12 }}>
                {[
                  { n: 'KB', st: 'mission', sub: 'T7 · Hydra' },
                  { n: 'SM', st: 'mission', sub: 'T9 · Bordj' },
                  { n: 'AR', st: 'dispo', sub: 'Hub · 5 min' },
                  { n: 'FL', st: 'dispo', sub: 'Hub · prêt' },
                  { n: 'NB', st: 'pause', sub: 'Pause · 21h' },
                ].map((d) => (
                  <div key={d.n} style={{ padding: '8px 10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--r-border)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Avatar name={d.n} size={28}/>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: d.st === 'mission' ? 'var(--r-gold)' : d.st === 'dispo' ? '#6EBE82' : 'var(--r-text-mute)' }}/>
                        <span style={{ fontSize: 9.5, color: 'var(--r-gold-lt)', fontWeight: 600 }}>{d.n}</span>
                      </div>
                      <div style={{ fontSize: 8.5, color: 'var(--r-text-mute)', marginTop: 1 }}>{d.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="t-label gold" style={{ fontSize: 9 }}>FLUX 7 JOURS</div>
                <span style={{ fontSize: 10, color: 'var(--r-text-mute)' }}>Mai 17 — 23</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 8 }}>
                <span className="t-display gold" style={{ fontSize: 28 }}>248</span>
                <span style={{ fontSize: 12, color: '#6EBE82', fontWeight: 600 }}>+14%</span>
                <span style={{ fontSize: 10, color: 'var(--r-text-mute)' }}>réservations</span>
              </div>
              <Sparkline/>
              <div style={{ marginTop: 14, padding: '12px 0', borderTop: '1px solid var(--r-border)', display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10 }}>
                <MiniStat n="91%" label="Taux occupation"/>
                <MiniStat n="4.8" label="Note moyenne"/>
                <MiniStat n="2.1 min" label="Retard moy. chauffeur"/>
                <MiniStat n="0.4%" label="Annulations"/>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, marginTop: 14 }}>
            <div className="card" style={{ padding: 0 }}>
              <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--r-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div className="t-label gold" style={{ fontSize: 9 }}>RÉSERVATIONS · CE SOIR</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 14, color: 'var(--r-gold-lt)', marginTop: 4, fontWeight: 600 }}>38 entrées · prochaine à 19:30</div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <div className="chip">Restaurant</div>
                  <div className="chip">Café</div>
                  <div className="chip solid">Tous</div>
                </div>
              </div>
              <ResRow time="19:30" client="Lina Saadi" estab="Restaurant" tbl="T3" pax="2" chauffeur="Karim B." st="EN ROUTE"/>
              <ResRow time="19:45" client="Reda M."     estab="Restaurant" tbl="T5" pax="3" chauffeur="Sofiane M." st="CONFIRMÉE"/>
              <ResRow time="20:00" client="Famille Hadj" estab="Restaurant" tbl="T9" pax="6" chauffeur="Karim B." st="ARRIVÉS"/>
              <ResRow time="20:30" client="Yacine Khaldi" estab="Restaurant" tbl="T7" pax="4" chauffeur="Karim B." st="EN ROUTE" highlight/>
              <ResRow time="21:00" client="Amine B."   estab="Café Darna"  tbl="C2" pax="2" chauffeur="Foudil L." st="CONFIRMÉE"/>
              <ResRow time="21:15" client="Sara N."    estab="Restaurant" tbl="T10" pax="8" chauffeur="—"        st="ATTENTE"/>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <div className="t-label gold" style={{ fontSize: 9 }}>ALERTES · OPÉRATIONS</div>
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <AdminAlert tone="warn" title="Retard chauffeur · #DRN-2415"
                  body="Karim B. → +10 min · pousser à T7 ?" time="à l'instant"/>
                <AdminAlert tone="warn" title="Capacité table · T10"
                  body="8 pers. — pas de chauffeur affecté." time="3 min"/>
                <AdminAlert tone="info" title="Pré-commande · T7"
                  body="Yacine K. confirme 4 plats à 20:18."  time="6 min"/>
                <AdminAlert tone="success" title="Note 5★ chauffeur"
                  body="Sofiane M. — soirée d'hier."   time="12 min"/>
                <AdminAlert tone="info" title="Demande de groupe · 14 pers."
                  body="Café Darna · samedi 24 mai 13:00."  time="22 min"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function KPI({ label, value, delta, unit, icon, live }) {
  return (
    <div className="card" style={{ padding: 16, position: 'relative' }}>
      {live && <span className="pulse" style={{ position: 'absolute', top: 14, right: 14, width: 7, height: 7, borderRadius: '50%', background: 'var(--r-gold)' }}/>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--r-gold-dim)', border: '1px solid var(--r-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={15} color="var(--r-gold)"/>
        </div>
        <div className="t-label muted" style={{ fontSize: 8.5, flex: 1 }}>{label}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 14 }}>
        <span className="t-display gold" style={{ fontSize: 30 }}>{value}</span>
        {unit && <span style={{ fontSize: 11, color: 'var(--r-text-mute)', letterSpacing: 1 }}>{unit}</span>}
      </div>
      <div style={{ fontSize: 10, color: 'var(--r-text-mute)', marginTop: 4, letterSpacing: 0.4 }}>{delta}</div>
    </div>
  );
}
function MiniStat({ n, label }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--serif)', fontSize: 17, color: 'var(--r-gold)', fontWeight: 700 }}>{n}</div>
      <div style={{ fontSize: 9, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 2 }}>{label}</div>
    </div>
  );
}
function Sparkline() {
  const pts = [22, 28, 26, 35, 40, 38, 48, 52, 46, 58, 64, 60, 72, 78];
  const max = Math.max(...pts);
  const w = 280, h = 70;
  const path = pts.map((p, i) => `${(i / (pts.length - 1)) * w},${h - (p / max) * (h - 10) - 4}`).join(' ');
  const area = `0,${h} ${path} ${w},${h}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ marginTop: 14, width: '100%', height: 70 }}>
      <defs>
        <linearGradient id="sl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9A84C" stopOpacity="0.35"/>
          <stop offset="1" stopColor="#C9A84C" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#sl)"/>
      <polyline points={path} fill="none" stroke="#C9A84C" strokeWidth="1.6"/>
      {pts.map((p, i) => (
        <circle key={i} cx={(i / (pts.length - 1)) * w} cy={h - (p / max) * (h - 10) - 4} r={i === pts.length - 1 ? 3 : 1.6} fill="#C9A84C"/>
      ))}
    </svg>
  );
}
function ResRow({ time, client, estab, tbl, pax, chauffeur, st, highlight }) {
  const stCfg = {
    'EN ROUTE':  { c: 'var(--r-gold)' },
    'CONFIRMÉE': { c: '#6EBE82' },
    'ARRIVÉS':   { c: '#6EBE82' },
    'ATTENTE':   { c: '#E76A56' },
  };
  const s = stCfg[st] || stCfg['CONFIRMÉE'];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '60px 1.4fr 1fr 50px 40px 1fr 90px', alignItems: 'center', padding: '12px 18px', borderBottom: '1px solid rgba(201,168,76,0.08)', background: highlight ? 'rgba(201,168,76,0.06)' : 'transparent', gap: 10 }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--r-gold)', fontWeight: 600 }}>{time}</div>
      <div style={{ fontSize: 12, color: 'var(--r-gold-lt)', fontWeight: 500 }}>{client}</div>
      <div style={{ fontSize: 10.5, color: 'var(--r-text-mute)' }}>{estab}</div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--r-gold)', padding: '2px 6px', border: '1px solid var(--r-gold-dim)', borderRadius: 4, textAlign: 'center' }}>{tbl}</div>
      <div style={{ fontSize: 10.5, color: 'var(--r-text-2)', display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="users" size={10}/>{pax}</div>
      <div style={{ fontSize: 10.5, color: 'var(--r-text-2)' }}>{chauffeur}</div>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 8px', border: `1px solid ${s.c}`, borderRadius: 20 }}>
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.c }}/>
        <span style={{ fontSize: 8.5, color: s.c, letterSpacing: 0.8, fontWeight: 700 }}>{st}</span>
      </div>
    </div>
  );
}
function AdminAlert({ tone, title, body, time }) {
  const c = tone === 'warn' ? '#E76A56' : tone === 'success' ? '#6EBE82' : 'var(--r-gold)';
  return (
    <div style={{ padding: 12, background: 'rgba(255,255,255,0.03)', border: `1px solid ${c}55`, borderRadius: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: c }}/>
        <span className="t-title gold-lt" style={{ fontSize: 11.5, flex: 1 }}>{title}</span>
        <span style={{ fontSize: 9, color: 'var(--r-text-mute)' }}>{time}</span>
      </div>
      <div style={{ fontSize: 10.5, color: 'var(--r-text-2)', marginTop: 5, paddingLeft: 14, lineHeight: 1.5 }}>{body}</div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// A02 — FLOTTE CHAUFFEURS
// ════════════════════════════════════════════════════════════
function A02_Fleet() {
  const drivers = [
    { mono: 'KB', name: 'Karim Belkacem',  st: 'mission',  mission: 'T7 · Hydra',     veh: 'Mercedes E · 00214-16', tenure: '2 a.', rating: 4.9, missions: 1284 },
    { mono: 'SM', name: 'Sofiane Mahieddine', st: 'mission', mission: 'T9 · Bordj',   veh: 'Mercedes E · 00214-17', tenure: '3 a.', rating: 4.9, missions: 1602 },
    { mono: 'AR', name: 'Ali Reggad',      st: 'dispo',    mission: 'Hub · prêt',     veh: 'Mercedes E · 00214-18', tenure: '1 a.', rating: 4.7, missions: 412 },
    { mono: 'FL', name: 'Foudil Lalmi',    st: 'dispo',    mission: 'Hub · prêt',     veh: 'BMW Série 5 · 00214-19', tenure: '2 a.', rating: 4.8, missions: 894 },
    { mono: 'NB', name: 'Nadir Boukhaled', st: 'pause',    mission: 'Reprise 21:00',  veh: 'Mercedes E · 00214-20', tenure: '4 a.', rating: 5.0, missions: 2104 },
  ];
  return (
    <div className="admin-shell">
      <AdminSidebar active="fleet"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <AdminTopbar title="Flotte chauffeurs" subtitle="DARNA VIP · 5 SALARIÉS"
          right={<button className="btn-gold" style={{ padding: '8px 14px', fontSize: 9 }}><Icon name="plus" size={12}/>Ajouter</button>}/>

        <div className="scroll" style={{ flex: 1, padding: '20px 28px 28px', overflow: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            <KPI label="Chauffeurs actifs"  value="5" delta="100% effectif" icon="users"/>
            <KPI label="En mission"          value="2" delta="Karim · Sofiane" icon="car" live/>
            <KPI label="Missions / semaine" value="312" delta="+18% vs sem. dern." icon="receipt"/>
            <KPI label="Note moyenne"        value="4.86" delta="sur 5,0" icon="star"/>
          </div>

          <div className="card" style={{ marginTop: 14 }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--r-border)', display: 'grid', gridTemplateColumns: '34px 1fr 1fr 1.2fr 80px 80px 70px 100px', alignItems: 'center', gap: 10 }}>
              <div/>
              <div className="t-label muted" style={{ fontSize: 8 }}>CHAUFFEUR</div>
              <div className="t-label muted" style={{ fontSize: 8 }}>STATUT</div>
              <div className="t-label muted" style={{ fontSize: 8 }}>VÉHICULE · PLAQUE</div>
              <div className="t-label muted" style={{ fontSize: 8 }}>ANCIENNETÉ</div>
              <div className="t-label muted" style={{ fontSize: 8 }}>NOTE</div>
              <div className="t-label muted" style={{ fontSize: 8 }}>MISSIONS</div>
              <div className="t-label muted" style={{ fontSize: 8, textAlign: 'right' }}>ACTIONS</div>
            </div>
            {drivers.map((d, i) => (
              <DriverRow key={d.mono} d={d} last={i === drivers.length - 1}/>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
            <div className="card" style={{ padding: 18 }}>
              <div className="t-label gold" style={{ fontSize: 9 }}>PLANNING · LUN 26 → DIM 01</div>
              <div style={{ marginTop: 14 }}>
                {drivers.map((d) => (
                  <div key={d.mono} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px solid rgba(201,168,76,0.06)' }}>
                    <Avatar name={d.mono} size={26}/>
                    <span style={{ fontSize: 11, color: 'var(--r-gold-lt)', width: 70 }}>{d.name.split(' ')[0]}</span>
                    <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 3 }}>
                      {['L','M','M','J','V','S','D'].map((day, j) => {
                        const on = (j + d.mono.charCodeAt(0)) % 3 !== 0;
                        return (
                          <div key={j} style={{ height: 18, borderRadius: 3, background: on ? 'var(--r-gold-dim)' : 'transparent', border: '1px solid ' + (on ? 'var(--r-gold)' : 'var(--r-border)'), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8.5, color: on ? 'var(--r-gold)' : 'var(--r-text-mute)', fontWeight: 700 }}>{day}</div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <div className="t-label gold" style={{ fontSize: 9 }}>INCIDENTS · 30 JOURS</div>
              <div style={{ marginTop: 14 }}>
                <IncidentRow date="22/05" driver="Karim B." kind="Retard +10 min" sev="mineur"/>
                <IncidentRow date="20/05" driver="Foudil L." kind="Annulation client" sev="info"/>
                <IncidentRow date="17/05" driver="Sofiane M." kind="Retard +15 min" sev="mineur"/>
                <IncidentRow date="14/05" driver="Ali R." kind="Note < 4 (3,8)" sev="moyen"/>
                <IncidentRow date="08/05" driver="Karim B." kind="Note < 4 (3,5)" sev="moyen" last/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function DriverRow({ d, last }) {
  const stCfg = {
    'mission': { c: 'var(--r-gold)', label: 'EN MISSION' },
    'dispo':   { c: '#6EBE82', label: 'DISPONIBLE' },
    'pause':   { c: 'var(--r-text-mute)', label: 'PAUSE' },
  };
  const s = stCfg[d.st];
  return (
    <div style={{ padding: '14px 18px', display: 'grid', gridTemplateColumns: '34px 1fr 1fr 1.2fr 80px 80px 70px 100px', alignItems: 'center', gap: 10, borderBottom: last ? 'none' : '1px solid rgba(201,168,76,0.08)' }}>
      <Avatar name={d.mono} size={32}/>
      <div>
        <div style={{ fontSize: 12, color: 'var(--r-gold-lt)', fontWeight: 600 }}>{d.name}</div>
        <div style={{ fontSize: 10, color: 'var(--r-text-mute)', marginTop: 2 }}>{d.mission}</div>
      </div>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 8px', border: `1px solid ${s.c}`, borderRadius: 20, width: 'fit-content' }}>
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.c }}/>
        <span style={{ fontSize: 8.5, color: s.c, letterSpacing: 0.8, fontWeight: 700 }}>{s.label}</span>
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: 'var(--r-gold-lt)' }}>{d.veh}</div>
      <div style={{ fontSize: 11, color: 'var(--r-text-2)' }}>{d.tenure}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <Icon name="star" size={11} color="var(--r-gold)" fill="var(--r-gold)" stroke={1}/>
        <span style={{ fontSize: 11, color: 'var(--r-gold)', fontWeight: 700 }}>{d.rating}</span>
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--r-gold-lt)' }}>{d.missions}</div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
        <button style={{ width: 26, height: 26, borderRadius: 6, border: '1px solid var(--r-border)', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="edit" size={11} color="var(--r-gold)"/></button>
        <button style={{ width: 26, height: 26, borderRadius: 6, border: '1px solid var(--r-border)', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="phone" size={11} color="var(--r-gold)"/></button>
      </div>
    </div>
  );
}
function IncidentRow({ date, driver, kind, sev, last }) {
  const sevC = sev === 'moyen' ? '#E76A56' : sev === 'mineur' ? 'var(--r-gold)' : 'var(--r-text-mute)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: last ? 'none' : '1px solid rgba(201,168,76,0.06)' }}>
      <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--r-gold-lt)' }}>{date}</span>
      <span style={{ fontSize: 11, color: 'var(--r-gold-lt)', flex: 1 }}>{driver}</span>
      <span style={{ fontSize: 10.5, color: 'var(--r-text-2)' }}>{kind}</span>
      <span style={{ fontSize: 8.5, color: sevC, letterSpacing: 1, fontWeight: 700, textTransform: 'uppercase', padding: '2px 8px', border: `1px solid ${sevC}`, borderRadius: 20 }}>{sev}</span>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// A03 — ÉTABLISSEMENTS (gestion)
// ════════════════════════════════════════════════════════════
function A03_Estabs() {
  return (
    <div className="admin-shell">
      <AdminSidebar active="estabs"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <AdminTopbar title="Établissements" subtitle="DARNA VIP · 2 LIEUX"
          right={<button className="btn-gold" style={{ padding: '8px 14px', fontSize: 9 }}><Icon name="plus" size={12}/>Ajouter un lieu</button>}/>

        <div className="scroll" style={{ flex: 1, padding: '20px 28px 28px', overflow: 'auto', display: 'flex', gap: 14 }}>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <PhImg h={160} style={{ borderRadius: 0 }}>RESTAURANT DARNA — FAÇADE</PhImg>
              <div style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <div>
                    <div className="t-display gold-lt" style={{ fontSize: 20 }}>Restaurant Darna</div>
                    <div style={{ fontFamily: 'var(--arabic)', fontSize: 12, color: 'var(--r-text-mute)', marginTop: 2 }}>مطعم دارنا</div>
                    <div style={{ fontSize: 10.5, color: 'var(--r-text-mute)', marginTop: 6 }}>Gastronomie · Hydra, Alger</div>
                  </div>
                  <div className="chip solid" style={{ padding: '4px 10px' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: '#6EBE82' }}/>OUVERT</div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginTop: 16 }}>
                  <MiniStat n="14" label="Tables"/>
                  <MiniStat n="62" label="Couverts max"/>
                  <MiniStat n="92" label="Plats carte"/>
                  <MiniStat n="4.9" label="Note clients"/>
                </div>
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--r-border)', display: 'flex', gap: 8 }}>
                  <button className="btn-gold" style={{ flex: 1, padding: '8px 0', fontSize: 9 }}><Icon name="edit" size={11}/>Modifier infos</button>
                  <button className="btn-gold" style={{ flex: 1, padding: '8px 0', fontSize: 9 }}><Icon name="table" size={11}/>Tables</button>
                  <button className="btn-gold" style={{ flex: 1, padding: '8px 0', fontSize: 9 }}><Icon name="scroll" size={11}/>Menu</button>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <div className="t-label gold" style={{ fontSize: 9 }}>HORAIRES D'OUVERTURE</div>
              <div style={{ marginTop: 14 }}>
                {[
                  ['Lundi', '—', 'fermé'],
                  ['Mardi', '12:00 → 15:00', '19:00 → 23:00'],
                  ['Mercredi', '12:00 → 15:00', '19:00 → 23:00'],
                  ['Jeudi', '12:00 → 15:00', '19:00 → 23:00'],
                  ['Vendredi', '12:00 → 15:00', '19:00 → 23:30'],
                  ['Samedi', '12:00 → 15:00', '19:00 → 23:30'],
                  ['Dimanche', '12:00 → 15:00', '19:00 → 22:30'],
                ].map(([d, s1, s2]) => (
                  <div key={d} style={{ display: 'flex', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid rgba(201,168,76,0.06)', fontSize: 11 }}>
                    <span style={{ flex: 1, color: 'var(--r-gold-lt)', fontWeight: 600 }}>{d}</span>
                    <span style={{ fontFamily: 'var(--mono)', color: s1 === '—' ? 'var(--r-text-mute)' : 'var(--r-gold-lt)', minWidth: 120, textAlign: 'right' }}>{s1}</span>
                    <span style={{ fontFamily: 'var(--mono)', color: 'var(--r-gold-lt)', minWidth: 120, textAlign: 'right' }}>{s2}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <PhImg h={160} style={{ borderRadius: 0 }}>CAFÉ DARNA — INTÉRIEUR</PhImg>
              <div style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <div>
                    <div className="t-display gold-lt" style={{ fontSize: 20 }}>Café Darna</div>
                    <div style={{ fontFamily: 'var(--arabic)', fontSize: 12, color: 'var(--r-text-mute)', marginTop: 2 }}>قهوة دارنا</div>
                    <div style={{ fontSize: 10.5, color: 'var(--r-text-mute)', marginTop: 6 }}>Café · Pâtisseries fines · Hydra</div>
                  </div>
                  <div className="chip solid" style={{ padding: '4px 10px' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: '#6EBE82' }}/>OUVERT</div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginTop: 16 }}>
                  <MiniStat n="22" label="Tables"/>
                  <MiniStat n="58" label="Couverts max"/>
                  <MiniStat n="48" label="Items carte"/>
                  <MiniStat n="4.8" label="Note clients"/>
                </div>
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--r-border)', display: 'flex', gap: 8 }}>
                  <button className="btn-gold" style={{ flex: 1, padding: '8px 0', fontSize: 9 }}><Icon name="edit" size={11}/>Modifier infos</button>
                  <button className="btn-gold" style={{ flex: 1, padding: '8px 0', fontSize: 9 }}><Icon name="table" size={11}/>Tables</button>
                  <button className="btn-gold" style={{ flex: 1, padding: '8px 0', fontSize: 9 }}><Icon name="scroll" size={11}/>Menu</button>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="t-label gold" style={{ fontSize: 9 }}>ÉQUIPE · 24 MEMBRES</div>
                <button className="btn-ghost btn-gold" style={{ padding: '4px 10px', fontSize: 8.5 }}>Voir tout</button>
              </div>
              <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                {[
                  { mono: 'MR', name: 'Mehdi R.', role: 'Chef de cuisine' },
                  { mono: 'YH', name: 'Yasmina H.', role: 'Sommelière' },
                  { mono: 'AK', name: 'Anis K.', role: 'Maître d\'hôtel' },
                  { mono: 'NL', name: 'Nour L.', role: 'Pâtissière' },
                ].map((p) => (
                  <div key={p.mono} style={{ padding: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--r-border)', borderRadius: 10, textAlign: 'center' }}>
                    <div style={{ display: 'flex', justifyContent: 'center' }}><Avatar name={p.mono} size={34}/></div>
                    <div style={{ fontSize: 11, color: 'var(--r-gold-lt)', marginTop: 8, fontWeight: 600 }}>{p.name}</div>
                    <div style={{ fontSize: 9, color: 'var(--r-text-mute)', marginTop: 3 }}>{p.role}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <div className="t-label gold" style={{ fontSize: 9 }}>ACTIVITÉ · 7 DERNIERS JOURS</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
                <MiniStat n="218" label="Réservations honorées"/>
                <MiniStat n="92%" label="Taux occupation"/>
                <MiniStat n="186 400" label="Revenus DZD"/>
                <MiniStat n="4,8/5" label="Satisfaction"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// V01 — HOME · DIRECTION ÉMERAUDE
// ════════════════════════════════════════════════════════════
function V01_HomeEmeraude() {
  return (
    <div className="phone">
      <div className="phone-screen emeraude">
        <StatusBar tint="#D4B86A"/>
        <style>{`
          .phone-screen.emeraude .gold,
          .phone-screen.emeraude .gold-lt { color: #D4B86A !important; }
          .phone-screen.emeraude .card,
          .phone-screen.emeraude .chip { border-color: rgba(212,184,106,0.2) !important; background: rgba(212,184,106,0.05) !important; }
          .phone-screen.emeraude .t-label, .phone-screen.emeraude .t-label-l { color: rgba(212,184,106,0.6) !important; }
          .phone-screen.emeraude .muted { color: rgba(212,184,106,0.45) !important; }
          .phone-screen.emeraude .text-2 { color: rgba(212,184,106,0.65) !important; }
          .phone-screen.emeraude .tab-bar { background: rgba(4,26,22,0.94) !important; border-top-color: rgba(212,184,106,0.20) !important; }
          .phone-screen.emeraude .ph-img { background: repeating-linear-gradient(45deg, rgba(212,184,106,0.18) 0, rgba(212,184,106,0.18) 1px, transparent 1px, transparent 6px), linear-gradient(135deg, #0a3027 0%, #0c3a30 100%); color: rgba(212,184,106,0.4); }
        `}</style>
        <S04_Home accent="#D4B86A" muted="rgba(212,184,106,0.45)" cardBg="rgba(212,184,106,0.05)" bordr="rgba(212,184,106,0.20)"/>
        <div className="home-indicator"/>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// V02 — HOME · DIRECTION IVOIRE (light)
// ════════════════════════════════════════════════════════════
function V02_HomeIvoire() {
  return (
    <div className="phone" style={{ background: '#e9e1d0' }}>
      <div className="phone-screen ivoire">
        <StatusBar light tint="#1A1812"/>
        <style>{`
          .phone-screen.ivoire .gold { color: #A48A3E !important; }
          .phone-screen.ivoire .gold-lt { color: #1A1812 !important; }
          .phone-screen.ivoire .card { background: rgba(164,138,62,0.05) !important; border-color: rgba(164,138,62,0.25) !important; }
          .phone-screen.ivoire .chip { background: rgba(164,138,62,0.08) !important; border-color: rgba(164,138,62,0.30) !important; color: rgba(26,24,18,0.7) !important; }
          .phone-screen.ivoire .chip.solid { background: #1A1812 !important; color: #E9D9A8 !important; border-color: #1A1812 !important; }
          .phone-screen.ivoire .t-label, .phone-screen.ivoire .t-label-l { color: rgba(26,24,18,0.55) !important; }
          .phone-screen.ivoire .muted { color: rgba(26,24,18,0.42) !important; }
          .phone-screen.ivoire .text-2 { color: rgba(26,24,18,0.7) !important; }
          .phone-screen.ivoire .btn-gold { color: #1A1812 !important; border-color: rgba(26,24,18,0.4) !important; }
          .phone-screen.ivoire .btn-gold-fill { background: #1A1812 !important; color: #E9D9A8 !important; }
          .phone-screen.ivoire .tab-bar { background: rgba(244,239,229,0.94) !important; border-top-color: rgba(164,138,62,0.20) !important; }
          .phone-screen.ivoire .ph-img { background: repeating-linear-gradient(45deg, rgba(164,138,62,0.16) 0, rgba(164,138,62,0.16) 1px, transparent 1px, transparent 6px), linear-gradient(135deg, #DCD2BA 0%, #E5DCC6 100%); color: rgba(26,24,18,0.45); }
          .phone-screen.ivoire .medal { background: #FFFFFF !important; border-color: rgba(164,138,62,0.5) !important; color: #A48A3E !important; }
          .phone-screen.ivoire .sec-title-line { background: rgba(164,138,62,0.4) !important; }
        `}</style>
        <S04_Home accent="#A48A3E" muted="rgba(26,24,18,0.42)" cardBg="rgba(164,138,62,0.05)" bordr="rgba(164,138,62,0.25)"/>
        <div className="home-indicator" style={{ color: '#1A1812' }}/>
      </div>
    </div>
  );
}

Object.assign(window, {
  A01_Dashboard, A02_Fleet, A03_Estabs,
  V01_HomeEmeraude, V02_HomeIvoire,
});
