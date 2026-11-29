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

The layout uses 768px for compact sections and the two-column hero, and 1024px
for desktop navigation. The stylesheets use literal breakpoint values because
CSS custom properties are unavailable in media features.
