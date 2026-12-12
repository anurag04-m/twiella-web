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

There is no custom backend for this — the waitlist section embeds the
real **Twiella Waitlist** Google Form directly (`.google-form-embed`
iframe in `index.html`, pointed at the form's `?embedded=true` URL).
Visitors see and fill in the actual Google Form (Email, Name, Feature
requests) in place on the page; Google handles validation and submission,
and every response lands automatically under the owning Google account in
Forms/Sheets. There's no JS involved in collecting responses.

To point the site at a different form, open that form, use **Send → `<>`
embed HTML** (or just copy its `/viewform` URL and append
`?embedded=true`) and swap the `src` on the iframe in `index.html`. If the
embedded height looks cut off or has extra empty space for your form's
field count, adjust the `height` on `.google-form-embed iframe` in
`css/styles.css` (desktop and the `max-width: 480px` mobile override).
Once `twiella-api` exposes a real waitlist/signup route, this can be
swapped for a native form posting there instead.

## Deploying to GitHub Pages

1. Push this repo to GitHub (`main` branch).
2. In the repo's **Settings → Pages**, set **Source** to `Deploy from a
   branch`, branch `main`, folder `/ (root)`.
3. GitHub Pages will serve `index.html` at
   `https://<org-or-user>.github.io/twiella-web/`.

No CI/build step is required since this is static HTML/CSS/JS.
