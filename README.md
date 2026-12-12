# twiella-web

Marketing / landing site for **Twiella** — a private space for exactly two
people, with 2–5 minute games built from your partner's answers, a shared
daily streak, an optional growing pet, milestone rewards, and a memory book
that outlasts it all.

Plain HTML/CSS/JS. No build step, no framework, no dependencies — easy to
deploy anywhere, including GitHub Pages.

## Structure

```
index.html        Single-page site: hero, problem, how it works, games,
                   features, principles, waitlist CTA, footer
css/styles.css     All styling — design tokens (colors/radii/shadows) live
                   at the top as CSS custom properties
js/main.js         Mobile nav toggle, scroll-reveal animation, footer year,
                   and a front-end-only waitlist form
assets/favicon.svg Brand mark (gradient square + heart)
```

## Running locally

No build step — just serve the directory:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

(Opening `index.html` directly in a browser also works, but a local server
avoids any `file://` quirks with the font preconnects.)

## Content source

Copy and feature claims (games, streak rules, pet, milestones, memory book,
product principles) are drawn from the product docs in
[`../twiella-api/docs/01-prd-readme.md`](../twiella-api/docs/01-prd-readme.md)
and
[`../twiella-api/docs/02-product-decisions.md`](../twiella-api/docs/02-product-decisions.md).
If product decisions change there, update this site's copy to match.

## Waitlist form

There is no backend endpoint for this yet. `js/main.js` validates the
email, keeps a local backup copy in the visitor's browser `localStorage`,
and hands the signup off to the visitor's own email client via a
pre-filled `mailto:` addressed to `anurag.fractal.iet@gmail.com`. This
means delivery depends on the visitor actually hitting send in their mail
app — it's a zero-backend stopgap, not a guaranteed capture.

For reliable collection without building a backend, swap in a service like
[Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com):
create a form there tied to the destination inbox, then replace the
`mailto:` logic in `main.js` with a `fetch()` POST to that service's
endpoint. Once `twiella-api` exposes a real waitlist/signup route, POST
there instead (see the `TODO` comment in `main.js`).

## Deploying to GitHub Pages

1. Push this repo to GitHub (`main` branch).
2. In the repo's **Settings → Pages**, set **Source** to `Deploy from a
   branch`, branch `main`, folder `/ (root)`.
3. GitHub Pages will serve `index.html` at
   `https://<org-or-user>.github.io/twiella-web/`.

No CI/build step is required since this is static HTML/CSS/JS.
