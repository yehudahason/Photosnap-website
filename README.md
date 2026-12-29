# Photosnap Website

A responsive, multi-page photography and storytelling website built with React, TypeScript, and Vite. This project is a solution to the [Photosnap multi-page website challenge](https://www.frontendmentor.io/challenges/photosnap-multipage-website-nMDSrNmNW) on Frontend Mentor.

![Photosnap website design screenshot](./screenshot.png)

## Live Demo

[View the live website](https://yehudahason.github.io/Photosnap-website/)

## Features

- Responsive layouts for desktop, tablet, and mobile devices.
- Four pages: Home, Stories, Features, and Pricing.
- Interactive mobile navigation.
- Monthly and yearly subscription pricing with a selectable plan and feature comparison table.
- Keyboard navigation and screen-reader accessibility.
- Automated interaction and accessibility tests.

This is a frontend demonstration. Invitation, individual story, and social media links do not have real destinations and are marked as unavailable.

## Tech Stack

- **React** — component-based user interface.
- **TypeScript** — type-safe application code.
- **Vite** — development server and production build.
- **React Router** — client-side, hash-based navigation.
- **CSS** — responsive layouts, custom styles, and media queries.
- **Vitest, Testing Library, and axe-core** — automated testing.
- **ESLint** — code quality checks.

## Accessibility

The website includes:

- A skip-to-content link and visible keyboard focus indicators.
- Semantic headings, landmarks, and descriptive alternative text for story photographs.
- Mobile navigation with an announced expanded/collapsed state, Escape-key support, and focus restoration.
- Page titles and focus management after navigation.
- Accessible pricing controls, selected plan announcements, and a comparison table with associated row and column headers.
- Support for reduced motion and forced-colors preferences.

Automated accessibility checks cover WCAG-related semantics. Manual screen-reader and real-browser visual/contrast checks are still needed for a full accessibility audit.

## Getting Started

### Prerequisites

- Node.js 24 LTS recommended.
- npm.

### Installation

```bash
git clone https://github.com/yehudahason/Photosnap-website.git
cd Photosnap-website
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Testing and Build

```bash
npm run test:run   # Run all tests once
npm run test       # Run Vitest in watch mode during development
npm run test:ui    # Open the Vitest UI
npm run lint       # Check code quality
npm run build      # Type-check and build for production
npm run preview    # Preview the production build locally
```

The test suite covers page rendering, keyboard navigation, mobile menu behavior, navigation focus, accessible image descriptions, billing changes, plan selection, and comparison-table semantics.

## Project Structure

```text
public/assets/       Images and icons
src/
├── components/      Shared header and footer
├── pages/           Home, Stories, Features, and Pricing
├── __tests__/       Component and accessibility tests
├── RootLayout.tsx   Shared page layout
├── ScrollToTop.tsx  Route-change focus, titles, and scrolling
├── routes.tsx       Route definitions
├── router.tsx       Hash router configuration
├── index.css        Main stylesheet
└── main.tsx         Application entry point
```

## Deployment

The project is configured for GitHub Pages. To build and publish:

```bash
npm run deploy
```

The deploy script builds the project and publishes the `dist` directory to the `gh-pages` branch. Hash-based routing supports direct navigation to pages on static hosting.

## Author

**Yehuda Hason**

- [GitHub](https://github.com/yehudahason)
- [Frontend Mentor](https://www.frontendmentor.io/profile/yehudahason)
