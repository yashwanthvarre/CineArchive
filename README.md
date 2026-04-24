# CineArchive

CineArchive is a curated movie discovery experience focused on iconic Indian cinema. It showcases a polished Next.js + TypeScript frontend with responsive layouts, live search, featured recommendations, and structured movie metadata.

## Why this project matters

This repo is portfolio-oriented. It demonstrates:

- building a responsive React/Next.js interface with TypeScript
- presenting structured content with reusable UI components
- improving UX with search, filtering, and accessible interactions
- turning a simple demo into a recruiter-friendly showcase project

## Features

- Search across movie titles and descriptions
- Featured movie spotlight based on rating
- Responsive card grid for desktop, tablet, and mobile
- Rating badges and richer movie summaries
- Accessible labels and empty-state messaging

## Tech stack

- Next.js
- TypeScript
- Chakra UI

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

## Available scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project structure

```text
CineArchive/
├── data/                    # Curated movie dataset
├── pages/
│   ├── CardsSection/        # Grid and movie card UI
│   ├── NavBar/              # Header and search controls
│   ├── _app.tsx             # Chakra provider setup
│   └── index.tsx            # Page composition and state
└── public/assets/movies/    # Local poster assets
```

## Next improvements

- Add screenshots/GIF demos to the README
- Add automated UI tests for search and empty states
- Add deployment metadata and a live demo URL
