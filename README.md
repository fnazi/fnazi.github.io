# Fathima Nazir — Portfolio

Personal portfolio for **Fathima Nazir**, Quality Engineering Leader (Singapore).
Static site — plain HTML, CSS, and vanilla JavaScript. **No build step.** Served at
[https://fnazi.github.io](https://fnazi.github.io) via GitHub Pages.

## Structure

```
index.html              Single-page site (all sections)
assets/css/styles.css   Theme + layout + responsive + reduced-motion
assets/js/main.js       Background canvas, terminal typing, count-up, reveals, contact form
assets/img/             favicon.svg + og-image.svg (share preview)
.nojekyll               Tells GitHub Pages to serve /assets untouched
```

## Local preview

From this folder:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Contact form setup (1 step — required to receive messages)

The contact form uses **[Web3Forms](https://web3forms.com)** — a free service that delivers
submissions to your inbox **without exposing your email address anywhere in this repo**.

1. Go to https://web3forms.com, enter your email, and copy the **Access Key** they send you.
   (Your email lives on Web3Forms' side only — it is never committed here.)
2. In `index.html`, find the contact form and replace:

   ```html
   <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY" />
   ```

   with your real key.
3. Commit and push. Until this is done, the form shows a friendly "not connected yet — reach me
   on LinkedIn" message instead of failing silently.

## Deploy / update

This repo is a GitHub **user page**, so it publishes from the `main` branch root.

```bash
git add -A
git commit -m "Update portfolio"
git push
```

Live within a minute or two at https://fnazi.github.io.
First-time setup: repo must be named exactly `fnazi.github.io`, and
**Settings → Pages → Source** set to `main` / `/ (root)`.

## Privacy

No phone number or email address appears anywhere in the site or source. Contact happens
through the Web3Forms form (email hidden server-side) or the LinkedIn link.
