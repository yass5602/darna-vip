// DARNA VIP — CHAUFFEUR screens (5) + MERCHANT screens (5)

// ════════════════════════════════════════════════════════════
// CHAUFFEUR — Top header used across driver screens
// ════════════════════════════════════════════════════════════
function DriverHeader({ title, status }) {
  return (
    <div style={{ padding: '4px 22px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
      <Medallion size={32}/>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 9, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 2, fontWeight: 700 }}>{title}</div>
        <div className="t-title gold-lt" style={{ fontSize: 13, marginTop: 1 }}>Karim Belkacem</div>
      </div>
      <div className="chip solid" style={{ padding: '5px 10px' }}>
        <span className="pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--r-gold)' }}/>
        {status || 'EN SERVICE'}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// D01 — HOME CHAUFFEUR (missions du jour)
// ════════════════════════════════════════════════════════════
function D01_DriverHome() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <DriverHeader title="MODE CHAUFFEUR" status="EN SERVICE"/>
      <div className="scroll" style={{ flex: 1, padding: '0 22px 100px' }}>

        <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 14, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="t-label muted" style={{ fontSize: 9 }}>JEUDI 22 MAI · 18:42</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--r-gold)' }}>Mercedes E · 00214-16</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginTop: 14 }}>
            <DStat n="4" label="Missions"/>
            <DStat n="2" label="Terminées"/>
            <DStat n="76 km" label="Parcouru" small/>
          </div>
        </div>

        <SecTitle style={{ paddingTop: 22 }}>MISSION ACTIVE</SecTitle>

        <div style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid var(--r-gold)', borderRadius: 14, padding: 16, position: 'relative' }}>
          <span className="pulse" style={{ position: 'absolute', top: 14, right: 14, width: 8, height: 8, borderRadius: '50%', background: 'var(--r-gold)' }}/>
          <div className="t-label gold" style={{ fontSize: 9 }}>EN ROUTE · DÉPART CLIENT</div>
          <div className="t-title gold-lt" style={{ fontSize: 16, marginTop: 6 }}>Yacine Khaldi</div>
          <div style={{ fontSize: 11, color: 'var(--r-text-mute)', marginTop: 2 }}>4 pers. · Restaurant Darna · 20:30</div>

          <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--r-gold)' }}/>
              <div style={{ width: 1, flex: 1, background: 'var(--r-gold-dim)', margin: '4px 0' }}/>
              <span style={{ width: 8, height: 8, border: '1.5px solid var(--r-gold)', borderRadius: '50%' }}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11.5, color: 'var(--r-gold-lt)' }}>12 rue des Frères Bouadou, Hydra</div>
              <div style={{ fontSize: 9.5, color: 'var(--r-text-mute)', marginTop: 2 }}>Domicile · 12 min</div>
              <div style={{ height: 14 }}/>
              <div style={{ fontSize: 11.5, color: 'var(--r-gold-lt)' }}>Restaurant Darna · Hydra</div>
              <div style={{ fontSize: 9.5, color: 'var(--r-text-mute)', marginTop: 2 }}>Arrivée prévue 20:18</div>
            </div>
          </div>

          <button className="btn-gold btn-gold-fill" style={{ width: '100%', marginTop: 14 }}>Démarrer la course</button>
        </div>

        <SecTitle style={{ paddingTop: 22 }}>MISSIONS À VENIR (3)</SecTitle>
        <MissionRow time="22:30" name="Yacine K." trip="Darna → Hydra" pax="4"/>
        <MissionRow time="22:45" name="Lina S." trip="Darna → Bordj"  pax="2"/>
        <MissionRow time="23:15" name="Reda M." trip="Darna → Kouba"  pax="3"/>
      </div>
      <TabBar active="home" items={[
        { id: 'home', label: 'Missions', icon: 'car' },
        { id: 'history', label: 'Historique', icon: 'scroll' },
        { id: 'earn', label: 'Activité', icon: 'receipt' },
        { id: 'profile', label: 'Profil', icon: 'user' },
      ]}/>
    </div>
  );
}
function DStat({ n, label, small }) {
  return (
    <div style={{ textAlign: 'center', padding: '4px 0' }}>
      <div className="t-display gold" style={{ fontSize: small ? 18 : 22 }}>{n}</div>
      <div style={{ fontSize: 8.5, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1.4, marginTop: 2, fontWeight: 600 }}>{label}</div>
    </div>
  );
}
function MissionRow({ time, name, trip, pax }) {
  return (
    <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--r-gold)', fontWeight: 600, minWidth: 44 }}>{time}</div>
      <div style={{ width: 1, alignSelf: 'stretch', background: 'var(--r-border)' }}/>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12, color: 'var(--r-gold-lt)' }}>{name}</div>
        <div style={{ fontSize: 10, color: 'var(--r-text-mute)', marginTop: 2 }}>{trip}</div>
      </div>
      <div className="chip" style={{ padding: '4px 8px' }}>
        <Icon name="users" size={10}/>{pax}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// D02 — MISSION ACTIVE (départ → arrivée)
// ════════════════════════════════════════════════════════════
function D02_MissionActive() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '4px 22px 12px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <Icon name="arrow_left" size={20} color="var(--r-gold)"/>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div className="t-label gold" style={{ fontSize: 9 }}>MISSION · EN ROUTE</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--r-gold-lt)', marginTop: 2 }}>#DRN-2415</div>
        </div>
        <Icon name="phone" size={20} color="var(--r-gold)"/>
      </div>

      <div style={{ flex: 1, padding: '0 18px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--r-border)' }}>
          <FauxMap height={300}/>
          <div style={{ position: 'absolute', top: 14, left: 14, right: 14, display: 'flex', gap: 8 }}>
            <div style={{ padding: '6px 12px', background: 'rgba(11,37,53,0.92)', borderRadius: 30, border: '1px solid var(--r-gold)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon name="pin" size={12} color="var(--r-gold)"/>
              <span style={{ fontSize: 10.5, color: 'var(--r-gold)', fontWeight: 700 }}>4,2 km</span>
            </div>
            <div style={{ padding: '6px 12px', background: 'rgba(11,37,53,0.92)', borderRadius: 30, border: '1px solid var(--r-border-h)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon name="clock" size={12} color="var(--r-gold)"/>
              <span style={{ fontSize: 10.5, color: 'var(--r-gold-lt)', fontWeight: 700 }}>12 min</span>
            </div>
            <div style={{ flex: 1 }}/>
            <button style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--r-gold)', background: 'rgba(11,37,53,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="globe" size={16} color="var(--r-gold)"/>
            </button>
          </div>
        </div>

        <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border-h)', borderRadius: 14, padding: 14, marginTop: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar name="YK" size={44}/>
            <div style={{ flex: 1 }}>
              <div className="t-title gold-lt" style={{ fontSize: 14 }}>Yacine Khaldi</div>
              <div style={{ fontSize: 10.5, color: 'var(--r-text-mute)', marginTop: 2 }}>4 personnes · Restaurant Darna · 20:30</div>
            </div>
            <button style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid var(--r-gold)', background: 'var(--r-gold-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="phone" size={15} color="var(--r-gold)"/>
            </button>
          </div>
          <div style={{ marginTop: 12, padding: '10px 12px', background: 'rgba(11,37,53,0.6)', borderRadius: 10, fontSize: 11, color: 'var(--r-gold-lt)', lineHeight: 1.5 }}>
            <span style={{ color: 'var(--r-text-mute)' }}>Note du client:</span><br/>
            « Bâtiment beige, sonner au 4ᵉ ».
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
          <button className="btn-gold" style={{ padding: '14px 0', flexDirection: 'column', gap: 4 }}>
            <Icon name="hourglass" size={16}/>
            Signaler un retard
          </button>
          <button className="btn-gold btn-gold-fill" style={{ padding: '14px 0', flexDirection: 'column', gap: 4 }}>
            <Icon name="check" size={16} color="#0B2535"/>
            Client à bord
          </button>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// D03 — BOUTON RETARD (modale au-dessus de la mission)
// ════════════════════════════════════════════════════════════
function D03_DelayModal() {
  const opts = [
    { mins: '+5', sub: 'Léger retard' },
    { mins: '+10', sub: 'Embouteillage', active: true },
    { mins: '+15', sub: 'Trafic dense' },
    { mins: '+20', sub: 'Situation imprévue' },
  ];
  return (
    <div style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      {/* dimmed background (mission screen) */}
      <div style={{ height: '100%', filter: 'brightness(0.4) blur(2px)' }}>
        <D02_MissionActive/>
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,18,28,0.55)' }}/>

      {/* modal */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(9,31,46,0.98)', backdropFilter: 'blur(18px)', borderTop: '1px solid var(--r-gold)', borderRadius: '20px 20px 0 0', padding: '22px 22px 32px' }}>
        <div style={{ width: 40, height: 4, borderRadius: 2, background: 'var(--r-gold-dim)', margin: '0 auto 14px' }}/>
        <div style={{ textAlign: 'center' }}>
          <Icon name="hourglass" size={32} color="var(--r-gold)"/>
          <div className="t-display gold" style={{ fontSize: 18, marginTop: 10 }}>Signaler un retard</div>
          <div style={{ fontSize: 11, color: 'var(--r-text-mute)', marginTop: 6, lineHeight: 1.5 }}>
            Le client sera notifié immédiatement
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 18 }}>
          {opts.map((o) => (
            <div key={o.mins} style={{ padding: '16px 12px', background: o.active ? 'var(--r-gold-dim)' : 'var(--r-card)', border: '1px solid ' + (o.active ? 'var(--r-gold)' : 'var(--r-border)'), borderRadius: 12, textAlign: 'center' }}>
              <div className="t-display gold" style={{ fontSize: 26 }}>{o.mins}</div>
              <div style={{ fontSize: 9.5, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 4 }}>MIN</div>
              <div style={{ fontSize: 10.5, color: o.active ? 'var(--r-gold-lt)' : 'var(--r-text-2)', marginTop: 8 }}>{o.sub}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, padding: '12px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--r-border)', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
          <Icon name="edit" size={14} color="var(--r-gold)"/>
          <span style={{ fontSize: 11, color: 'var(--r-text-mute)' }}>Ajouter un commentaire (facultatif)</span>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          <button className="btn-gold" style={{ flex: 1 }}>Annuler</button>
          <button className="btn-gold btn-gold-fill" style={{ flex: 2 }}>Envoyer +10 min</button>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// D04 — STATUT CLIENT À BORD
// ════════════════════════════════════════════════════════════
function D04_OnBoard() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '4px 22px 12px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <Icon name="arrow_left" size={20} color="var(--r-gold)"/>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div className="t-label gold" style={{ fontSize: 9 }}>CLIENT À BORD</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--r-gold-lt)', marginTop: 2 }}>#DRN-2415</div>
        </div>
        <Icon name="phone" size={20} color="var(--r-gold)"/>
      </div>

      <div style={{ flex: 1, padding: '0 18px' }}>
        <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--r-border)' }}>
          <FauxMap height={280} pinA="40,72" pinB="78,22"/>
          <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14, padding: '12px 14px', background: 'rgba(9,31,46,0.94)', backdropFilter: 'blur(12px)', borderRadius: 12, border: '1px solid var(--r-gold)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icon name="fork" size={16} color="var(--r-gold)"/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11.5, color: 'var(--r-gold-lt)', fontWeight: 600 }}>Restaurant Darna</div>
                <div style={{ fontSize: 9.5, color: 'var(--r-text-mute)', marginTop: 1 }}>Hydra · 1,4 km · 4 min</div>
              </div>
              <div className="t-display gold" style={{ fontSize: 18 }}>20:18</div>
            </div>
          </div>
        </div>

        <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border-h)', borderRadius: 14, padding: 16, marginTop: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar name="YK" size={44}/>
            <div style={{ flex: 1 }}>
              <div className="t-title gold-lt" style={{ fontSize: 14 }}>Yacine Khaldi</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 3 }}>
                <span className="chip" style={{ padding: '2px 8px', fontSize: 9 }}>
                  <Icon name="users" size={9}/> 4 pers.
                </span>
                <span style={{ fontSize: 10, color: 'var(--r-text-mute)' }}>À bord depuis 6 min</span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ flex: 1, height: 4, borderRadius: 2, background: 'var(--r-gold-dim)', overflow: 'hidden' }}>
              <div style={{ width: '72%', height: '100%', background: 'var(--r-gold)' }}/>
            </div>
            <span className="t-mono" style={{ fontSize: 10, color: 'var(--r-gold)' }}>72%</span>
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <div style={{ background: 'rgba(110,190,130,0.10)', border: '1px solid #6EBE82', borderRadius: 12, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <Icon name="check" size={18} color="#6EBE82"/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: 'var(--r-gold-lt)' }}>Restaurant informé de l'arrivée</div>
              <div style={{ fontSize: 10, color: 'var(--r-text-mute)', marginTop: 2 }}>Table T7 préparée · 20:14</div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }}/>

        <button className="btn-gold btn-gold-fill" style={{ width: '100%', marginTop: 18, marginBottom: 20 }}>
          <Icon name="flag" size={16} color="#0B2535"/>
          Marquer l'arrivée
        </button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// D05 — FIN DE MISSION
// ════════════════════════════════════════════════════════════
function D05_MissionEnd() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: '20px 22px 30px' }}>
      <div style={{ textAlign: 'center' }}>
        <div className="t-label muted" style={{ fontSize: 9 }}>MISSION TERMINÉE</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--r-gold)', marginTop: 2 }}>#DRN-2415 · 20:18</div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 30 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 92, height: 92, borderRadius: '50%', border: '2px solid #6EBE82', background: 'rgba(110,190,130,0.10)' }}>
          <Icon name="check" size={42} color="#6EBE82" stroke={2}/>
        </div>
        <div className="t-display gold" style={{ fontSize: 22, marginTop: 18 }}>Yacine est arrivé</div>
        <div style={{ fontSize: 11, color: 'var(--r-text-mute)', marginTop: 6, letterSpacing: 0.8 }}>
          Bonne soirée. Vous serez rappelé pour le retour.
        </div>
      </div>

      <div style={{ marginTop: 30, background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 14, padding: 16 }}>
        <Row icon="pin" label="Trajet" value="Hydra → Hydra"/>
        <Row icon="hourglass" label="Durée" value="14 min · 4,2 km"/>
        <Row icon="users" label="Passagers" value="4 personnes"/>
        <Row icon="warning" label="Retards signalés" value="+10 min · 19:52" last/>
      </div>

      <div style={{ flex: 1 }}/>

      <div style={{ marginTop: 18, background: 'rgba(201,168,76,0.08)', border: '1px solid var(--r-gold)', borderRadius: 14, padding: 16 }}>
        <div className="t-label gold" style={{ fontSize: 9 }}>PROCHAINE MISSION</div>
        <div className="t-title gold-lt" style={{ fontSize: 14, marginTop: 6 }}>Retour Yacine K. · 22:30</div>
        <div style={{ fontSize: 10.5, color: 'var(--r-text-mute)', marginTop: 4 }}>Darna → Hydra · sur appel client</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 16 }}>
        <button className="btn-gold">Pause</button>
        <button className="btn-gold btn-gold-fill">Retour à l'accueil</button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════
// ════════════════════════════════════════════════════════════════
// MERCHANT — 5 screens
// ════════════════════════════════════════════════════════════════
// ════════════════════════════════════════════════════════════════

function MerchantHeader({ title }) {
  return (
    <div style={{ padding: '4px 22px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
      <Medallion size={32}/>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 9, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 2, fontWeight: 700 }}>{title}</div>
        <div className="t-title gold-lt" style={{ fontSize: 13, marginTop: 1 }}>Restaurant Darna</div>
      </div>
      <Icon name="bell" size={20} color="var(--r-gold)"/>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// M01 — HOME MERCHANT
// ════════════════════════════════════════════════════════════
function M01_MerchantHome() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <MerchantHeader title="MODE ÉTABLISSEMENT"/>
      <div className="scroll" style={{ flex: 1, padding: '0 22px 100px' }}>
        <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-border)', borderRadius: 14, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="t-label muted" style={{ fontSize: 9 }}>VENDREDI 23 MAI · 18:42</div>
            <div className="chip solid" style={{ padding: '4px 8px' }}>OUVERT</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6, marginTop: 14 }}>
            <DStat n="14" label="Tables"/>
            <DStat n="8" label="Réservées"/>
            <DStat n="3" label="Occupées"/>
            <DStat n="3" label="Libres"/>
          </div>
        </div>

        <SecTitle style={{ paddingTop: 22 }}>RÉSERVATIONS DU SOIR</SecTitle>

        <BookingRow time="19:30" name="Lina Saadi" tableN="T3" pax="2" state="confirmé"/>
        <BookingRow time="19:45" name="Reda M."     tableN="T5" pax="3" state="confirmé"/>
        <BookingRow time="20:00" name="Famille Hadj" tableN="T9" pax="6" state="arrivés"/>
        <BookingRow time="20:30" name="Yacine Khaldi" tableN="T7" pax="4" state="en route" highlight/>
        <BookingRow time="21:00" name="Amine B."   tableN="T2" pax="2" state="confirmé"/>

        <SecTitle style={{ paddingTop: 22 }}>ACTIONS</SecTitle>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <QuickTile icon="table" label="Plan des tables" sub="14 tables · 3 libres" accent="var(--r-gold)" bordr="var(--r-border)"/>
          <QuickTile icon="receipt" label="Commandes" sub="3 en préparation" accent="var(--r-gold)" bordr="var(--r-border)" live/>
          <QuickTile icon="warning" label="Alertes" sub="1 retard signalé" accent="var(--r-gold)" bordr="var(--r-border)"/>
          <QuickTile icon="scroll" label="Historique" sub="Soir précédent" accent="var(--r-gold)" bordr="var(--r-border)"/>
        </div>
      </div>
      <TabBar active="home" items={[
        { id: 'home', label: 'Vue', icon: 'home' },
        { id: 'tables', label: 'Tables', icon: 'table' },
        { id: 'orders', label: 'Commandes', icon: 'receipt' },
        { id: 'alerts', label: 'Alertes', icon: 'bell' },
      ]}/>
    </div>
  );
}
function BookingRow({ time, name, tableN, pax, state, highlight }) {
  const states = {
    'confirmé': { c: '#6EBE82' },
    'arrivés':  { c: 'var(--r-gold)' },
    'en route': { c: 'var(--r-gold-lt)' },
  };
  const s = states[state] || states['confirmé'];
  return (
    <div style={{ background: highlight ? 'rgba(201,168,76,0.08)' : 'var(--r-card)', border: '1px solid ' + (highlight ? 'var(--r-gold)' : 'var(--r-border)'), borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--r-gold)', fontWeight: 600, minWidth: 44 }}>{time}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, color: 'var(--r-gold-lt)' }}>{name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 9.5, color: 'var(--r-gold)', padding: '1px 6px', border: '1px solid var(--r-gold-dim)', borderRadius: 4 }}>{tableN}</span>
          <span style={{ fontSize: 9.5, color: 'var(--r-text-mute)' }}>{pax} pers.</span>
        </div>
      </div>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 8px', border: `1px solid ${s.c}`, borderRadius: 20 }}>
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.c }}/>
        <span style={{ fontSize: 8.5, color: s.c, letterSpacing: 0.8, fontWeight: 700, textTransform: 'uppercase' }}>{state}</span>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// M02 — PLAN DES TABLES
// ════════════════════════════════════════════════════════════
function M02_TablesPlan() {
  const tables = [
    { n: 'T1', cap: 2, st: 'free' },
    { n: 'T2', cap: 2, st: 'reserved' },
    { n: 'T3', cap: 2, st: 'occupied' },
    { n: 'T4', cap: 4, st: 'free' },
    { n: 'T5', cap: 4, st: 'reserved' },
    { n: 'T6', cap: 4, st: 'occupied' },
    { n: 'T7', cap: 6, st: 'reserved', highlight: true },
    { n: 'T8', cap: 6, st: 'free' },
    { n: 'T9', cap: 6, st: 'occupied' },
    { n: 'T10', cap: 8, st: 'reserved' },
    { n: 'T11', cap: 8, st: 'free' },
    { n: 'T12', cap: 10, st: 'reserved' },
  ];
  const stCfg = {
    free:     { label: 'Libre',    c: '#6EBE82', bg: 'rgba(110,190,130,0.10)' },
    reserved: { label: 'Réservée', c: 'var(--r-gold)', bg: 'rgba(201,168,76,0.10)' },
    occupied: { label: 'Occupée',  c: '#E76A56', bg: 'rgba(231,106,86,0.10)' },
  };
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '4px 22px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <Icon name="arrow_left" size={20} color="var(--r-gold)"/>
        <div style={{ flex: 1 }}>
          <div className="t-label gold" style={{ fontSize: 9 }}>PLAN DES TABLES</div>
          <div style={{ fontSize: 10.5, color: 'var(--r-text-mute)', marginTop: 2 }}>14 tables · Capacité 62 couverts</div>
        </div>
        <Icon name="plus" size={20} color="var(--r-gold)"/>
      </div>

      <div style={{ padding: '0 22px 14px', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 9.5, color: 'var(--r-text-2)' }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: '#6EBE82' }}/>Libre</div>
        <div style={{ width: 14 }}/>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 9.5, color: 'var(--r-text-2)' }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--r-gold)' }}/>Réservée</div>
        <div style={{ width: 14 }}/>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 9.5, color: 'var(--r-text-2)' }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: '#E76A56' }}/>Occupée</div>
      </div>

      <div className="scroll" style={{ flex: 1, padding: '0 22px 100px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
          {tables.map((t) => {
            const c = stCfg[t.st];
            return (
              <div key={t.n} style={{ background: c.bg, border: '1px solid ' + (t.highlight ? 'var(--r-gold)' : c.c + '66'), borderRadius: 12, padding: '14px 8px', textAlign: 'center', position: 'relative' }}>
                {t.highlight && <span className="pulse" style={{ position: 'absolute', top: 8, right: 8, width: 6, height: 6, borderRadius: '50%', background: 'var(--r-gold)' }}/>}
                <Icon name="table" size={22} color={c.c} stroke={1.3}/>
                <div className="t-display" style={{ fontSize: 18, color: c.c, marginTop: 6 }}>{t.n}</div>
                <div style={{ fontSize: 9, color: 'var(--r-text-mute)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 2 }}>{t.cap} pers.</div>
                <div style={{ fontSize: 8.5, color: c.c, textTransform: 'uppercase', letterSpacing: 1, marginTop: 6, fontWeight: 700 }}>{c.label}</div>
              </div>
            );
          })}
        </div>

        <SecTitle style={{ paddingTop: 22 }}>T7 · DÉTAIL</SecTitle>
        <div style={{ background: 'var(--r-card)', border: '1px solid var(--r-gold)', borderRadius: 14, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 48, height: 48, borderRadius: 10, background: 'var(--r-gold-dim)', border: '1px solid var(--r-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="t-display gold" style={{ fontSize: 18 }}>T7</span>
            </div>
            <div style={{ flex: 1 }}>
              <div className="t-title gold-lt" style={{ fontSize: 13 }}>Yacine Khaldi · 4 pers.</div>
              <div style={{ fontSize: 10, color: 'var(--r-text-mute)', marginTop: 3 }}>Arrivée prévue 20:30 · en route</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            <button className="btn-gold" style={{ flex: 1, fontSize: 9.5, padding: '10px 0' }}>Déplacer</button>
            <button className="btn-gold btn-gold-fill" style={{ flex: 1, fontSize: 9.5, padding: '10px 0' }}>Marquer arrivé</button>
          </div>
        </div>
      </div>
      <TabBar active="tables" items={[
        { id: 'home', label: 'Vue', icon: 'home' },
        { id: 'tables', label: 'Tables', icon: 'table' },
        { id: 'orders', label: 'Commandes', icon: 'receipt' },
        { id: 'alerts', label: 'Alertes', icon: 'bell' },
      ]}/>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// M03 — COMMANDES EN COURS
// ════════════════════════════════════════════════════════════
function M03_Orders() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '4px 22px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <Icon name="arrow_left" size={20} color="var(--r-gold)"/>
        <div style={{ flex: 1 }}>
          <div className="t-label gold" style={{ fontSize: 9 }}>COMMANDES EN COURS</div>
          <div style={{ fontSize: 10.5, color: 'var(--r-text-mute)', marginTop: 2 }}>3 en préparation · 2 prêtes</div>
        </div>
        <Icon name="filter" size={18} color="var(--r-gold)"/>
      </div>

      <div style={{ padding: '0 22px 14px', display: 'flex', gap: 8 }}>
        <div className="chip solid">À préparer · 3</div>
        <div className="chip">Prêtes · 2</div>
        <div className="chip">Servies · 6</div>
      </div>

      <div className="scroll" style={{ flex: 1, padding: '0 22px 100px' }}>
        <OrderCard tableN="T9" name="Famille Hadj" time="20:08 · il y a 6 min" state="cuisson" items={[
          ['2', 'Couscous Royal'], ['1', 'Tajine agneau'], ['3', 'Bourek viande'],
          ['1', 'Méchouia'],
        ]}/>
        <OrderCard tableN="T3" name="Lina Saadi" time="20:14 · il y a 2 min" state="préparation" items={[
          ['2', 'Salade fattouche'], ['1', 'Mhadjeb chef'],
        ]}/>
        <OrderCard tableN="T7" name="Yacine Khaldi · arrivée 20:30" time="précommande" state="à démarrer" items={[
          ['1', 'Couscous Royal'], ['1', 'Tajine agneau'], ['2', 'Chorba Frik'],
          ['4', 'Thé à la menthe'],
        ]} highlight/>
      </div>
      <TabBar active="orders" items={[
        { id: 'home', label: 'Vue', icon: 'home' },
        { id: 'tables', label: 'Tables', icon: 'table' },
        { id: 'orders', label: 'Commandes', icon: 'receipt' },
        { id: 'alerts', label: 'Alertes', icon: 'bell' },
      ]}/>
    </div>
  );
}
function OrderCard({ tableN, name, time, state, items, highlight }) {
  const colors = {
    'cuisson':     { c: '#E76A56', label: 'En cuisson' },
    'préparation': { c: 'var(--r-gold)', label: 'En préparation' },
    'à démarrer':  { c: 'var(--r-gold-lt)', label: 'À démarrer' },
  };
  const s = colors[state];
  return (
    <div style={{ background: highlight ? 'rgba(201,168,76,0.08)' : 'var(--r-card)', border: '1px solid ' + (highlight ? 'var(--r-gold)' : 'var(--r-border)'), borderRadius: 14, padding: 14, marginBottom: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 8, background: 'var(--r-gold-dim)', border: '1px solid var(--r-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span className="t-display gold" style={{ fontSize: 13 }}>{tableN}</span>
        </div>
        <div style={{ flex: 1 }}>
          <div className="t-title gold-lt" style={{ fontSize: 12.5 }}>{name}</div>
          <div style={{ fontSize: 9.5, color: 'var(--r-text-mute)', marginTop: 2 }}>{time}</div>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 8px', border: `1px solid ${s.c}`, borderRadius: 20 }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.c }}/>
          <span style={{ fontSize: 8.5, color: s.c, letterSpacing: 0.8, fontWeight: 700, textTransform: 'uppercase' }}>{s.label}</span>
        </div>
      </div>
      <div style={{ marginTop: 12, padding: '10px 0 0', borderTop: '1px solid rgba(201,168,76,0.10)' }}>
        {items.map(([qty, name], i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--r-gold)', minWidth: 22, fontWeight: 700 }}>{qty}×</span>
            <span style={{ fontSize: 11.5, color: 'var(--r-gold-lt)' }}>{name}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button className="btn-gold" style={{ flex: 1, fontSize: 9.5, padding: '10px 0' }}>Détails</button>
        <button className="btn-gold btn-gold-fill" style={{ flex: 1.4, fontSize: 9.5, padding: '10px 0' }}>
          <Icon name="check" size={12} color="#0B2535"/>Marquer prête
        </button>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// M04 — BOUTON « COMMANDE PRÊTE » (confirmation modal)
// ════════════════════════════════════════════════════════════
function M04_OrderReady() {
  return (
    <div style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div style={{ height: '100%', filter: 'brightness(0.4) blur(2px)' }}>
        <M03_Orders/>
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,18,28,0.55)' }}/>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(9,31,46,0.98)', backdropFilter: 'blur(18px)', borderTop: '1px solid var(--r-gold)', borderRadius: '20px 20px 0 0', padding: '22px 22px 32px' }}>
        <div style={{ width: 40, height: 4, borderRadius: 2, background: 'var(--r-gold-dim)', margin: '0 auto 14px' }}/>
        <div style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 72, height: 72, borderRadius: '50%', border: '2px solid var(--r-gold)', background: 'var(--r-gold-dim)' }}>
            <Icon name="check" size={34} color="var(--r-gold)" stroke={1.8}/>
          </div>
          <div className="t-display gold" style={{ fontSize: 20, marginTop: 14 }}>Commande prête à servir</div>
          <div style={{ fontSize: 11, color: 'var(--r-text-mute)', marginTop: 6, lineHeight: 1.5 }}>
            Table T9 · Famille Hadj · 4 plats
          </div>
        </div>

        <div style={{ marginTop: 20, padding: 14, background: 'rgba(201,168,76,0.05)', border: '1px solid var(--r-border)', borderRadius: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="pulse" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--r-gold)' }}/>
            <div style={{ flex: 1, fontSize: 11.5, color: 'var(--r-gold-lt)' }}>Notification envoyée au serveur</div>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--r-gold)' }}>20:14:32</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
            <Icon name="check" size={12} color="#6EBE82"/>
            <div style={{ flex: 1, fontSize: 11.5, color: 'var(--r-gold-lt)' }}>Client averti (app)</div>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#6EBE82' }}>20:14:33</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
          <button className="btn-gold" style={{ flex: 1 }}>Annuler</button>
          <button className="btn-gold btn-gold-fill" style={{ flex: 2 }}>Continuer</button>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// M05 — ALERTES
// ════════════════════════════════════════════════════════════
function M05_MerchantAlerts() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '4px 22px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <Icon name="arrow_left" size={20} color="var(--r-gold)"/>
        <div style={{ flex: 1 }}>
          <div className="t-label gold" style={{ fontSize: 9 }}>ALERTES · CE SOIR</div>
          <div style={{ fontSize: 10.5, color: 'var(--r-text-mute)', marginTop: 2 }}>2 non lues · 5 archivées</div>
        </div>
        <Icon name="filter" size={18} color="var(--r-gold)"/>
      </div>

      <div className="scroll" style={{ flex: 1, padding: '0 22px 100px' }}>
        <div className="t-label muted" style={{ fontSize: 9, padding: '8px 0' }}>EN COURS</div>

        <Alert tone="warn" icon="warning" title="Retard chauffeur signalé"
          body="Karim B. → +10 min pour T7 (Yacine K., 4 pers., arrivée prévue 20:30)."
          actions={['Pousser à T7', 'Reprogrammer']} time="à l'instant"/>

        <Alert tone="info" icon="users" title="Groupe agrandi · T9"
          body="Famille Hadj : passage de 6 à 7 personnes. Confirmer une chaise supplémentaire ?"
          actions={['Confirmer', 'Refuser']} time="il y a 4 min"/>

        <Alert tone="warn" icon="hourglass" title="Préparation longue · T3"
          body="Salade fattouche en cuisine depuis 18 min — au-delà du seuil."
          actions={['Voir cuisine']} time="il y a 6 min"/>

        <div className="t-label muted" style={{ fontSize: 9, padding: '14px 0 8px' }}>ARCHIVÉES</div>
        <Alert tone="success" icon="check" title="Table libérée · T1"
          body="Service terminé à 19:48. Table prête pour 21:00."
          time="il y a 22 min" archived/>
        <Alert tone="success" icon="check" title="Commande T5 servie"
          body="Reda M. · 3 plats remis en salle." time="il y a 30 min" archived/>
      </div>
      <TabBar active="alerts" items={[
        { id: 'home', label: 'Vue', icon: 'home' },
        { id: 'tables', label: 'Tables', icon: 'table' },
        { id: 'orders', label: 'Commandes', icon: 'receipt' },
        { id: 'alerts', label: 'Alertes', icon: 'bell' },
      ]}/>
    </div>
  );
}
function Alert({ tone, icon, title, body, actions, time, archived }) {
  const colors = {
    success: { c: '#6EBE82' },
    warn:    { c: '#E76A56' },
    info:    { c: 'var(--r-gold)' },
  };
  const c = colors[tone] || colors.info;
  return (
    <div style={{ background: 'var(--r-card)', border: `1px solid ${archived ? 'var(--r-border)' : c.c + 'aa'}`, borderRadius: 12, padding: 14, marginBottom: 10, opacity: archived ? 0.62 : 1 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: c.c + '20', border: `1px solid ${c.c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon name={icon} size={14} color={c.c}/>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span className="t-title gold-lt" style={{ fontSize: 12.5, flex: 1 }}>{title}</span>
            <span style={{ fontSize: 9, color: 'var(--r-text-mute)' }}>{time}</span>
          </div>
          <div style={{ fontSize: 10.5, color: 'var(--r-text-2)', marginTop: 4, lineHeight: 1.5 }}>{body}</div>
          {actions && (
            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
              {actions.map((a, i) => (
                <button key={i} className={'btn-gold' + (i === 0 ? ' btn-gold-fill' : '')} style={{ flex: 1, padding: '7px 10px', fontSize: 8.5, letterSpacing: 1.5 }}>{a}</button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  D01_DriverHome, D02_MissionActive, D03_DelayModal, D04_OnBoard, D05_MissionEnd,
  M01_MerchantHome, M02_TablesPlan, M03_Orders, M04_OrderReady, M05_MerchantAlerts,
});
