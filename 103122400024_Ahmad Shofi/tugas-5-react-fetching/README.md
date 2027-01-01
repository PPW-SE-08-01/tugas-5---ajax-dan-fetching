# Tugas 5 — React Data Fetching & Search

Aplikasi React untuk menampilkan dan memfilter daftar pengguna dari API publik **JSONPlaceholder** menggunakan **Axios**, **React Hooks** (`useState`, `useEffect`, `useMemo`), dan komponen tabel **shadcn/ui** (Base UI + preset Nova) dengan gaya editorial ringan.

- **Nama:** Ahmad Shofi
- **NIM:** 103122400024
- **Mata Kuliah / Kelas:** PPW (SE-08-01)
- **Endpoint API:** `https://jsonplaceholder.typicode.com/users`

## Fitur Utama

- Mengambil data pengguna via `axios.get` saat komponen pertama kali dimuat (`useEffect` dengan `AbortController`).
- Menampilkan data dalam tabel `shadcn/ui` dengan kolom: `ID`, `Name`, `Username`, `Email`, `Phone`, dan `Website`.
- Pencarian **client-side** berdasarkan nama (`name`) tanpa request ulang ke server, lengkap dengan tombol `Reset` dan indikator jumlah data.
- Penanganan state `loading`, pesan error informatif (dengan tombol `Coba Lagi`), serta pesan kosong saat hasil pencarian tidak ditemukan.

## Struktur Folder

```text
tugas-5-react-fetching/
├── README.md
├── components.json
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package.json
├── vite.config.js
├── screenshot/
│   ├── instalasi react.png
│   ├── mencari data.png
│   └── tampilan halaman.png
└── src/
    ├── App.css
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── SearchInput.jsx
    │   ├── UsersTable.jsx
    │   └── ui/
    │       ├── button.jsx
    │       ├── input.jsx
    │       └── table.jsx
    └── lib/
        └── utils.js
```

## Screenshot

- **Instalasi & Setup:** `screenshot/instalasi react.png`
- **Tampilan Awal Tabel:** `screenshot/tampilan halaman.png`
- **Pencarian Client-Side:** `screenshot/mencari data.png`

## Cara Menjalankan

```powershell
npm install
npm run dev
```

Build produksi:

```powershell
npm run build
```