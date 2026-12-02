---
title: Virtual DOM
category: render
order: 3
summary: Salinan ringan dari UI di memori, dipakai untuk mencari perubahan terkecil sebelum menyentuh DOM asli.
---

## State berubah

Pengguna menekan tombol, dan `count` berubah dari `0` menjadi `1`. Di library seperti React, perubahan state adalah pemicu untuk menggambar ulang.

## Render membuat pohon baru

Komponen dijalankan lagi dan menghasilkan **Virtual DOM** baru: objek JavaScript biasa yang mendeskripsikan tampilan, misalnya `{ type: 'p', children: '1' }`.

Membuat objek ini murah. Menyentuh DOM asli jauh lebih mahal.

## Pohon lama masih disimpan

Library menyimpan Virtual DOM dari render sebelumnya. Sekarang ada dua versi: sebelum dan sesudah.

## Diff membandingkan keduanya

Proses **diffing** (atau *reconciliation*) berjalan di kedua pohon dan mencatat bedanya. Di sini hanya satu node teks yang berubah.

> Di daftar, beri setiap item `key` yang stabil agar diff tahu item mana yang pindah, bukan menganggap semuanya baru.

## Patch hanya bagian yang berubah

Hanya perubahan itu yang diterapkan ke DOM asli: satu `textContent`. Elemen lain tidak disentuh, jadi fokus input dan posisi scroll tetap aman.

## Pohon baru jadi acuan

Virtual DOM baru kini menjadi "lama" untuk render berikutnya.

Virtual DOM bukan satu-satunya cara. Svelte dan Solid melewati langkah ini dan meng-compile kode yang langsung memperbarui DOM.
