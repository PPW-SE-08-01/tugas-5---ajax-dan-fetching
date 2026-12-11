import { Building2, MapPin, RefreshCw, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface HeaderBannerProps {
  totalUsers: number
  filteredCount: number
  uniqueCities: number
  uniqueCompanies: number
  isLoading: boolean
  lastSyncedAt: Date | null
  onRefresh: () => void
}

export function HeaderBanner({
  totalUsers,
  filteredCount,
  uniqueCities,
  uniqueCompanies,
  isLoading,
  lastSyncedAt,
  onRefresh,
}: HeaderBannerProps) {
  const formattedTime = lastSyncedAt
    ? lastSyncedAt.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : null

  return (
    <header className="space-y-6">
      {/* Top Identity Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="teal" className="font-mono text-[11px]">
              103122400005 · Nadia Tambunan
            </Badge>
            <Badge variant="secondary" className="text-[11px]">
              React + Axios + shadcn/ui
            </Badge>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            User<span className="text-teal-700">Lens</span>
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-stone-600">
            Direktori pengguna interaktif berbasis React Hooks yang mengambil
            data dari{" "}
            <code className="rounded bg-stone-200/70 px-1.5 py-0.5 font-mono text-xs text-stone-800">
              jsonplaceholder.typicode.com/users
            </code>{" "}
            dengan pencarian dan penyortiran instan di sisi klien.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-end">
          {formattedTime && !isLoading && (
            <span className="hidden text-xs text-stone-500 md:inline">
              Sinkronisasi: <strong className="font-mono">{formattedTime}</strong>
            </span>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRefresh}
            disabled={isLoading}
            className="gap-2"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-teal-700 ${
                isLoading ? "animate-spin" : ""
              }`}
            />
            {isLoading ? "Memuat..." : "Segarkan Data"}
          </Button>
        </div>
      </div>

      {/* Summary Metric Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3.5 rounded-xl border border-border bg-card px-4 py-3.5 shadow-2xs">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">
              Pengguna Ditampilkan
            </p>
            <p className="text-xl font-bold text-stone-900">
              {isLoading ? "—" : filteredCount}
              <span className="ml-1.5 text-xs font-normal text-stone-500">
                / {isLoading ? "—" : totalUsers} total
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-xl border border-border bg-card px-4 py-3.5 shadow-2xs">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">Kota Terdaftar</p>
            <p className="text-xl font-bold text-stone-900">
              {isLoading ? "—" : uniqueCities}
              <span className="ml-1.5 text-xs font-normal text-stone-500">
                lokasi
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-xl border border-border bg-card px-4 py-3.5 shadow-2xs">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-700">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">Perusahaan</p>
            <p className="text-xl font-bold text-stone-900">
              {isLoading ? "—" : uniqueCompanies}
              <span className="ml-1.5 text-xs font-normal text-stone-500">
                entitas
              </span>
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
