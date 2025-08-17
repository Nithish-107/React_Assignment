# React UI Assignment – New UI (InputField & DataTable)

A refreshed-design version of the previous project. Same functionality, **new UI**: rounded shapes, subtle gradients, card tables, modern hover/focus states.

## Tech
- React 18 + TypeScript + Vite
- TailwindCSS (dark mode via class)
- Storybook 8 (autodocs, a11y)

## Run
```bash
npm install
npm run dev          # http://localhost:5173
npm run storybook    # http://localhost:6006
```

## Components
- **InputField**: controlled, variants (filled/outlined/ghost), sizes (sm/md/lg), helper/error, disabled/invalid/loading, clear, password toggle.
- **DataTable**: sorting, row selection (single/multiple), loading/empty states, accessible roles, memoized sorting.

## What changed from old UI?
- Softer rounded corners, glassy filled inputs by default.
- Gradient focus ring + subtle shadow.
- Card-style table with gradient header, modern hover + accent checkboxes.
- Dark mode polish.
