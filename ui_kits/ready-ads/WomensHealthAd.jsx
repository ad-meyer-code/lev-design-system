function WomensHealthAd({ assetsPath = '../../assets/' }) {
  const pills = ['Routine Gynecology', 'Well-Woman Exams', 'Family Planning', 'Menopause & Perimenopause Care', 'Hormone Management', 'Kallah'];
  return (
    <div style={{ width: 850, minHeight: 1100, background: 'var(--lev-cream)', display: 'flex', flexDirection: 'column', fontFamily: 'var(--lev-sans)' }}>
      <div style={{ background: 'var(--lev-wh-blush)', margin: '64px 68px 0', borderRadius: 10, padding: '64px 56px', flex: 1 }}>
        <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <h1 style={{ fontFamily: 'var(--lev-display)', fontWeight: 300, fontSize: 52, lineHeight: 0.9, color: 'var(--lev-wh-ink)', margin: 0 }}>Here<br /><span style={{ color: 'var(--lev-wh-magenta)' }}>for</span><br />Her</h1>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, minWidth: 260 }}>
            {pills.map((p) => (
              <span key={p} style={{ border: '1px solid var(--lev-wh-magenta)', color: 'var(--lev-wh-ink)', font: '400 14px/1 var(--lev-sans)', padding: '10px 18px', borderRadius: 999 }}>{p}</span>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 56, display: 'flex', gap: 48, flexWrap: 'wrap' }}>
          <p style={{ font: '400 14px/1.5 var(--lev-sans)', color: 'var(--lev-wh-magenta)', margin: 0, maxWidth: '26ch' }}>Lev Women's Health is now open in Pomona and Monsey in addition to Lev Pediatric, Adult Primary and Family Care.</p>
          <div>
            <p style={{ font: '600 13px/1 var(--lev-sans)', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--lev-wh-magenta)', margin: '0 0 8px' }}>Led by</p>
            <p style={{ font: '600 24px/1.2 var(--lev-sans)', color: 'var(--lev-wh-ink)', margin: 0 }}>Shaina Rosenwasser-Selzer, <span style={{ color: 'var(--lev-wh-magenta)' }}>WHNP, FNP</span></p>
          </div>
        </div>
      </div>
      <div style={{ background: 'var(--lev-navy)', margin: '32px 0 0', padding: '40px 68px 32px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32 }}>
        <img src={assetsPath + 'lev-family-health-navy.svg'} alt="Lev Family Health" style={{ width: 170 }} />
        <div style={{ display: 'flex', gap: 40 }}>
          <div>
            <p style={{ font: '600 14px/1.3 var(--lev-sans)', color: 'var(--lev-sky)', margin: '0 0 4px' }}>Pomona</p>
            <p style={{ font: '400 12px/1.6 var(--lev-sans)', color: 'var(--lev-on-dark)', margin: 0 }}>1581 US-202, Pomona NY · 845.579.5700</p>
          </div>
          <div>
            <p style={{ font: '600 14px/1.3 var(--lev-sans)', color: 'var(--lev-sky)', margin: '0 0 4px' }}>Monsey</p>
            <p style={{ font: '400 12px/1.6 var(--lev-sans)', color: 'var(--lev-on-dark)', margin: 0 }}>77 Route 59, Monsey NY · 845.356.2273</p>
          </div>
        </div>
      </div>
    </div>
  );
}
window.WomensHealthAd = WomensHealthAd;
