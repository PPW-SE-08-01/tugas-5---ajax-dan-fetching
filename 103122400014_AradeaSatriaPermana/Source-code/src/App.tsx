import { useCallback, useEffect, useState } from "react"
import axios from "axios"
import {
  AlertCircle,
  Loader2,
  RefreshCw,
  Search,
  Users,
  X,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { UserTable } from "@/components/UserTable"
import type { User } from "@/types/user"

const USERS_API_URL = "https://jsonplaceholder.typicode.com/users"

export function App() {
  const [users, setUsers] = useState<User[]>([])
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const fetchUsers = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await axios.get<User[]>(USERS_API_URL, { signal })
      setUsers(response.data)
    } catch (err) {
      if (axios.isCancel(err)) {
        return
      }

      if (axios.isAxiosError(err)) {
        if (!err.response) {
          setError(
            "Tidak dapat terhubung ke server API. Periksa koneksi internet Anda lalu coba muat ulang."
          )
        } else {
          setError(
            `Gagal memuat data pengguna (HTTP ${err.response.status}: ${err.response.statusText || "Terjadi kesalahan pada server"}).`
          )
        }
      } else {
        setError("Terjadi kesalahan yang tidak terduga saat mengambil data pengguna.")
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    void fetchUsers(controller.signal)

    return () => {
      controller.abort()
    }
  }, [fetchUsers])

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredUsers = normalizedQuery
    ? users.filter(
        (user) =>
          user.name.toLowerCase().includes(normalizedQuery) ||
          user.username.toLowerCase().includes(normalizedQuery) ||
          user.email.toLowerCase().includes(normalizedQuery)
      )
    : users

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="gap-1.5">
                <Users className="size-3.5" />
                React Data Fetching &amp; Search
              </Badge>
              <Badge variant="outline" className="font-mono text-[11px]">
                JSONPlaceholder API
              </Badge>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Direktori Pengguna
            </h1>
            <p className="text-sm text-muted-foreground">
              Menampilkan data pengguna menggunakan{" "}
              <span className="font-medium text-foreground">Axios</span>,{" "}
              <span className="font-medium text-foreground">React Hooks</span>,
              dan tabel{" "}
              <span className="font-medium text-foreground">shadcn/ui</span>{" "}
              dengan pencarian client-side.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => void fetchUsers()}
            disabled={isLoading}
            className="w-fit"
          >
            <RefreshCw
              className={`size-4 ${isLoading ? "animate-spin" : ""}`}
            />
            {isLoading ? "Memuat..." : "Muat Ulang Data"}
          </Button>
        </header>

        {/* Main Content Card */}
        <Card>
          <CardHeader className="gap-4 border-b pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <CardTitle className="text-lg">Daftar Pengguna</CardTitle>
              <CardDescription>
                Pencarian dilakukan langsung di sisi klien tanpa request ulang
                ke server.
              </CardDescription>
            </div>

            {!error && (
              <div className="flex items-center gap-2">
                {isLoading ? (
                  <Badge variant="secondary" className="gap-1.5 py-1">
                    <Loader2 className="size-3.5 animate-spin" />
                    Mengambil data...
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="py-1">
                    Menampilkan {filteredUsers.length} dari {users.length}{" "}
                    pengguna
                  </Badge>
                )}
              </div>
            )}
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Search Bar */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full max-w-md">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="user-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari pengguna berdasarkan nama, username, atau email..."
                  aria-label="Cari pengguna berdasarkan nama, username, atau email"
                  disabled={isLoading && users.length === 0}
                  className="pr-9 pl-9"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Hapus kata kunci pencarian"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-xs p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>

              {normalizedQuery && !isLoading && !error && (
                <p className="text-xs text-muted-foreground">
                  Hasil filter untuk{" "}
                  <span className="font-medium text-foreground">
                    &ldquo;{searchQuery.trim()}&rdquo;
                  </span>
                </p>
              )}
            </div>

            {/* Loading Status Message */}
            {isLoading && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2.5 rounded-lg border border-dashed bg-muted/30 px-4 py-3 text-sm text-muted-foreground"
              >
                <Loader2 className="size-4 animate-spin text-primary" />
                <span>Sedang mengambil data pengguna dari API...</span>
              </div>
            )}

            {/* Error State */}
            {error ? (
              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertTitle>Gagal Memuat Data Pengguna</AlertTitle>
                <AlertDescription className="mt-1 flex flex-col gap-3">
                  <p>{error}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void fetchUsers()}
                    className="w-fit border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <RefreshCw className="size-3.5" />
                    Coba Lagi
                  </Button>
                </AlertDescription>
              </Alert>
            ) : (
              <UserTable
                users={filteredUsers}
                totalUsers={users.length}
                isLoading={isLoading}
                searchQuery={searchQuery}
                onResetSearch={() => setSearchQuery("")}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default App
