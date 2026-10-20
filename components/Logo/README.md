Renders one of the nine lockups or four marks that have files (the tenth, the short *Lev Health* lockup, is sanctioned but has no SVG yet) as an `<img>`, pointed at the copied SVGs in `assets/`.

```jsx
<Logo variant="navy" width={190} assetsPath="../assets/" />
```

Variants: `primary` (royal chevron, sky arcs, black wordmark — default on white/cream), `black`/`white` (mono, one-colour reproduction), `navy` (cream+sky on navy — the closing-band lockup), `wh-primary`/`wh-light`/`wh-deep` (Women's Health wordmark colourways), `wh-figure`/`wh-figure-light` (the alternate head-shoulders-heart mark, Women's Health only), `mark`/`mark-reversed` (chevron mark alone, for avatars/favicons), `mark-womens`/`mark-womens-figure` (Women's Health mark alone). Never recolour a lockup by hand or rotate the mark — pick the variant built for the ground.
