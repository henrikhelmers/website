# henrikhelmers.no

Personal website for Henrik Helmers: plain HTML and CSS, no build step. Visitors can pick an accent color, stored in `localStorage`.

- `index.html` – front page
- `style.css` – shared styles, themed from `--color` with OKLCH
- `theme.js` – applies the stored color; loaded in `<head>` on every page
- `photoreplace/`, `filmgrain/`, `starsona/`, `hoylys/`, `hesje/`, `hevd/`, `hugin/` – app pages
- `privacy/` – privacy policy
- `work/photoreplace/privacy/` – redirect to it from the App Store page of film & grain, until version 2.1 is out

Run locally with `python3 -m http.server` and open http://localhost:8000.

Every push to `main` deploys the repo as-is to GitHub Pages via `.github/workflows/static.yml`, except this README.
