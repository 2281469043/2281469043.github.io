# Kaiyang Chang — Personal Academic Website

Pure static HTML + CSS + vanilla JavaScript personal website with zero build step and zero external runtime map dependencies. Ready for GitHub Pages, Cloudflare Pages, or Netlify.

## Pages

- `index.html` — **Academic** homepage (bio, research interests, publications with BibTeX copy, selected research projects, education, awards, teaching & mentoring, CV PDF).
- `about.html` — **More About Me** (photography, Kilimanjaro, mentoring, and photo showcase with lightbox).
- `places.html` — **Places I've Been** (interactive Robinson-projected Natural Earth vector world map, visited country shading, region filters, and travel notes).

## How to Customize

1. **Add your headshot**: Drop your photo at `assets/avatar.jpg` and uncomment the `<img>` line inside `.avatar-wrap` in `index.html`.
2. **Add your photographs**: Drop `.jpg` / `.webp` files into `assets/photos/` and update the `src` paths in `data/photos.js` (and optional `photo` fields in `data/places.js`).
3. **Add new places you've visited**: Append an object to `window.PLACES_DATA` in `data/places.js` with `lat`, `lon`, and ISO 3166-1 numeric `iso` code—both the map shading, pin, stats counter, and travel card update automatically.
4. **Update your CV**: Replace `assets/cv.pdf` with your latest PDF.
5. **Preview locally**:
   ```bash
   cd /home/kaiyangchang/homepage
   python3 -m http.server 8000
   ```
6. **Deploy free on GitHub Pages**:
   - Create a public repo named `<your-github-username>.github.io`.
   - Push the contents of this folder to `main`.
   - In GitHub repo Settings → Pages, set Source to `Deploy from a branch` (`main` / `/ (root)`). Your site will be live at `https://<your-github-username>.github.io`.
