import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function SearchInput({ query, onChange, totalCount, filteredCount }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex w-full items-center gap-2 sm:max-w-sm">
        <label htmlFor="search-users" className="sr-only">
          Cari pengguna berdasarkan nama
        </label>
        <Input
          id="search-users"
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Cari nama pengguna (mis. Leanne, Ervin)..."
          className="h-9 rounded-[4px] border-[#d6d3cd] bg-white text-sm text-[#18181b] placeholder:text-[#78716c] focus-visible:border-[#1d4ed8] focus-visible:ring-2 focus-visible:ring-[#1d4ed8]/20"
        />
        {query && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onChange("")}
            className="h-9 rounded-[4px] border-[#d6d3cd] bg-[#fbfaf7] text-[#18181b] hover:bg-[#ece9e2]"
          >
            Reset
          </Button>
        )}
      </div>

      <p className="text-xs text-[#57534e] tabular-nums">
        Menampilkan{" "}
        <span className="font-semibold text-[#18181b]">{filteredCount}</span>{" "}
        dari{" "}
        <span className="font-semibold text-[#18181b]">{totalCount}</span>{" "}
        pengguna
      </p>
    </div>
  );
}

export default SearchInput;