import { useEffect, useState } from "react";
import axios from "axios";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "./components/ui/table";

export default function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal
        });
        setUsers(response.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError("Gagal memuat data pengguna. Periksa koneksi internet lalu muat ulang halaman.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchUsers();
    return () => controller.abort();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8">
      <header className="mb-8">
        <p className="mb-2 text-sm font-semibold text-sky-700">Praktikum React JS</p>
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Users Directory</h1>
        <p className="mt-2 text-slate-600">Daftar pengguna dari JSONPlaceholder API.</p>
      </header>

      <section className="rounded-xl border border-sky-100 bg-white p-4 shadow-sm sm:p-6">
        <label htmlFor="search" className="mb-2 block font-medium text-slate-700">
          Cari nama pengguna
        </label>
        <input
          id="search"
          type="search"
          placeholder="Masukkan nama pengguna..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="mb-5 w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        />

        {loading ? (
          <p role="status" className="py-6 text-sky-700">Loading data pengguna...</p>
        ) : error ? (
          <p role="alert" className="py-6 text-red-700">{error}</p>
        ) : filteredUsers.length === 0 ? (
          <p role="status" className="py-6 text-slate-600">Data pengguna tidak ditemukan.</p>
        ) : (
          <>
            <p className="mb-3 text-sm text-slate-500">Menampilkan {filteredUsers.length} pengguna</p>
            <Table>
              <TableHeader className="bg-sky-100 text-sky-900">
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Username</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Website</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.id}</TableCell>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.username}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.phone}</TableCell>
                    <TableCell>{user.website}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </>
        )}
      </section>
    </main>
  );
}
