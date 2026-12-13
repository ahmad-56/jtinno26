# JT Innoventions ’26

Event site for the LGS Johar Town science olympiad, built with React Router and Tailwind CSS.

## Local development

```sh
npm ci
npm run dev
```

Open `http://localhost:5173`. Use `npm run typecheck` and `npm run build` to check a change.
Run `npm start` to serve the production build locally.

## Editing the site

- Homepage sections and shared controls live in `app/components/`.
- Category descriptions, artwork references and guide paths live in `app/categoryData.js`.
- Category artwork lives in `app/assets/CategoriesImg/`. Study guides and registration documents live in `public/StudyGuides/` and `public/rules/`.
- `app/routes.js` lists active routes. `react-router.config.ts` lists pages generated at build time.

Use the `testing` branch for Vercel previews.

## Docker

```sh
docker build -t jtinno26 .
docker run -p 3000:3000 jtinno26
```

## References

[React Router docs](https://reactrouter.com/) · [Tailwind CSS](https://tailwindcss.com/)

Original React Router template

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/remix-run/react-router-templates/tree/main/default)
