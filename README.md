# CineArchive

CineArchive is a curated movie discovery experience focused on iconic Indian cinema. It is built as a frontend portfolio project that demonstrates responsive UI composition, structured content modeling, and filterable catalog workflows with Next.js and TypeScript.

## Why this project matters

This repository is one of the stronger matches for a senior frontend resume because it shows:

- React and Next.js page composition with TypeScript
- reusable component architecture instead of a single-file demo
- structured filtering and sorting logic extracted into utilities
- polished catalog UX with search, metadata filters, and empty states
- production-minded cleanup that allows the app to build successfully

## Problem statement

Most movie-gallery demos stop at rendering cards from a static JSON file. The goal here is to turn a simple dataset into a recruiter-facing frontend project with stronger information architecture, clearer user workflows, and better evidence of engineering quality.

## Features

- full-text search across title, overview, language, industry, and tags
- filter controls for language, industry, and category
- sorting options for featured, rating, latest release, and alphabetical order
- featured movie spotlight for the strongest title in the current result set
- richer card metadata including year, language, industry, and theme tags
- reset and empty-state flows for faster exploration
- responsive layout built with Chakra UI

## Tech stack

- Next.js 14
- TypeScript
- Chakra UI
- React

## Architecture

The project is intentionally split into clear frontend layers:

- `pages/index.tsx`: page-level state and orchestration
- `components/NavBar`: search, filters, sorting, and result count UI
- `components/CardsSection`: featured state, collection summary, and empty-state handling
- `components/CardsSection/MovieCard.tsx`: reusable presentational card
- `utils/movieFilters.ts`: pure filtering and sorting logic
- `types/movie.ts`: shared movie contract
- `data/movies.json`: curated catalog with structured metadata

## Project structure

```text
CineArchive/
├── components/
│   ├── CardsSection/
│   └── NavBar/
├── data/
│   └── movies.json
├── pages/
│   ├── _app.tsx
│   └── index.tsx
├── public/assets/movies/
├── types/
│   └── movie.ts
└── utils/
    └── movieFilters.ts
```

## Getting started

### Prerequisites

- Node.js 18+
- npm

### Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production verification

```bash
npm run build
```

## Engineering decisions

- Moved reusable UI out of `pages/` so Next.js no longer treats internal components as routes during production builds.
- Added a shared `Movie` type to keep component props and JSON-backed data aligned.
- Extracted filter and sort behavior into a utility module so the page component remains focused on state orchestration.
- Expanded the dataset with metadata that supports more realistic browsing workflows.

## Results achieved

- Fixed the production build by removing component-route collisions caused by placing reusable UI under `pages/`.
- Upgraded the browsing experience from search-only to multi-filter and multi-sort exploration.
- Improved maintainability by introducing typed data contracts and centralized filtering logic.
- Added clearer recruiter-facing documentation around architecture, decisions, and verified outcomes.

## Evidence

- `npm install` completed successfully after a clean dependency reinstall.
- `npm run build` completes successfully and generates a static production build.
- Direct ESLint run passes for `pages`, `components`, `utils`, and `types`.

## Limitations

- Some poster assets still come from external URLs rather than a fully local asset pipeline.
- There are no automated UI tests yet for the filter combinations and empty-state flow.
- The catalog is still static and does not use a backend or CMS.

## Future improvements

- Add automated tests for filtering, sorting, and no-results behavior
- Replace remote poster URLs with a consistent local image strategy
- Add screenshots or a deployed demo URL
- Introduce analytics or persisted preferences for returning users

## Resume-ready highlights

- Built a responsive Next.js and TypeScript movie discovery interface with structured filtering, sorting, and reusable UI components.
- Refactored component boundaries and route structure to fix production build issues and improve maintainability.
- Modeled richer catalog metadata and centralized client-side filtering logic to create a more credible product workflow.
