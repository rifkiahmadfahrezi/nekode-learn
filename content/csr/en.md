---
title: CSR
category: render
order: 8
summary: Rendering pages in the browser: the server sends empty HTML and JavaScript builds the whole view.
---

## The server sends empty HTML

With **CSR** (*Client-Side Rendering*), the server doesn't render content. It sends a nearly empty HTML file, usually just `<div id="root"></div>` and a `<script>` tag.

## The screen is still blank

The browser displays that HTML, but there is nothing to see. Users stare at a white page until JavaScript finishes its work.

## The JavaScript bundle downloads

The browser downloads a **bundle** holding the whole app: framework, components and router. The bigger the bundle, the longer the screen stays blank, especially on slow networks and phones.

## JavaScript starts rendering

Once the bundle runs, the framework calls `createRoot()` or similar and builds the first DOM. Usually only a page skeleton or a loading indicator appears, because the data isn't there yet.

## Data is fetched from the API

A component calls `fetch('/api/posts')`. The API replies with JSON, not HTML. That's one more network round trip after the HTML and the bundle.

## Content finally appears

The framework re-renders with the API data, and the content shows up on screen. Because JavaScript built everything, the page is interactive right away, with no hydration needed.

> Users only see content after three trips: HTML, bundle, then data. That's why **FCP** and LCP tend to be slow with CSR.

## Later navigation feels fast

When the user moves to `/posts/2`, the browser doesn't load a new page. The client-side router fetches only the JSON it needs and re-renders the parts that changed.

> CSR suits apps behind a login, like dashboards. For pages that must show up fast and be easy for search engines to read, consider SSR.
