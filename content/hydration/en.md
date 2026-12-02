---
title: Hydration
category: render
order: 4
summary: Bringing server-rendered HTML to life with JavaScript so buttons and forms actually work.
---

## The server renders HTML

With **SSR** (server-side rendering), the server runs your components and sends finished HTML, text and buttons included.

## The page shows up right away

The browser can display that HTML without waiting for JavaScript. Users see content sooner than with a client-rendered page.

## But it can't be clicked yet

The HTML is only a static picture. The `+1` button is visible, but no event listener is behind it. Clicking at this stage does nothing.

> This gap between "visible" and "usable" is what metrics like **INP** and TTI expose.

## The JavaScript bundle downloads

The browser downloads and runs the same component code. The bigger the bundle, the longer the page stays "dead".

## Hydrate attaches interaction

The framework walks the existing DOM, matches it to the client render, and **attaches event listeners**. The DOM is not rebuilt, only brought to life. Now clicks work.

## When the results don't match

If the client render differs from the server HTML, say because it reads the current time or `Math.random()`, you get a **hydration mismatch**.

The fix: make the first render use the same data, and move browser-only values into `useEffect` or similar. Techniques like *islands* and *partial hydration* cut the cost by hydrating only the interactive parts.
