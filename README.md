# Personal-Site

Personal resume and CV website for **Prajwal Hegde** — CA Intermediate (both groups, first attempt) and Article Trainee (Statutory Audit) at Forvis Mazars (S N Dhawan & Co LLP), Bengaluru. Currently targeting a 12-month CA Industrial Training in FP&A / Business Finance from January 2027.

Built with plain HTML, CSS, and JavaScript — no frameworks, no build step. Hosted on GitHub Pages.

## Pages

| File               | Purpose                                                        |
| ------------------ | -------------------------------------------------------------- |
| `index.html`       | Home — hero, about, impact highlights, core competencies       |
| `experience.html`  | Professional experience, education, certifications & awards    |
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
- **Share banner:** `assets/og-banner.png` is the 1200×630 social preview used by Open Graph and Twitter cards. Regenerate it if the headline or dates change.

## Design system

"**Ledger meets Terminal**" — spreadsheet grid textures, monospace labels (`// section-name`), teal accents, Inter for body copy and JetBrains Mono for the terminal-flavoured elements. All design tokens live as CSS custom properties at the top of `styles.css`.

### Theming

- Light/dark via `[data-theme]` on `<html>`, with a no-flash inline script in every page's `<head>` (runs before first paint).
- Priority: saved choice (`localStorage.theme`) → OS preference (`prefers-color-scheme`) → light.
- The browser UI colour (`meta[name=theme-color]`) is kept in sync with the active theme.

### Accent colours

- `--accent` — AA-compliant teal used for all accent **text** and filled buttons/bands (≥ 4.5:1 contrast in both themes).
- `--accent-bright` — brighter teal for **decorative** accents only (bars, rings, avatar fill, underlines), where 3:1 non-text contrast applies.

## Accessibility notes

- Skip link to `#main-content`; visible focus styles on `:focus-visible` only.
- Content revealed on scroll is hidden **only** when JS is running (`html.js` gate) — nothing disappears if JavaScript fails.
- Mobile menu: `visibility: hidden` when closed (keeps links out of the tab order), Escape/outside-click to close, focus moved in on open and returned to the hamburger on close, Tab trapped within the menu while open.
- `prefers-reduced-motion` disables the hero animations, reveal transitions, pulsing dot, and smooth scrolling.
- CVAA-checked contrast for text, buttons, tags and labels in both themes.
