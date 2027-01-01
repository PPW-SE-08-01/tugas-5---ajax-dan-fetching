import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Search,
  Loader2,
  AlertCircle,
  Users,
  Globe,
  Mail,
  Phone,
  X,
  Moon,
  Sun,
  RefreshCw,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Warna avatar bervariasi agar tampilan lebih hidup
const AVATAR_COLORS = [
  'from-indigo-500 to-purple-500',
  'from-sky-500 to-cyan-500',
  'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-rose-500 to-pink-500',
  'from-violet-500 to-fuchsia-500',
];

function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export default function App() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (err) {
      setError('Gagal memuat data pengguna. Periksa koneksi internet kamu dan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Pencarian client-side berdasarkan nama pengguna (name)
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? 'bg-slate-950 text-slate-100'
          : 'bg-gradient-to-br from-slate-50 via-indigo-50/40 to-sky-50 text-slate-900'
      }`}
    >
      {/* Ambient Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className={`absolute -top-32 left-1/4 h-72 w-72 rounded-full blur-3xl opacity-20 ${
            darkMode ? 'bg-indigo-500' : 'bg-indigo-400'
          }`}
        />
        <div
          className={`absolute top-40 right-1/4 h-72 w-72 rounded-full blur-3xl opacity-20 ${
            darkMode ? 'bg-cyan-500' : 'bg-sky-400'
          }`}
        />
      </div>

      <div className="relative mx-auto max-w-6xl space-y-6 py-10 px-4 sm:px-6">
        {/* Header */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white shadow-lg shadow-indigo-500/25">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  User Directory
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-400 border border-indigo-500/25">
                  <Sparkles className="h-3 w-3" /> Axios + shadcn/ui
                </span>
              </div>
              <p className={`text-sm mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                React Data Fetching &amp; Client-Side Search &bull; JSONPlaceholder API
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchUsers}
              disabled={loading}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold border transition cursor-pointer disabled:opacity-50 ${
                darkMode
                  ? 'border-slate-800 bg-slate-900/80 text-slate-200 hover:bg-slate-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 shadow-xs'
              }`}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              title="Ganti tema"
              className={`inline-flex items-center justify-center rounded-xl p-2 border transition cursor-pointer ${
                darkMode
                  ? 'border-slate-800 bg-slate-900/80 text-amber-400 hover:bg-slate-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 shadow-xs'
              }`}
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Summary Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            className={`rounded-2xl border p-4 backdrop-blur transition ${
              darkMode
                ? 'border-slate-800 bg-slate-900/70'
                : 'border-white bg-white/80 shadow-sm'
            }`}
          >
            <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Total Pengguna (API)
            </p>
            <p className="mt-1 text-2xl font-bold">{users.length}</p>
          </div>

          <div
            className={`rounded-2xl border p-4 backdrop-blur transition ${
              darkMode
                ? 'border-slate-800 bg-slate-900/70'
                : 'border-white bg-white/80 shadow-sm'
            }`}
          >
            <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Hasil Ditampilkan
            </p>
            <p className="mt-1 text-2xl font-bold text-indigo-400">{filteredUsers.length}</p>
          </div>

          <div
            className={`rounded-2xl border p-4 backdrop-blur transition ${
              darkMode
                ? 'border-slate-800 bg-slate-900/70'
                : 'border-white bg-white/80 shadow-sm'
            }`}
          >
            <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Status Koneksi
            </p>
            <div className="mt-1.5 flex items-center gap-2 text-sm font-semibold">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-amber-400" />
                  <span className="text-amber-400">Memuat...</span>
                </>
              ) : error ? (
                <>
                  <AlertCircle className="h-4 w-4 text-rose-500" />
                  <span className="text-rose-500">Terputus</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-400">Terhubung (200 OK)</span>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Main Card */}
        <main
          className={`rounded-2xl border backdrop-blur overflow-hidden transition ${
            darkMode
              ? 'border-slate-800 bg-slate-900/75 shadow-2xl shadow-black/30'
              : 'border-slate-200/80 bg-white/90 shadow-lg shadow-slate-200/50'
          }`}
        >
          {/* Search Bar */}
          <div
            className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b p-4 sm:p-5 ${
              darkMode ? 'border-slate-800 bg-slate-900/90' : 'border-slate-100 bg-slate-50/70'
            }`}
          >
            <div className="relative w-full max-w-md">
              <Search
                className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
                  darkMode ? 'text-slate-500' : 'text-slate-400'
                }`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari berdasarkan nama pengguna..."
                className={`w-full rounded-xl border py-2.5 pl-10 pr-10 text-sm focus:outline-none focus:ring-2 transition ${
                  darkMode
                    ? 'border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500/20'
                    : 'border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-200 transition cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {searchQuery && (
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Filter aktif: <span className="font-semibold text-indigo-400">&ldquo;{searchQuery}&rdquo;</span>
              </p>
            )}
          </div>

          {/* Content States */}
          {loading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-24">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
              <p className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Sedang mengambil data pengguna...
              </p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center gap-3 py-24 px-4 text-center">
              <div className="rounded-2xl bg-rose-500/10 p-3 text-rose-500">
                <AlertCircle className="h-8 w-8" />
              </div>
              <p className="text-sm font-semibold text-rose-500">{error}</p>
              <button
                onClick={fetchUsers}
                className="mt-1 rounded-xl bg-rose-500 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-600 transition cursor-pointer"
              >
                Coba Lagi
              </button>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-24 px-4 text-center">
              <div
                className={`rounded-2xl p-3 ${
                  darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-400'
                }`}
              >
                <Search className="h-7 w-7" />
              </div>
              <p className="text-sm font-semibold mt-1">Pengguna tidak ditemukan</p>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Tidak ada nama yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-2 rounded-xl bg-indigo-500 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-600 transition cursor-pointer"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <Table>
              <TableHeader className={darkMode ? 'bg-slate-900' : 'bg-slate-50'}>
                <TableRow
                  className={
                    darkMode
                      ? 'border-slate-800 hover:bg-transparent'
                      : 'border-slate-200 hover:bg-transparent'
                  }
                >
                  <TableHead className="w-16">ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Username</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Website</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user, idx) => (
                  <TableRow
                    key={user.id}
                    className={`transition-colors ${
                      darkMode
                        ? 'border-slate-800/80 hover:bg-slate-800/50'
                        : 'border-slate-100 hover:bg-indigo-50/40'
                    }`}
                  >
                    <TableCell
                      className={`font-mono text-xs font-semibold ${
                        darkMode ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      #{user.id}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-bold text-white shadow-sm ${
                            AVATAR_COLORS[idx % AVATAR_COLORS.length]
                          }`}
                        >
                          {getInitials(user.name)}
                        </div>
                        <span
                          className={`font-semibold whitespace-nowrap ${
                            darkMode ? 'text-slate-100' : 'text-slate-900'
                          }`}
                        >
                          {user.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-block rounded-lg px-2.5 py-1 text-xs font-medium ${
                          darkMode
                            ? 'bg-slate-800 text-indigo-300'
                            : 'bg-indigo-50 text-indigo-700'
                        }`}
                      >
                        @{user.username}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div
                        className={`flex items-center gap-1.5 text-xs sm:text-sm ${
                          darkMode ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span>{user.email}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div
                        className={`flex items-center gap-1.5 text-xs sm:text-sm whitespace-nowrap ${
                          darkMode ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span>{user.phone}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <a
                        href={`https://${user.website}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-500 hover:bg-cyan-500/20 transition"
                      >
                        <Globe className="h-3.5 w-3.5 shrink-0" />
                        {user.website}
                      </a>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </main>
      </div>
    </div>
  );
}
