[SakethOgi](https://sakethogirala.github.io/)
## Portfolio content and design tokens

Edit `src/data/profile.js` for the bio, profile imagery, resume, and contact
links. Edit `src/data/projects.js` and `src/data/experience.js` for the
ordered project and experience entries. Keep entry IDs stable when changing
titles or copy. `src/data/focus.js` holds the focus statement and skill groups.

`src/tokens.css` defines the custom styles shared across the site.

| Token family | Where to use it |
| --- | --- |
| `--font-*` | Body type, display headings, and controls |
| `--color-*` | Text and borders |
| `--surface-*`, `--shadow-*` | Paper, overlays, and action states |
| `--space-1` through `--space-7` | Insets and gaps from 8px through 24px |
| `--radius-*` | Panels, hero, and actions |
| `--duration-*`, `--ease-*` | Control transitions and the existing hero animation |

The layout uses 768px for compact sections and 1024px for desktop content
and legacy sidebar spacing. CSS media queries in `src/style.css` use literal
values because CSS custom properties are unavailable in media features.
The interactive sidebar in `src/App.js` uses a 768px cutoff.

## Production deployment

Open a pull request against `main` and wait for the **Portfolio build** check.
It installs the locked dependencies, runs the test command, and compiles the
production site. Once Pages uses GitHub Actions as its source, merges into
`main` publish the build automatically. The **Portfolio** workflow can also be
run manually from `main`.

For the production cutover, select **GitHub Actions** under **Settings → Pages →
Build and deployment** and run **Portfolio** from `main`. Verify the deployment
and live asset URLs before removing the legacy `master` deployment permission.
To revert a release, merge a revert pull request into `main`.
