import { ArrowUpRight, CloudAlert, LoaderCircle, SearchX } from 'lucide-react'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import Avatar from './Avatar'

const columns = ['ID', 'Name', 'Username', 'Email', 'Phone', 'Website']

export default function UserTable({ users, status, keyword, onRetry, onClear }) {
  if (status === 'loading') {
    return (
      <div className="message" role="status">
        <LoaderCircle className="animate-spin" />
        Memuat data pengguna…
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="message" role="alert">
        <CloudAlert size={32} />
        <h2>Data pengguna gagal dimuat</h2>
        <p>Periksa koneksi internet Anda, lalu coba lagi.</p>
        <button className="primary" onClick={onRetry}>Coba lagi</button>
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <div className="message" role="status">
        <SearchX size={32} />
        <h2>{keyword ? 'Pengguna tidak ditemukan' : 'Belum ada data pengguna'}</h2>
        {keyword && (
          <>
            <p>Coba nama, username, atau email lain.</p>
            <button className="primary" onClick={onClear}>Hapus pencarian</button>
          </>
        )}
      </div>
    )
  }

  return (
    <Table aria-label="Data kontak pengguna">
      <TableHeader>
        <TableRow>
          {columns.map(column => (
            <TableHead key={column} scope="col">{column}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map(user => (
          <TableRow key={user.id}>
            <TableCell className="id">{user.id}</TableCell>
            <TableCell className="name">
              <div className="flex items-center gap-3">
                <Avatar username={user.username} />
                {user.name}
              </div>
            </TableCell>
            <TableCell className="username">@{user.username}</TableCell>
            <TableCell data-label="Email">
              <a href={`mailto:${user.email}`}>{user.email}</a>
            </TableCell>
            <TableCell data-label="Phone">{user.phone}</TableCell>
            <TableCell data-label="Website">
              <a className="website" href={`https://${user.website}`}
                target="_blank" rel="noreferrer">
                {user.website} <ArrowUpRight size={15} />
              </a>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
