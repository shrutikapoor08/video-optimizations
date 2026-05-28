# Video Player Demo

> Follow-along code repo for the YouTube series by [@shrutikapoor08](https://www.youtube.com/@shrutikapoor08)

This repo is the **base starting point** for learning how to optimize a React video player app. Each step in the series layers on a new optimization technique, starting from an intentionally unoptimized baseline.

---

## Architecture

```
Browser
  └── React (Vite + TanStack Router)
        ├── Routes
        │     ├── /               → HomePage (MovieList + Hero)
        │     ├── /movie/:id      → MovieDetail + MoviePlayer
        │     └── /comments       → Comments
        ├── Components
        │     ├── Hero            - featured banner
        │     ├── MovieList       - grid of MovieCards
        │     ├── MovieCard       - individual movie tile
        │     ├── MovieDetail     - metadata + player
        │     └── MoviePlayer     - <video> wrapper
        ├── Data layer
        │     ├── src/data/movies.json   - static movie data
        │     └── src/lib/movieServerFn  - server functions (SSR)
        └── Store
              └── themeStore      - light/dark theme (Zustand)
```

---

## Optimization layers

---

## Project structure

```
src/
├── components/        # UI components (Hero, MovieList, MovieCard, MovieDetail, MoviePlayer, …)
│   └── ui/            # Shadcn primitives (badge, card)
├── data/              # movies.json — static dataset
├── lib/               # Server functions & utilities
├── routes/            # TanStack Router file-based routes
├── store/             # Zustand theme store
├── router.tsx         # Router setup
└── main.tsx           # App entry point
```

---

## Prerequisites

- Node.js v16+
- pnpm (recommended)

## Installation

```bash
pnpm install
```

## Running the app

```bash
pnpm dev
```

Available at `http://localhost:5173` by default.

---

## License

MIT
