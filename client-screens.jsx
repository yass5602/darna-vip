// DARNA VIP — CLIENT screens (11)
// Splash · Onboarding · Login · Home · Établissement · Table · Récap ·
// Suivi · Avis · Notifications · Profil · Historique

// ════════════════════════════════════════════════════════════
// 01 — SPLASH
// ════════════════════════════════════════════════════════════
function S01_Splash() {
  return (
    <div style={{ height: '100%', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, textAlign: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 45%, rgba(201,168,76,0.15) 0%, transparent 60%)' }} />
      <div style={{ position: 'relative' }}>
        <Medallion size={108} />
      </div>
      <div style={{ marginTop: 32, fontFamily: 'var(--serif)', fontSize: 46, color: 'var(--r-gold)', letterSpacing: 6, fontWeight: 700 }}>DARNA</div>
      <div className="t-label-l gold-lt" style={{ opacity: 0.65, marginTop: 6 }}>VIP · ALGER</div>
      <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
        <MiniLine w={36}/>
        <span style={{ fontFamily: 'var(--arabic)', color: 'var(--r-gold-lt)', fontSize: 16 }}>دارنا</span>
        <MiniLine w={36}/>
      </div>
      <div style={{ position: 'absolute', bottom: 90, left: 0, right: 0, textAlign: 'center', fontFamily: 'var(--sans)', fontSize: 10, letterSpacing: 3, color: 'var(--r-text-mute)', textTransform: 'uppercase' }}>
        Table · Chauffeur · Hospitalité
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 02 — ONBOARDING
// ════════════════════════════════════════════════════════════
function S02_Onboarding() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '20px 28px 40px' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <span className="t-label gold-lt" style={{ opacity: 0.55 }}>Passer</span>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 32 }}>
        <div style={{ position: 'relative' }}>
          <div style={{ width: 230, height: 230, borderRadius: '50%', border: '1px solid rgba(201,168,76,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.025)' }}>
            <div style={{ width: 180, height: 180, borderRadius: '50%', border: '1px solid rgba(201,168,76,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="car_top" size={68} color="var(--r-gold)" stroke={1.2}/>
            </div>
          </div>
        </div>
        <div>
          <SecTitle>02 / 03</SecTitle>
          <div className="t-display gold" style={{ fontSize: 28, marginTop: 18, lineHeight: 1.2 }}>Votre chauffeur,<br/>compris.</div>
          <div className="text-2" style={{ fontSize: 13, marginTop: 14, lineHeight: 1.6, maxWidth: 280, margin: '14px auto 0' }}>
            Cinq chauffeurs VIP salariés vous accompagnent de votre porte à la table — aller et retour, sans surcoût.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--r-gold-dim)' }}/>
          <span style={{ width: 22, height: 6, borderRadius: 3, background: 'var(--r-gold)' }}/>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--r-gold-dim)' }}/>
        </div>
      </div>
      <button className="btn-gold btn-gold-fill">Continuer</button>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 03 — LOGIN / INSCRIPTION
// ════════════════════════════════════════════════════════════
function S03_Login() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '12px 28px 32px' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 18 }}>
        <Medallion size={64}/>
      </div>
      <div style={{ textAlign: 'center', marginTop: 18 }}>
        <div className="t-display gold" style={{ fontSize: 24, letterSpacing: 4 }}>DARNA</div>
        <div className="t-label gold-lt" style={{ opacity: 0.55, marginTop: 4 }}>BIENVENUE</div>
      </div>
      <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <label className="t-label muted" style={{ fontSize: 9 }}>Numéro de téléphone</label>
        <div className="input" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '14px 12px 14px 16px', borderRight: '1px solid var(--r-border)' }}>
            <span style={{ fontSize: 16 }}>🇩🇿</span>
            <span style={{ color: 'var(--r-gold-lt)', fontSize: 13, fontWeight: 600 }}>+213</span>
          </div>
          <div style={{ flex: 1, padding: '14px 16px 14px 0', color: 'var(--r-gold-lt)', fontSize: 14 }}>555 12 34 56</div>
        </div>
        <button className="btn-gold btn-gold-fill" style={{ marginTop: 6 }}>Recevoir le code SMS</button>
        <div className="divider" style={{ margin: '18px 0 4px' }}>
          <span className="t-label" style={{ color: 'var(--r-gold-lt)', opacity: 0.55, fontSize: 9 }}>OU</span>
        </div>
        <button className="btn-gold" style={{ borderColor: 'var(--r-border)' }}>
          <Icon name="apple" size={16}/> Apple
        </button>
        <button className="btn-gold" style={{ borderColor: 'var(--r-border)' }}>
          <Icon name="globe" size={16}/> Google
        </button>
      </div>
      <div style={{ flex: 1 }}/>
      <div style={{ textAlign: 'center', fontSize: 10, color: 'var(--r-text-mute)', letterSpacing: 1, lineHeight: 1.7 }}>
        En continuant, vous acceptez nos<br/>
        <span style={{ color: 'var(--r-gold)', textDecoration: 'underline', textUnderlineOffset: 3 }}>Conditions d'utilisation</span> et notre <span style={{ color: 'var(--r-gold)', textDecoration: 'underline', textUnderlineOffset: 3 }}>Politique de confidentialité</span>.
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 04 — HOME CLIENT  (factored so we can re-use it in variations)
// ════════════════════════════════════════════════════════════
function S04_Home({ accent = 'var(--r-gold)', muted = 'var(--r-text-mute)', cardBg = 'var(--r-card)', bordr = 'var(--r-border)' }) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="app-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Medallion size={36} color={accent}/>
          <Logotype size="sm" color={accent}/>
        </div>
        <div style={{ position: 'relative' }}>
          <Icon name="bell" size={20} color={accent}/>
          <span style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, background: '#E76A56', borderRadius: '50%', border: '1.5px solid var(--r-bg)' }}/>
        </div>
      </div>
      <div className="scroll" style={{ flex: 1, padding: '0 22px 100px' }}>
        <div style={{ marginTop: 6 }}>
          <div className="text-2" style={{ fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', opacity: 0.55 }}>Bonsoir,</div>
          <div className="t-display" style={{ fontSize: 24, color: accent, marginTop: 2 }}>Yacine</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 18, padding: '12px 14px', background: cardBg, border: `1px solid ${bordr}`, borderRadius: 12 }}>
          <Icon name="search" size={16} color={accent}/>
          <span style={{ fontSize: 12, color: muted, letterSpacing: 0.8 }}>Rechercher un établissement</span>
          <div style={{ flex: 1 }}/>
          <Icon name="filter" size={15} color={accent}/>
        </div>

        <SecTitle style={{ paddingTop: 22 }}>NOS ÉTABLISSEMENTS</SecTitle>

        <EstabCard title="Restaurant Darna" arabic="مطعم دارنا" tag="Gastronomie · Algéroise"
          status="Ouvert · ferme à 23h00" img="RESTAURANT" rating="4.9" accent={accent} bordr={bordr} cardBg={cardBg}/>
        <div style={{ height: 12 }}/>
        <EstabCard title="Café Darna" arabic="قهوة دارنا" tag="Café · Pâtisseries fines"
          status="Ouvert · ferme à 00h00" img="CAFÉ" rating="4.8" accent={accent} bordr={bordr} cardBg={cardBg}/>

        <SecTitle style={{ paddingTop: 26 }}>ACCÈS RAPIDE</SecTitle>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 4 }}>
          <QuickTile icon="calendar" label="Mes réservations" sub="3 à venir" accent={accent} bordr={bordr}/>
          <QuickTile icon="car" label="Suivre mon chauffeur" sub="En route · 12 min" accent={accent} bordr={bordr} live/>
          <QuickTile icon="heart" label="Mes favoris" sub="2 plats sauvés" accent={accent} bordr={bordr}/>
          <QuickTile icon="receipt" label="Historique" sub="14 sorties" accent={accent} bordr={bordr}/>
        </div>
      </div>
      <TabBar active="home" accent={accent}/>
    </div>
  );
}
function EstabCard({ title, arabic, tag, status, img, rating, accent, bordr, cardBg }) {
  return (
    <div style={{ background: cardBg, border: `1px solid ${bordr}`, borderRadius: 14, overflow: 'hidden' }}>
      <PhImg h={130} style={{ borderRadius: 0 }}>{img}</PhImg>
      <div style={{ padding: '12px 14px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
          <div>
            <div className="t-title" style={{ fontSize: 16, color: accent }}>{title}</div>
            <div style={{ fontFamily: 'var(--arabic)', fontSize: 11, color: 'var(--r-text-mute)', marginTop: 2 }}>{arabic}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 8px', border: `1px solid ${bordr}`, borderRadius: 20 }}>
            <Icon name="star" size={11} color={accent} fill={accent} stroke={1}/>
            <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>{rating}</span>
          </div>
        </div>
        <div style={{ fontSize: 10.5, color: 'var(--r-text-mute)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 6, fontWeight: 600 }}>{tag}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 11, color: 'var(--r-text-2)' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#6EBE82' }}/> {status}
        </div>
      </div>
    </div>
  );
}
function QuickTile({ icon, label, sub, accent, bordr, live }) {
  return (
    <div style={{ background: 'var(--r-card)', border: `1px solid ${bordr}`, borderRadius: 12, padding: 12, position: 'relative' }}>
      <Icon name={icon} size={20} color={accent}/>
      <div style={{ fontSize: 11.5, color: 'var(--r-gold-lt)', marginTop: 8, fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 9.5, color: 'var(--r-text-mute)', marginTop: 2, letterSpacing: 0.4 }}>{sub}</div>
      {live && <span className="pulse" style={{ position: 'absolute', top: 12, right: 12, width: 7, height: 7, borderRadius: '50%', background: accent }}/>}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 05 — DÉTAIL ÉTABLISSEMENT + MENU
// ════════════════════════════════════════════════════════════
function S05_Establishment() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'relative' }}>
        <PhImg h={210} style={{ borderRadius: 0 }}>RESTAURANT DARNA — FAÇADE</PhImg>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,37,53,0.55) 0%, transparent 40%, rgba(11,37,53,0.95) 100%)' }}/>
        <button style={{ position: 'absolute', top: 50, left: 18, width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--r-border-h)', background: 'rgba(11,37,53,0.7)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="arrow_left" size={16} color="var(--r-gold)"/>
        </button>
        <button style={{ position: 'absolute', top: 50, right: 18, width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--r-border-h)', background: 'rgba(11,37,53,0.7)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="heart" size={16} color="var(--r-gold)"/>
        </button>
        <div style={{ position: 'absolute', bottom: 14, left: 22, right: 22 }}>
          <div className="t-display gold" style={{ fontSize: 22 }}>Restaurant Darna</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
            <Stars value={5} size={12}/>
            <span style={{ fontSize: 11, color: 'var(--r-gold-lt)' }}>4.9 · 312 avis</span>
            <span style={{ color: 'var(--r-text-mute)' }}>·</span>
            <span style={{ fontSize: 11, color: 'var(--r-text-mute)' }}>Algéroise</span>
          </div>
        </div>
      </div>

      <div className="scroll" style={{ flex: 1, padding: '0 22px 110px' }}>
        <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
          <div className="chip"><Icon name="clock" size={11}/>Ouvert · 23h</div>
          <div className="chip"><Icon name="pin" size={11}/>Hydra, Alger</div>
          <div className="chip solid"><Icon name="car" size={11}/>Chauffeur inclus</div>
        </div>

        <SecTitle style={{ paddingTop: 20 }}>MENU · ENTRÉES</SecTitle>
        <DishRow name="Bourek viande hachée" desc="Persil, oignons confits, citron" price="650"/>
        <DishRow name="Chorba Frik" desc="Agneau, blé concassé, coriandre fraîche" price="450"/>
        <DishRow name="Salade Méchouia" desc="Poivrons grillés, ail, huile d'olive" price="380"/>

        <SecTitle style={{ paddingTop: 18 }}>PLATS PRINCIPAUX</SecTitle>
        <DishRow name="Couscous Royal Darna" desc="Agneau, poulet fermier, merguez, légumes du jour" price="2 200" featured/>
        <DishRow name="Tajine d'agneau" desc="Pruneaux, amandes, miel de Kabylie" price="1 950"/>
        <DishRow name="Mhadjeb du chef" desc="Tomate, poivrons, oignons caramélisés" price="850"/>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px 22px 32px', background: 'linear-gradient(180deg, transparent 0%, rgba(9,31,46,0.96) 30%)' }}>
        <button className="btn-gold btn-gold-fill" style={{ width: '100%' }}>Réserver une table</button>
      </div>
    </div>
  );
}
function DishRow({ name, desc, price, featured }) {
  return (
    <div style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: '1px solid rgba(201,168,76,0.10)' }}>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="t-title" style={{ fontSize: 13.5, color: 'var(--r-gold-lt)' }}>{name}</span>
          {featured && <span style={{ fontSize: 8, padding: '2px 6px', background: 'var(--r-gold-dim)', color: 'var(--r-gold)', borderRadius: 10, letterSpacing: 1, fontWeight: 700, textTransform: 'uppercase' }}>signature</span>}
        </div>
        <div style={{ fontSize: 10.5, color: 'var(--r-text-mute)', marginTop: 4, lineHeight: 1.5 }}>{desc}</div>
      </div>
      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
        <span className="t-title gold" style={{ fontSize: 13 }}>{price}</span>
        <span style={{ fontSize: 8.5, color: 'var(--r-text-mute)', letterSpacing: 1.5, textTransform: 'uppercase' }}>DZD</span>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 06 — SÉLECTION TABLE + HORAIRE
// ════════════════════════════════════════════════════════════
function S06_TableSlot() {
  const days = ['Jeu 22', 'Ven 23', 'Sam 24', 'Dim 25', 'Lun 26', 'Mar 27'];
  const times = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="app-header" style={{ paddingTop: 8 }}>
        <Icon name="arrow_left" size={20} color="var(--r-gold)"/>
        <Logotype size="sm"/>
        <div style={{ width: 20 }}/>
      </div>
      <div style={{ padding: '0 22px' }}>
        <div className="t-label muted" style={{ fontSize: 9 }}>Restaurant Darna · Hydra</div>
        <div className="t-display gold" style={{ fontSize: 22, marginTop: 4 }}>Choisissez votre soirée</div>
      </div>
      <div className="scroll" style={{ flex: 1, padding: '20px 22px 30px' }}>
        <div className="t-label gold" style={{ fontSize: 9, marginBottom: 10 }}>DATE</div>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
          {days.map((d, i) => (
            <div key={d} style={{ flexShrink: 0, padding: '12px 14px', borderRadius: 12, background: i === 1 ? 'var(--r-gold)' : 'var(--r-card)', border: '1px solid ' + (i === 1 ? 'var(--r-gold)' : 'var(--r-border)'), textAlign: 'center', minWidth: 64 }}>
              <div style={{ fontSize: 9, color: i === 1 ? '#0B2535' : 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 700 }}>{d.split(' ')[0]}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 18, color: i === 1 ? '#0B2535' : 'var(--r-gold-lt)', fontWeight: 700, marginTop: 2 }}>{d.split(' ')[1]}</div>
            </div>
          ))}
        </div>

        <div className="t-label gold" style={{ fontSize: 9, margin: '20px 0 10px' }}>HEURE D'ARRIVÉE</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {times.map((t, i) => (
            <div key={t} style={{ padding: '10px 0', textAlign: 'center', borderRadius: 10, background: i === 3 ? 'var(--r-gold-dim)' : 'transparent', border: '1px solid ' + (i === 3 ? 'var(--r-gold)' : 'var(--r-border)'), color: i === 1 ? 'var(--r-text-mute)' : 'var(--r-gold-lt)', fontFamily: 'var(--mono)', fontSize: 13, fontWeight: 600 }}>
              {t}
            </div>
          ))}
        </div>

        <div className="t-label gold" style={{ fontSize: 9, margin: '20px 0 10px' }}>CONVIVES</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Icon name="users" size={18} color="var(--r-gold)"/>
            <span style={{ fontSize: 13, color: 'var(--r-gold-lt)' }}>4 personnes</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--r-border-h)', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="minus" size={12} color="var(--r-gold)"/></button>
            <button style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--r-gold)', background: 'var(--r-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="plus" size={12} color="#0B2535"/></button>
          </div>
        </div>

        <div className="t-label gold" style={{ fontSize: 9, margin: '20px 0 10px' }}>TABLE PROPOSÉE</div>
        <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border-h)', borderRadius: 12, padding: 16, display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 60, height: 60, borderRadius: 10, background: 'var(--r-gold-dim)', border: '1px solid var(--r-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span className="t-display gold" style={{ fontSize: 22 }}>T7</span>
          </div>
          <div style={{ flex: 1 }}>
            <div className="t-title gold-lt" style={{ fontSize: 14 }}>Salon — banquette d'angle</div>
            <div style={{ fontSize: 10, color: 'var(--r-text-mute)', marginTop: 4 }}>Cap. 6 · vue jardin · changement possible sur place</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 22px 32px', borderTop: '1px solid var(--r-border)', background: 'rgba(9,31,46,0.96)' }}>
        <button className="btn-gold btn-gold-fill" style={{ width: '100%' }}>
          Continuer · Ven. 23 · 20:30
        </button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 07 — RÉCAP RÉSERVATION + PAIEMENT CASH
// ════════════════════════════════════════════════════════════
function S07_Recap() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="app-header" style={{ paddingTop: 8 }}>
        <Icon name="arrow_left" size={20} color="var(--r-gold)"/>
        <span className="t-label gold" style={{ fontSize: 10 }}>03 / 03</span>
        <div style={{ width: 20 }}/>
      </div>
      <div style={{ padding: '0 22px' }}>
        <div className="t-label muted" style={{ fontSize: 9 }}>Récapitulatif</div>
        <div className="t-display gold" style={{ fontSize: 22, marginTop: 4 }}>Confirmez votre soirée</div>
      </div>
      <div className="scroll" style={{ flex: 1, padding: '18px 22px 30px' }}>

        <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 14, padding: 16 }}>
          <Row icon="fork" label="Restaurant" value="Darna · Hydra"/>
          <Row icon="calendar" label="Date" value="Vendredi 23 mai"/>
          <Row icon="clock" label="Arrivée" value="20:30"/>
          <Row icon="users" label="Convives" value="4 personnes"/>
          <Row icon="table" label="Table" value="T7 · banquette" last/>
        </div>

        <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 14, padding: 16, marginTop: 14 }}>
          <div className="t-label gold" style={{ fontSize: 9, marginBottom: 12 }}>CHAUFFEUR VIP · INCLUS</div>
          <Row icon="pin" label="Prise en charge" value="12 rue des Frères Bouadou"/>
          <Row icon="car" label="Aller" value="19:55 — 12 min avant"/>
          <Row icon="signal" label="Retour" value="Sur appel depuis la table" last/>
        </div>

        <div style={{ marginTop: 14 }}>
          <div className="t-label gold" style={{ fontSize: 9, marginBottom: 10 }}>PRÉ-COMMANDE (OPTIONNEL)</div>
          <div style={{ background: 'var(--r-card)', border: '1px dashed var(--r-border)', borderRadius: 12, padding: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon name="plus" size={16} color="var(--r-gold)"/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: 'var(--r-gold-lt)' }}>Pré-commander à l'avance</div>
              <div style={{ fontSize: 10, color: 'var(--r-text-mute)', marginTop: 2 }}>Servi dès votre arrivée</div>
            </div>
            <Icon name="chevron_right" size={14} color="var(--r-gold)"/>
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <div className="t-label gold" style={{ fontSize: 9, marginBottom: 10 }}>PAIEMENT</div>
          <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-gold)', borderRadius: 12, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--r-gold-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="cash" size={18} color="var(--r-gold)"/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, color: 'var(--r-gold-lt)', fontWeight: 600 }}>Espèces sur place</div>
              <div style={{ fontSize: 10, color: 'var(--r-text-mute)', marginTop: 2 }}>Réglé au restaurant en fin de soirée</div>
            </div>
            <Icon name="check" size={18} color="var(--r-gold)"/>
          </div>
        </div>

        <div style={{ marginTop: 18, padding: 16, background: 'rgba(201,168,76,0.05)', border: '1px solid var(--r-border)', borderRadius: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, color: 'var(--r-text-mute)' }}>Estimation table (4 pers.)</span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--r-gold-lt)' }}>~ 7 200 DZD</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
            <span style={{ fontSize: 11, color: 'var(--r-text-mute)' }}>Chauffeur aller-retour</span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#6EBE82' }}>OFFERT</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 22px 32px', borderTop: '1px solid var(--r-border)', background: 'rgba(9,31,46,0.96)' }}>
        <button className="btn-gold btn-gold-fill" style={{ width: '100%' }}>Confirmer la réservation</button>
        <div style={{ textAlign: 'center', marginTop: 8, fontSize: 9.5, color: 'var(--r-text-mute)', letterSpacing: 1 }}>
          Annulation gratuite jusqu'à 4h avant
        </div>
      </div>
    </div>
  );
}
function Row({ icon, label, value, last }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: last ? 'none' : '1px solid rgba(201,168,76,0.10)' }}>
      <Icon name={icon} size={16} color="var(--r-gold)"/>
      <span style={{ fontSize: 11, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1, flex: 1 }}>{label}</span>
      <span style={{ fontSize: 12, color: 'var(--r-gold-lt)', textAlign: 'right', fontWeight: 500 }}>{value}</span>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 08 — SUIVI CHAUFFEUR (trajet simulé)
// ════════════════════════════════════════════════════════════
function S08_Tracking() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="app-header" style={{ paddingTop: 8 }}>
        <Icon name="arrow_left" size={20} color="var(--r-gold)"/>
        <span className="t-label gold" style={{ fontSize: 10 }}>SUIVI DU CHAUFFEUR</span>
        <Icon name="phone" size={20} color="var(--r-gold)"/>
      </div>

      <div style={{ flex: 1, padding: '0 18px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--r-border)' }}>
          <FauxMap height={300}/>
          <div style={{ position: 'absolute', top: 14, left: 14, padding: '6px 12px', background: 'rgba(11,37,53,0.88)', backdropFilter: 'blur(10px)', borderRadius: 30, border: '1px solid var(--r-border-h)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="pulse" style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--r-gold)' }}/>
            <span style={{ fontFamily: 'var(--sans)', fontSize: 10, color: 'var(--r-gold)', letterSpacing: 1.5, textTransform: 'uppercase', fontWeight: 700 }}>En route</span>
          </div>
        </div>

        <div style={{ marginTop: -22, marginLeft: 14, marginRight: 14, background: 'rgba(11,37,53,0.96)', backdropFilter: 'blur(16px)', border: '1px solid var(--r-border-h)', borderRadius: 16, padding: 16, position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar name="KB" size={48}/>
            <div style={{ flex: 1 }}>
              <div className="t-title gold-lt" style={{ fontSize: 14 }}>Karim Belkacem</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                <Stars value={5} size={10}/>
                <span style={{ fontSize: 10, color: 'var(--r-text-mute)' }}>· chauffeur depuis 2 ans</span>
              </div>
            </div>
            <button style={{ width: 40, height: 40, borderRadius: '50%', border: '1px solid var(--r-gold)', background: 'var(--r-gold-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="phone" size={16} color="var(--r-gold)"/>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 14, padding: '10px 0', borderTop: '1px solid rgba(201,168,76,0.10)' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 700 }}>Véhicule</div>
              <div style={{ fontSize: 11.5, color: 'var(--r-gold-lt)', marginTop: 3, fontWeight: 600 }}>Mercedes E · Noir</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--r-gold)', marginTop: 2 }}>00214–16</div>
            </div>
            <div style={{ width: 1, alignSelf: 'stretch', background: 'var(--r-border)' }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 700 }}>Arrivée estimée</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 3 }}>
                <span className="t-display gold" style={{ fontSize: 22 }}>12</span>
                <span style={{ fontSize: 10, color: 'var(--r-gold)' }}>min</span>
              </div>
              <div style={{ fontSize: 9, color: 'var(--r-text-mute)', marginTop: 1 }}>~ 19:48</div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }}/>

        <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 12, padding: 14, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon name="warning" size={16} color="#E76A56"/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11.5, color: 'var(--r-gold-lt)' }}>Le chauffeur signale un retard</div>
              <div style={{ fontSize: 10, color: 'var(--r-text-mute)', marginTop: 2 }}>+ 10 min — embouteillage Hydra</div>
            </div>
            <span style={{ fontSize: 10, color: 'var(--r-gold)', fontWeight: 700, letterSpacing: 1 }}>OK</span>
          </div>
        </div>

        <button className="btn-gold" style={{ width: '100%', marginBottom: 100 }}>Annuler la réservation</button>
      </div>
      <TabBar active="home"/>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 09 — AVIS POST-SOIRÉE
// ════════════════════════════════════════════════════════════
function S09_Review() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="app-header" style={{ paddingTop: 8 }}>
        <Icon name="x" size={20} color="var(--r-gold)"/>
        <span className="t-label gold" style={{ fontSize: 10 }}>VOTRE SOIRÉE</span>
        <div style={{ width: 20 }}/>
      </div>
      <div className="scroll" style={{ flex: 1, padding: '4px 22px 30px' }}>
        <div style={{ textAlign: 'center', marginTop: 6 }}>
          <div className="t-label muted" style={{ fontSize: 9 }}>Vendredi 23 mai · 20:30</div>
          <div className="t-display gold" style={{ fontSize: 22, marginTop: 6 }}>Comment était<br/>votre soirée ?</div>
        </div>

        <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 14, padding: 18, marginTop: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar name="KB" size={44}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 700 }}>Chauffeur</div>
              <div className="t-title gold-lt" style={{ fontSize: 14, marginTop: 2 }}>Karim Belkacem</div>
            </div>
          </div>
          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center', gap: 8 }}>
            {[1,2,3,4,5].map((i) => (
              <svg key={i} width="32" height="32" viewBox="0 0 24 24"
                fill={i <= 5 ? 'var(--r-gold)' : 'transparent'} stroke="var(--r-gold)" strokeWidth="1.2">
                <path d={ICONS.star}/></svg>
            ))}
          </div>
          <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--r-gold)', marginTop: 6, letterSpacing: 1, fontWeight: 600 }}>EXCELLENT</div>
        </div>

        <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 14, padding: 18, marginTop: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--r-bg-3)', border: '1px solid var(--r-border-h)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="fork" size={20} color="var(--r-gold)"/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 700 }}>Service & table</div>
              <div className="t-title gold-lt" style={{ fontSize: 14, marginTop: 2 }}>Restaurant Darna</div>
            </div>
          </div>
          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center', gap: 8 }}>
            {[1,2,3,4,5].map((i) => (
              <svg key={i} width="32" height="32" viewBox="0 0 24 24"
                fill={i <= 4 ? 'var(--r-gold)' : 'transparent'} stroke="var(--r-gold)" strokeWidth="1.2">
                <path d={ICONS.star}/></svg>
            ))}
          </div>
          <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--r-gold)', marginTop: 6, letterSpacing: 1, fontWeight: 600 }}>TRÈS BON</div>
        </div>

        <div style={{ marginTop: 16 }}>
          <div className="t-label gold" style={{ fontSize: 9, marginBottom: 10 }}>UN MOT ?</div>
          <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 12, padding: 14, minHeight: 90, fontSize: 12, color: 'var(--r-gold-lt)', lineHeight: 1.6 }}>
            Karim ponctuel et attentionné. Le tajine d'agneau était exceptionnel — la pâtisserie un peu lente à arriver.
          </div>
        </div>
      </div>
      <div style={{ padding: '14px 22px 32px', borderTop: '1px solid var(--r-border)', background: 'rgba(9,31,46,0.96)' }}>
        <button className="btn-gold btn-gold-fill" style={{ width: '100%' }}>Envoyer mon avis</button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 10 — NOTIFICATIONS
// ════════════════════════════════════════════════════════════
function S10_Notifications() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="app-header" style={{ paddingTop: 8 }}>
        <Icon name="arrow_left" size={20} color="var(--r-gold)"/>
        <span className="t-label gold" style={{ fontSize: 10 }}>NOTIFICATIONS</span>
        <span style={{ fontSize: 10, color: 'var(--r-text-mute)', letterSpacing: 1 }}>Tout lire</span>
      </div>
      <div className="scroll" style={{ flex: 1, padding: '6px 22px 110px' }}>
        <div className="t-label muted" style={{ fontSize: 9, padding: '8px 0' }}>AUJOURD'HUI</div>
        <Notif tone="success" icon="check" title="Réservation confirmée" body="Restaurant Darna · ven. 23 mai 20:30 · T7" time="à l'instant" unread/>
        <Notif tone="info" icon="car" title="Votre chauffeur arrive" body="Karim sera devant chez vous dans 12 min." time="il y a 3 min" unread/>
        <Notif tone="warn" icon="warning" title="Léger retard signalé" body="Karim signale +10 min — embouteillage Hydra." time="il y a 1 min" unread/>

        <div className="t-label muted" style={{ fontSize: 9, padding: '16px 0 8px' }}>HIER</div>
        <Notif tone="info" icon="receipt" title="Pré-commande prête à valider" body="Le chef a confirmé votre couscous royal pour ven." time="hier 18:42"/>
        <Notif tone="info" icon="star" title="Votre dernier avis a été publié" body="Merci ! Vous gagnez 50 pts fidélité." time="hier 11:20"/>

        <div className="t-label muted" style={{ fontSize: 9, padding: '16px 0 8px' }}>SEMAINE</div>
        <Notif tone="info" icon="sparkle" title="Nouvelle carte de printemps" body="Le Café Darna lance 6 nouvelles pâtisseries." time="3 jours"/>
      </div>
      <TabBar active="notif"/>
    </div>
  );
}
function Notif({ tone, icon, title, body, time, unread }) {
  const colors = {
    success: { bg: 'rgba(110,190,130,0.12)', stroke: '#6EBE82' },
    warn:    { bg: 'rgba(231,106,86,0.12)',  stroke: '#E76A56' },
    info:    { bg: 'rgba(201,168,76,0.12)',  stroke: 'var(--r-gold)' },
  };
  const c = colors[tone] || colors.info;
  return (
    <div style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: '1px solid rgba(201,168,76,0.08)', position: 'relative' }}>
      <div style={{ width: 38, height: 38, borderRadius: 10, background: c.bg, border: `1px solid ${c.stroke}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon name={icon} size={16} color={c.stroke}/>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span className="t-title gold-lt" style={{ fontSize: 12.5, flex: 1 }}>{title}</span>
          <span style={{ fontSize: 9, color: 'var(--r-text-mute)' }}>{time}</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--r-text-2)', marginTop: 3, lineHeight: 1.5 }}>{body}</div>
      </div>
      {unread && <span style={{ position: 'absolute', top: 22, right: 0, width: 6, height: 6, borderRadius: '50%', background: 'var(--r-gold)' }}/>}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 11 — PROFIL
// ════════════════════════════════════════════════════════════
function S11_Profile() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="app-header" style={{ paddingTop: 8 }}>
        <Icon name="arrow_left" size={20} color="var(--r-gold)"/>
        <span className="t-label gold" style={{ fontSize: 10 }}>PROFIL</span>
        <Icon name="edit" size={18} color="var(--r-gold)"/>
      </div>
      <div className="scroll" style={{ flex: 1, padding: '0 22px 110px' }}>
        <div style={{ textAlign: 'center', padding: '14px 0 20px' }}>
          <div style={{ display: 'inline-block', position: 'relative' }}>
            <Avatar name="YK" size={86}/>
            <div className="medal" style={{ position: 'absolute', bottom: -2, right: -2, width: 28, height: 28, borderRadius: '50%', borderWidth: 1.5 }}>
              <Icon name="diamond" size={14} color="var(--r-gold)"/>
            </div>
          </div>
          <div className="t-display gold" style={{ fontSize: 20, marginTop: 12 }}>Yacine Khaldi</div>
          <div style={{ fontSize: 11, color: 'var(--r-text-mute)', letterSpacing: 1, marginTop: 4 }}>+213 555 12 34 56</div>
          <div style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px', background: 'var(--r-gold-dim)', border: '1px solid var(--r-gold)', borderRadius: 30 }}>
            <Icon name="diamond" size={11} color="var(--r-gold)"/>
            <span className="t-label gold" style={{ fontSize: 9 }}>MEMBRE PLATINE · 2 380 PTS</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
          <Stat n="14" label="Sorties"/>
          <Stat n="4.9" label="Note moyenne" small/>
          <Stat n="32h" label="Trajets VIP"/>
        </div>

        <SecTitle style={{ paddingTop: 22 }}>MON COMPTE</SecTitle>
        <ProfileRow icon="pin" label="Adresses sauvegardées" sub="Domicile · Bureau"/>
        <ProfileRow icon="heart" label="Favoris" sub="2 plats · 1 chauffeur"/>
        <ProfileRow icon="cash" label="Moyens de paiement" sub="Espèces uniquement"/>
        <ProfileRow icon="bell" label="Notifications" sub="Push, e-mail, SMS"/>

        <SecTitle style={{ paddingTop: 22 }}>PRÉFÉRENCES</SecTitle>
        <ProfileRow icon="globe" label="Langue" sub="Français · العربية · English"/>
        <ProfileRow icon="shield" label="Confidentialité"/>
        <ProfileRow icon="speech" label="Aide & support"/>
        <ProfileRow icon="log" label="Se déconnecter" danger/>
      </div>
      <TabBar active="profile"/>
    </div>
  );
}
function Stat({ n, label, small }) {
  return (
    <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 12, padding: '14px 8px', textAlign: 'center' }}>
      <div className="t-display gold" style={{ fontSize: small ? 22 : 26 }}>{n}</div>
      <div style={{ fontSize: 8.5, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1.4, marginTop: 2, fontWeight: 600 }}>{label}</div>
    </div>
  );
}
function ProfileRow({ icon, label, sub, danger }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid rgba(201,168,76,0.08)' }}>
      <Icon name={icon} size={18} color={danger ? '#E76A56' : 'var(--r-gold)'}/>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, color: danger ? '#E76A56' : 'var(--r-gold-lt)', fontWeight: 500 }}>{label}</div>
        {sub && <div style={{ fontSize: 10, color: 'var(--r-text-mute)', marginTop: 2 }}>{sub}</div>}
      </div>
      <Icon name="chevron_right" size={14} color="var(--r-text-mute)"/>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 12 — HISTORIQUE
// ════════════════════════════════════════════════════════════
function S12_History() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="app-header" style={{ paddingTop: 8 }}>
        <Icon name="arrow_left" size={20} color="var(--r-gold)"/>
        <span className="t-label gold" style={{ fontSize: 10 }}>MES RÉSERVATIONS</span>
        <Icon name="filter" size={18} color="var(--r-gold)"/>
      </div>
      <div style={{ padding: '4px 22px 16px', display: 'flex', gap: 8 }}>
        <div className="chip solid">À venir · 3</div>
        <div className="chip">Passées · 14</div>
        <div className="chip">Annulées · 1</div>
      </div>
      <div className="scroll" style={{ flex: 1, padding: '0 22px 110px' }}>
        <BookCard date="VEN. 23" time="20:30" place="Restaurant Darna" sub="4 personnes · T7" state="confirmé"/>
        <BookCard date="DIM. 25" time="13:00" place="Café Darna" sub="2 personnes · terrasse" state="confirmé"/>
        <BookCard date="MAR. 27" time="19:00" place="Restaurant Darna" sub="6 personnes · salon privé" state="en attente"/>

        <div className="t-label muted" style={{ fontSize: 9, padding: '20px 0 8px' }}>PASSÉES</div>
        <BookCard date="MAR. 13" time="20:00" place="Restaurant Darna" sub="2 personnes · T3" state="terminé" rating="5"/>
        <BookCard date="SAM. 03" time="14:30" place="Café Darna" sub="3 personnes · salle" state="terminé" rating="4"/>
        <BookCard date="JEU. 24/04" time="19:30" place="Restaurant Darna" sub="4 personnes · T9" state="terminé" rating="5"/>
      </div>
      <TabBar active="history"/>
    </div>
  );
}
function BookCard({ date, time, place, sub, state, rating }) {
  const states = {
    confirmé:    { c: '#6EBE82', bg: 'rgba(110,190,130,0.12)' },
    'en attente':{ c: 'var(--r-gold)', bg: 'rgba(201,168,76,0.14)' },
    terminé:     { c: 'var(--r-text-mute)', bg: 'rgba(232,201,122,0.06)' },
  };
  const s = states[state] || states['terminé'];
  return (
    <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 12, padding: '14px 16px', display: 'flex', gap: 14, alignItems: 'center', marginBottom: 10 }}>
      <div style={{ textAlign: 'center', flexShrink: 0, paddingRight: 14, borderRight: '1px solid var(--r-border)' }}>
        <div style={{ fontSize: 9, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 700 }}>{date.split(' ')[0]}</div>
        <div className="t-display gold" style={{ fontSize: 22, marginTop: 2 }}>{date.split(' ')[1]}</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--r-gold-lt)', marginTop: 4 }}>{time}</div>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="t-title gold-lt" style={{ fontSize: 13 }}>{place}</div>
        <div style={{ fontSize: 10.5, color: 'var(--r-text-mute)', marginTop: 4 }}>{sub}</div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 8, padding: '3px 8px', background: s.bg, border: `1px solid ${s.c}`, borderRadius: 20 }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.c }}/>
          <span style={{ fontSize: 9, color: s.c, letterSpacing: 1, fontWeight: 700, textTransform: 'uppercase' }}>{state}</span>
          {rating && <><span style={{ color: s.c }}>·</span><Stars value={parseInt(rating)} size={9}/></>}
        </div>
      </div>
      <Icon name="chevron_right" size={14} color="var(--r-gold)"/>
    </div>
  );
}

Object.assign(window, {
  S01_Splash, S02_Onboarding, S03_Login, S04_Home,
  S05_Establishment, S06_TableSlot, S07_Recap, S08_Tracking,
  S09_Review, S10_Notifications, S11_Profile, S12_History,
});
