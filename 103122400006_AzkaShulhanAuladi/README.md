# React Data Fetching & Search

Aplikasi web sederhana berbasis React untuk menampilkan daftar pengguna (*users*) yang diambil dari API [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) menggunakan **Axios**, **React Hooks** (`useState` & `useEffect`), dan komponen **Table** dari **shadcn/ui** dengan tampilan *dark mode*.

## Identitas
- **Nama:** Azka Shulhan Auladi
- **NIM:** 103122400006
- **Kelas:** SE-08-01

## Fitur
- Mengambil data pengguna dari endpoint `https://jsonplaceholder.typicode.com/users` menggunakan Axios (`GET`) saat halaman pertama kali dimuat.
- Menampilkan data pengguna dalam tabel `shadcn/ui` (kolom: **ID**, **Name**, **Username**, **Email**, **Phone**, **Website**).
- Pencarian pengguna secara *client-side* berdasarkan nama (`name`) tanpa melakukan request ulang ke server.
- Indikator *loading* saat proses pengambilan data berlangsung.
- Pesan informatif jika data gagal dimuat atau hasil pencarian tidak ditemukan.

## Teknologi yang Digunakan
- React (Vite)
- Axios
- Tailwind CSS v4
- shadcn/ui (`Table`)
- Lucide React (ikon)

## Cara Menjalankan Proyek

1. **Clone repository**
   ```bash
   git clone <URL_REPO_GITHUB_KELAS>
   cd 103122400006_AzkaShulhanAuladi