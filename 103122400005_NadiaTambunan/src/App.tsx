import { useEffect, useMemo, useRef, useState } from "react"
import { HeaderBanner } from "@/components/HeaderBanner"
import { SearchToolbar } from "@/components/SearchToolbar"
import { UserDetailModal } from "@/components/UserDetailModal"
import { UsersTable } from "@/components/UsersTable"
import { useUsers } from "@/hooks/useUsers"
import type { SearchScope, SortConfig, SortKey, User } from "@/types/user"

export default function App() {
  const { users, isLoading, error, lastSyncedAt, refetch } = useUsers()

  const [searchQuery, setSearchQuery] = useState<string>("")
  const [searchScope, setSearchScope] = useState<SearchScope>("name")
  const [selectedCity, setSelectedCity] = useState<string>("all")
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    key: "id",
    direction: "asc",
  })
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  const searchInputRef = useRef<HTMLInputElement>(null)

  // Pintasan keyboard "/" untuk langsung fokus ke kolom pencarian
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (
        event.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA" &&
        !selectedUser
      ) {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }

    window.addEventListener("keydown", handleShortcut)
    return () => window.removeEventListener("keydown", handleShortcut)
  }, [selectedUser])

  const cities = useMemo(() => {
    return Array.from(new Set(users.map((user) => user.address.city))).sort(
      (a, b) => a.localeCompare(b)
    )
  }, [users])

  const uniqueCompanies = useMemo(() => {
    return new Set(users.map((user) => user.company.name)).size
  }, [users])

  // Pencarian, filter kota, dan pengurutan dilakukan 100% secara client-side
  const filteredAndSortedUsers = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase()

    const filtered = users.filter((user) => {
      if (selectedCity !== "all" && user.address.city !== selectedCity) {
        return false
      }

      if (!keyword) return true

      switch (searchScope) {
        case "name":
          return user.name.toLowerCase().includes(keyword)
        case "username":
          return user.username.toLowerCase().includes(keyword)
        case "email":
          return user.email.toLowerCase().includes(keyword)
        case "all":
          return (
            user.name.toLowerCase().includes(keyword) ||
            user.username.toLowerCase().includes(keyword) ||
            user.email.toLowerCase().includes(keyword) ||
            user.phone.toLowerCase().includes(keyword) ||
            user.website.toLowerCase().includes(keyword)
          )
      }
    })

    return [...filtered].sort((a, b) => {
      const multiplier = sortConfig.direction === "asc" ? 1 : -1
      if (sortConfig.key === "id") {
        return (a.id - b.id) * multiplier
      }
      return a[sortConfig.key].localeCompare(b[sortConfig.key]) * multiplier
    })
  }, [users, searchQuery, searchScope, selectedCity, sortConfig])

  const handleSortChange = (key: SortKey) => {
    setSortConfig((prev) =>
      prev.key === key
        ? { key, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" }
    )
  }

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCity !== "all" ||
    searchScope !== "name"

  const handleResetFilters = () => {
    setSearchQuery("")
    setSelectedCity("all")
    setSearchScope("name")
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <HeaderBanner
          totalUsers={users.length}
          filteredCount={filteredAndSortedUsers.length}
          uniqueCities={cities.length}
          uniqueCompanies={uniqueCompanies}
          isLoading={isLoading}
          lastSyncedAt={lastSyncedAt}
          onRefresh={() => void refetch()}
        />

        <main className="space-y-4">
          <SearchToolbar
            searchInputRef={searchInputRef}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchScope={searchScope}
            onSearchScopeChange={setSearchScope}
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
            cities={cities}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={handleResetFilters}
            disabled={isLoading || Boolean(error)}
          />

          <UsersTable
            users={filteredAndSortedUsers}
            totalUsers={users.length}
            isLoading={isLoading}
            error={error}
            searchQuery={searchQuery}
            searchScope={searchScope}
            selectedCity={selectedCity}
            sortConfig={sortConfig}
            onSortChange={handleSortChange}
            onRetry={() => void refetch()}
            onResetFilters={handleResetFilters}
            onSelectUser={setSelectedUser}
          />
        </main>

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-border/70 pt-5 text-xs text-stone-500 sm:flex-row">
          <p>
            Tugas 5 PPW — React Data Fetching &amp; Client-Side Search
          </p>
          <p className="font-mono">
            Nadia Tambunan (103122400005)
          </p>
        </footer>
      </div>

      <UserDetailModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </div>
  )
}
