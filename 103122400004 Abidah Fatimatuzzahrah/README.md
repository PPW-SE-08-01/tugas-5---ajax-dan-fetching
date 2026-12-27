# Daftar Pengguna — React Data Fetching & Search

Aplikasi React sederhana yang mengambil data pengguna dari
[JSONPlaceholder](https://jsonplaceholder.typicode.com/users) dan menampilkannya dalam tabel.

## Fitur
- Mengambil data dengan Axios (`GET`) di dalam `useEffect`
- State dikelola dengan `useState`
- Tabel menggunakan komponen Table shadcn/ui
- Pencarian nama secara client-side (tanpa request ulang)
- Tampilan loading, pesan gagal memuat, dan pesan data tidak ditemukan

## Teknologi
React, Vite, Axios, Tailwind CSS, shadcn/ui

## Cara Menjalankan
Butuh Node.js 20.19+ atau 22.12+.

```bash
npm install
npm run dev
```
Buka http://localhost:5173

Build produksi: `npm run build`, lalu `npm run preview`.

## Struktur
```
src/
├── App.jsx                 # fetching, state, pencarian
├── components/
│   ├── UserTable.jsx       # tabel pengguna
│   └── ui/                 # komponen shadcn/ui
├── lib/utils.js
└── main.jsx
```
