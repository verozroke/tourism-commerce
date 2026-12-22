# Demo mode

With `NUXT_PUBLIC_DEMO=true` the plugin `plugins/api.ts` gives axios an adapter that answers like `tourism-commerce-backend`, only in the browser. Pages, stores and services are the same as with the real server.

- `content.ts`: tours, guides and reviews. The places are real; tours, prices and people are made up.
- `db.ts`: the state a visitor changes (bookings, likes, reviews, account). Kept in `localStorage`, or in memory when the browser does not allow it. Start dates are counted from today.
- `adapter.ts`: the routes. "Reset data" in the footer brings the samples back.

Differences from the server: tours can be read without login, search also looks at the location and the catalogue understands `search`, lists include pictures and durations.
