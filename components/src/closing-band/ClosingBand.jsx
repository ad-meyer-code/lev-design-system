import React from 'react';
import { Logo } from '../logo/Logo.jsx';
import { LocationBlock } from '../location-block/LocationBlock.jsx';
import { ServiceChips } from '../service-chips/ServiceChips.jsx';

export function ClosingBand({ assetsPath = 'assets/', showChips = true, style }) {
  return React.createElement('div', { style: { borderRadius: 'var(--lev-r-card)', overflow: 'hidden', ...style } },
    showChips && React.createElement('div', {
      style: { background: 'var(--lev-cream)', padding: 'var(--lev-s7) var(--lev-s6) 0', display: 'flex', gap: 'var(--lev-s3)', flexWrap: 'wrap', position: 'relative', zIndex: 2, marginBottom: -22 },
    }, React.createElement(ServiceChips)),
    React.createElement('div', {
      style: { background: 'var(--lev-navy)', padding: 'var(--lev-s7) var(--lev-s6) var(--lev-s6)', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 'var(--lev-s6)', flexWrap: 'wrap' },
    },
      React.createElement(Logo, { variant: 'navy', assetsPath, width: 190 }),
      React.createElement(LocationBlock, { onDark: true, style: { padding: 0, background: 'transparent' } })
    )
  );
}
