# Muhammad Ripaldi: portofolio

Portofolio berbentuk meja kerja 3D, dibangun dengan Next.js (App Router) dan Three.js.

- `/`: meja 3D
- `/klasik`: versi biasa, untuk pengunjung yang ingin membaca cepat

## Menjalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Mengubah isi

Semua teks, proyek, keahlian, dan sertifikat di meja 3D ada di satu file: `components/desk/content.ts`.

Menambah proyek:

1. Taruh gambarnya di `public/projects/`.
2. Tambahkan satu blok baru di `PROJECTS`.
3. Opsional: tambahkan ikon dengan `id` yang sama di `ICONS` pada `components/desk/scene/desktop.js`. Tanpa itu dipakai ikon umum.

Isi halaman `/klasik` masih terpisah, di `components/*.tsx`.

## Susunan kode meja 3D

| File di `components/desk/` | Isi |
| --- | --- |
| `content.ts` | Semua teks dan gambar |
| `desk-page.tsx` | Kerangka HTML |
| `desk-starter.tsx` | Memuat Three.js setelah halaman tampil |
| `scene/index.js` | Memasang semua bagian secara berurutan |
| `scene/room.js`, `desk-items.js`, `coffee.js`, `plants-and-lights.js` | Ruangan dan benda di meja |
| `scene/monitor.js`, `desktop.js` | Layar monitor dan isi komputernya |
| `scene/notebook.js`, `notebook-pages.js` | Buku profil |
| `scene/bookshelf.js`, `book-reader.js`, `skill-books.js` | Buku keahlian |
| `scene/certificate-wall.js`, `certificate-viewer.js` | Sertifikat di dinding |
| `scene/phone.js`, `chat.js` | HP dan percakapan |
| `scene/camera.js`, `navigation.js`, `picking.js`, `loop.js` | Kamera, perpindahan, klik, dan gambar per frame |

Gaya halaman meja ada di `app/(meja)/desk.css`; gaya `/klasik` ada di `app/globals.css`. Keduanya tidak saling memengaruhi.

Three.js dikunci di versi 0.160.0 karena pencahayaannya disetel untuk versi itu. Setelah menaikkan versi, periksa lagi warna dan terangnya.

## Pemeriksaan

```bash
npm run lint
npm run build
```
