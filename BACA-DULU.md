# Keuangan Keluarga · Tumbuh Jenius Kids

Aplikasi PWA untuk mencatat keuangan keluarga. Bisa dipasang di PC, tablet,
Android, dan iPhone.

## Cara menerapkan di GitHub Pages

Unggah **seluruh isi folder ini** ke repositori, lalu aktifkan GitHub Pages.

```
index.html
sw.js
manifest.webmanifest
icon-192.png
icon-512.png
icon-maskable-512.png
icon-1024.png
apple-touch-icon.png
```

Semua jalur bersifat relatif (`./`), jadi aplikasi ini jalan baik di akar
domain maupun di dalam subfolder repositori.

### Syarat mutlak: HTTPS

Service worker **hanya jalan di HTTPS** (atau `localhost`). GitHub Pages sudah
HTTPS, jadi aman. Kalau berkasnya dibuka langsung lewat `file://`, aplikasinya
tetap berfungsi normal, hanya saja **tidak bisa dipasang dan tidak punya mode
offline**.

## Kalau `index.html` diubah

Naikkan nomor `VERSI` di baris paling atas `sw.js`:

```js
const VERSI = 'v1.0.0';   // → 'v1.0.1'
```

Tanpa itu, pengguna lama akan tetap melihat versi lama dari cache. Setelah
dinaikkan, aplikasi memuat versi baru sendiri dan cache lama dibersihkan.

## Ikon

| Platform | Ikon yang dipakai | Alasan |
|---|---|---|
| iPhone / iPad | logo lengkap | sudut dibulatkan, tulisan selamat |
| Komputer | logo lengkap | kotak penuh, tulisan selamat |
| Android | emblem pohon (maskable) | dipotong lingkaran, hanya emblem yang tetap tajam |

## Fitur

- Pencatatan pemasukan & pengeluaran, kategori bisa ditambah/diubah/dihapus
- Amplop (budget per pos) dengan indikator jebol
- Utang dengan urutan snowball otomatis
- Celengan anak & kalkulator dana pendidikan (dengan proyeksi inflasi)
- Grafik harian / mingguan / bulanan, rekap per bulan & per tahun
- Laporan PDF (mingguan / bulanan / tahunan), terunduh langsung
- Tersimpan otomatis, cadangan ekspor/impor JSON
- Tahun bebas (1900–2200)

## Data

Tersimpan di `localStorage`, tidak pernah dikirim ke mana pun.
Kalau data situs dibersihkan, catatannya ikut hilang.

| Kunci | Isi |
|---|---|
| `tjk_keuangan_v1` | transaksi, amplop, utang, celengan, dana pendidikan, kategori |
| `tjk_profil_anak` | profil anak (**dipakai bersama** dengan Buku Rapor Anak) |
| `tjk_profil_keluarga` | nama keluarga (**dipakai bersama**) |
| `tjk_keuangan_ui` | posisi terakhir: tab, bulan, rentang grafik |

Dua kunci di tengah sengaja dipisah agar bisa dibaca aplikasi TJK lain
di **origin yang sama**, tanpa pengguna perlu mengisi ulang.
