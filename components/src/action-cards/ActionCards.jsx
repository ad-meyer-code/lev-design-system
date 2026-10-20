import React from 'react';

export function ActionCards({ intro, items = [], onDark = false, style }) {
  const bg = onDark ? 'var(--lev-navy)' : 'transparent';
  const colors = ['#1E3A80', '#2B51A4', '#3F63BE', '#5578D2'];
  return React.createElement('div', { style: { background: bg, borderRadius: onDark ? 'var(--lev-r-card)' : 0, padding: onDark ? 'var(--lev-s7)' : 0, ...style } },
    intro && React.createElement('p', {
      style: { fontFamily: 'var(--lev-display)', fontWeight: 300, fontSize: 'var(--lev-t-display-m)', lineHeight: 1.05, color: onDark ? 'var(--lev-cream)' : 'var(--lev-royal)', margin: '0 0 var(--lev-s5)' },
    }, intro),
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--lev-s3)', maxWidth: 520 } },
      items.map((text, i) => React.createElement('div', {
        key: i,
        style: {
          background: onDark ? colors[i % colors.length] : 'var(--lev-royal)',
          color: 'var(--lev-cream)', padding: 'var(--lev-s4) var(--lev-s5)',
          borderRadius: 'var(--lev-r-card)', font: '600 var(--lev-t-body)/1.35 var(--lev-sans)',
          maxWidth: `${100 - i * 6}%`,
        },
      }, text))
    )
  );
}
