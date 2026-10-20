Four hairline-divided columns for hours or a community calendar. Day in royal semibold above the time in navy regular.

```jsx
<HoursTable
  subtitle="Now Open With Convenient"
  title="Extended Summer Hours"
  columns={[
    { day: 'Sunday', hours: <>11:00 am<br/>till 9:00 pm</> },
    { day: 'Mon – Thur', hours: <>9:00 am<br/>till 9:00 pm</> },
    { day: 'Friday', hours: <>9:00 am<br/>till 5:00 pm</> },
    { day: 'Motzei Shabbos', hours: <>From zman<br/>till 12:00 am</> },
  ]}
/>
```

Community terms (zman, Motzei Shabbos) are used plainly — no translation, no footnote. Never turn hours into a wait-time promise.
