import React from 'react';

export function HoursTable({ title, subtitle, columns = [], style }) {
  return React.createElement('div', {
    style: { background: 'var(--lev-cream)', border: '1px solid rgba(9,31,62,.12)', borderRadius: 'var(--lev-r-card)', padding: 'var(--lev-s7)', textAlign: 'center', ...style },
  },
    subtitle && React.createElement('p', { style: { font: '600 var(--lev-t-body)/1.3 var(--lev-sans)', color: 'var(--lev-royal)', margin: '0 0 var(--lev-s1)' } }, subtitle),
    title && React.createElement('p', { style: { font: '600 var(--lev-t-heading)/1.2 var(--lev-sans)', color: 'var(--lev-navy)', margin: '0 0 var(--lev-s6)' } }, title),
    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(140px, 1fr))` } },
      columns.map((c, i) => React.createElement('div', {
        key: c.day,
        style: { padding: '0 var(--lev-s4)', borderLeft: i > 0 ? '1px solid rgba(9,31,62,.16)' : 'none' },
      },
        React.createElement('p', { style: { font: '600 var(--lev-t-body)/1.3 var(--lev-sans)', color: 'var(--lev-royal)', margin: '0 0 var(--lev-s2)' } }, c.day),
        React.createElement('p', { style: { font: '400 var(--lev-t-body-s)/1.5 var(--lev-sans)', margin: 0 } }, c.hours)
      ))
    )
  );
}
