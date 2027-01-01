# Tugas 5 — React Data Fetching & Search

- **Nama:** Khosy Al Buchary
- **NIM:** 103122400030
- **Mata Kuliah:** Perancangan dan Pemrograman Web (Praktikum)

## Deskripsi Aplikasi
Aplikasi **User Directory** berbasis React yang mengambil data pengguna dari API publik **JSONPlaceholder** (`https://jsonplaceholder.typicode.com/users`) menggunakan **Axios**, mengelola state dengan **React Hooks** (`useState` & `useEffect`), serta menampilkannya dalam tabel menggunakan komponen **Table dari shadcn/ui**.

## Fitur Utama
- Pengambilan data otomatis saat halaman pertama kali dimuat (`useEffect` + `axios.get`).
- Tabel rapi dengan kolom: **ID**, **Name**, **Username**, **Email**, **Phone**, dan **Website**.
- Pencarian *client-side* secara *real-time* berdasarkan nama pengguna (`name`) tanpa *request* ulang ke server.
- Indikator *loading*, pesan *error* jika gagal memuat data, dan pesan *empty state* jika pencarian tidak ditemukan.

## Cara Menjalankan
```bash
npm install
npm run dev
