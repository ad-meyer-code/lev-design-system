import React from 'react';

export function HeadlineBlock({ eyebrow, headline, standfirst, align = 'left', style }) {
  return React.createElement('div', { style: { textAlign: align, ...style } },
    eyebrow && React.createElement('p', {
      style: { font: '600 var(--lev-t-eyebrow)/1 var(--lev-sans)', letterSpacing: 'var(--lev-ls-eyebrow)', textTransform: 'uppercase', color: 'var(--lev-sky)', margin: '0 0 var(--lev-s5)' },
    }, eyebrow),
    headline && React.createElement('h1', {
      style: { fontFamily: 'var(--lev-display)', fontWeight: 300, fontSize: 'var(--lev-t-display-l)', lineHeight: 'var(--lev-lh-display)', letterSpacing: 'var(--lev-ls-display)', color: 'var(--lev-royal)', margin: '0 0 var(--lev-s5)' },
    }, headline),
    standfirst && React.createElement('p', {
      style: { font: '400 var(--lev-t-body)/1.5 var(--lev-sans)', color: 'var(--lev-ink)', margin: 0, maxWidth: align === 'center' ? '44ch' : '34ch', marginLeft: align === 'center' ? 'auto' : 0, marginRight: align === 'center' ? 'auto' : 0 },
    }, standfirst)
  );
}
