# Editor Video 364

Web editor video pribadi: LUT, opening/closing overlay, transisi,
teks bebas, subtitle dari suara, rekaman voice over, musik background,
efek fokus subjek, dan vector bergerak.

## Struktur per fitur
- `index.html` — halaman utama
- `css/style.css` — tampilan
- `js/main.js` — penghubung semua fitur, loop preview
- `js/state.js` — semua pengaturan editor
- `js/lut.js` — preset LUT Street/Coffee/Rust/Clean
- `js/transitions.js` — cut, fade, dissolve, zoom
- `js/overlay.js` — judul, label, closing, teks bebas, subtitle
- `js/audio.js` — rekam suara + subtitle otomatis (Chrome Android)
- `js/focus.js` — efek fokus subjek (tap titik, blur sekeliling, zoom)
- `js/export.js` — export + share
- `js/ui.js` — panel kontrol
- `js/vectors/` — satu file per animasi: sepeda, berlari, berjalan,
  matahari, awan, kopi, hujan

## Jalanin lokal
Butuh server lokal karena ES modules:
`npx serve .` lalu buka alamatnya.

## Deploy GitHub Pages
Push semua file, Settings > Pages > Deploy from branch > main.
