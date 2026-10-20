The four-service chip row that sits on almost every Lev piece, usually straddling the closing band's top edge.

```jsx
<ServiceChips activeIndex={1} variant="sky" />
```

Fixed order: Pediatrics · Adult Primary · Family Care · Women's Health — never reorder, never add a fifth. `variant="royal"` is the default filled state; `variant="sky"` for a lighter row; `activeIndex` marks the one chip relevant to the piece in a white fill with hairline border (max one active chip per page). `variant="outline"` is for longer secondary-detail lists (pass different `items`), not the four core services. Don't mix filled and outlined chips in the same row.
