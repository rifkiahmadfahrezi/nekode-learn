---
name: learn-content
description: House style and workflow for writing or editing nekode/learn terms (formerly Rupa Frontend) (content/<slug>/scene.json, id.md, en.md) so every term reads, looks and animates the same way. Use this whenever the user wants to add a new frontend term or concept to nekode/learn or Rupa (e.g. "bikin istilah baru tentang lazy loading", "tambah konten CSP", "explain reflow vs repaint on learn.nekode.id"), edit or translate an existing term, fix a diagram scene, rework step text, or asks to make content consistent, even if they don't mention scene.json or the skill by name.
---

# nekode/learn content

nekode/learn (learn.nekode.id) teaches one frontend term at a time. Each term has an isometric diagram that changes step by step, and a panel of text that explains each step. A term only works when three things move together: the **scene** (what lights up and moves), the **step heading** (what happens, in a few words) and the **step body** (why it matters). When one of the three drifts, readers notice. This skill keeps them in sync and keeps every term in the same voice.

## Rules

All rules (frontmatter, language, kinds, layout, steps, worked example) live in **`docs/content-guide.md`** at the repo root, the same guide human contributors follow. Read it in full before writing; do not work from memory of it.

## Workflow

1. **Read two existing terms** in `content/` (one with a similar shape to yours) to tune your ear. Do not skip this. The house style lives in them.
2. **Plan the story** as a list of 4–7 beats before you write any JSON. Each beat is one thing that *happens*, which the diagram can show. If a beat is only explanation with nothing changing on screen, merge it into a neighbour or make it the closing step.
3. **Lay out the nodes** (Layout in the guide), then write `steps` in `scene.json`, beat by beat.
4. **Write `id.md`**, then **`en.md`** as a faithful translation, with the same headings in meaning and the same order.
5. **Run the checker** from the repo root and fix every error and every warning, unless you can say why a warning is wrong for this case:
   ```sh
   npm run check -- <slug>
   ```
6. `npm run build` must pass. If you can, open the term in the dev server and press → through every step.

## Before you finish

- `npm run check` reports 0 errors and you have addressed every warning.
- The step counts match across all three files, and each heading matches what lights up in that step.
- `id.md` and `en.md` say the same thing.
- `npm run build` passes.
- Tell the user the slug, the step count and the sidebar position (`order`), plus any warning you deliberately left.
