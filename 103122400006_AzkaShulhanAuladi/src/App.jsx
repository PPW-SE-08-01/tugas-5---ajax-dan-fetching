import { useState, useEffect } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Loader2, AlertCircle } from "lucide-react";

function App() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsers(response.data);
      } catch (err) {
        setError(
          "Gagal memuat data pengguna. Silakan periksa koneksi internet Anda lalu coba lagi."
        );
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Filter client-side langsung dari state (tanpa request ulang ke API)
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dark min-h-screen bg-zinc-950 text-zinc-100 px-4 py-10">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Daftar Pengguna
          </h1>
          <p className="text-sm text-zinc-400">
            Data diambil dari JSONPlaceholder API menggunakan Axios & React Hooks.
          </p>
        </div>

        {/* Input Pencarian */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Cari berdasarkan nama..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-2 pl-9 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-600"
          />
        </div>

        {/* Konten Utama */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-zinc-400">
              <Loader2 className="mb-3 h-7 w-7 animate-spin text-zinc-300" />
              <p className="text-sm">Memuat data pengguna...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center px-4 py-16 text-red-400">
              <AlertCircle className="mb-3 h-7 w-7" />
              <p className="text-center text-sm">{error}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-zinc-900">
                  <TableRow className="border-zinc-800 hover:bg-zinc-900">
                    <TableHead className="w-16 text-zinc-300">ID</TableHead>
                    <TableHead className="text-zinc-300">Name</TableHead>
                    <TableHead className="text-zinc-300">Username</TableHead>
                    <TableHead className="text-zinc-300">Email</TableHead>
                    <TableHead className="text-zinc-300">Phone</TableHead>
                    <TableHead className="text-zinc-300">Website</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                      <TableRow
                        key={user.id}
                        className="border-zinc-800/80 transition-colors hover:bg-zinc-800/50"
                      >
                        <TableCell className="font-medium text-zinc-400">
                          {user.id}
                        </TableCell>
                        <TableCell className="font-medium text-zinc-100">
                          {user.name}
                        </TableCell>
                        <TableCell className="text-zinc-300">
                          @{user.username}
                        </TableCell>
                        <TableCell className="text-zinc-300">
                          {user.email}
                        </TableCell>
                        <TableCell className="text-zinc-300 whitespace-nowrap">
                          {user.phone}
                        </TableCell>
                        <TableCell className="text-blue-400">
                          <a
                            href={`https://${user.website}`}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:underline"
                          >
                            {user.website}
                          </a>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow className="hover:bg-transparent">
                      <TableCell
                        colSpan={6}
                        className="h-28 text-center text-sm text-zinc-400"
                      >
                        Data pengguna dengan nama &ldquo;{searchQuery}&rdquo; tidak
                        ditemukan.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;