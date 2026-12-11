# UserLens — Direktori Pengguna (React Data Fetching & Search)

Aplikasi React berbasis TypeScript untuk mengambil dan menampilkan data pengguna (*users*) dari REST API [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) menggunakan **Axios**, **React Hooks** (`useState`, `useEffect`), dan komponen **shadcn/ui**.

## Identitas Mahasiswa

| Keterangan | Detail |
| --- | --- |
| **Nama** | Nadia Tambunan |
| **NIM** | 103122400005 |
| **Mata Kuliah** | Praktikum Pemrograman Web (Tugas 5) |

---

## Fitur Utama

- **Pengambilan Data API dengan Axios (`GET`)**
  Data diambil dari endpoint `https://jsonplaceholder.typicode.com/users` melalui modul service `src/services/userService.ts` dan dikelola di dalam custom hook `src/hooks/useUsers.ts` menggunakan `useEffect` (dijalankan saat komponen pertama kali dimuat dengan cleanup `AbortController`) serta `useState`.
- **Tabel Data Pengguna (`shadcn/ui Table`)**
  Menampilkan seluruh kolom wajib: **ID**, **Name**, **Username**, **Email**, **Phone**, dan **Website**, dilengkapi avatar inisial dan pengurutan (*sorting*) kolom ID, Nama, dan Username.
- **Pencarian & Filter Client-Side**
  - Input pencarian instan di atas tabel tanpa melakukan request ulang ke server (mendukung pintasan keyboard `/` untuk fokus cepat).
  - Pilihan cakupan pencarian: **Nama** (default), **Username**, **Email**, atau **Semua**.
  - Filter tambahan berdasarkan **Kota** secara *client-side*.
  - Penyorotan (*highlight*) kata kunci yang cocok langsung pada hasil tabel.
- **Detail Profil Pengguna**
  Klik baris pengguna pada tabel untuk membuka modal detail berisi alamat lengkap, koordinat geografis, informasi perusahaan, serta tombol salin email dan nomor telepon.
- **Pengalaman Pengguna (UX) Lengkap**
  - *Skeleton loading* menggunakan komponen `Skeleton` shadcn/ui saat data sedang dimuat.
  - Pesan error yang informatif disertai tombol **Coba Muat Ulang** bila pengambilan API gagal.
  - Pesan *empty state* yang jelas dengan tombol **Reset Pencarian** apabila data tidak ditemukan.

---

## Struktur Proyek

```text
103122400005_NadiaTambunan/
├── components.json
├── index.html
├── package.json
├── README.md
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.tsx
    ├── index.css
    ├── App.tsx
    ├── types/
    │   └── user.ts                # Definisi tipe TypeScript data User
    ├── services/
    │   └── userService.ts         # Instance Axios & fungsi GET /users
    ├── hooks/
    │   └── useUsers.ts            # Custom hook (useState + useEffect)
    ├── lib/
    │   └── utils.ts               # Helper cn() untuk shadcn/ui
    └── components/
        ├── HeaderBanner.tsx       # Header, ringkasan statistik, tombol refresh
        ├── SearchToolbar.tsx      # Pencarian client-side, scope & filter kota
        ├── UsersTable.tsx         # Tabel shadcn/ui + loading, error, empty state
        ├── UserDetailModal.tsx    # Modal detail alamat & perusahaan pengguna
        ├── HighlightText.tsx      # Penyorotan kata kunci pencarian
        └── ui/                    # Komponen shadcn/ui (table, input, button, badge, card, skeleton)
```

---

## Teknologi yang Digunakan

- **React 19** + **TypeScript** + **Vite**
- **Axios** untuk HTTP `GET` request
- **Tailwind CSS v4** & **shadcn/ui** (`Table`, `Input`, `Button`, `Badge`, `Card`, `Skeleton`)
- **Lucide React** untuk ikon

---

## Cara Menjalankan Aplikasi

1. **Masuk ke direktori proyek:**
   ```bash
   cd 103122400005_NadiaTambunan
   ```

2. **Instal seluruh dependensi:**
   ```bash
   npm install
   ```

3. **Jalankan development server:**
   ```bash
   npm run dev
   ```

4. **Buka di browser:**
   Akses alamat lokal yang tampil di terminal (umumnya `http://localhost:5173`).

5. **Build untuk produksi (opsional):**
   ```bash
   npm run build
   ```
