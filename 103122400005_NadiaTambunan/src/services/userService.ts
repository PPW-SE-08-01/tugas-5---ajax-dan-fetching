import axios from "axios"
import type { User } from "@/types/user"

export const USERS_ENDPOINT = "https://jsonplaceholder.typicode.com/users"

const apiClient = axios.create({
  timeout: 10000,
  headers: {
    Accept: "application/json",
  },
})

/**
 * Mengambil seluruh daftar pengguna dari JSONPlaceholder API menggunakan Axios GET.
 */
export async function getUsers(signal?: AbortSignal): Promise<User[]> {
  const response = await apiClient.get<User[]>(USERS_ENDPOINT, { signal })
  return response.data
}
