# Personal Portfolio

A React, TypeScript, and Vite foundation for a personal portfolio. The site uses
Tailwind CSS for styling and React Router for its page routes.

## Development

Install dependencies and start the local development server:

```sh
npm install
npm run dev
```

Check the project before deploying:

```sh
npm run lint
npm run build
```

Vercel can deploy the project using its Vite defaults. The included rewrite
supports direct navigation to client-side routes.

## Project structure

```text
public/
  images/
    posters/
    projects/
src/
  assets/
  components/
  data/
  pages/
  styles/
  App.tsx
  main.tsx
```

Page routes are `/`, `/creative`, `/projects`, `/about`, and `/resume`.
