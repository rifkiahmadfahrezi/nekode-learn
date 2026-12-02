---
title: Debounce & Throttle
category: perf
order: 6
summary: Two ways to limit how often a function runs when events arrive in bursts.
---

## Events arrive very fast

A user types "react hooks" into a search box. Every letter fires an `input` event, maybe ten times a second. `scroll` and `resize` fire even more often.

## No limit: every event is a request

If each event calls the API, the server gets 10 requests when only the last one matters. Old responses can also arrive late and overwrite newer ones.

## Debounce waits for quiet

**Debounce** delays the call until events stop for a set time. Every new keystroke resets the countdown.

```js
function debounce(fn, ms) {
  let id
  return (...args) => {
    clearTimeout(id)
    id = setTimeout(() => fn(...args), ms)
  }
}
```

## The result: one request

After the user stops typing for 300 ms, the function runs once with the latest value.

## Throttle keeps a steady beat

**Throttle** runs the function at most once per interval while events keep coming. You get several evenly spaced calls, not one at the end.

## Which one to use

| Use | When you need |
|---|---|
| Debounce | only the final result: search, form validation, autosave |
| Throttle | regular updates during an action: scroll position, drag, infinite scroll |

> For animation that follows scroll, `requestAnimationFrame` is often a better fit than a throttle with a ms value.
