# Una Tourism – Gateway to Dev Bhoomi

A responsive tourism website for **Una, Himachal Pradesh**, built with **Astro + React**.

## Sections
Hero · About · Places · Culture (with detail popups) · Stay · Plan your trip · Map · Footer

## Run locally
```bash
npm install
npm run dev       # development
npm run build     # production build in dist/
npm run preview   # preview the build
```

## Editing content
Each section is a component in `src/components/`. Places, stays, plans and culture items are plain lists at the top of their `.jsx` file, so you can edit text, images and links there. Images live in `public/images/`.

## Deploy
Static site: connect the GitHub repo to Vercel or Netlify (build command `npm run build`, output `dist`).