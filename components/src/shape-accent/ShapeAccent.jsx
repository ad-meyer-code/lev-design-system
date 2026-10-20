import React from 'react';

export function ShapeAccent({ shape = 'square', color = 'sky', size = 96, style }) {
  const bg = `var(--lev-${color})`;
  if (shape === 'arc') return React.createElement('div', { style: { width: size, height: size, background: bg, borderTopLeftRadius: size, ...style } });
  if (shape === 'chevron') return React.createElement('div', {
    style: { width: size, height: size * 0.5, background: bg, clipPath: 'polygon(0 0,50% 100%,100% 0,100% 34%,50% 100%,0 34%)', ...style },
  });
  return React.createElement('div', { style: { width: size, height: size, background: bg, ...style } });
}
