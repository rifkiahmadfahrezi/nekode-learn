---
title: CORS
category: network
order: 5
summary: The browser rule that decides when a page from one origin may read a response from another.
---

## The page asks another domain for data

Code on `app.com` calls `fetch('https://api.other.com/data')`. The request is not sent straight away: the browser checks it first.

## The browser sees a different origin

**Origin** = scheme + host + port. `https://app.com` and `https://api.other.com` are different origins, so the **same-origin policy** applies: the page may not read the other origin's response unless the server allows it.

> CORS (*Cross-Origin Resource Sharing*) is how a server grants that permission.

## Preflight: ask first

For "non-simple" requests, such as ones with an `Authorization` header, `Content-Type: application/json`, or a `PUT` method, the browser first sends an `OPTIONS` request. This is the **preflight**.

## The server answers with headers

The server replies with headers like:

```http
Access-Control-Allow-Origin: https://app.com
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Headers: Content-Type
```

## Allowed: the real request goes out

The browser sends the actual request, then hands the response to the JavaScript on `app.com`.

## No header: the browser blocks it

Without the header, the browser **hides the response** and logs an error in the console. Note that the server still received and processed the request.

> CORS protects users in the browser, not your server. Fix it on the server with the right headers, not by disabling checks on the client.
