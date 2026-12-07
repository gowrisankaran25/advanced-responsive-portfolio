# Advanced Responsive Portfolio

Four-page semantic portfolio enhanced with CSS Grid, Flexbox, mobile-first media queries, CSS custom properties, and a persistent light/dark theme.

## Run
Open `index.html` in a browser or use VS Code Live Server.

## Responsive architecture
- Mobile-first layout with breakpoints at 520px, 640px, and 960px.
- CSS Grid for project cards and split content sections.
- Flexbox for navigation, action groups, tags, and card internals.
- Fluid typography with `clamp()`, responsive sizing with `min()` and `max()`.
- Gradients, `aspect-ratio`, `backdrop-filter`, and theme tokens.
- Theme preference saved in `localStorage`, with system preference as the default.
- Reduced-motion support, skip link, visible focus, and labelled form controls.

The contact form validates in the browser but needs a backend or form provider to deliver messages. Run Lighthouse on all deployed pages and test keyboard navigation, zoom, contrast, and small screens. A perfect score cannot be guaranteed without auditing the final deployment.

## Deployment
GitHub Actions deploys the site to GitHub Pages whenever changes are pushed to `main`. The deployment workflow is in `.github/workflows/pages.yml`.

Site URL: https://gowrisankaran25.github.io/advanced-responsive-portfolio/
