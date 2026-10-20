function HibAlertAd({ assetsPath = '../../assets/' }) {
  const items = ["Check your child's vaccine records", 'Make sure HIB shots are up to date', 'Watch for symptoms like high fever, severe sore throat, trouble breathing, stiff neck, severe headache, or unusual tiredness'];
  const colors = ['#1E3A80', '#2B51A4', '#3F63BE'];
  return (
    <div style={{ width: 850, minHeight: 1100, background: 'var(--lev-cream)', display: 'flex', flexDirection: 'column', fontFamily: 'var(--lev-sans)' }}>
      <div style={{ padding: '64px 68px 0', flex: 1 }}>
        <div style={{ background: 'var(--lev-navy)', borderRadius: 10, padding: 56 }}>
          <p style={{ font: '600 56px/0.92 var(--lev-sans)', color: 'var(--lev-cream)', margin: '0 0 32px', letterSpacing: '-.01em' }}>HIB HEALTH<br />ALERT</p>
          <p style={{ fontFamily: 'var(--lev-display)', fontWeight: 300, fontSize: 32, lineHeight: 1.05, color: 'var(--lev-cream)', margin: '0 0 32px' }}>What parents<br />should do now:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
            {items.map((t, i) => (
              <div key={i} style={{ background: colors[i], color: 'var(--lev-cream)', padding: '16px 24px', borderRadius: 10, font: '600 16px/1.35 var(--lev-sans)', maxWidth: `${100 - i * 8}%` }}>{t}</div>
            ))}
          </div>
        </div>
        <p style={{ font: '400 16px/1.5 var(--lev-sans)', color: 'var(--lev-ink)', margin: '32px 0 0', maxWidth: '55ch' }}>Lev Family Health is monitoring a local increase in Haemophilus influenzae type b (Hib) cases. If your child shows these symptoms, call us right away — same-day appointments are available at both locations.</p>
      </div>
      <div style={{ background: 'var(--lev-navy)', padding: '40px 68px 32px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32 }}>
        <img src={assetsPath + 'lev-family-health-navy.svg'} alt="Lev Family Health" style={{ width: 170 }} />
        <div style={{ display: 'flex', gap: 40 }}>
          <div>
            <p style={{ font: '600 14px/1.3 var(--lev-sans)', color: 'var(--lev-sky)', margin: '0 0 4px' }}>Pomona</p>
            <p style={{ font: '400 12px/1.6 var(--lev-sans)', color: 'var(--lev-on-dark)', margin: 0 }}>845.579.5700</p>
          </div>
          <div>
            <p style={{ font: '600 14px/1.3 var(--lev-sans)', color: 'var(--lev-sky)', margin: '0 0 4px' }}>Monsey</p>
            <p style={{ font: '400 12px/1.6 var(--lev-sans)', color: 'var(--lev-on-dark)', margin: 0 }}>845.356.2273</p>
          </div>
        </div>
      </div>
    </div>
  );
}
window.HibAlertAd = HibAlertAd;
