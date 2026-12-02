# nekode/learn

Frontend terms explained with step-by-step animated diagrams, in Indonesian and English.

Each term is a short story told on an isometric diagram: press → and watch a request travel, a queue fill up, or a tree get diffed, while the panel explains what just happened. Live at **[learn.nekode.id](https://learn.nekode.id)**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png" />
  <img alt="The Event Loop term at step 3: the call stack sends a promise callback into the microtask queue" src="docs/screenshot-light.png" />
</picture>

## Features

- **Animated isometric diagrams.** Every actor has its own shape (hexagon for engines and servers, cylinder for data, stacked plates for queues), and each step lights up only what matters.
- **Indonesian first, English too.** Switch with the ID/EN toggle; the choice is remembered.
- **Keyboard friendly.** <kbd>←</kbd> <kbd>→</kbd> to step, <kbd>Space</kbd> to play, <kbd>F</kbd> for fullscreen, <kbd>/</kbd> or <kbd>Ctrl</kbd>+<kbd>K</kbd> to search.
- **Light and dark mode**, following your system until you pick one.
- **Respects reduced motion.** Movement is replaced by fades when your OS asks for less motion.
- **Content is just files.** A term is one folder with a JSON scene and two Markdown files. No CMS, no database.

## Terms

| # | Term | Category |
|---|---|---|
| 1 | Event Loop | How the browser works |
| 2 | Critical Rendering Path | How the browser works |
| 3 | Virtual DOM | Rendering |
| 4 | Hydration | Rendering |
| 5 | CORS | Network |
| 6 | Debounce & Throttle | Performance |
| 7 | List Virtualization | Performance |

Missing a term you'd like to see? [Request it](../../issues/new?template=new_term.yml), or write it yourself (see below).

## Quick start

Requires Node.js 20.19 or newer.

```sh
git clone https://github.com/rifkiahmadfahrezi/nekode-learn.git
cd nekode-learn
npm install
npm run dev      # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload. Content edits show up instantly. |
| `npm run check` | Lints every term against the [content guide](docs/content-guide.md). `npm run check -- cors` checks one. |
| `npm run build` | Static production build into `dist/`. |
| `npm run preview` | Serves `dist/` locally to test the production build. |

## How it works

```
content/<slug>/          one folder per term
  scene.json             diagram: nodes, edges, and what changes at each step
  id.md, en.md           text: frontmatter + one "## Heading" section per step
src/
  content.js             loads content/ at build time, UI strings (ID/EN)
  App.svelte             layout, navigation, search, keyboard, theme, fullscreen
  Diagram.svelte         isometric shapes, arrows, moving packets, tags
  style.css              design tokens (light/dark) and all styles
scripts/check-content.mjs  content linter used by `npm run check`
docs/content-guide.md      house style for writing terms
```

Built with [Svelte 5](https://svelte.dev) and [Vite](https://vite.dev). Markdown is parsed with [marked](https://marked.js.org). The whole site is static, so `dist/` can be hosted anywhere.

## Contributing

New terms, translations, fixes to explanations, and UI improvements are all welcome. Start with **[CONTRIBUTING.md](CONTRIBUTING.md)**. Writing a term takes about an hour, and you don't need to touch any code.

Using an AI coding agent? The repo ships a `learn-content` skill in `.claude/skills/` that follows the same guide.

## License

[MIT](LICENSE) © nekode/learn contributors
