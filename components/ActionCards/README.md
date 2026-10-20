Stacked, left-aligned instruction blocks for alerts and guidance — each card is one thing a parent can act on.

```jsx
<ActionCards onDark intro="What parents should do now:" items={[
  "Check your child's vaccine records",
  'Make sure HIB shots are up to date',
  'Watch for symptoms like high fever or trouble breathing',
]} />
```

Card fill lightens as the list descends so the eye reads top to bottom without numbering — the component handles that automatically via `onDark`'s colour ramp. Width also decreases down the stack — don't centre or equalise the cards.
