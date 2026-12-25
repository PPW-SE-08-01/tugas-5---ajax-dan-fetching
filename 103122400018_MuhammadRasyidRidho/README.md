<!-- Watermark: NIM: 103122400018 | Nama: Muhammad Rasyid Ridho -->

# Tugas 5 — React Data Fetching & Search

Aplikasi React sederhana untuk mengambil dan menampilkan data pengguna dari API [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) menggunakan **Axios**, React Hooks (`useState`, `useEffect`), **Tailwind CSS**, dan komponen tabel **shadcn/ui** dengan tampilan hitam minimalis (teks putih, abu-abu sesuai hierarki, dan outline putih).

## Identitas Mahasiswa
- **Nama:** Muhammad Rasyid Ridho
- **NIM:** 103122400018
- **Kelas:** SE-08-01

## Fitur Utama
- Mengambil data pengguna dari `https://jsonplaceholder.typicode.com/users` menggunakan **Axios** (`GET`) di dalam `useEffect` saat komponen pertama kali dimuat.
- Menyimpan data ke dalam state dengan `useState`.
- Menampilkan kolom **ID**, **Name**, **Username**, **Email**, **Phone**, dan **Website** menggunakan komponen **Table** dari `shadcn/ui`.
- Pencarian **client-side** (tanpa request ulang ke server) berdasarkan `name`, `username`, atau `email`.
- Penanganan state **Loading**, **Error** (dengan tombol *Coba Lagi*), dan **Empty State** saat hasil pencarian tidak ditemukan.

## Struktur Folder
```text
103122400018_MuhammadRasyidRidho/
├── components.json
├── index.html
├── jsconfig.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── lib/
    │   └── utils.js
    └── components/
        └── ui/
            ├── button.jsx
            ├── card.jsx
            ├── input.jsx
            └── table.jsx
```

## Cara Menjalankan
```bash
cd tugas-5---ajax-dan-fetching/103122400018_MuhammadRasyidRidho
npm install
npm run dev
```

Untuk build produksi:
```bash
npm run build
```
