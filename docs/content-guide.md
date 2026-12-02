# Content guide

The house style for nekode/learn terms: how they read, how the diagram is laid out, and how it animates. It applies to every term, whether written by a person or by an AI agent (the `learn-content` skill in `.claude/skills/` points here).

nekode/learn (learn.nekode.id) teaches one frontend term at a time. Each term has an isometric diagram that changes step by step, and a panel of text that explains each step. A term only works when three things move together: the **scene** (what lights up and moves), the **step heading** (what happens, in a few words) and the **step body** (why it matters). When one of the three drifts, readers notice. This guide keeps them in sync and keeps every term in the same voice.

## Files

```
content/<slug>/
  scene.json   nodes, edges, steps (the diagram)
  id.md        Indonesian text  ← write this first; it is the primary audience
  en.md        English text, same structure
```

`<slug>` is kebab-case English (`event-loop`, `critical-rendering-path`). The step count in `scene.json`, `id.md` and `en.md` must be equal: step N of the scene is the Nth `## ` section of each file.

## Checking your work

```sh
npm run check            # every term
npm run check -- <slug>  # one term
```

Errors break the page and block a merge. Warnings break the house style: fix them, or explain in your pull request why a warning is wrong for your case.

## Frontmatter

```yaml
---
title: CORS
category: network        # browser | render | network | perf
order: 5                 # reading order; it is also the number shown in the sidebar
summary: Aturan browser yang menentukan kapan halaman dari satu origin boleh membaca respons dari origin lain.
---
```

- `title`: the term itself, as developers write it. Do not translate established terms (`Event Loop`, `Hydration`, `Virtual DOM`). Translate only when Indonesian developers actually say it that way.
- `category` and `order` are identical in both files. `order` is unique across all terms: append new terms at the end (highest order + 1) unless the user asks for a position, and if you insert, renumber the others.
- `summary`: one sentence, under 140 characters, that **defines** the term. ID starts with a noun phrase ("Aturan browser yang…", "Proses menghidupkan…", "Salinan ringan dari…"). EN mirrors it ("The browser rule that…"). It is not a teaser, and it has no "Pelajari…" or "In this lesson…".

## Language (tata bahasa)

The voice is a senior frontend dev explaining at a whiteboard: plain, concrete, short. Not a textbook, and not marketing.

**Indonesian (`id.md`)**
- Standard but relaxed Indonesian. Sentences are short and active: "Browser mengirim permintaan `OPTIONS` terlebih dahulu."
- Address the reader as **kamu**, and rarely. Never use *Anda* or *kalian*. Most sentences have the browser, server or code as the subject, not the reader.
- Keep technical terms in English when that is what developers say: *event listener, bundle, preflight, render, request header, callback*. Do not italicise them. Italics are only for spelling out an acronym: "CORS (*Cross-Origin Resource Sharing*)".
- Use Indonesian for everyday words: *permintaan* (request), *respons*, *halaman*, *pengguna*, *antrian*, *unduh*.
- No filler such as "Nah,", "Jadi,", "Perlu diketahui bahwa", "Seperti yang kita tahu". No exclamation marks.

**English (`en.md`)**
- The same content, sentence for sentence where natural, but idiomatic English, not a word-for-word copy. Use contractions sparingly. Address the reader as "you" sparingly.

**Step headings (`## …`)**
- A sentence-case phrase that says what *happens* in this step, from the diagram's point of view, in 44 characters or fewer, with no full stop and no number (the timeline already numbers the steps).
- Good: "Browser melihat origin yang berbeda", "Preflight: bertanya dulu", "Tanpa header: browser memblokir".
- Bad: "Langkah 3", "Apa itu preflight?", "Penjelasan tentang header CORS."
- The `Label: detail` form is fine for a named phase.
- The heading of the *next* step is shown on the Next button ("Lanjut: Preflight: bertanya dulu"), so headings must make sense out of context.

**Step body**
- 1–3 short paragraphs, roughly 25–70 words in total. The panel is narrow (340px), so short paragraphs scan better.
- **Bold** a concept the first time it is introduced, and only then.
- Use `inline code` for anything typed in code: function names, headers, values, URLs.
- Use a fenced code block (with a language: `js`, `http`, `html`, `css`) only when the reader needs to see real code. Keep it under 8 lines.
- Use at most **one** `>` callout per step, for a takeaway, a common misconception, or a metric name. Most steps have none, and a term usually has 1–2 in total. The final step often ends with one.
- The text explains what the diagram shows in this step. If the text mentions something the diagram does not show, either show it (add a tag or a flow) or cut it.

## Diagram (`scene.json`)

```json
{
  "nodes": [{ "id": "browser", "x": 400, "y": 120, "kind": "browser", "label": "Browser" }],
  "edges": [["page", "browser"]],
  "steps": [{ "on": ["page", "browser"], "flow": ["page>browser"], "tag": { "page": "fetch(api.other.com)" } }]
}
```

### Kinds: what each actor *is*

Each kind is drawn as its own isometric shape with its own colour, so choose by role, not by looks. Readers learn the vocabulary across terms.

| kind | shape | use for |
|---|---|---|
| `code` | plate | source the developer wrote: script, HTML/CSS file, render function, bundle |
| `core` | hexagon | the engine/mechanism doing the work: call stack, event loop, diff, hydrate, debounce |
| `browser` | plate | browser subsystems and outputs: Web APIs, layout, paint, screen, real DOM |
| `queue` | stacked plates | anything that holds items in order: task queue, microtask queue |
| `server` | hexagon | remote machines: API, origin server, CDN |
| `user` | plate | the person or their input: user, keystrokes, the calling page, app state |
| `data` | cylinder | stored or produced data structures: DOM tree, CSSOM, VDOM, console, cache |

### Layout

- The canvas is **800 × 460**. Node `x`/`y` is the centre of the shape's top face.
- Keep `x` within 80–720 (data 66–734) and `y` between 70 and roughly 400 (the checker gives the exact limit per kind).
- Neighbours need **150px** horizontally (data next to data: 122px) or **120px** vertically. Shapes are about 145px wide, and tighter spacing overlaps them.
- Leave about 40px below any node that gets a tag: tags hang under the shape.
- Flow reads **left to right, then top to bottom**: the start of the story (the user, the code) goes on the left or the top, and the end result (screen, console, response) goes on the right or the bottom.
- Use 3–7 nodes. More than 7 means the term should be split, or some actors merged.
- **Labels:** at most 2 lines (use `\n`), about 10 characters per line on plates, 13 on hexagons. Translate a label with `{ "id": "…", "en": "…" }` only when the words differ. Proper names and code (`Call Stack`, `api.other.com`) stay as plain strings.
- `edges` are the static structure (dotted lines). Add an edge for every pair that will ever have a flow, so motion always runs along a visible track.

### Steps: the animation

Each step is the diagram's state *after* that beat:

- `on`: the nodes involved in this beat. They light up and lift, and the rest dim. Include **both ends of every flow**. Keep it to 1–3 nodes so the eye knows where to look. Leaving `on` empty highlights nothing and dims nothing; use that only for an overview step.
- `flow`: `"from>to"` arrows with a moving packet. They show something **travelling**: a request, a callback, data. Use at most 3 per step. A flow means "this moves now", so do not use a flow just to point at something.
- `tag`: short labels under a node. They show **state or payload**: a value, a header, the queue contents.
  - 24 characters or fewer, written as code or a terse phrase: `"timer 0ms"`, `"[cb]"`, `"Allow-Origin: app.com"`, `"count: 0 → 1"`.
  - Tags do not persist automatically. If a value should stay visible (queue contents, for example), **repeat it in each following step** until it changes. This is how the event-loop term keeps `micro: "[p]"` on screen.
  - Show emptiness explicitly (`"[ ]"`) rather than dropping the tag when a queue drains, so the change is visible.
- One beat equals one change. If two unrelated things happen, they are two steps.
- The **last step** usually resolves the story: the final output, the rule, or the result (event-loop shows `"A  D  P  C"` on the script), often with no flow.

Animation itself (the lift, the drop-in entrance, the packet motion, reduced-motion fallbacks) is handled by `src/Diagram.svelte` and `src/style.css`. Content never adds CSS, HTML or new kinds. If a term truly needs a new kind or shape, stop and propose it to the user instead of improvising it in the content.

## Worked example (one beat, both languages)

The beat: the browser sends a preflight before the real request.

`scene.json` step:
```json
{ "on": ["browser", "api"], "flow": ["browser>api"], "tag": { "browser": "OPTIONS (preflight)" } }
```

`id.md`:
```md
## Preflight: bertanya dulu

Untuk permintaan yang "tidak sederhana", misalnya memakai header `Authorization`, `Content-Type: application/json`, atau method `PUT`, browser mengirim permintaan `OPTIONS` terlebih dahulu. Ini disebut **preflight**.
```

`en.md`:
```md
## Preflight: ask first

For "non-simple" requests, such as ones with an `Authorization` header, `Content-Type: application/json`, or a `PUT` method, the browser first sends an `OPTIONS` request. This is the **preflight**.
```

The heading names the beat, the flow shows the request travelling, the tag names what is sent, and the body explains when and why. Each part says one thing, and they agree.
