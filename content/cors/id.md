---
title: CORS
category: network
order: 5
summary: Aturan browser yang menentukan kapan halaman dari satu origin boleh membaca respons dari origin lain.
---

## Halaman meminta data ke domain lain

Kode di `app.com` memanggil `fetch('https://api.other.com/data')`. Permintaan ini tidak langsung dikirim: browser memeriksanya dulu.

## Browser melihat origin yang berbeda

**Origin** = skema + host + port. `https://app.com` dan `https://api.other.com` berbeda origin, jadi berlaku **same-origin policy**: halaman tidak boleh membaca respons dari origin lain kecuali server mengizinkan.

> CORS (*Cross-Origin Resource Sharing*) adalah cara server memberi izin itu.

## Preflight: bertanya dulu

Untuk permintaan yang "tidak sederhana", misalnya memakai header `Authorization`, `Content-Type: application/json`, atau method `PUT`, browser mengirim permintaan `OPTIONS` terlebih dahulu. Ini disebut **preflight**.

## Server menjawab dengan header

Server membalas dengan header seperti:

```http
Access-Control-Allow-Origin: https://app.com
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Headers: Content-Type
```

## Izin ada, permintaan asli dikirim

Browser mengirim permintaan sebenarnya, lalu memberikan respons ke JavaScript di `app.com`.

## Tanpa header: browser memblokir

Kalau header tidak ada, browser **menyembunyikan respons** dan menulis error di console. Perhatikan: server tetap menerima dan memproses permintaannya.

> CORS melindungi pengguna di browser, bukan melindungi server. Perbaiki di server dengan header yang benar, bukan dengan mematikan pengecekan di client.
