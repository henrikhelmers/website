# henrikhelmers.no

Personal website for Henrik Helmers: plain HTML and CSS, no build step. Visitors can pick an accent color, stored in `localStorage`.

- `index.html` – front page
- `style.css` – shared styles, themed from `--color` with OKLCH
- `theme.js` – applies the stored color; loaded in `<head>` on every page
- `photoreplace/`, `filmgrain/`, `starsona/`, `hoylys/` – app pages
- `resume/` – CV with old icons and widgets, given a CRT look by `sankara.js`
- `privacy/` – privacy policy

Run locally with `python3 -m http.server` and open http://localhost:8000. The resume needs a server, since browsers don't load ES modules from `file://`.

Every push to `main` deploys the repo as-is to GitHub Pages via `.github/workflows/static.yml`, except this README.
