import React from 'react';

export function PhotoFrame({ src, alt = '', placeholderLabel = 'photography', style }) {
  return React.createElement('div', { style: { position: 'relative', maxWidth: 520, padding: '0 var(--lev-s6) var(--lev-s6) 0', ...style } },
    React.createElement('div', { style: { position: 'absolute', top: -18, right: 0, width: 96, height: 96, background: 'var(--lev-royal)', zIndex: 0 } }),
    React.createElement('div', { style: { position: 'absolute', left: -18, bottom: 0, width: 96, height: 96, background: 'var(--lev-sky)', borderTopLeftRadius: 96, zIndex: 2 } }),
    src
      ? React.createElement('img', { src, alt, style: { position: 'relative', zIndex: 1, width: '100%', aspectRatio: '16/10', objectFit: 'cover', borderRadius: 'var(--lev-r-photo)', display: 'block' } })
      : React.createElement('div', {
          style: { position: 'relative', zIndex: 1, aspectRatio: '16/10', borderRadius: 'var(--lev-r-photo)', background: 'linear-gradient(135deg,#9DC4E4,#5E7E9E)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,.85)', font: '500 var(--lev-t-body-s)/1 var(--lev-sans)' },
        }, placeholderLabel)
  );
}
