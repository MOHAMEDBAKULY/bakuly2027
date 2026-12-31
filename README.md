# Bakuly2027

Mohamed Bakuly's 2027 portfolio website.

Stack: Next.js (App Router, statically prerendered), TypeScript, Tailwind CSS.

```sh
npm install
npm run dev        # local dev
npm run build      # production build (includes typecheck)
npm run typecheck
npm run lint:design
npm test           # visitor counting unit tests
npm start          # serve the production build
```

## Visitor count

The dashboard pill counts unique browsers, not page loads. A first visit gets a signed `bk_v` cookie and the next number. Later visits keep that number.

`VISITOR_COOKIE_SECRET` signs the cookie. If it is unset, the secret is HMAC-SHA256 of `BLOB_READ_WRITE_TOKEN` with the label `bakuly2027-visitor-cookie-v1`.

Owner exclusion: open `/not-me` on a browser that should not be counted. The route is unlisted and `noindex`.
