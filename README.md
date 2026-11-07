# henrikhelmers.no

Personal website for Henrik Helmers: plain HTML and CSS, no build step. Visitors can pick an accent color, stored in `localStorage`.

- `index.html` – front page
- `style.css` – shared styles, themed from `--color` with OKLCH
- `theme.js` – applies the stored color; loaded in `<head>` on every page
- `photoreplace/`, `filmgrain/`, `starsona/` – app pages
- `resume/` – CV with old icons and widgets, given a CRT look by `sankara.js`
- `privacy/` – privacy policy

Every push to `main` deploys the repo as-is to GitHub Pages via `.github/workflows/static.yml`, except this README.
