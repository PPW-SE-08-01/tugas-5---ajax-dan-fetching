import { useCallback, useEffect, useState } from "react"
import axios from "axios"
import { getUsers } from "@/services/userService"
import type { User } from "@/types/user"

interface UseUsersReturn {
  users: User[]
  isLoading: boolean
  error: string | null
  lastSyncedAt: Date | null
  refetch: () => Promise<void>
}

export function useUsers(): UseUsersReturn {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null)

  const loadUsers = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true)
    setError(null)

    try {
      const data = await getUsers(signal)
      setUsers(data)
      setLastSyncedAt(new Date())
    } catch (err) {
      if (
        axios.isCancel(err) ||
        (axios.isAxiosError(err) && err.code === "ERR_CANCELED")
      ) {
        return
      }

      if (axios.isAxiosError(err)) {
        if (err.code === "ECONNABORTED") {
          setError(
            "Permintaan ke server melebihi batas waktu. Periksa koneksi internet lalu coba lagi."
          )
        } else if (err.response) {
          setError(
            `Server mengembalikan error (${err.response.status}). Gagal memuat data pengguna.`
          )
        } else {
          setError(
            "Tidak dapat terhubung ke JSONPlaceholder API. Pastikan koneksi internet aktif."
          )
        }
      } else {
        setError("Terjadi kesalahan tak terduga saat memuat data pengguna.")
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false)
      }
    }
  }, [])

  // Jalankan request GET ke API satu kali saat komponen pertama kali dimuat
  useEffect(() => {
    const controller = new AbortController()
    void loadUsers(controller.signal)

    return () => {
      controller.abort()
    }
  }, [loadUsers])

  const refetch = useCallback(async () => {
    await loadUsers()
  }, [loadUsers])

  return { users, isLoading, error, lastSyncedAt, refetch }
}
