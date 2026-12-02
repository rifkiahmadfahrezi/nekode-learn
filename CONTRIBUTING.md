# Contributing to nekode/learn

Thanks for helping. nekode/learn explains frontend terms with animated diagrams, and most of the value lives in the content, so you don't need to be a Svelte developer to make a real difference. This guide covers setup, how to add or improve a term, how to change the app itself, and how to open a pull request.

## Table of contents

- [Ways to contribute](#ways-to-contribute)
- [Before you start](#before-you-start)
- [Development setup](#development-setup)
- [Adding a new term](#adding-a-new-term)
- [Improving an existing term](#improving-an-existing-term)
- [Changing the app](#changing-the-app)
- [Commit convention](#commit-convention)
- [Pull request process](#pull-request-process)

## Ways to contribute

| You want to… | Do this |
|---|---|
| Suggest a term | Open a [new term request](../../issues/new?template=new_term.yml). |
| Write a term | Follow [Adding a new term](#adding-a-new-term). |
| Fix a wrong or unclear explanation | Edit the `.md` file directly and open a PR. |
| Fix a translation | Edit `id.md` or `en.md`, and keep the other in sync. |
| Report a bug | Open a [bug report](../../issues/new?template=bug_report.yml). |
| Improve the UI | Open an issue first for anything larger than a small fix. |

## Before you start

- **Typos, wording, small bugs:** open a pull request directly.
- **A new term:** check the [open issues](../../issues?q=is%3Aissue+label%3Anew-term) first, then comment on the issue (or open one) to say you're writing it. That way two people don't write the same term.
- **UI or behaviour changes:** open an issue to discuss it first. The design is deliberate, and a short conversation saves a rejected PR.

## Development setup

You need Node.js 20.19 or newer.

```sh
git clone https://github.com/<your-username>/nekode-learn.git
cd nekode-learn
npm install
npm run dev      # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server. Edits to `content/` reload instantly. |
| `npm run check` | Lints all terms. `npm run check -- <slug>` checks one. |
| `npm run build` | Production build. Run it and `check` before opening a PR. |

## Adding a new term

A term is one folder with three files. **Read the [content guide](docs/content-guide.md) before you start.** It is short, and it is what reviewers check against.

1. **Read two existing terms** in `content/`, ideally one with a similar shape to yours (a request/response story like `cors`, or a queue story like `event-loop`).
2. **Plan 4–7 steps** as plain sentences before writing any JSON. Each step should be one thing that *happens* and that the diagram can show.
3. **Create the folder** with a kebab-case English slug:
   ```
   content/lazy-loading/
     scene.json
     id.md
     en.md
   ```
4. **Write `scene.json`**: the nodes (actors), the edges (structure), and one entry per step saying what lights up (`on`), what moves (`flow`) and what label appears (`tag`). The guide explains which `kind` to use for each actor and how far apart nodes must be.
5. **Write `id.md` first**, then `en.md`. Both start with frontmatter (`title`, `category`, `order`, `summary`), followed by one `## Heading` section per step, in the same order as `steps` in the scene. Use the next free `order` number unless the issue says otherwise.
6. **Check it:**
   ```sh
   npm run check -- lazy-loading
   ```
   Fix every error. Fix warnings too, or explain in your PR why a warning doesn't apply.
7. **Look at it.** Open `http://localhost:5173/#/lazy-loading` and step through with <kbd>→</kbd> in both languages and in dark mode. Check that the highlighted nodes match what each step's text talks about.

You don't need to write both languages. If you're only comfortable in one, write that one well and say so in the PR; a maintainer or another contributor will add the translation before merging.

## Improving an existing term

- Keep the slug, the `order` and the number of steps unless the change is the point of your PR. Links and positions depend on them.
- If you change what a step says, check that the diagram still shows it, and the other way around.
- Change `id.md` and `en.md` together. If you can only write one language, note it in the PR.

## Changing the app

The app is small: [Svelte 5](https://svelte.dev) with runes, plain CSS, and no UI library.

| File | Responsibility |
|---|---|
| `src/content.js` | Loads `content/` at build time; UI strings for ID and EN |
| `src/App.svelte` | Layout, navigation, search, keyboard shortcuts, theme, fullscreen |
| `src/Diagram.svelte` | Isometric shapes, edges, flows, tags |
| `src/style.css` | Design tokens (light and dark via `light-dark()`) and all styles |
| `scripts/check-content.mjs` | Content linter |

Ground rules:

- **No new dependencies** without discussing it in an issue first. Most things here are a few lines of Svelte or CSS.
- **Colours come from tokens** in `:root` in `style.css`. Don't hard-code hex values in components; add a token with both a light and a dark value.
- **Every user-facing string goes in `UI` in `content.js`**, in both `id` and `en`.
- **Motion must respect `prefers-reduced-motion`.** Replace movement with a fade, and don't remove the feedback.
- **Keyboard and screen reader access must keep working.** Check focus order and labels when you add controls.
- **Changing a shape in `Diagram.svelte`?** Update `SHAPE` in `scripts/check-content.mjs` too; it mirrors the shape sizes to catch overlaps.
- Test in a browser in light and dark mode, and at a phone width.

## Commit convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
content(cors): clarify why the server still receives the request
content(lazy-loading): add new term
feat: add search modal
fix(diagram): tag overlapping the node below
docs: explain order numbering in the content guide
```

Types: `content` (terms), `feat`, `fix`, `style`, `refactor`, `docs`, `chore`. Use the slug as the scope for content changes.

## Pull request process

1. Fork the repo and create a branch: `content/lazy-loading` or `fix/tag-overlap`.
2. Make your change, then run `npm run check` and `npm run build`.
3. Open a PR and fill in the template. For a new term or a visual change, include a screenshot.
4. Every PR must pass `npm run check` and `npm run build`; reviewers run both.
5. A maintainer reviews content for accuracy and house style. Expect suggestions on wording; it's how every term ends up sounding like one voice.

By contributing, you agree that your contribution is licensed under the [MIT License](LICENSE), and you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
