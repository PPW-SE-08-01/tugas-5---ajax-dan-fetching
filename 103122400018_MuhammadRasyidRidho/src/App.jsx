// Watermark: NIM: 103122400018 | Nama: Muhammad Rasyid Ridho
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  async function fetchUsers() {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (err) {
      setError(
        err.response
          ? `Gagal memuat data (HTTP ${err.response.status}). Silakan coba lagi.`
          : "Gagal memuat data pengguna. Periksa koneksi internet Anda lalu coba lagi."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  const keyword = search.trim().toLowerCase();
  const filteredUsers = users.filter((user) => {
    if (!keyword) return true;
    return (
      user.name.toLowerCase().includes(keyword) ||
      user.username.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Mobile Header */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-[3.25rem] items-center justify-between border-b border-line bg-background px-4 md:hidden">
        <span className="text-[0.95rem] font-bold">AJAX &amp; Fetching</span>
        <button
          type="button"
          aria-label="Menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-md border border-line px-2.5 py-1 text-sm"
        >
          &#9776;
        </button>
      </header>

      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-[35] bg-black/75 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[14.5rem] flex-col border-r border-line bg-surface transition-transform duration-200 md:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-line px-4 py-5">
          <p className="text-[0.88rem] font-bold text-foreground">
            Muhammad Rasyid
          </p>
          <p className="text-xs text-muted">103122400018</p>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3 py-4" aria-label="Menu">
          <p className="px-2.5 pb-1.5 text-[0.68rem] uppercase tracking-[0.12em] text-muted">
            Menu
          </p>
          <button
            type="button"
            aria-current="page"
            onClick={() => setMenuOpen(false)}
            className="nav-link-active relative rounded-md border border-transparent bg-background px-3 py-2.5 text-left text-sm text-foreground"
          >
            Users
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen pt-[3.25rem] md:ml-[14.5rem] md:pt-0">
        <div className="mx-auto max-w-[1040px] px-5 py-8 md:px-9 md:py-10">
          <header className="mb-6 border-b border-line pb-5">
            <p className="text-[0.72rem] uppercase tracking-[0.14em] text-muted">
              Tugas 5
            </p>
            <h1 className="mt-1 text-[1.75rem] font-bold text-foreground">
              Data Users &mdash; Axios &amp; shadcn/ui
            </h1>
          </header>

          {/* Search & Refresh Toolbar */}
          <div className="mb-3 flex flex-col gap-3 sm:flex-row">
            <Input
              type="search"
              aria-label="Cari pengguna"
              placeholder="Cari berdasarkan nama, username, atau email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button
              type="button"
              onClick={fetchUsers}
              disabled={loading}
            >
              {loading ? "Memuat..." : "Muat Ulang"}
            </Button>
          </div>

          {/* Summary */}
          <p className="mb-4 text-[0.82rem] text-muted">
            {loading
              ? "Mengambil data dari JSONPlaceholder..."
              : error
              ? "Terjadi kendala saat memuat data."
              : `Menampilkan ${filteredUsers.length} dari ${users.length} users`}
          </p>

          {/* Table Card with States */}
          <Card className="overflow-hidden">
            {loading ? (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-line-strong" />
                <p className="text-sm text-muted">Memuat data pengguna...</p>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center gap-4 px-6 py-14 text-center">
                <p className="max-w-md text-sm text-foreground">{error}</p>
                <Button type="button" variant="outline" onClick={fetchUsers}>
                  Coba Lagi
                </Button>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
                <p className="text-sm text-foreground">
                  Tidak ada pengguna yang cocok dengan &ldquo;{search}&rdquo;.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSearch("")}
                >
                  Reset Pencarian
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-16">ID</TableHead>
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
                      <TableCell className="font-mono text-muted">
                        #{user.id}
                      </TableCell>
                      <TableCell className="font-bold whitespace-nowrap">
                        {user.name}
                      </TableCell>
                      <TableCell className="text-muted">
                        @{user.username}
                      </TableCell>
                      <TableCell className="text-muted">{user.email}</TableCell>
                      <TableCell className="whitespace-nowrap font-mono text-xs text-muted">
                        {user.phone}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">
                        <a
                          href={`https://${user.website}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-foreground underline decoration-line underline-offset-4 transition-colors hover:decoration-line-strong"
                        >
                          {user.website}
                        </a>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
}

export default App;
