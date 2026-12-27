import { useEffect, useState } from "react";
import axios from "axios";
import UserTable from "@/components/UserTable";
import { Input } from "@/components/ui/input";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export default function App() {
  const [users, setUsers] = useState([]); // data dari API
  const [search, setSearch] = useState(""); // kata kunci pencarian
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Dijalankan sekali saat komponen pertama kali dimuat
  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await axios.get(API_URL, {
          signal: controller.signal,
          timeout: 10000,
        });
        setUsers(response.data);
      } catch (err) {
        if (axios.isCancel(err)) return; // request dibatalkan, bukan error
        setError(`Gagal memuat data pengguna (${err.message}). Periksa koneksi internet lalu muat ulang halaman.`);
      }
      setLoading(false);
    }

    fetchUsers();
    return () => controller.abort();
  }, []);

  // Pencarian client-side: hanya memfilter state, tanpa request ulang
  const keyword = search.trim().toLowerCase();
  const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(keyword));

  function renderContent() {
    if (loading) {
      return (
        <div role="status" className="flex items-center justify-center gap-3 p-10 text-slate-500">
          <span className="size-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-700" />
          Memuat data pengguna...
        </div>
      );
    }
    if (error) {
      return <p role="alert" className="p-10 text-center text-red-600">{error}</p>;
    }
    if (filteredUsers.length === 0) {
      return <p className="p-10 text-center text-slate-500">Data tidak ditemukan untuk "{search}".</p>;
    }
    return <UserTable users={filteredUsers} />;
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Daftar Pengguna</h1>
      <p className="mt-1 text-slate-500">Data dari JSONPlaceholder</p>

      <div className="mt-6 max-w-sm">
        <label htmlFor="search" className="mb-1 block text-sm font-medium">Cari berdasarkan nama</label>
        <Input
          id="search"
          type="search"
          placeholder="Contoh: Leanne"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          disabled={loading || Boolean(error)}
        />
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-white">
        {renderContent()}
      </div>

      {!loading && !error && (
        <p className="mt-3 text-sm text-slate-500">
          Menampilkan {filteredUsers.length} dari {users.length} pengguna
        </p>
      )}
    </main>
  );
}
