# Touri

A marketplace of small group tours: catalogue with filters, tour pages with a day-by-day programme, bookings, favourites, reviews and account settings. The sample tours are in Kazakhstan and Central Asia.

Nuxt 3, Vuetify, Pinia, Tailwind. The server is a separate repository, `tourism-commerce-backend` (NestJS, Prisma, PostgreSQL).

## Run

```bash
npm install
cp .env.example .env
npm run dev
```

| Variable | Meaning |
| --- | --- |
| `NUXT_PUBLIC_API_URL` | Address of the server, `http://localhost:4000` by default |
| `NUXT_PUBLIC_DEMO` | `true` uses sample data in the browser instead of the server |
| `HASH_ROUTER` | `true` when building for a page that has no address of its own (`/#/toures`) |

`npm run build` makes the server build, `npm run generate` makes static files in `.output/public`.

## Demo on Vercel

1. Import the repository, Vercel finds Nuxt by itself.
2. Add the variable `NUXT_PUBLIC_DEMO` = `true` and deploy.

No server or database is needed. On any other static hosting use `NUXT_PUBLIC_DEMO=true npm run generate` and send unknown addresses to `200.html`.

What is inside the demo: [demo/README.md](demo/README.md).

## Pictures

All landscapes and portraits are drawn by code, there are no photographs. `npm run scenery` redraws `public/scenes` and `public/guides` from `scripts/scenery`: a scene is a place, a light (dawn, day, golden, dusk, night, mist) and a point of view.
