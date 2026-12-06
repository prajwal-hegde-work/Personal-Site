# Personal-Site

Personal resume and CV website for **Prajwal Hegde** — CA Intermediate (both groups, first attempt) and Article Trainee (Statutory Audit) at Forvis Mazars (S N Dhawan & Co LLP), Bengaluru. Currently targeting a 12-month CA Industrial Training in FP&A / Business Finance from January 2027.

Built with plain HTML, CSS, and JavaScript — no frameworks, no build step. Hosted on GitHub Pages.

## Pages

| File               | Purpose                                                        |
| ------------------ | -------------------------------------------------------------- |
| `index.html`       | Home — hero, highlights, about, competencies, photo gallery    |
| `experience.html`  | Experience, skills, education, certifications & awards         |
| `contact.html`     | Email / phone / LinkedIn cards + resume download               |
| `404.html`         | Styled 404 page (served automatically by GitHub Pages)         |

## Local preview

Any static server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

(Opening `index.html` directly from disk also works.)

## Deployment (GitHub Pages)

1. Push to `main`.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Done — the site is served at `https://prajwal-hegde-work.github.io/Personal-Site/`.

`.nojekyll` is included, so Pages serves files as-is without Jekyll processing.

## Content updates

- **Resume:** drop the latest PDF into `assets/Prajwal_Hegde_Resume.pdf` (keep the filename — three pages link to it).
- **Experience/education changes:** update `experience.html`; the home-page summary, highlights and competency cards live in `index.html`.
- **Gallery:** photos live in `assets/gallery/` as `name.jpg` (full size, max 1600px) and `name-thumb.jpg` (max 640px). Add a `<li>` to the gallery list in `index.html` with the alt text and caption. Strip EXIF/GPS metadata before committing photos.
- **Share banner:** `assets/og-banner.png` is the 1200×630 social preview used by Open Graph and Twitter cards. Regenerate it if the headline or dates change.

## Design system

"**Clean Corporate**" — white space, a single sans-serif (Inter) at a 17px base size, and a burgundy accent. All design tokens live as CSS custom properties at the top of `styles.css`.

### Theming

- Light/dark via `[data-theme]` on `<html>`, with a no-flash inline script in every page's `<head>` (runs before first paint).
- Priority: saved choice (`localStorage.theme`) → OS preference (`prefers-color-scheme`) → light.
- The browser UI colour (`meta[name=theme-color]`) is kept in sync with the active theme.

### Colours

- Light: white background, `#1A1A1F` text, `#4B4F58` secondary text, burgundy `#7A1F2B` accent.
- Dark: `#121214` background, `#F1EFEC` text, soft rose `#E8949F` accent.
- All text/accent pairs meet WCAG AA contrast in both themes.

## Accessibility notes

- Skip link to `#main-content`; visible focus styles on `:focus-visible` only.
- Content revealed on scroll is hidden **only** when JS is running (`html.js` gate) — nothing disappears if JavaScript fails.
- Mobile menu: `visibility: hidden` when closed (keeps links out of the tab order), Escape/outside-click to close, focus moved in on open and returned to the hamburger on close, Tab trapped within the menu while open.
- `prefers-reduced-motion` disables reveal transitions, hover motion and smooth scrolling.
- Gallery: each thumbnail is a normal link to the full image; with JS it opens in a native `<dialog>` lightbox (arrow keys, Escape, focus returned to the thumbnail).
- CVAA-checked contrast for text, buttons, tags and labels in both themes.
