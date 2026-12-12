# Pengetahuan Informasi dan Teknologi

Landing page edukasi berbahasa Indonesia tentang literasi teknologi, AI, dan machine learning. Playground berjalan seluruhnya di browser dan tidak mengirim data ke server.

## Menjalankan secara lokal

Persyaratan: Node.js 20 atau lebih baru.

```sh
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan Vite. Untuk membuat build produksi lokal:

```sh
npm run build
npm run preview
```

## Deploy ke GitHub Pages

1. Push proyek ini ke repository GitHub pada branch `main`.
2. Di repository, buka **Settings → Pages** dan pilih **GitHub Actions** sebagai build and deployment source.
3. Setiap push ke `main` akan menjalankan `.github/workflows/deploy.yml`; workflow membangun situs dan menerbitkan folder `dist`.
4. Pantau hasilnya di tab **Actions** dan alamat publik di **Settings → Pages**.

Vite membaca nama repository dari variabel `GITHUB_REPOSITORY` saat berjalan di GitHub Actions dan mengatur base path menjadi `/<nama-repository>/`. Karena checkout awal belum memiliki remote Git, konfigurasi ini sengaja memakai nama repository dinamis. Untuk domain kustom, ubah `base` di `vite.config.js` menjadi `/` dan tambahkan file `public/CNAME` berisi domain Anda.

Routing memakai tautan anchor pada satu halaman, sehingga tidak memerlukan fallback SPA khusus GitHub Pages.

## Playground

Contoh awal membagi angka 0–100 ke kategori Biru dan Jingga. Saat tombol **Latih model** ditekan, simulasi menghitung rata-rata nilai tiap kategori. Slider menguji angka baru dan menampilkan kategori yang rata-ratanya paling dekat. Menambah contoh mengubah data training; latih ulang untuk memasukkan contoh tersebut. Ini demo klasifikasi deterministik yang sederhana, bukan model AI canggih.
