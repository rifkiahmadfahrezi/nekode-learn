---
title: Hydration
category: render
order: 4
summary: Proses menghidupkan HTML hasil render server dengan JavaScript agar tombol dan form bisa dipakai.
---

## Server merender HTML

Dengan **SSR** (server-side rendering), server menjalankan komponen dan mengirim HTML yang sudah jadi, lengkap dengan teks dan tombol.

## Halaman langsung terlihat

Browser bisa menampilkan HTML itu tanpa menunggu JavaScript. Pengguna melihat konten lebih cepat dibanding halaman yang dirender di client.

## Tapi belum bisa diklik

HTML hanya gambar statis. Tombol `+1` terlihat, tapi belum ada event listener di baliknya. Klik di fase ini tidak melakukan apa-apa.

> Jeda antara "terlihat" dan "bisa dipakai" ini yang diukur metrik seperti **INP** dan TTI.

## Bundle JavaScript diunduh

Browser mengunduh dan menjalankan kode komponen yang sama. Semakin besar bundle, semakin lama halaman "mati".

## Hydrate memasang interaksi

Framework menelusuri DOM yang sudah ada, mencocokkannya dengan hasil render di client, lalu **memasang event listener**. DOM tidak dibuat ulang, hanya dihidupkan. Sekarang klik berfungsi.

## Saat hasilnya tidak cocok

Kalau render di client berbeda dari HTML server, misalnya karena memakai jam saat ini atau `Math.random()`, muncul **hydration mismatch**.

Solusinya: pastikan render pertama memakai data yang sama, dan pindahkan nilai yang khusus browser ke `useEffect` atau sejenisnya. Teknik seperti *islands* dan *partial hydration* mengurangi biaya ini dengan hanya meng-hydrate bagian yang interaktif.
