import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronRight,
  ExternalLink,
  Mail,
  RotateCcw,
  SearchX,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { HighlightText } from "@/components/HighlightText"
import type { SearchScope, SortConfig, SortKey, User } from "@/types/user"

interface UsersTableProps {
  users: User[]
  totalUsers: number
  isLoading: boolean
  error: string | null
  searchQuery: string
  searchScope: SearchScope
  selectedCity: string
  sortConfig: SortConfig
  onSortChange: (key: SortKey) => void
  onRetry: () => void
  onResetFilters: () => void
  onSelectUser: (user: User) => void
}

const AVATAR_PALETTE = [
  "bg-teal-100 text-teal-800 border-teal-200",
  "bg-amber-100 text-amber-800 border-amber-200",
  "bg-emerald-100 text-emerald-800 border-emerald-200",
  "bg-orange-100 text-orange-800 border-orange-200",
  "bg-cyan-100 text-cyan-800 border-cyan-200",
  "bg-rose-100 text-rose-800 border-rose-200",
]

function getInitials(name: string): string {
  const clean = name.replace(/^(Mrs\.|Mr\.|Ms\.|Dr\.)\s+/i, "").trim()
  const words = clean.split(/\s+/)
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase()
  }
  return clean.slice(0, 2).toUpperCase()
}

export function UsersTable({
  users,
  totalUsers,
  isLoading,
  error,
  searchQuery,
  searchScope,
  selectedCity,
  sortConfig,
  onSortChange,
  onRetry,
  onResetFilters,
  onSelectUser,
}: UsersTableProps) {
  const renderSortIcon = (key: SortKey) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-stone-400" />
    }
    return sortConfig.direction === "asc" ? (
      <ArrowUp className="h-3.5 w-3.5 text-teal-700" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-teal-700" />
    )
  }

  const shouldHighlight = (field: "name" | "username" | "email" | "other") => {
    if (!searchQuery.trim()) return false
    if (searchScope === "all") return true
    return searchScope === field
  }

  if (error) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center justify-center gap-4 rounded-xl border border-red-200 bg-red-50/70 px-6 py-12 text-center"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
          <AlertCircle className="h-6 w-6" />
        </div>
        <div className="max-w-md space-y-1">
          <h2 className="text-base font-semibold text-red-900">
            Gagal Memuat Data Pengguna
          </h2>
          <p className="text-sm text-red-700">{error}</p>
        </div>
        <Button
          type="button"
          variant="destructive"
          size="sm"
          onClick={onRetry}
          className="gap-2"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Coba Muat Ulang
        </Button>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xs">
      <Table>
        <TableHeader>
          <TableRow className="bg-stone-100/70 hover:bg-stone-100/70">
            <TableHead className="w-[76px]">
              <button
                type="button"
                onClick={() => onSortChange("id")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-600 hover:text-stone-900 cursor-pointer"
              >
                ID {renderSortIcon("id")}
              </button>
            </TableHead>
            <TableHead>
              <button
                type="button"
                onClick={() => onSortChange("name")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-600 hover:text-stone-900 cursor-pointer"
              >
                Name {renderSortIcon("name")}
              </button>
            </TableHead>
            <TableHead>
              <button
                type="button"
                onClick={() => onSortChange("username")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-600 hover:text-stone-900 cursor-pointer"
              >
                Username {renderSortIcon("username")}
              </button>
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-stone-600">
              Email
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-stone-600">
              Phone
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wider text-stone-600">
              Website
            </TableHead>
            <TableHead className="w-10" aria-label="Detail" />
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <TableRow key={index} className="hover:bg-transparent">
                <TableCell>
                  <Skeleton className="h-5 w-8" />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <div className="space-y-1.5">
                      <Skeleton className="h-4 w-36" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Skeleton className="h-6 w-24 rounded-full" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-44" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-32" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-28" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-4" />
                </TableCell>
              </TableRow>
            ))
          ) : users.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={7} className="py-14 text-center">
                <div className="mx-auto flex max-w-md flex-col items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-stone-400">
                    <SearchX className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-stone-800">
                      Data pengguna tidak ditemukan
                    </p>
                    <p className="text-xs leading-relaxed text-stone-500">
                      Tidak ada hasil yang cocok
                      {searchQuery.trim() ? (
                        <>
                          {" "}
                          untuk kata kunci{" "}
                          <span className="font-semibold text-stone-800">
                            &ldquo;{searchQuery.trim()}&rdquo;
                          </span>
                        </>
                      ) : null}
                      {selectedCity !== "all" ? (
                        <>
                          {" "}
                          di kota{" "}
                          <span className="font-semibold text-stone-800">
                            {selectedCity}
                          </span>
                        </>
                      ) : null}
                      .
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={onResetFilters}
                    className="mt-1 gap-1.5"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Pencarian
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            users.map((user) => {
              const avatarClass =
                AVATAR_PALETTE[(user.id - 1) % AVATAR_PALETTE.length]
              return (
                <TableRow
                  key={user.id}
                  onClick={() => onSelectUser(user)}
                  className="group cursor-pointer hover:bg-teal-50/40"
                >
                  <TableCell className="font-mono text-xs font-medium text-stone-500">
                    #{String(user.id).padStart(2, "0")}
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${avatarClass}`}
                      >
                        {getInitials(user.name)}
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-stone-900">
                          {shouldHighlight("name") ? (
                            <HighlightText
                              text={user.name}
                              query={searchQuery}
                            />
                          ) : (
                            user.name
                          )}
                        </p>
                        <p className="text-xs text-stone-500">
                          {user.address.city}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge variant="secondary" className="font-mono text-xs">
                      @
                      {shouldHighlight("username") ? (
                        <HighlightText
                          text={user.username}
                          query={searchQuery}
                        />
                      ) : (
                        user.username
                      )}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <a
                      href={`mailto:${user.email}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-sm text-teal-700 hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-teal-600/70" />
                      {shouldHighlight("email") ? (
                        <HighlightText text={user.email} query={searchQuery} />
                      ) : (
                        user.email
                      )}
                    </a>
                  </TableCell>

                  <TableCell className="font-mono text-xs text-stone-600">
                    {shouldHighlight("other") ? (
                      <HighlightText text={user.phone} query={searchQuery} />
                    ) : (
                      user.phone
                    )}
                  </TableCell>

                  <TableCell>
                    <a
                      href={`https://${user.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-mono text-xs text-stone-700 hover:text-teal-700 hover:underline"
                    >
                      {shouldHighlight("other") ? (
                        <HighlightText
                          text={user.website}
                          query={searchQuery}
                        />
                      ) : (
                        user.website
                      )}
                      <ExternalLink className="h-3 w-3 text-stone-400" />
                    </a>
                  </TableCell>

                  <TableCell className="text-right">
                    <ChevronRight className="ml-auto h-4 w-4 text-stone-300 transition-transform group-hover:translate-x-0.5 group-hover:text-teal-700" />
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>

        {!isLoading && (
          <TableCaption className="border-t border-border/70 bg-stone-50/60 px-4 py-3 mt-0 text-left text-xs">
            Menampilkan <strong className="text-stone-800">{users.length}</strong>{" "}
            dari <strong className="text-stone-800">{totalUsers}</strong> pengguna
            {searchQuery.trim()
              ? ` · filter aktif: "${searchQuery.trim()}"`
              : " · seluruh data diproses di sisi klien"}
          </TableCaption>
        )}
      </Table>
    </div>
  )
}
