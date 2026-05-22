// DARNA VIP — assembly file
// Lays out every screen as artboards inside a DesignCanvas.

const PHONE_W = 410;
const PHONE_H = 860;
const ADMIN_W = 1280;
const ADMIN_H = 800;

function Phone({ children }) {
  return <div style={{ width: PHONE_W, height: PHONE_H, padding: 10, background: '#0B2535' }}>{children}</div>;
}

// ────────────────────────────────────────────────────────────
// COVER — intro card, sits as the first artboard
// ────────────────────────────────────────────────────────────
function CoverCard() {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: 'linear-gradient(135deg, #0B2535 0%, #091F2E 100%)',
      color: '#E8C97A',
      fontFamily: 'var(--sans)',
      padding: 60,
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', inset: 0,
        backgroundImage:
          'repeating-linear-gradient(45deg, rgba(201,168,76,0.04) 0, rgba(201,168,76,0.04) 1px, transparent 1px, transparent 30px),' +
          'repeating-linear-gradient(-45deg, rgba(201,168,76,0.04) 0, rgba(201,168,76,0.04) 1px, transparent 1px, transparent 30px)',
        backgroundSize: '42px 42px',
      }}/>
      <div style={{ position: 'absolute', top: '40%', left: '-12%', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 65%)' }}/>

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 18 }}>
        <Medallion size={62}/>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontFamily: 'var(--serif)', fontSize: 36, color: '#C9A84C', letterSpacing: 5, fontWeight: 700 }}>DARNA</span>
          <span style={{ fontSize: 11, letterSpacing: 4, color: 'rgba(232,201,122,0.55)', fontWeight: 700, textTransform: 'uppercase' }}>VIP · RESERVATION · ALGER</span>
        </div>
      </div>

      <div style={{ position: 'relative', marginTop: 'auto' }}>
        <div className="t-label gold" style={{ fontSize: 11, letterSpacing: 4 }}>MAQUETTE — V1 · MAI 2026</div>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 64, color: '#E8C97A', lineHeight: 1.05, marginTop: 18, fontWeight: 700, letterSpacing: -0.5 }}>
          La table.<br/>
          Le chauffeur.<br/>
          <span style={{ color: '#C9A84C' }}>L'hospitalité.</span>
        </div>
        <div style={{ fontSize: 15, color: 'rgba(232,201,122,0.6)', marginTop: 26, maxWidth: 540, lineHeight: 1.6 }}>
          Maquette interactive de l'application mobile premium de réservation
          de table avec chauffeur VIP — Restaurant Darna · Café Darna.
        </div>

        <div style={{ display: 'flex', gap: 28, marginTop: 36, flexWrap: 'wrap' }}>
          <CoverStat n="11" label="Écrans client"/>
          <CoverStat n="5" label="Écrans chauffeur"/>
          <CoverStat n="5" label="Écrans merchant"/>
          <CoverStat n="3" label="Vues admin web"/>
          <CoverStat n="3" label="Directions visuelles"/>
        </div>

        <div style={{ marginTop: 40, paddingTop: 18, borderTop: '1px solid rgba(201,168,76,0.18)', display: 'flex', alignItems: 'center', gap: 14, fontSize: 11, color: 'rgba(232,201,122,0.45)', letterSpacing: 1.5, textTransform: 'uppercase' }}>
          <Icon name="globe" size={14} color="#C9A84C"/>
          <span>FR · العربية · EN</span>
          <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(201,168,76,0.45)' }}/>
          <Icon name="cash" size={14} color="#C9A84C"/>
          <span>Espèces sur place</span>
          <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(201,168,76,0.45)' }}/>
          <Icon name="car" size={14} color="#C9A84C"/>
          <span>Chauffeur inclus</span>
        </div>
      </div>
    </div>
  );
}
function CoverStat({ n, label }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--serif)', fontSize: 38, color: '#C9A84C', fontWeight: 700 }}>{n}</div>
      <div style={{ fontSize: 9.5, color: 'rgba(232,201,122,0.55)', textTransform: 'uppercase', letterSpacing: 2, fontWeight: 600, marginTop: 4 }}>{label}</div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// App
// ────────────────────────────────────────────────────────────
function App() {
  return (
    <DesignCanvas>
      <DCSection id="cover" title="Darna VIP · Maquette" subtitle="Application premium de réservation de table avec chauffeur — démo client v1">
        <DCArtboard id="cover" label="Présentation" width={1280} height={720}>
          <CoverCard/>
        </DCArtboard>
      </DCSection>

      <DCSection id="directions" title="Directions visuelles" subtitle="3 pistes explorées sur l'écran Home — la direction Royale est celle déclinée sur toute la maquette">
        <DCArtboard id="d-royale"   label="A · Royale (retenue)" width={PHONE_W} height={PHONE_H}>
          <Phone><PhoneFrame variant="royale"><S04_Home/></PhoneFrame></Phone>
        </DCArtboard>
        <DCArtboard id="d-emeraude" label="B · Émeraude" width={PHONE_W} height={PHONE_H}>
          <Phone><V01_HomeEmeraude/></Phone>
        </DCArtboard>
        <DCArtboard id="d-ivoire"   label="C · Ivoire (light)" width={PHONE_W} height={PHONE_H}>
          <Phone><V02_HomeIvoire/></Phone>
        </DCArtboard>
      </DCSection>

      <DCSection id="client" title="Parcours Client · 11 écrans" subtitle="Du splash à l'avis post-soirée — direction Royale">
        <DCArtboard id="c01" label="01 · Splash"          width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S01_Splash/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="c02" label="02 · Onboarding"      width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S02_Onboarding/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="c03" label="03 · Connexion"       width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S03_Login/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="c04" label="04 · Home"            width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S04_Home/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="c05" label="05 · Établissement"   width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S05_Establishment/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="c06" label="06 · Table & horaire" width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S06_TableSlot/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="c07" label="07 · Récap + cash"    width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S07_Recap/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="c08" label="08 · Suivi chauffeur" width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S08_Tracking/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="c09" label="09 · Avis & note"     width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S09_Review/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="c10" label="10 · Notifications"   width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S10_Notifications/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="c11" label="11 · Profil"          width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S11_Profile/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="c12" label="12 · Historique"      width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><S12_History/></PhoneFrame></Phone></DCArtboard>
      </DCSection>

      <DCSection id="driver" title="Mode Chauffeur · 5 écrans" subtitle="5 chauffeurs VIP salariés — pas de chauffeurs indépendants">
        <DCArtboard id="d01" label="01 · Missions du jour" width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><D01_DriverHome/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="d02" label="02 · Mission active"   width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><D02_MissionActive/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="d03" label="03 · Signaler retard"  width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><D03_DelayModal/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="d04" label="04 · Client à bord"    width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><D04_OnBoard/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="d05" label="05 · Fin de mission"   width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><D05_MissionEnd/></PhoneFrame></Phone></DCArtboard>
      </DCSection>

      <DCSection id="merchant" title="Mode Établissement · 5 écrans" subtitle="Restaurant et Café Darna — gestion table, commande et alertes">
        <DCArtboard id="m01" label="01 · Vue du soir"      width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><M01_MerchantHome/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="m02" label="02 · Plan des tables"  width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><M02_TablesPlan/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="m03" label="03 · Commandes"        width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><M03_Orders/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="m04" label="04 · Commande prête"   width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><M04_OrderReady/></PhoneFrame></Phone></DCArtboard>
        <DCArtboard id="m05" label="05 · Alertes du soir"  width={PHONE_W} height={PHONE_H}><Phone><PhoneFrame><M05_MerchantAlerts/></PhoneFrame></Phone></DCArtboard>
      </DCSection>

      <DCSection id="admin" title="Admin · Tableau de bord web" subtitle="Vue opérationnelle pour l'équipe Darna — temps réel chauffeurs, réservations, alertes">
        <DCArtboard id="a01" label="01 · Vue globale"       width={ADMIN_W} height={ADMIN_H}><A01_Dashboard/></DCArtboard>
        <DCArtboard id="a02" label="02 · Flotte chauffeurs" width={ADMIN_W} height={ADMIN_H}><A02_Fleet/></DCArtboard>
        <DCArtboard id="a03" label="03 · Établissements"    width={ADMIN_W} height={ADMIN_H}><A03_Estabs/></DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
