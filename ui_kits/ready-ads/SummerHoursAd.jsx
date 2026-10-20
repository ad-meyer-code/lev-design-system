function SummerHoursAd({ assetsPath = '../../assets/' }) {
  return (
    <div style={{ width: 850, minHeight: 1100, background: 'var(--lev-cream)', display: 'flex', flexDirection: 'column', fontFamily: 'var(--lev-sans)' }}>
      <div style={{ padding: '64px 68px 0', flex: 1 }}>
        <p style={{ font: '600 var(--lev-t-eyebrow)/1 var(--lev-sans)', letterSpacing: 'var(--lev-ls-eyebrow)', textTransform: 'uppercase', color: 'var(--lev-sky)', margin: '0 0 24px' }}>A Voch of Care!</p>
        <h1 style={{ fontFamily: 'var(--lev-display)', fontWeight: 300, fontSize: 56, lineHeight: 0.95, color: 'var(--lev-royal)', margin: '0 0 24px', maxWidth: '13ch' }}>Open Motzei Shabbos till 12:00 am</h1>
        <p style={{ font: '400 18px/1.5 var(--lev-sans)', color: 'var(--lev-ink)', margin: '0 0 40px', maxWidth: '32ch' }}>Start your week with the care your family needs at our brand-new Monsey location.</p>
        <div style={{ display: 'flex', gap: 32, marginBottom: 40 }}>
          <div style={{ position: 'relative', flex: 1, padding: '0 32px 32px 0' }}>
            <div style={{ position: 'absolute', top: -14, right: 0, width: 64, height: 64, background: 'var(--lev-royal)' }} />
            <div style={{ position: 'absolute', left: -14, bottom: 0, width: 64, height: 64, background: 'var(--lev-sky)', borderTopLeftRadius: 64, zIndex: 2 }} />
            <div style={{ position: 'relative', zIndex: 1, aspectRatio: '16/10', borderRadius: 4, background: 'linear-gradient(135deg,#9DC4E4,#5E7E9E)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,.85)', font: '500 14px/1 var(--lev-sans)' }}>photography</div>
          </div>
        </div>
        <div style={{ background: 'var(--lev-cream)', border: '1px solid rgba(9,31,62,.12)', borderRadius: 10, padding: 32, textAlign: 'center', marginBottom: 32 }}>
          <p style={{ font: '600 16px/1.3 var(--lev-sans)', color: 'var(--lev-royal)', margin: '0 0 4px' }}>Now Open With Convenient</p>
          <p style={{ font: '600 24px/1.2 var(--lev-sans)', color: 'var(--lev-navy)', margin: '0 0 24px' }}>Extended Summer Hours</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
            {[['Sunday', '11:00 am', 'till 9:00 pm'], ['Mon – Thur', '9:00 am', 'till 9:00 pm'], ['Friday', '9:00 am', 'till 5:00 pm'], ['Motzei Shabbos', 'From zman', 'till 12:00 am']].map(([d, a, b], i) => (
              <div key={d} style={{ padding: '0 12px', borderLeft: i > 0 ? '1px solid rgba(9,31,62,.16)' : 'none' }}>
                <p style={{ font: '600 15px/1.3 var(--lev-sans)', color: 'var(--lev-royal)', margin: '0 0 6px' }}>{d}</p>
                <p style={{ font: '400 13px/1.5 var(--lev-sans)', margin: 0 }}>{a}<br />{b}</p>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {['Pediatrics', 'Adult Primary', 'Family Care', "Women's Health"].map((c) => (
            <span key={c} style={{ background: 'var(--lev-royal)', color: 'var(--lev-cream)', font: '500 13px/1 var(--lev-sans)', padding: '11px 18px', borderRadius: 6 }}>{c}</span>
          ))}
        </div>
      </div>
      <div style={{ background: 'var(--lev-navy)', padding: '40px 68px 32px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32, marginTop: -22 }}>
        <img src={assetsPath + 'lev-family-health-navy.svg'} alt="Lev Family Health" style={{ width: 170 }} />
        <div style={{ display: 'flex', gap: 40 }}>
          <div>
            <p style={{ font: '600 14px/1.3 var(--lev-sans)', color: 'var(--lev-sky)', margin: '0 0 4px' }}>Pomona</p>
            <p style={{ font: '400 12px/1.6 var(--lev-sans)', color: 'var(--lev-on-dark)', margin: 0 }}>Evergreen Uptown Mall<br />1581 US-202, Pomona NY<br />845.579.5700</p>
          </div>
          <div>
            <p style={{ font: '600 14px/1.3 var(--lev-sans)', color: 'var(--lev-sky)', margin: '0 0 4px' }}>Monsey</p>
            <p style={{ font: '400 12px/1.6 var(--lev-sans)', color: 'var(--lev-on-dark)', margin: 0 }}>Town Square Mall<br />77 Route 59, Monsey NY<br />845.356.2273</p>
          </div>
        </div>
      </div>
    </div>
  );
}
window.SummerHoursAd = SummerHoursAd;
