import type { RefObject } from "react"
import { Filter, RotateCcw, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { SearchScope } from "@/types/user"

interface SearchToolbarProps {
  searchInputRef: RefObject<HTMLInputElement | null>
  searchQuery: string
  onSearchChange: (value: string) => void
  searchScope: SearchScope
  onSearchScopeChange: (scope: SearchScope) => void
  selectedCity: string
  onCityChange: (city: string) => void
  cities: string[]
  hasActiveFilters: boolean
  onResetFilters: () => void
  disabled: boolean
}

const SCOPE_OPTIONS: { value: SearchScope; label: string }[] = [
  { value: "name", label: "Nama" },
  { value: "username", label: "Username" },
  { value: "email", label: "Email" },
  { value: "all", label: "Semua" },
]

const SCOPE_PLACEHOLDER: Record<SearchScope, string> = {
  name: "Cari berdasarkan nama pengguna... (tekan /)",
  username: "Cari berdasarkan username... (tekan /)",
  email: "Cari berdasarkan alamat email... (tekan /)",
  all: "Cari nama, username, email, telepon, atau website...",
}

export function SearchToolbar({
  searchInputRef,
  searchQuery,
  onSearchChange,
  searchScope,
  onSearchScopeChange,
  selectedCity,
  onCityChange,
  cities,
  hasActiveFilters,
  onResetFilters,
  disabled,
}: SearchToolbarProps) {
  return (
    <div className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-2xs">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        {/* Input Pencarian */}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <Input
            ref={searchInputRef}
            id="user-search-input"
            type="text"
            aria-label="Cari pengguna"
            placeholder={SCOPE_PLACEHOLDER[searchScope]}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            disabled={disabled}
            className="pr-9 pl-10"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Hapus kata kunci"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Filter Kota (Client-side) */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex items-center">
            <Filter className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-stone-400" />
            <select
              aria-label="Filter berdasarkan kota"
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              disabled={disabled}
              className="h-10 rounded-lg border border-input bg-card pr-8 pl-8 text-sm text-foreground shadow-2xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 disabled:opacity-50 cursor-pointer"
            >
              <option value="all">Semua Kota</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onResetFilters}
              className="h-10 gap-1.5 text-stone-600 hover:text-stone-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Pilihan Cakupan Pencarian */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-medium text-stone-500">
            Cari di:
          </span>
          {SCOPE_OPTIONS.map((option) => {
            const active = searchScope === option.value
            return (
              <button
                key={option.value}
                type="button"
                disabled={disabled}
                onClick={() => onSearchScopeChange(option.value)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50 ${
                  active
                    ? "bg-teal-700 text-white shadow-2xs"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200/80 hover:text-stone-900"
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>

        <p className="text-xs text-stone-400">
          Klik baris pengguna untuk melihat detail alamat &amp; perusahaan
        </p>
      </div>
    </div>
  )
}
