# Dr. N. Karthikeyan — Academic & Research Portfolio

A modern, responsive, animated personal portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion, generated directly from `NK Faculty Resume 10.11.26.docx`.

## Features

- **Responsive Navigation & Mobile Menu**: Smooth scrolling to all sections with a sticky glassmorphism header.
- **Dark / Light Mode Toggle**: Persisted in `localStorage` with system preference detection.
- **Animated Sections**: Scroll-triggered animations and skill progress bars using Framer Motion (`MotionConfig reducedMotion="user"` for accessibility).
- **Searchable Publications**: Filterable list of 12 peer-reviewed journal articles.
- **Downloadable Resume**: Direct download of the original uploaded `.docx` resume.
- **Centralized Data**: All resume content is stored in `src/data/resumeData.ts` for easy updates.

## Tech Stack

- **React 19** + **Vite 6**
- **TypeScript 5**
- **Tailwind CSS 3**
- **Framer Motion 12**
- **Lucide React**

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

The production-ready static files will be generated in the `dist/` directory.

## Updating Content

- **Resume Data**: Edit `src/data/resumeData.ts` to update personal details, experience, education, skills, publications, or projects.
- **Profile Photo**: Replace `public/profile.jpg`.
- **Resume File**: Replace `public/NK_Faculty_Resume.docx`.
