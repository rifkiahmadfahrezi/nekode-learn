---
title: Event Loop
category: browser
order: 1
summary: How single-threaded JavaScript waits for timers, clicks and the network without freezing the page.
---

## The code starts running

JavaScript has **one call stack**. Each function goes onto the stack, runs, and leaves, one at a time.

```js
console.log('A')
setTimeout(cb, 0)
Promise.resolve().then(p)
console.log('D')
```

`cb` logs `C` and `p` logs `P`. The first line, `console.log('A')`, runs right away.

## setTimeout goes to the browser

`setTimeout` is not part of the JavaScript language. The **browser (Web APIs)** provides it. The stack hands the timer to the browser and moves to the next line without waiting.

> A delay of `0` means "as soon as the stack is empty", not "right now".

## The promise joins the microtask queue

The promise is already resolved, so `.then(p)` goes straight into the **microtask queue**. `p` does not run yet because the stack is still busy.

## The timer fires, its callback waits

The 0 ms timer finishes, so the browser moves `cb` into the **task queue**. Meanwhile the stack runs `console.log('D')`.

## Empty stack: microtasks first

When the stack is empty, the event loop **drains every microtask first**. So `p()` runs before `cb()`, even though the timer was scheduled earlier.

> Microtasks that keep queuing new microtasks can lock the page: tasks and rendering never get a turn.

## Then one task

Once the microtask queue is empty, the browser may render, then the event loop takes **one task**: `cb()`.

## The final order

Console output: **A, D, P, C**. The pattern is always: synchronous code, then every microtask, then one task, then repeat.

| Kind | Examples |
|---|---|
| Microtask | `Promise.then`, `await`, `queueMicrotask` |
| Task | `setTimeout`, click events, `postMessage` |
