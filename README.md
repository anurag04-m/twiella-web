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

There is no custom backend for this yet. `js/main.js` validates the email,
keeps a local backup copy in the visitor's browser `localStorage`, and
submits it directly into a Google Form owned by the Twiella team account
(`GOOGLE_FORM_ACTION` + `GOOGLE_FORM_EMAIL_ENTRY` in `main.js`). Responses
land automatically in that Google account's Forms/Sheets — no server of
our own required, and no action needed from the visitor beyond clicking
"Notify me".

To change the destination form, create a new Google Form, add a required
short-answer "Email" question, then grab its `entry.XXXXXXXXX` field ID
(via the form's "Get pre-filled link" option, or by inspecting the page's
`FB_PUBLIC_LOAD_DATA_` script) and update the two constants at the top of
the waitlist section in `main.js`. Once `twiella-api` exposes a real
waitlist/signup route, POST there instead (see the `TODO` comment in
`main.js`).

## Deploying to GitHub Pages

1. Push this repo to GitHub (`main` branch).
2. In the repo's **Settings → Pages**, set **Source** to `Deploy from a
   branch`, branch `main`, folder `/ (root)`.
3. GitHub Pages will serve `index.html` at
   `https://<org-or-user>.github.io/twiella-web/`.

No CI/build step is required since this is static HTML/CSS/JS.
