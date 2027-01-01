import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function UsersTable({ users, loading, error, searchQuery, onRetry }) {
  if (loading) {
    return (
      <div className="rounded-[6px] border border-[#d6d3cd] bg-[#fbfaf7] p-8 text-left">
        <p className="text-sm font-medium text-[#18181b]">
          Memuat data pengguna...
        </p>
        <p className="mt-1 text-xs text-[#57534e]">
          Mengambil data dari JSONPlaceholder API.
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-[6px] border border-red-300 bg-red-50/70 p-6 text-left"
      >
        <p className="text-sm font-semibold text-red-900">
          Gagal memuat data pengguna
        </p>
        <p className="mt-1 text-sm text-red-800/80">{error}</p>
        {onRetry && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRetry}
            className="mt-4 rounded-[4px] border-red-300 bg-white text-red-900 hover:bg-red-100/60"
          >
            Coba Lagi
          </Button>
        )}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="rounded-[6px] border border-[#d6d3cd] bg-[#fbfaf7] p-8 text-left">
        <p className="text-sm font-medium text-[#18181b]">
          Data pengguna tidak ditemukan
        </p>
        <p className="mt-1 text-xs text-[#57534e]">
          Tidak ada hasil untuk kata kunci &ldquo;{searchQuery}&rdquo;.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[6px] border border-[#d6d3cd] bg-[#fbfaf7]">
      <Table>
        <TableHeader className="bg-[#ece9e2]/75">
          <TableRow className="border-[#d6d3cd] hover:bg-transparent">
            <TableHead className="w-14 px-4 py-3 text-[11px] font-semibold tracking-wider text-[#57534e] uppercase">
              ID
            </TableHead>
            <TableHead className="px-4 py-3 text-[11px] font-semibold tracking-wider text-[#57534e] uppercase">
              Name
            </TableHead>
            <TableHead className="px-4 py-3 text-[11px] font-semibold tracking-wider text-[#57534e] uppercase">
              Username
            </TableHead>
            <TableHead className="px-4 py-3 text-[11px] font-semibold tracking-wider text-[#57534e] uppercase">
              Email
            </TableHead>
            <TableHead className="px-4 py-3 text-[11px] font-semibold tracking-wider text-[#57534e] uppercase">
              Phone
            </TableHead>
            <TableHead className="px-4 py-3 text-[11px] font-semibold tracking-wider text-[#57534e] uppercase">
              Website
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow
              key={user.id}
              className="border-[#e5e2dc] transition-colors hover:bg-[#f4f2ed]"
            >
              <TableCell className="px-4 py-3 font-mono text-xs text-[#57534e] tabular-nums">
                {user.id}
              </TableCell>
              <TableCell className="px-4 py-3 font-medium whitespace-nowrap text-[#18181b]">
                {user.name}
              </TableCell>
              <TableCell className="px-4 py-3 whitespace-nowrap text-[#57534e]">
                @{user.username}
              </TableCell>
              <TableCell className="px-4 py-3 text-[#18181b]">
                {user.email}
              </TableCell>
              <TableCell className="px-4 py-3 whitespace-nowrap text-[#57534e] tabular-nums">
                {user.phone}
              </TableCell>
              <TableCell className="px-4 py-3 whitespace-nowrap">
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#1d4ed8] underline-offset-4 hover:underline"
                >
                  {user.website}
                </a>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default UsersTable;