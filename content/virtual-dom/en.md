---
title: Virtual DOM
category: render
order: 3
summary: A lightweight in-memory copy of the UI, used to find the smallest change before touching the real DOM.
---

## State changes

A user clicks a button and `count` goes from `0` to `1`. In libraries like React, a state change is the trigger to redraw.

## Render builds a new tree

The component runs again and returns a new **virtual DOM**: plain JavaScript objects that describe the view, like `{ type: 'p', children: '1' }`.

Creating these objects is cheap. Touching the real DOM is much more expensive.

## The old tree is still kept

The library keeps the virtual DOM from the previous render. Now there are two versions: before and after.

## Diff compares the two

**Diffing** (also called *reconciliation*) walks both trees and records what differs. Here only one text node changed.

> In lists, give every item a stable `key` so the diff knows which items moved instead of treating them all as new.

## Patch only what changed

Only that change is applied to the real DOM: one `textContent`. Other elements are left alone, so input focus and scroll position stay intact.

## The new tree becomes the baseline

The new virtual DOM is now the "old" one for the next render.

A virtual DOM is not the only way. Svelte and Solid skip this step and compile code that updates the DOM directly.
