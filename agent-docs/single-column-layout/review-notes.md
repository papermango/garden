# Review notes

## 2026-12-30

The local preview is running on port 8080. The reading pages use a centered 80ch column, and the shared navbar contains Explore, Search, Graph and the theme control. Reader mode is disabled.

TypeScript and focused formatting checks passed. The existing 171 tests passed, as did the new graph component test. Browser checks covered home, short and long notes, folders and tags, Explorer navigation and dismissal, graph rendering, search opening and table of contents expansion. At a 390px mobile viewport, the navigation wraps beneath the site name, and the Explorer panel fits the screen. The desktop panel aligns to the right edge of its trigger to avoid clipping.

Awaiting feedback on the preview before deployment.

The site owner approved the local preview and authorized deployment to `main`. GitHub Actions builds and publishes the site to GitHub Pages on pushes to that branch.
