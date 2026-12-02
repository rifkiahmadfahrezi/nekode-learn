---
title: SSR
category: render
order: 9
summary: Rendering pages on the server for every request, so the browser receives HTML that already holds the content.
---

## The browser requests a page

The user opens `/posts/1`. The browser sends a `GET` request to the server, just like any regular website.

## The server fetches the data

With **SSR** (*Server-Side Rendering*), data is fetched on the server, not in the browser. The server calls a nearby database or internal API, which is usually faster than a `fetch` from the user's phone.

## Components render on the server

The server runs the same components the client uses, with their data. The framework calls a function like `renderToString()` to turn them into HTML text.

## Finished HTML is sent

The response that reaches the browser already holds the content: headings, text and buttons. Search engines can read it too, without running JavaScript.

## Content shows up right away

The browser displays the HTML as soon as it arrives, without waiting for a bundle or an extra `fetch`. Users see content sooner than with CSR.

> This is SSR's main advantage: faster **FCP** and LCP, and easier SEO.

## But it isn't interactive yet

The HTML is only a static view. For buttons and forms to work, the browser still has to download JavaScript and run **hydration**. That part is covered in the Hydration term.

## Every request renders again

When the user opens `/posts/2`, the server repeats everything: fetch data, render, send HTML. The server works harder, and **TTFB** goes up when the data is slow.

> If content rarely changes, render it once at build time (SSG), or cache the SSR output on a CDN.
