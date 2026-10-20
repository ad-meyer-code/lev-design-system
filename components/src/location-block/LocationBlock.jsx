import React from 'react';

const LOCS = {
  pomona: { name: 'Pomona', lines: ['Evergreen Uptown Mall', '1581 US-202, Pomona NY', '845.579.5700'] },
  monsey: { name: 'Monsey', lines: ['Town Square Mall', '77 Route 59, Monsey NY', '845.356.2273'] },
};

export function LocationBlock({ locations = ['pomona', 'monsey'], onDark = false, style }) {
  return React.createElement('div', {
    style: { background: onDark ? 'var(--lev-navy)' : 'var(--lev-cream)', borderRadius: 'var(--lev-r-card)', padding: 'var(--lev-s7)', display: 'flex', gap: 'var(--lev-s8)', flexWrap: 'wrap', ...style },
  },
    locations.map((key) => {
      const loc = LOCS[key];
      return React.createElement('div', { key },
        React.createElement('p', { style: { font: '600 var(--lev-t-body)/1.3 var(--lev-sans)', color: onDark ? 'var(--lev-sky)' : 'var(--lev-royal)', margin: '0 0 var(--lev-s2)' } }, loc.name),
        React.createElement('p', { style: { font: '400 var(--lev-t-body-s)/1.5 var(--lev-sans)', color: onDark ? 'var(--lev-on-dark)' : 'var(--lev-ink)', margin: 0 } },
          loc.lines.map((l, i) => React.createElement(React.Fragment, { key: i }, l, i < loc.lines.length - 1 ? React.createElement('br') : null))
        )
      );
    })
  );
}
