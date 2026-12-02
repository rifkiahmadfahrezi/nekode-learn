---
title: Critical Rendering Path
category: browser
order: 2
summary: Perjalanan dari teks HTML dan CSS sampai menjadi piksel di layar, dan bagian mana yang bisa memperlambatnya.
---

## HTML menjadi DOM

Browser membaca HTML dari atas ke bawah dan membangun **DOM**: pohon objek yang mewakili setiap elemen.

DOM bisa dibangun sedikit demi sedikit, sambil HTML masih diunduh.

## CSS menjadi CSSOM

Setiap stylesheet diubah menjadi **CSSOM**. Berbeda dari DOM, CSSOM harus lengkap dulu sebelum dipakai, karena aturan di akhir file bisa menimpa aturan di awal.

> CSS bersifat **render-blocking**: halaman tidak digambar sampai CSS-nya siap.

## JavaScript bisa menahan parser

`<script>` biasa membuat parser HTML **berhenti**, mengunduh, lalu menjalankan skrip, karena skrip bisa mengubah DOM.

Pakai `defer` atau `type="module"` agar skrip dijalankan setelah HTML selesai di-parse.

## DOM + CSSOM = Render Tree

Browser menggabungkan keduanya menjadi **render tree**, yang hanya berisi elemen yang benar-benar tampil. Elemen dengan `display: none` tidak ikut.

## Layout menghitung posisi

Tahap **layout** (atau *reflow*) menghitung ukuran dan posisi setiap kotak berdasarkan lebar viewport.

## Paint lalu composite

**Paint** mengisi piksel: teks, warna, border, bayangan. **Composite** menyusun layer-layer itu di GPU menjadi gambar akhir.

## Saat sesuatu berubah

Mengubah `width` atau `top` memaksa browser mengulang dari **layout**. Mengubah `transform` atau `opacity` sering cukup di tahap **composite**, jadi animasinya jauh lebih mulus.

> Untuk animasi, pilih `transform` dan `opacity`.
