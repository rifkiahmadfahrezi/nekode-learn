---
title: CSR
category: render
order: 8
summary: Cara merender halaman di browser: server hanya mengirim HTML kosong, lalu JavaScript membangun seluruh tampilan.
---

## Server mengirim HTML kosong

Dengan **CSR** (*Client-Side Rendering*), server tidak merender konten. Ia mengirim file HTML yang hampir kosong, biasanya hanya berisi `<div id="root"></div>` dan tag `<script>`.

## Layar masih kosong

Browser menampilkan HTML itu, tapi tidak ada yang bisa dilihat. Pengguna menatap halaman putih sampai JavaScript selesai bekerja.

## Bundle JavaScript diunduh

Browser mengunduh **bundle** yang berisi seluruh kode aplikasi: framework, komponen, dan router. Semakin besar bundle, semakin lama layar kosong, terutama di jaringan dan HP yang lambat.

## JavaScript mulai merender

Setelah bundle dijalankan, framework memanggil `createRoot()` atau sejenisnya dan membuat DOM pertama. Biasanya yang muncul baru kerangka halaman atau indikator loading, karena datanya belum ada.

## Data diambil dari API

Komponen memanggil `fetch('/api/posts')`. API membalas dengan JSON, bukan HTML. Ini satu perjalanan jaringan lagi setelah HTML dan bundle.

## Konten akhirnya tampil

Framework merender ulang dengan data dari API, dan konten muncul di layar. Karena semua dibangun oleh JavaScript, halaman langsung interaktif tanpa perlu hydration.

> Pengguna baru melihat konten setelah tiga perjalanan: HTML, bundle, lalu data. Ini yang membuat **FCP** dan LCP di CSR cenderung lambat.

## Navigasi berikutnya terasa cepat

Saat pengguna pindah ke `/posts/2`, browser tidak memuat halaman baru. Router di client hanya mengambil JSON yang dibutuhkan dan merender ulang bagian yang berubah.

> CSR cocok untuk aplikasi di balik login, seperti dashboard. Untuk halaman yang perlu cepat tampil dan mudah dibaca mesin pencari, pertimbangkan SSR.
