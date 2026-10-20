import React from 'react';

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
  'mark-womens-figure': 'lev-mark-womens-figure.svg',
};

export function Logo({ variant = 'primary', assetsPath = 'assets/', width = 200, alt = 'Lev Family Health' }) {
  const file = SRC[variant] || SRC.primary;
  return React.createElement('img', {
    src: assetsPath.replace(/\/?$/, '/') + file,
    alt,
    style: { width, height: 'auto', display: 'block' },
  });
}
