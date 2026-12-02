---
title: Debounce & Throttle
category: perf
order: 6
summary: Dua cara membatasi seberapa sering sebuah fungsi dijalankan saat event datang bertubi-tubi.
---

## Event datang sangat cepat

Pengguna mengetik "react hooks" di kolom pencarian. Setiap huruf memicu event `input`, bisa sepuluh kali dalam satu detik. Event `scroll` dan `resize` bahkan lebih sering lagi.

## Tanpa batas: setiap event jadi request

Kalau setiap event langsung memanggil API, server menerima 10 request, padahal yang berguna hanya yang terakhir. Respons lama juga bisa datang terlambat dan menimpa yang baru.

## Debounce menunggu hening

**Debounce** menunda pemanggilan sampai event berhenti selama waktu tertentu. Setiap ketikan baru me-reset hitungan mundur.

```js
function debounce(fn, ms) {
  let id
  return (...args) => {
    clearTimeout(id)
    id = setTimeout(() => fn(...args), ms)
  }
}
```

## Hasilnya: satu request

Setelah pengguna berhenti mengetik 300 ms, fungsi dijalankan sekali dengan nilai terakhir.

## Throttle menjaga ritme

**Throttle** menjalankan fungsi paling banyak sekali per interval, selama event masih berlangsung. Hasilnya beberapa pemanggilan yang tersebar rata, bukan satu di akhir.

## Kapan memakai yang mana

| Pakai | Saat kamu butuh |
|---|---|
| Debounce | hasil akhir saja: pencarian, validasi form, simpan otomatis |
| Throttle | pembaruan rutin selama aksi: posisi scroll, drag, infinite scroll |

> Untuk animasi yang mengikuti scroll, `requestAnimationFrame` sering lebih tepat daripada throttle dengan angka ms.
