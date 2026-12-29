# DGS Games — Manual website project

This version of the DGS Games website does not use Pages CMS. Game pages are standalone HTML files maintained directly in the repository.

## Project structure

- `index.html` — studio homepage and manually maintained project cards.
- `games-pages/<game-slug>.html` — one standalone page for each game.
- `games-pages/game-page-template.html` — copy this file when creating a new game page.
- `assets/css/styles.css` — shared website styling.
- `assets/js/app.js` — homepage interactions and existing studio content.
- `assets/uploads/` — game covers and other uploaded artwork.
- `.github/workflows/deploy.yml` — automatic GitHub Pages deployment.

## Add a new game

1. Copy `games-pages/game-page-template.html`.
2. Create a folder such as `games-pages/my-new-game.html` and save the copy as `index.html`.
3. Replace all `[PLACEHOLDER]` values in the HTML.
4. Add the game's cover and other artwork to `assets/uploads/`.
5. Update the image path in the new HTML file.
6. Add a new `<article class="project-card">...</article>` inside the `projects-grid` element in the root `index.html`. Link it to `games-pages/my-new-game.html`.
7. Commit and push the changes to the `main` branch.

## Existing first project

Idle Cleanup is available at:

`/games-pages/idle-cleanup.html`

The homepage card links directly to this page. Its artwork is stored at `assets/uploads/idle-cleanup-promo.png`.

## Shared design

All game pages load `assets/css/styles.css`. Avoid creating a separate stylesheet for each game unless a project genuinely needs unique components. The game cover uses `object-fit: contain` and is centered, so the complete artwork remains visible.

## Deployment

The existing GitHub Actions workflow deploys the repository to GitHub Pages whenever changes are pushed to `main`. No CMS or build step is required.
