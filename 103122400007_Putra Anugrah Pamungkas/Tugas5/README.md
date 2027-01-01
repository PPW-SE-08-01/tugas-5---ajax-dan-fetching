Putra Anugrah Pamungkas<br>
103122400007<br>
SE-08-01

# Modul 7 - React Data Fetching & Search

Aplikasi React sederhana untuk menampilkan data pengguna dari API JSONPlaceholder. Mengambil data dari `https://jsonplaceholder.typicode.com/users` dengan Axios (`GET`). `useState` dan `useEffect` untuk menyimpan data dan menjalankan pengambilan data saat component pertama kali dimuat. Menampilkan data dalam tabel memakai komponen Table dari shadcn/ui, dengan kolom ID, Name, Username, Email, Phone, dan Website. Input pencarian di atas tabel untuk memfilter nama pengguna di sisi client. Menampilkan pesan loading, pesan error jika data gagal dimuat, dan pesan "Data tidak ditemukan." jika hasil pencarian kosong.

Daftar pengguna setelah data berhasil dimuat dari API:

![Daftar pengguna](screenshot.png)

Hasil pencarian nama dengan kata kunci "cle":

![Hasil pencarian](screenshot-search.png)