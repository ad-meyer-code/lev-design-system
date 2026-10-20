import React from 'react';

export function TestimonialCard({ quote, initials, timestamp, offset = false, style }) {
  return React.createElement('div', {
    style: { background: 'var(--lev-white)', borderRadius: 6, padding: 'var(--lev-s6) var(--lev-s5)', boxShadow: '0 1px 3px rgba(9,31,62,.06)', marginLeft: offset ? 'var(--lev-s5)' : 0, ...style },
  },
    React.createElement('p', { style: { font: '400 var(--lev-t-body)/1.55 var(--lev-sans)', color: 'var(--lev-ink)', margin: '0 0 var(--lev-s5)', textAlign: 'justify' } }, quote),
    React.createElement('p', { style: { margin: 0, font: '600 var(--lev-t-body-s)/1 var(--lev-sans)', color: 'var(--lev-ink)' } },
      initials, ' ', React.createElement('span', { style: { fontWeight: 400, color: 'var(--lev-ink-muted)' } }, timestamp)
    )
  );
}
