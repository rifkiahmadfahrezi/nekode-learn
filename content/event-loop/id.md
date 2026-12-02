---
title: Event Loop
category: browser
order: 1
summary: Cara JavaScript yang hanya punya satu thread tetap bisa menunggu timer, klik, dan jaringan tanpa membuat halaman membeku.
---

## Kode mulai jalan

JavaScript punya **satu call stack**. Setiap fungsi masuk ke stack, dijalankan, lalu keluar, satu per satu.

```js
console.log('A')
setTimeout(cb, 0)
Promise.resolve().then(p)
console.log('D')
```

`cb` mencetak `C`, `p` mencetak `P`. Baris pertama, `console.log('A')`, langsung dijalankan.

## setTimeout dititipkan ke browser

`setTimeout` bukan bagian dari bahasa JavaScript. Ia disediakan **browser (Web APIs)**. Stack menitipkan timer ke browser, lalu lanjut ke baris berikutnya tanpa menunggu.

> Delay `0` artinya "secepatnya setelah stack kosong", bukan "sekarang juga".

## Promise masuk antrian microtask

Promise di contoh sudah selesai, jadi `.then(p)` langsung didaftarkan ke **antrian microtask**. Fungsi `p` belum dijalankan karena stack masih sibuk.

## Timer selesai, callback mengantre

Timer 0 ms selesai, jadi browser memindahkan `cb` ke **antrian task**. Sementara itu stack menjalankan `console.log('D')`.

## Stack kosong: microtask duluan

Saat stack kosong, event loop **menghabiskan semua microtask dulu**. Jadi `p()` jalan sebelum `cb()`, walau timer didaftarkan lebih awal.

> Microtask yang terus menambah microtask baru bisa membuat halaman macet: task dan render tidak pernah dapat giliran.

## Baru giliran task

Setelah antrian microtask kosong, browser boleh render, lalu event loop mengambil **satu task**: `cb()`.

## Urutan akhirnya

Output di console: **A, D, P, C**. Polanya selalu: kode sinkron, lalu semua microtask, lalu satu task, lalu ulangi.

| Jenis | Contoh |
|---|---|
| Microtask | `Promise.then`, `await`, `queueMicrotask` |
| Task | `setTimeout`, event klik, pesan `postMessage` |
