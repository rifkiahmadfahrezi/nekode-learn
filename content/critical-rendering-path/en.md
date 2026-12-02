---
title: Critical Rendering Path
category: browser
order: 2
summary: The trip from HTML and CSS text to pixels on screen, and which parts slow it down.
---

## HTML becomes the DOM

The browser reads HTML top to bottom and builds the **DOM**: a tree of objects, one per element.

The DOM can grow piece by piece while the HTML is still downloading.

## CSS becomes the CSSOM

Every stylesheet is turned into the **CSSOM**. Unlike the DOM, the CSSOM must be complete before use, because a rule at the end of a file can override one at the start.

> CSS is **render-blocking**: nothing is drawn until the CSS is ready.

## JavaScript can pause the parser

A plain `<script>` makes the HTML parser **stop**, download and run the script, because the script might change the DOM.

Use `defer` or `type="module"` so scripts run after the HTML is parsed.

## DOM + CSSOM = render tree

The browser combines both into the **render tree**, which holds only what is actually visible. Elements with `display: none` are left out.

## Layout works out positions

The **layout** step (also called *reflow*) computes the size and position of every box from the viewport width.

## Paint, then composite

**Paint** fills in pixels: text, colours, borders, shadows. **Composite** stacks those layers on the GPU into the final image.

## When something changes

Changing `width` or `top` forces the browser to start again from **layout**. Changing `transform` or `opacity` can often stay in **composite**, so the animation is much smoother.

> For animation, reach for `transform` and `opacity`.
