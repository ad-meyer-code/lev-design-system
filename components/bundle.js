/* @ds-bundle: {"format":4,"namespace":"LevFamilyHealthDesignSystem_985b4f","components":[{"name":"ActionCards","sourcePath":"components/action-cards/ActionCards.jsx"},{"name":"ClosingBand","sourcePath":"components/closing-band/ClosingBand.jsx"},{"name":"HeadlineBlock","sourcePath":"components/headline-block/HeadlineBlock.jsx"},{"name":"HoursTable","sourcePath":"components/hours-table/HoursTable.jsx"},{"name":"LocationBlock","sourcePath":"components/location-block/LocationBlock.jsx"},{"name":"Logo","sourcePath":"components/logo/Logo.jsx"},{"name":"PhotoFrame","sourcePath":"components/photo-frame/PhotoFrame.jsx"},{"name":"ServiceChips","sourcePath":"components/service-chips/ServiceChips.jsx"},{"name":"ShapeAccent","sourcePath":"components/shape-accent/ShapeAccent.jsx"},{"name":"TestimonialCard","sourcePath":"components/testimonial-card/TestimonialCard.jsx"}],"sourceHashes":{"components/action-cards/ActionCards.jsx":"d54d221750ea","components/closing-band/ClosingBand.jsx":"371ef46136f1","components/headline-block/HeadlineBlock.jsx":"b6e8d7945646","components/hours-table/HoursTable.jsx":"df752b3ead8d","components/location-block/LocationBlock.jsx":"5baf7d9807bc","components/logo/Logo.jsx":"d0a6d12adbcd","components/photo-frame/PhotoFrame.jsx":"1c837527d714","components/service-chips/ServiceChips.jsx":"9d59d474c38f","components/shape-accent/ShapeAccent.jsx":"b5bcc26f5942","components/testimonial-card/TestimonialCard.jsx":"c1a16062bc02","ui_kits/ready-ads/HibAlertAd.jsx":"2812e1ebba0e","ui_kits/ready-ads/SummerHoursAd.jsx":"ad9afacffcc1","ui_kits/ready-ads/WomensHealthAd.jsx":"251010357d94"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LevFamilyHealthDesignSystem_985b4f = window.LevFamilyHealthDesignSystem_985b4f || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/action-cards/ActionCards.jsx
try { (() => {
function ActionCards({
  intro,
  items = [],
  onDark = false,
  style
}) {
  const bg = onDark ? 'var(--lev-navy)' : 'transparent';
  const colors = ['#1E3A80', '#2B51A4', '#3F63BE', '#5578D2'];
  return React.createElement('div', {
    style: {
      background: bg,
      borderRadius: onDark ? 'var(--lev-r-card)' : 0,
      padding: onDark ? 'var(--lev-s7)' : 0,
      ...style
    }
  }, intro && React.createElement('p', {
    style: {
      fontFamily: 'var(--lev-display)',
      fontWeight: 300,
      fontSize: 'var(--lev-t-display-m)',
      lineHeight: 1.05,
      color: onDark ? 'var(--lev-cream)' : 'var(--lev-royal)',
      margin: '0 0 var(--lev-s5)'
    }
  }, intro), React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--lev-s3)',
      maxWidth: 520
    }
  }, items.map((text, i) => React.createElement('div', {
    key: i,
    style: {
      background: onDark ? colors[i % colors.length] : 'var(--lev-royal)',
      color: 'var(--lev-cream)',
      padding: 'var(--lev-s4) var(--lev-s5)',
      borderRadius: 'var(--lev-r-card)',
      font: '600 var(--lev-t-body)/1.35 var(--lev-sans)',
      maxWidth: `${100 - i * 6}%`
    }
  }, text))));
}
Object.assign(__ds_scope, { ActionCards });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/action-cards/ActionCards.jsx", error: String((e && e.message) || e) }); }

// components/headline-block/HeadlineBlock.jsx
try { (() => {
function HeadlineBlock({
  eyebrow,
  headline,
  standfirst,
  align = 'left',
  style
}) {
  return React.createElement('div', {
    style: {
      textAlign: align,
      ...style
    }
  }, eyebrow && React.createElement('p', {
    style: {
      font: '600 var(--lev-t-eyebrow)/1 var(--lev-sans)',
      letterSpacing: 'var(--lev-ls-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--lev-sky)',
      margin: '0 0 var(--lev-s5)'
    }
  }, eyebrow), headline && React.createElement('h1', {
    style: {
      fontFamily: 'var(--lev-display)',
      fontWeight: 300,
      fontSize: 'var(--lev-t-display-l)',
      lineHeight: 'var(--lev-lh-display)',
      letterSpacing: 'var(--lev-ls-display)',
      color: 'var(--lev-royal)',
      margin: '0 0 var(--lev-s5)'
    }
  }, headline), standfirst && React.createElement('p', {
    style: {
      font: '400 var(--lev-t-body)/1.5 var(--lev-sans)',
      color: 'var(--lev-ink)',
      margin: 0,
      maxWidth: align === 'center' ? '44ch' : '34ch',
      marginLeft: align === 'center' ? 'auto' : 0,
      marginRight: align === 'center' ? 'auto' : 0
    }
  }, standfirst));
}
Object.assign(__ds_scope, { HeadlineBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/headline-block/HeadlineBlock.jsx", error: String((e && e.message) || e) }); }

// components/hours-table/HoursTable.jsx
try { (() => {
function HoursTable({
  title,
  subtitle,
  columns = [],
  style
}) {
  return React.createElement('div', {
    style: {
      background: 'var(--lev-cream)',
      border: '1px solid rgba(9,31,62,.12)',
      borderRadius: 'var(--lev-r-card)',
      padding: 'var(--lev-s7)',
      textAlign: 'center',
      ...style
    }
  }, subtitle && React.createElement('p', {
    style: {
      font: '600 var(--lev-t-body)/1.3 var(--lev-sans)',
      color: 'var(--lev-royal)',
      margin: '0 0 var(--lev-s1)'
    }
  }, subtitle), title && React.createElement('p', {
    style: {
      font: '600 var(--lev-t-heading)/1.2 var(--lev-sans)',
      color: 'var(--lev-navy)',
      margin: '0 0 var(--lev-s6)'
    }
  }, title), React.createElement('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fit, minmax(140px, 1fr))`
    }
  }, columns.map((c, i) => React.createElement('div', {
    key: c.day,
    style: {
      padding: '0 var(--lev-s4)',
      borderLeft: i > 0 ? '1px solid rgba(9,31,62,.16)' : 'none'
    }
  }, React.createElement('p', {
    style: {
      font: '600 var(--lev-t-body)/1.3 var(--lev-sans)',
      color: 'var(--lev-royal)',
      margin: '0 0 var(--lev-s2)'
    }
  }, c.day), React.createElement('p', {
    style: {
      font: '400 var(--lev-t-body-s)/1.5 var(--lev-sans)',
      margin: 0
    }
  }, c.hours)))));
}
Object.assign(__ds_scope, { HoursTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/hours-table/HoursTable.jsx", error: String((e && e.message) || e) }); }

// components/location-block/LocationBlock.jsx
try { (() => {
const LOCS = {
  pomona: {
    name: 'Pomona',
    lines: ['Evergreen Uptown Mall', '1581 US-202, Pomona NY', '845.579.5700']
  },
  monsey: {
    name: 'Monsey',
    lines: ['Town Square Mall', '77 Route 59, Monsey NY', '845.356.2273']
  }
};
function LocationBlock({
  locations = ['pomona', 'monsey'],
  onDark = false,
  style
}) {
  return React.createElement('div', {
    style: {
      background: onDark ? 'var(--lev-navy)' : 'var(--lev-cream)',
      borderRadius: 'var(--lev-r-card)',
      padding: 'var(--lev-s7)',
      display: 'flex',
      gap: 'var(--lev-s8)',
      flexWrap: 'wrap',
      ...style
    }
  }, locations.map(key => {
    const loc = LOCS[key];
    return React.createElement('div', {
      key
    }, React.createElement('p', {
      style: {
        font: '600 var(--lev-t-body)/1.3 var(--lev-sans)',
        color: onDark ? 'var(--lev-sky)' : 'var(--lev-royal)',
        margin: '0 0 var(--lev-s2)'
      }
    }, loc.name), React.createElement('p', {
      style: {
        font: '400 var(--lev-t-body-s)/1.5 var(--lev-sans)',
        color: onDark ? 'var(--lev-on-dark)' : 'var(--lev-ink)',
        margin: 0
      }
    }, loc.lines.map((l, i) => React.createElement(React.Fragment, {
      key: i
    }, l, i < loc.lines.length - 1 ? React.createElement('br') : null))));
  }));
}
Object.assign(__ds_scope, { LocationBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/location-block/LocationBlock.jsx", error: String((e && e.message) || e) }); }

// components/logo/Logo.jsx
try { (() => {
const SRC = {
  primary: 'lev-family-health-primary.svg',
  black: 'lev-family-health-black.svg',
  white: 'lev-family-health-white.svg',
  navy: 'lev-family-health-navy.svg',
  'wh-primary': 'lev-womens-health-primary.svg',
  'wh-light': 'lev-womens-health-light.svg',
  'wh-deep': 'lev-womens-health-deep.svg',
  'wh-figure': 'lev-womens-health-figure.svg',
  'wh-figure-light': 'lev-womens-health-figure-light.svg',
  mark: 'lev-mark.svg',
  'mark-reversed': 'lev-mark-reversed.svg',
  'mark-womens': 'lev-mark-womens.svg',
  'mark-womens-figure': 'lev-mark-womens-figure.svg'
};
function Logo({
  variant = 'primary',
  assetsPath = 'assets/',
  width = 200,
  alt = 'Lev Family Health'
}) {
  const file = SRC[variant] || SRC.primary;
  return React.createElement('img', {
    src: assetsPath.replace(/\/?$/, '/') + file,
    alt,
    style: {
      width,
      height: 'auto',
      display: 'block'
    }
  });
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/logo/Logo.jsx", error: String((e && e.message) || e) }); }

// components/photo-frame/PhotoFrame.jsx
try { (() => {
function PhotoFrame({
  src,
  alt = '',
  placeholderLabel = 'photography',
  style
}) {
  return React.createElement('div', {
    style: {
      position: 'relative',
      maxWidth: 520,
      padding: '0 var(--lev-s6) var(--lev-s6) 0',
      ...style
    }
  }, React.createElement('div', {
    style: {
      position: 'absolute',
      top: -18,
      right: 0,
      width: 96,
      height: 96,
      background: 'var(--lev-royal)',
      zIndex: 0
    }
  }), React.createElement('div', {
    style: {
      position: 'absolute',
      left: -18,
      bottom: 0,
      width: 96,
      height: 96,
      background: 'var(--lev-sky)',
      borderTopLeftRadius: 96,
      zIndex: 2
    }
  }), src ? React.createElement('img', {
    src,
    alt,
    style: {
      position: 'relative',
      zIndex: 1,
      width: '100%',
      aspectRatio: '16/10',
      objectFit: 'cover',
      borderRadius: 'var(--lev-r-photo)',
      display: 'block'
    }
  }) : React.createElement('div', {
    style: {
      position: 'relative',
      zIndex: 1,
      aspectRatio: '16/10',
      borderRadius: 'var(--lev-r-photo)',
      background: 'linear-gradient(135deg,#9DC4E4,#5E7E9E)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'rgba(255,255,255,.85)',
      font: '500 var(--lev-t-body-s)/1 var(--lev-sans)'
    }
  }, placeholderLabel));
}
Object.assign(__ds_scope, { PhotoFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/photo-frame/PhotoFrame.jsx", error: String((e && e.message) || e) }); }

// components/service-chips/ServiceChips.jsx
try { (() => {
const VARIANTS = {
  royal: {
    background: 'var(--lev-royal)',
    color: 'var(--lev-cream)',
    border: '1px solid transparent'
  },
  sky: {
    background: 'var(--lev-sky)',
    color: 'var(--lev-navy)',
    border: '1px solid transparent'
  },
  active: {
    background: 'var(--lev-white)',
    color: 'var(--lev-navy)',
    border: '1px solid rgba(9,31,62,.18)'
  },
  outline: {
    background: 'transparent',
    color: 'var(--lev-royal)',
    border: '1px solid var(--lev-royal)'
  }
};
function ServiceChips({
  items = ['Pediatrics', 'Adult Primary', 'Family Care', "Women's Health"],
  activeIndex = -1,
  variant = 'royal',
  style
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      gap: 'var(--lev-s3)',
      flexWrap: 'wrap',
      ...style
    }
  }, items.map((label, i) => React.createElement('span', {
    key: label,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      whiteSpace: 'nowrap',
      font: '500 var(--lev-t-body-s)/1 var(--lev-sans)',
      padding: '11px 18px',
      borderRadius: 'var(--lev-r-chip)',
      ...(i === activeIndex ? VARIANTS.active : VARIANTS[variant])
    }
  }, label)));
}
Object.assign(__ds_scope, { ServiceChips });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/service-chips/ServiceChips.jsx", error: String((e && e.message) || e) }); }

// components/closing-band/ClosingBand.jsx
try { (() => {
function ClosingBand({
  assetsPath = 'assets/',
  showChips = true,
  style
}) {
  return React.createElement('div', {
    style: {
      borderRadius: 'var(--lev-r-card)',
      overflow: 'hidden',
      ...style
    }
  }, showChips && React.createElement('div', {
    style: {
      background: 'var(--lev-cream)',
      padding: 'var(--lev-s7) var(--lev-s6) 0',
      display: 'flex',
      gap: 'var(--lev-s3)',
      flexWrap: 'wrap',
      position: 'relative',
      zIndex: 2,
      marginBottom: -22
    }
  }, React.createElement(__ds_scope.ServiceChips)), React.createElement('div', {
    style: {
      background: 'var(--lev-navy)',
      padding: 'var(--lev-s7) var(--lev-s6) var(--lev-s6)',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 'var(--lev-s6)',
      flexWrap: 'wrap'
    }
  }, React.createElement(__ds_scope.Logo, {
    variant: 'navy',
    assetsPath,
    width: 190
  }), React.createElement(__ds_scope.LocationBlock, {
    onDark: true,
    style: {
      padding: 0,
      background: 'transparent'
    }
  })));
}
Object.assign(__ds_scope, { ClosingBand });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/closing-band/ClosingBand.jsx", error: String((e && e.message) || e) }); }

// components/shape-accent/ShapeAccent.jsx
try { (() => {
function ShapeAccent({
  shape = 'square',
  color = 'sky',
  size = 96,
  style
}) {
  const bg = `var(--lev-${color})`;
  if (shape === 'arc') return React.createElement('div', {
    style: {
      width: size,
      height: size,
      background: bg,
      borderTopLeftRadius: size,
      ...style
    }
  });
  if (shape === 'chevron') return React.createElement('div', {
    style: {
      width: size,
      height: size * 0.5,
      background: bg,
      clipPath: 'polygon(0 0,50% 100%,100% 0,100% 34%,50% 100%,0 34%)',
      ...style
    }
  });
  return React.createElement('div', {
    style: {
      width: size,
      height: size,
      background: bg,
      ...style
    }
  });
}
Object.assign(__ds_scope, { ShapeAccent });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/shape-accent/ShapeAccent.jsx", error: String((e && e.message) || e) }); }

// components/testimonial-card/TestimonialCard.jsx
try { (() => {
function TestimonialCard({
  quote,
  initials,
  timestamp,
  offset = false,
  style
}) {
  return React.createElement('div', {
    style: {
      background: 'var(--lev-white)',
      borderRadius: 6,
      padding: 'var(--lev-s6) var(--lev-s5)',
      boxShadow: '0 1px 3px rgba(9,31,62,.06)',
      marginLeft: offset ? 'var(--lev-s5)' : 0,
      ...style
    }
  }, React.createElement('p', {
    style: {
      font: '400 var(--lev-t-body)/1.55 var(--lev-sans)',
      color: 'var(--lev-ink)',
      margin: '0 0 var(--lev-s5)',
      textAlign: 'justify'
    }
  }, quote), React.createElement('p', {
    style: {
      margin: 0,
      font: '600 var(--lev-t-body-s)/1 var(--lev-sans)',
      color: 'var(--lev-ink)'
    }
  }, initials, ' ', React.createElement('span', {
    style: {
      fontWeight: 400,
      color: 'var(--lev-ink-muted)'
    }
  }, timestamp)));
}
Object.assign(__ds_scope, { TestimonialCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/testimonial-card/TestimonialCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/ready-ads/HibAlertAd.jsx
try { (() => {
function HibAlertAd({
  assetsPath = '../../assets/'
}) {
  const items = ["Check your child's vaccine records", 'Make sure HIB shots are up to date', 'Watch for symptoms like high fever, severe sore throat, trouble breathing, stiff neck, severe headache, or unusual tiredness'];
  const colors = ['#1E3A80', '#2B51A4', '#3F63BE'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 850,
      minHeight: 1100,
      background: 'var(--lev-cream)',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--lev-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '64px 68px 0',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--lev-navy)',
      borderRadius: 10,
      padding: 56
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 56px/0.92 var(--lev-sans)',
      color: 'var(--lev-cream)',
      margin: '0 0 32px',
      letterSpacing: '-.01em'
    }
  }, "HIB HEALTH", /*#__PURE__*/React.createElement("br", null), "ALERT"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--lev-display)',
      fontWeight: 300,
      fontSize: 32,
      lineHeight: 1.05,
      color: 'var(--lev-cream)',
      margin: '0 0 32px'
    }
  }, "What parents", /*#__PURE__*/React.createElement("br", null), "should do now:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      maxWidth: 560
    }
  }, items.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: colors[i],
      color: 'var(--lev-cream)',
      padding: '16px 24px',
      borderRadius: 10,
      font: '600 16px/1.35 var(--lev-sans)',
      maxWidth: `${100 - i * 8}%`
    }
  }, t)))), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 16px/1.5 var(--lev-sans)',
      color: 'var(--lev-ink)',
      margin: '32px 0 0',
      maxWidth: '55ch'
    }
  }, "Lev Family Health is monitoring a local increase in Haemophilus influenzae type b (Hib) cases. If your child shows these symptoms, call us right away \u2014 same-day appointments are available at both locations.")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--lev-navy)',
      padding: '40px 68px 32px',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: assetsPath + 'lev-family-health-navy.svg',
    alt: "Lev Family Health",
    style: {
      width: 170
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 14px/1.3 var(--lev-sans)',
      color: 'var(--lev-sky)',
      margin: '0 0 4px'
    }
  }, "Pomona"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 12px/1.6 var(--lev-sans)',
      color: 'var(--lev-on-dark)',
      margin: 0
    }
  }, "845.579.5700")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 14px/1.3 var(--lev-sans)',
      color: 'var(--lev-sky)',
      margin: '0 0 4px'
    }
  }, "Monsey"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 12px/1.6 var(--lev-sans)',
      color: 'var(--lev-on-dark)',
      margin: 0
    }
  }, "845.356.2273")))));
}
window.HibAlertAd = HibAlertAd;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ready-ads/HibAlertAd.jsx", error: String((e && e.message) || e) }); }

// ui_kits/ready-ads/SummerHoursAd.jsx
try { (() => {
function SummerHoursAd({
  assetsPath = '../../assets/'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 850,
      minHeight: 1100,
      background: 'var(--lev-cream)',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--lev-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '64px 68px 0',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 var(--lev-t-eyebrow)/1 var(--lev-sans)',
      letterSpacing: 'var(--lev-ls-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--lev-sky)',
      margin: '0 0 24px'
    }
  }, "A Voch of Care!"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--lev-display)',
      fontWeight: 300,
      fontSize: 56,
      lineHeight: 0.95,
      color: 'var(--lev-royal)',
      margin: '0 0 24px',
      maxWidth: '13ch'
    }
  }, "Open Motzei Shabbos till 12:00 am"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 18px/1.5 var(--lev-sans)',
      color: 'var(--lev-ink)',
      margin: '0 0 40px',
      maxWidth: '32ch'
    }
  }, "Start your week with the care your family needs at our brand-new Monsey location."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 32,
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      padding: '0 32px 32px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -14,
      right: 0,
      width: 64,
      height: 64,
      background: 'var(--lev-royal)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: -14,
      bottom: 0,
      width: 64,
      height: 64,
      background: 'var(--lev-sky)',
      borderTopLeftRadius: 64,
      zIndex: 2
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      aspectRatio: '16/10',
      borderRadius: 4,
      background: 'linear-gradient(135deg,#9DC4E4,#5E7E9E)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'rgba(255,255,255,.85)',
      font: '500 14px/1 var(--lev-sans)'
    }
  }, "photography"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--lev-cream)',
      border: '1px solid rgba(9,31,62,.12)',
      borderRadius: 10,
      padding: 32,
      textAlign: 'center',
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 16px/1.3 var(--lev-sans)',
      color: 'var(--lev-royal)',
      margin: '0 0 4px'
    }
  }, "Now Open With Convenient"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 24px/1.2 var(--lev-sans)',
      color: 'var(--lev-navy)',
      margin: '0 0 24px'
    }
  }, "Extended Summer Hours"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)'
    }
  }, [['Sunday', '11:00 am', 'till 9:00 pm'], ['Mon – Thur', '9:00 am', 'till 9:00 pm'], ['Friday', '9:00 am', 'till 5:00 pm'], ['Motzei Shabbos', 'From zman', 'till 12:00 am']].map(([d, a, b], i) => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      padding: '0 12px',
      borderLeft: i > 0 ? '1px solid rgba(9,31,62,.16)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 15px/1.3 var(--lev-sans)',
      color: 'var(--lev-royal)',
      margin: '0 0 6px'
    }
  }, d), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 13px/1.5 var(--lev-sans)',
      margin: 0
    }
  }, a, /*#__PURE__*/React.createElement("br", null), b))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, ['Pediatrics', 'Adult Primary', 'Family Care', "Women's Health"].map(c => /*#__PURE__*/React.createElement("span", {
    key: c,
    style: {
      background: 'var(--lev-royal)',
      color: 'var(--lev-cream)',
      font: '500 13px/1 var(--lev-sans)',
      padding: '11px 18px',
      borderRadius: 6
    }
  }, c)))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--lev-navy)',
      padding: '40px 68px 32px',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 32,
      marginTop: -22
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: assetsPath + 'lev-family-health-navy.svg',
    alt: "Lev Family Health",
    style: {
      width: 170
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 14px/1.3 var(--lev-sans)',
      color: 'var(--lev-sky)',
      margin: '0 0 4px'
    }
  }, "Pomona"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 12px/1.6 var(--lev-sans)',
      color: 'var(--lev-on-dark)',
      margin: 0
    }
  }, "Evergreen Uptown Mall", /*#__PURE__*/React.createElement("br", null), "1581 US-202, Pomona NY", /*#__PURE__*/React.createElement("br", null), "845.579.5700")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 14px/1.3 var(--lev-sans)',
      color: 'var(--lev-sky)',
      margin: '0 0 4px'
    }
  }, "Monsey"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 12px/1.6 var(--lev-sans)',
      color: 'var(--lev-on-dark)',
      margin: 0
    }
  }, "Town Square Mall", /*#__PURE__*/React.createElement("br", null), "77 Route 59, Monsey NY", /*#__PURE__*/React.createElement("br", null), "845.356.2273")))));
}
window.SummerHoursAd = SummerHoursAd;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ready-ads/SummerHoursAd.jsx", error: String((e && e.message) || e) }); }

// ui_kits/ready-ads/WomensHealthAd.jsx
try { (() => {
function WomensHealthAd({
  assetsPath = '../../assets/'
}) {
  const pills = ['Routine Gynecology', 'Well-Woman Exams', 'Family Planning', 'Menopause & Perimenopause Care', 'Hormone Management', 'Kallah'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 850,
      minHeight: 1100,
      background: 'var(--lev-cream)',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--lev-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--lev-wh-blush)',
      margin: '64px 68px 0',
      borderRadius: 10,
      padding: '64px 56px',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 40,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 200
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--lev-display)',
      fontWeight: 300,
      fontSize: 52,
      lineHeight: 0.9,
      color: 'var(--lev-wh-ink)',
      margin: 0
    }
  }, "Here", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--lev-wh-magenta)'
    }
  }, "for"), /*#__PURE__*/React.createElement("br", null), "Her")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 10,
      minWidth: 260
    }
  }, pills.map(p => /*#__PURE__*/React.createElement("span", {
    key: p,
    style: {
      border: '1px solid var(--lev-wh-magenta)',
      color: 'var(--lev-wh-ink)',
      font: '400 14px/1 var(--lev-sans)',
      padding: '10px 18px',
      borderRadius: 999
    }
  }, p)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 56,
      display: 'flex',
      gap: 48,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 14px/1.5 var(--lev-sans)',
      color: 'var(--lev-wh-magenta)',
      margin: 0,
      maxWidth: '26ch'
    }
  }, "Lev Women's Health is now open in Pomona and Monsey in addition to Lev Pediatric, Adult Primary and Family Care."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 13px/1 var(--lev-sans)',
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      color: 'var(--lev-wh-magenta)',
      margin: '0 0 8px'
    }
  }, "Led by"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 24px/1.2 var(--lev-sans)',
      color: 'var(--lev-wh-ink)',
      margin: 0
    }
  }, "Shaina Rosenwasser-Selzer, ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--lev-wh-magenta)'
    }
  }, "WHNP, FNP"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--lev-navy)',
      margin: '32px 0 0',
      padding: '40px 68px 32px',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: assetsPath + 'lev-family-health-navy.svg',
    alt: "Lev Family Health",
    style: {
      width: 170
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 14px/1.3 var(--lev-sans)',
      color: 'var(--lev-sky)',
      margin: '0 0 4px'
    }
  }, "Pomona"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 12px/1.6 var(--lev-sans)',
      color: 'var(--lev-on-dark)',
      margin: 0
    }
  }, "1581 US-202, Pomona NY \xB7 845.579.5700")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      font: '600 14px/1.3 var(--lev-sans)',
      color: 'var(--lev-sky)',
      margin: '0 0 4px'
    }
  }, "Monsey"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 12px/1.6 var(--lev-sans)',
      color: 'var(--lev-on-dark)',
      margin: 0
    }
  }, "77 Route 59, Monsey NY \xB7 845.356.2273")))));
}
window.WomensHealthAd = WomensHealthAd;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ready-ads/WomensHealthAd.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ActionCards = __ds_scope.ActionCards;

__ds_ns.ClosingBand = __ds_scope.ClosingBand;

__ds_ns.HeadlineBlock = __ds_scope.HeadlineBlock;

__ds_ns.HoursTable = __ds_scope.HoursTable;

__ds_ns.LocationBlock = __ds_scope.LocationBlock;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.PhotoFrame = __ds_scope.PhotoFrame;

__ds_ns.ServiceChips = __ds_scope.ServiceChips;

__ds_ns.ShapeAccent = __ds_scope.ShapeAccent;

__ds_ns.TestimonialCard = __ds_scope.TestimonialCard;

})();
