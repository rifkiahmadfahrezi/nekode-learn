---
title: SSR
category: render
order: 9
summary: Cara merender halaman di server pada setiap permintaan, sehingga browser menerima HTML yang sudah berisi konten.
---

## Browser meminta halaman

Pengguna membuka `/posts/1`. Browser mengirim permintaan `GET` ke server, sama seperti website biasa.

## Server mengambil data

Dengan **SSR** (*Server-Side Rendering*), data diambil di server, bukan di browser. Server memanggil database atau API internal yang letaknya dekat, jadi biasanya lebih cepat daripada `fetch` dari HP pengguna.

## Komponen dirender di server

Server menjalankan komponen yang sama dengan yang dipakai di client, lengkap dengan datanya. Framework memanggil fungsi seperti `renderToString()` untuk mengubahnya menjadi teks HTML.

## HTML jadi dikirim

Respons yang dikirim ke browser sudah berisi konten: judul, teks, dan tombol. Mesin pencari juga bisa membaca konten ini tanpa menjalankan JavaScript.

## Konten langsung tampil

Browser menampilkan HTML begitu tiba, tanpa menunggu bundle atau `fetch` tambahan. Pengguna melihat konten lebih cepat dibanding CSR.

> Inilah keunggulan utama SSR: **FCP** dan LCP lebih cepat, dan SEO lebih mudah.

## Tapi belum interaktif

HTML hanya tampilan statis. Agar tombol dan form bisa dipakai, browser tetap harus mengunduh JavaScript lalu menjalankan **hydration**. Bagian ini dibahas di istilah Hydration.

## Setiap permintaan dirender ulang

Saat pengguna membuka `/posts/2`, server mengulang semuanya: ambil data, render, kirim HTML. Server bekerja lebih berat, dan **TTFB** naik kalau datanya lambat.

> Kalau konten jarang berubah, render sekali saat build (SSG) atau simpan hasil SSR di cache dan CDN.
