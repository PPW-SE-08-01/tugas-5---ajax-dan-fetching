# React Data Fetching & Search — Direktori Pengguna

Aplikasi web sederhana berbasis **React** untuk menampilkan daftar pengguna dari API [JSONPlaceholder](https://jsonplaceholder.typicode.com/users). Aplikasi ini dibangun menggunakan **Axios** untuk pengambilan data HTTP, **React Hooks** (`useState` dan `useEffect`) untuk pengelolaan state dan siklus hidup komponen, serta **shadcn/ui** untuk menampilkan data dalam bentuk tabel yang rapi dan responsif.

## Tampilan Aplikasi

![Tampilan Aplikasi Direktori Pengguna](./Screenshots/Screenshot%202026-12-27%20062942.png)

## Fitur Utama

- **Pengambilan Data dari API (`GET`)**: Mengambil data pengguna dari `https://jsonplaceholder.typicode.com/users` menggunakan `axios.get` di dalam `useEffect` saat komponen pertama kali dimuat (dilengkapi `AbortController` untuk mencegah memory leak).
- **Tabel Pengguna (`shadcn/ui Table`)**: Menampilkan data pengguna secara terstruktur dengan kolom:
  - `ID`
  - `Name`
  - `Username`
  - `Email`
  - `Phone`
  - `Website`
- **Pencarian Client-Side**: Input pencarian di atas tabel memfilter data secara langsung dari state React berdasarkan **nama (`name`)**, **username**, maupun **email** tanpa mengirim request ulang ke server, lengkap dengan highlight kata kunci dan tombol hapus pencarian.
- **Pengalaman Pengguna (UX)**:
  - **Loading state**: Menampilkan indikator status dan skeleton table saat data sedang diambil.
  - **Error state**: Menampilkan pesan kesalahan informatif beserta tombol **Coba Lagi** apabila request API gagal.
  - **Empty state**: Menampilkan pesan khusus beserta tombol **Reset Pencarian** apabila kata kunci tidak menemukan pengguna yang cocok.
  - **Muat Ulang Data**: Tombol refresh untuk memuat ulang data dari API kapan saja.

## Teknologi yang Digunakan

- [React](https://react.dev/) + TypeScript
- [Vite](https://vite.dev/)
- [Axios](https://axios-http.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) (`Table`, `Input`, `Button`, `Badge`, `Card`, `Skeleton`, `Alert`)
- [Lucide React](https://lucide.dev/)

## Struktur Proyek

```text
103122400014_AradeaSatriaPermana/
├── README.md
├── Screenshots/
│   └── Screenshot 2026-12-27 062942.png
└── Source-code/
    ├── components.json
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    └── src/
        ├── App.tsx                  # Pengambilan data (Axios + Hooks) & fitur pencarian client-side
        ├── main.tsx
        ├── index.css                # Konfigurasi Tailwind CSS & variabel tema shadcn/ui
        ├── types/
        │   └── user.ts              # Tipe data User JSONPlaceholder
        ├── lib/
        │   └── utils.ts             # Helper cn() untuk shadcn/ui
        └── components/
            ├── UserTable.tsx        # Tabel pengguna, loading skeleton, & empty state
            └── ui/                  # Komponen shadcn/ui (table, input, button, badge, card, skeleton, alert)
```

## Cara Menjalankan Aplikasi

### Prasyarat

- [Node.js](https://nodejs.org/) (disarankan versi 18 atau lebih baru)
- `npm`

### Langkah-langkah

1. Masuk ke folder `Source-code`:
   ```bash
   cd Source-code
   ```

2. Instal seluruh dependensi:
   ```bash
   npm install
   ```

3. Jalankan server pengembangan (development server):
   ```bash
   npm run dev
   ```

4. Buka browser dan akses URL yang ditampilkan di terminal (umumnya `http://localhost:5173`).

### Build untuk Produksi

Untuk memeriksa tipe TypeScript dan membuat bundle produksi:

```bash
npm run build
```

Untuk melihat pratinjau hasil build produksi secara lokal:

```bash
npm run preview
```
