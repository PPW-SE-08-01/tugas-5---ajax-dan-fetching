import { ExternalLink, Mail, Phone, SearchX } from "lucide-react"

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
import type { User } from "@/types/user"

interface UserTableProps {
  users: User[]
  totalUsers: number
  isLoading: boolean
  searchQuery: string
  onResetSearch: () => void
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function highlightMatch(text: string, query: string) {
  const trimmed = query.trim()
  if (!trimmed) return text

  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const parts = text.split(new RegExp(`(${escaped})`, "gi"))

  return parts.map((part, index) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark
        key={index}
        className="rounded-xs bg-amber-200/80 px-0.5 text-foreground"
      >
        {part}
      </mark>
    ) : (
      part
    )
  )
}

export function UserTable({
  users,
  totalUsers,
  isLoading,
  searchQuery,
  onResetSearch,
}: UserTableProps) {
  const trimmedQuery = searchQuery.trim()

  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-muted/50">
            <TableHead className="w-[70px] text-center">ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Username</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Website</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <TableRow key={`skeleton-${index}`}>
                <TableCell className="text-center">
                  <Skeleton className="mx-auto h-5 w-8" />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-8 rounded-full" />
                    <Skeleton className="h-4 w-36" />
                  </div>
                </TableCell>
                <TableCell>
                  <Skeleton className="h-5 w-24 rounded-md" />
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
              </TableRow>
            ))
          ) : users.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={6} className="h-52 text-center">
                <div className="flex flex-col items-center justify-center gap-3 py-6">
                  <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <SearchX className="size-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-medium text-foreground">
                      Data pengguna tidak ditemukan
                    </p>
                    <p className="max-w-md text-sm text-muted-foreground whitespace-normal">
                      {trimmedQuery ? (
                        <>
                          Tidak ada pengguna yang cocok dengan kata kunci{" "}
                          <span className="font-semibold text-foreground">
                            &ldquo;{trimmedQuery}&rdquo;
                          </span>
                          . Coba periksa ejaan atau gunakan kata kunci lain.
                        </>
                      ) : (
                        "Belum ada data pengguna yang tersedia untuk ditampilkan."
                      )}
                    </p>
                  </div>
                  {trimmedQuery && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={onResetSearch}
                      className="mt-1"
                    >
                      Reset Pencarian
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ) : (
            users.map((user) => {
              const websiteUrl = user.website.startsWith("http")
                ? user.website
                : `https://${user.website}`

              return (
                <TableRow key={user.id}>
                  <TableCell className="text-center font-mono text-xs font-medium text-muted-foreground">
                    #{user.id}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div
                        aria-hidden="true"
                        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
                      >
                        {getInitials(user.name)}
                      </div>
                      <span className="font-medium text-foreground">
                        {highlightMatch(user.name, searchQuery)}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-mono font-normal">
                      @{highlightMatch(user.username, searchQuery)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <a
                      href={`mailto:${user.email}`}
                      className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground hover:underline"
                    >
                      <Mail className="size-3.5 shrink-0 text-muted-foreground/70" />
                      <span>{highlightMatch(user.email, searchQuery)}</span>
                    </a>
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <Phone className="size-3.5 shrink-0 text-muted-foreground/70" />
                      {user.phone}
                    </span>
                  </TableCell>
                  <TableCell>
                    <a
                      href={websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary transition-colors hover:underline"
                    >
                      <span>{user.website}</span>
                      <ExternalLink className="size-3 shrink-0 opacity-70" />
                    </a>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>

        {!isLoading && users.length > 0 && (
          <TableCaption className="pb-4">
            Menampilkan {users.length} dari {totalUsers} pengguna (sumber:
            JSONPlaceholder).
          </TableCaption>
        )}
      </Table>
    </div>
  )
}
