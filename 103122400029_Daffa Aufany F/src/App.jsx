import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  ArrowUpDown, ChevronDown, Moon, RefreshCw, Search, Sun, UsersRound, X,
} from 'lucide-react'
import UserTable from './components/UserTable'

const API_URL = 'https://jsonplaceholder.typicode.com/users'
const statusLabels = {
  loading: 'Menghubungkan API',
  success: 'API terhubung',
  error: 'Koneksi gagal',
}

export default function App() {
  const [users, setUsers] = useState([])
  const [status, setStatus] = useState('loading')
  const [reload, setReload] = useState(0)
  const [query, setQuery] = useState('')
  const [order, setOrder] = useState('id')
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUsers() {
      try {
        const { data } = await axios.get(API_URL, {
          signal: controller.signal,
          timeout: 15000,
        })
        if (!Array.isArray(data)) throw new Error('Respons API tidak valid')
        setUsers(data)
        setStatus('success')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    fetchUsers()
    return () => controller.abort()
  }, [reload])

  function refresh() {
    setStatus('loading')
    setReload(value => value + 1)
  }

  // Filter menghasilkan array baru sehingga sort tidak mengubah state users.
  const keyword = query.trim().toLowerCase()
  const results = users.filter(user =>
    [user.name, user.username, user.email].some(value =>
      value.toLowerCase().includes(keyword)
    )
  )

  if (order === 'id') results.sort((a, b) => a.id - b.id)
  if (order === 'asc') results.sort((a, b) => a.name.localeCompare(b.name))
  if (order === 'desc') results.sort((a, b) => b.name.localeCompare(a.name))

  const themeLabel = dark ? 'Gunakan tema terang' : 'Gunakan tema gelap'
  const loading = status === 'loading'

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header>
        <div className="wrap flex items-center justify-between">
          <div className="brand flex items-center gap-2">
            <img src="/kontak.svg" alt="" width="38" height="38" />
            Kontak
          </div>
          <div className="flex items-center">
            <span className={`status ${status}`}>{statusLabels[status]}</span>
            <button className="icon-button" aria-label={themeLabel} title={themeLabel}
              onClick={() => setDark(!dark)}>
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main className="wrap">
        <div className="heading flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h1>Direktori Pengguna</h1>
            {status === 'success' && (
              <span className="count" aria-live="polite">
                <UsersRound size={16} /> {results.length} pengguna
              </span>
            )}
          </div>
          <button className="primary" onClick={refresh} disabled={loading}
            aria-label="Muat ulang" title="Muat ulang">
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">Muat ulang</span>
          </button>
        </div>

        <section className="panel" aria-label="Daftar pengguna">
          <div className="toolbar flex items-center justify-between gap-3">
            <div className="search control">
              <Search size={19} />
              <input
                type="search"
                placeholder="Cari pengguna..."
                aria-label="Cari nama, username, atau email"
                value={query}
                onChange={event => setQuery(event.target.value)}
              />
              {query && (
                <button className="icon-button" aria-label="Kosongkan kolom pencarian"
                  onClick={() => setQuery('')}>
                  <X size={17} />
                </button>
              )}
            </div>
            <label className="sort control">
              <ArrowUpDown size={16} />
              <select aria-label="Urutkan pengguna" value={order}
                onChange={event => setOrder(event.target.value)}>
                <option value="id">Urutkan ID</option>
                <option value="asc">Nama A–Z</option>
                <option value="desc">Nama Z–A</option>
              </select>
              <ChevronDown size={16} />
            </label>
          </div>
          <UserTable users={results} status={status} keyword={keyword}
            onRetry={refresh} onClear={() => setQuery('')} />
        </section>
        <footer className="flex flex-wrap justify-between gap-2">
          <span>{status === 'success' && `Menampilkan ${results.length} dari ${users.length} pengguna`}</span>
          <span>Sumber data · <a href={API_URL} target="_blank" rel="noreferrer">JSONPlaceholder</a></span>
        </footer>
      </main>
    </div>
  )
}
