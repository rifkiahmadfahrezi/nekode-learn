---
title: List Virtualization
category: perf
order: 7
summary: Rendering only the list rows visible on screen, so a long list stays light no matter how much data it has.
---

## The data has 10,000 items

The page needs to show 10,000 transactions, log lines, or contacts. The data itself is light: an array of objects in JavaScript memory.

## Render everything: the DOM bloats

The simplest approach is `items.map()` into 10,000 `<li>` elements. The browser has to create, lay out, and keep all of them, even though the screen only fits about 12 rows.

The page opens slowly, scrolling stutters, and memory is wasted.

## The virtualizer finds the visible rows

A **virtualizer** reads the scroll position and the viewport height. With 40px rows and a 480px viewport, only rows 0 to 11 are visible.

```js
const first = Math.floor(scrollTop / rowHeight)
const last = first + Math.ceil(viewportHeight / rowHeight) - 1
```

## Only that window is rendered

Only the rows in that range are taken from the data and rendered to the DOM, plus a few spare rows above and below (**overscan**) so the edges don't flash empty during fast scrolling. That's about 17 `<li>`, not 10,000.

## Scroll: the window moves along

When the user scrolls to `scrollTop: 4000`, the virtualizer recalculates: rows 100 to 111 are now visible. Rows that leave the screen are removed and new ones come in. The DOM still holds about 17 `<li>`.

## A spacer keeps the scrollbar honest

So the scrollbar still feels like a full list, the container gets the total height: `10,000 × 40px = 400000px`. Rendered rows are positioned with `transform: translateY()` based on their index.

## The node count stays small

However long the data gets, the DOM only holds the visible rows. Render time and memory stay small.

> There is a cost: the browser's Ctrl+F can't find rows that aren't rendered, and rows with varying heights must be measured first. Use a library such as TanStack Virtual or react-window rather than writing your own.
