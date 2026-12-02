---
title: List Virtualization
category: perf
order: 7
summary: Teknik merender hanya baris list yang terlihat di layar, sehingga list panjang tetap ringan berapa pun jumlah datanya.
---

## Data berisi 10.000 item

Halaman perlu menampilkan 10.000 transaksi, log, atau kontak. Datanya sendiri ringan: array objek di memori JavaScript.

## Render semua: DOM membengkak

Cara paling sederhana adalah `items.map()` menjadi 10.000 elemen `<li>`. Browser harus membuat, menghitung layout, dan menyimpan semuanya, padahal layar hanya muat sekitar 12 baris.

Hasilnya halaman lambat dibuka, scroll tersendat, dan memori boros.

## Virtualizer menghitung baris terlihat

**Virtualizer** membaca posisi scroll dan tinggi viewport. Dengan tinggi baris 40px dan viewport 480px, yang terlihat hanya baris 0 sampai 11.

```js
const first = Math.floor(scrollTop / rowHeight)
const last = first + Math.ceil(viewportHeight / rowHeight) - 1
```

## Hanya jendela itu yang dirender

Hanya baris dalam rentang itu yang diambil dari data dan dirender ke DOM, ditambah beberapa baris cadangan di atas dan bawah (**overscan**) supaya tepi list tidak kosong saat scroll cepat. Totalnya sekitar 17 `<li>`, bukan 10.000.

## Scroll: jendela ikut bergeser

Saat pengguna scroll ke `scrollTop: 4000`, virtualizer menghitung ulang: sekarang yang terlihat baris 100 sampai 111. Baris yang keluar layar dibuang, baris baru masuk. Jumlah `<li>` di DOM tetap sekitar 17.

## Spacer menjaga tinggi scrollbar

Supaya scrollbar tetap terasa seperti list penuh, container diberi tinggi total `10.000 × 40px = 400000px`. Baris yang dirender diposisikan dengan `transform: translateY()` sesuai indeksnya.

## Jumlah node tetap kecil

Berapa pun panjang datanya, DOM hanya berisi baris yang terlihat. Waktu render dan memori tetap kecil.

> Ada harganya: Ctrl+F browser tidak menemukan baris yang belum dirender, dan baris dengan tinggi berbeda-beda perlu diukur dulu. Pakai library seperti TanStack Virtual atau react-window daripada menulis sendiri.
