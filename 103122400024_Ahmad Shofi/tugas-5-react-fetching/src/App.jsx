import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import SearchInput from "@/components/SearchInput";
import UsersTable from "@/components/UsersTable";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadTick, setReloadTick] = useState(0);

  const fetchUsers = useCallback(async (signal) => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(API_URL, { signal });
      setUsers(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      if (axios.isCancel?.(err) || err?.name === "CanceledError") {
        return;
      }
      setError(
        err?.message ||
          "Terjadi kesalahan jaringan saat mengambil data dari API."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchUsers(controller.signal);

    return () => {
      controller.abort();
    };
  }, [fetchUsers, reloadTick]);

  const filteredUsers = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    if (!keyword) return users;
    return users.filter((user) => user.name.toLowerCase().includes(keyword));
  }, [users, searchQuery]);

  return (
    <main className="min-h-screen bg-[#f4f2ed] text-[#18181b]">
      <div className="mx-auto max-w-5xl space-y-5 px-4 py-10 sm:px-6">
        <header className="flex flex-col gap-1 border-b border-[#d6d3cd] pb-4 text-left">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#57534e] uppercase">
            Tugas 5 · React Data Fetching &amp; Search
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-[#18181b]">
            Direktori Pengguna
          </h1>
          <p className="text-sm text-[#57534e]">
            Data diambil dari JSONPlaceholder menggunakan Axios dan difilter
            langsung di sisi klien.
          </p>
        </header>

        <SearchInput
          query={searchQuery}
          onChange={setSearchQuery}
          totalCount={users.length}
          filteredCount={filteredUsers.length}
        />

        <UsersTable
          users={filteredUsers}
          loading={loading}
          error={error}
          searchQuery={searchQuery}
          onRetry={() => setReloadTick((prev) => prev + 1)}
        />
      </div>
    </main>
  );
}

export default App;