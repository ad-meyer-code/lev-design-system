import React from 'react';

const VARIANTS = {
  royal: { background: 'var(--lev-royal)', color: 'var(--lev-cream)', border: '1px solid transparent' },
  sky: { background: 'var(--lev-sky)', color: 'var(--lev-navy)', border: '1px solid transparent' },
  active: { background: 'var(--lev-white)', color: 'var(--lev-navy)', border: '1px solid rgba(9,31,62,.18)' },
  outline: { background: 'transparent', color: 'var(--lev-royal)', border: '1px solid var(--lev-royal)' },
};

export function ServiceChips({ items = ['Pediatrics', 'Adult Primary', 'Family Care', "Women's Health"], activeIndex = -1, variant = 'royal', style }) {
  return React.createElement('div', { style: { display: 'flex', gap: 'var(--lev-s3)', flexWrap: 'wrap', ...style } },
    items.map((label, i) => React.createElement('span', {
      key: label,
      style: {
        display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap',
        font: '500 var(--lev-t-body-s)/1 var(--lev-sans)',
        padding: '11px 18px', borderRadius: 'var(--lev-r-chip)',
        ...(i === activeIndex ? VARIANTS.active : VARIANTS[variant]),
      },
    }, label))
  );
}
