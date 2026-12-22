# Stephen Rantai Amphibi

Website company profile statis CV. Energi Semesta Logamindo, Surabaya: rantai amphibi, rantai conveyor batu bara, komponen ponton, dan kebutuhan custom.

## Status

- Live di https://rantaiamphibious.com/ melalui GitHub Pages.
- Website belum diserahkan ke klien; halaman sementara memakai `noindex, nofollow` sampai data final.
- Gambar produk adalah ilustrasi studio sementara dari foto lama, menunggu foto asli dari Steven.
- Testimoni lama disimpan di `assets/js/data.js` tetapi tidak ditampilkan sampai terverifikasi.

## Struktur

- `index.html` — struktur dan konten awal yang terbaca tanpa JavaScript
- `assets/css/main.css` — tampilan responsif dan aksesibilitas
- `assets/js/data.js` — data produk, dokumentasi komponen, dan testimoni belum terverifikasi
- `assets/js/main.js` — menu, filter, modal produk, dan pemutar Video & Shorts
- `assets/data/videos.json` — 15 upload publik terbaru YouTube, diperbarui otomatis tiap 3 jam oleh GitHub Actions dari RSS channel `UCeymMCPgxHne0QUXHERbhkA`
- `assets/images/` — logo, gambar hero/dokumentasi, dan ilustrasi produk beserta thumbnail responsif

## Pengembangan lokal

```bash
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080`.

## Catatan sebelum serah terima

1. Konfirmasi alamat, email, jam operasional, spesifikasi, dan ketersediaan produk.
2. Ganti ilustrasi AI dengan foto produk asli.
3. Verifikasi testimoni sebelum ditampilkan.
4. Hapus `noindex, nofollow` dari `index.html`.
5. Daftarkan sitemap ke Google Search Console.
