# CineArchive

[![CI](https://github.com/yashwanthvarre/CineArchive/actions/workflows/ci.yml/badge.svg)](https://github.com/yashwanthvarre/CineArchive/actions/workflows/ci.yml)

A curated catalog of iconic Indian films with full-text search, combinable filters, and sorting. Built with Next.js, TypeScript and Chakra UI.

![CineArchive home page](docs/screenshot.png)

## Features

- **Search** across title, overview, language, industry and tags, case-insensitive and updating as you type
- **Filters** by language, film industry and category, which combine with each other and with search
- **Sorting** by featured, rating, newest or title
- **Featured pick:** the top-rated title in the current results gets a spotlight card
- **Empty state** with a one-click "clear all filters", plus a reset control in the header
- **Responsive** grid from one column on phones to four on desktop

## Tech stack

| | |
|---|---|
| Framework | Next.js 14 (pages router, statically prerendered) |
| Language | TypeScript |
| UI | Chakra UI + Emotion |
| Testing | Jest, React Testing Library, user-event |
| CI | GitHub Actions (tests + production build) |

## Architecture

All filtering and sorting is a single pure function, `filterAndSortMovies`, so it can be tested without rendering. The page component only holds state and passes it down.

```text
pages/index.tsx                 state: query, filters, sort → derives the visible list
├── components/NavBar           search box, filter selects, sort, result count, reset
└── components/CardsSection     featured card, collection header, empty state, grid
    └── MovieCard.tsx           presentational card
utils/movieFilters.ts           buildMovieOptions() + filterAndSortMovies() (pure)
types/movie.ts                  shared Movie type for components and JSON data
data/movies.json                the catalog
theme/index.ts                  Chakra theme (dark palette)
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Requires Node.js 18+.

## Testing

```bash
npm test                 # 18 tests
npm run test:coverage
```

- **Unit tests** (`__tests__/movieFilters.test.ts`) cover option building, search across every field, combined filters, each sort order, input immutability, and a data-integrity check on the whole catalog (unique names, valid ratings and years, required metadata).
- **Component tests** (`__tests__/Home.test.tsx`) render the full page and act like a user: typing a search, picking a language, reaching the empty state and clearing it, and resetting every control. They also check that every poster has alt text.

## Roadmap

- Serve every poster locally (some still load from external URLs)
- Sync filters to the URL query string so filtered views can be shared
- Deploy a public demo
