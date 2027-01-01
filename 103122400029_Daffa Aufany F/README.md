# Direktori Pengguna

Tugas 5 React Data Fetching & Search — Daffa Aufany Febrianto (103122400029).

Aplikasi React ini mengambil daftar pengguna dari [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) dan menampilkan ID, nama, username, email, telepon, serta situs web dalam [Table shadcn/ui](https://ui.shadcn.com/docs/components/table). Pada layar kecil, setiap baris disusun vertikal agar kontak mudah dibaca.

## Screenshot Output

### 1. Tampilan utama

Tabel menampilkan 10 pengguna dari JSONPlaceholder beserta ID, nama, username, email, nomor telepon, dan situs web.

![Tampilan Direktori Pengguna dengan kolom pencarian dan tabel kontak](./screenshot/output.png)

### 2. Hasil pencarian

Saat pengguna mengetik `Leanne`, tabel hanya menampilkan Leanne Graham. Pencarian memfilter data yang sudah tersimpan tanpa mengirim permintaan baru ke API.

![Hasil pencarian Leanne dengan satu baris data](./screenshot/search.png)

### 3. Pengguna tidak ditemukan

Kata kunci `abcdefg` tidak cocok dengan data pengguna mana pun. Tombol **Hapus pencarian** mengembalikan seluruh daftar.

![Pesan Pengguna tidak ditemukan dan tombol Hapus pencarian](./screenshot/not-found.png)

### 4. Data gagal dimuat

Saat koneksi internet terputus, aplikasi menampilkan pesan gagal memuat data. Setelah koneksi pulih, pengguna dapat memilih **Coba lagi**.

![Pesan Data pengguna gagal dimuat dan tombol Coba lagi](./screenshot/error.png)

## Menjalankan aplikasi

Gunakan Node.js 22.12+ atau Node.js 24 dengan npm. Koneksi internet diperlukan untuk instalasi dan pengambilan data.

Untuk instalasi pertama, jalankan perintah berikut dari direktori utama repositori. Lewati `cd` jika terminal sudah berada di folder tugas Daffa.

```sh
cd "103122400029_Daffa Aufany F"
npm ci
```

Setelah dependensi terpasang, jalankan aplikasi dari folder tugas dengan perintah berikut.

```sh
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal, biasanya [http://localhost:5173](http://localhost:5173). Tekan `Ctrl+C` di terminal tersebut untuk menghentikan server.

Untuk penggunaan berikutnya, cukup jalankan `npm run dev`. Jika perlu menginstal ulang dependensi dengan `npm ci`, hentikan server terlebih dahulu agar Windows tidak mengunci berkas di `node_modules`.

Untuk membuat dan memeriksa versi produksi, jalankan `npm run build`, lalu `npm run preview`.

## Cara kerja

- Saat aplikasi dibuka, `useEffect` menjalankan `axios.get`. Hasilnya disimpan dengan `useState`. Status permintaan menentukan kapan indikator pemuatan, pesan gagal, atau tabel ditampilkan.
- Ketik sebagian nama, username, atau email, misalnya `leanne`. Pencarian mengabaikan kapitalisasi dan spasi di awal atau akhir. Jika hasil kosong, pilih **Hapus pencarian** untuk kembali ke seluruh daftar.
- Pencarian dan pengurutan memakai data yang sudah tersimpan di browser. Untuk mengambil data terbaru, pilih **Muat ulang**. Jika permintaan gagal, pilih **Coba lagi**.

## Atribusi

Avatar dekoratif dibuat secara lokal dengan DiceBear menggunakan [Avatar Illustration System](https://www.figma.com/community/file/829741575478342595) karya Micah Lanier ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Warna dan gaya disesuaikan berdasarkan username.
