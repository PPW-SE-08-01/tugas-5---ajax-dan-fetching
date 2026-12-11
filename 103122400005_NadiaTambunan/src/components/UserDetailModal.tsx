import { useEffect, useState } from "react"
import {
  Building2,
  Check,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  X,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { User } from "@/types/user"

interface UserDetailModalProps {
  user: User | null
  onClose: () => void
}

export function UserDetailModal({ user, onClose }: UserDetailModalProps) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null)

  useEffect(() => {
    if (!user) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [user, onClose])

  if (!user) return null

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField(null), 1800)
    } catch {
      // Clipboard API tidak tersedia di beberapa konteks non-HTTPS
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Modal */}
        <div className="flex items-start justify-between gap-4 border-b border-border bg-stone-50/90 px-6 py-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="teal" className="font-mono text-[11px]">
                ID #{String(user.id).padStart(2, "0")}
              </Badge>
              <Badge variant="secondary" className="font-mono text-[11px]">
                @{user.username}
              </Badge>
            </div>
            <h2
              id="user-detail-title"
              className="text-xl font-bold tracking-tight text-stone-900"
            >
              {user.name}
            </h2>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Tutup detail"
            className="shrink-0 text-stone-500 hover:text-stone-900"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Isi Detail */}
        <div className="space-y-5 px-6 py-5">
          {/* Kontak */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Informasi Kontak
            </h3>
            <div className="space-y-2 rounded-xl border border-border bg-stone-50/50 p-3.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 truncate">
                  <Mail className="h-4 w-4 shrink-0 text-teal-700" />
                  <a
                    href={`mailto:${user.email}`}
                    className="truncate text-teal-700 hover:underline"
                  >
                    {user.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy(user.email, "email")}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-stone-500 hover:bg-stone-200/70 hover:text-stone-800 cursor-pointer"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-700" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Salin
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 truncate">
                  <Phone className="h-4 w-4 shrink-0 text-teal-700" />
                  <span className="truncate font-mono text-xs text-stone-700">
                    {user.phone}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy(user.phone, "phone")}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-stone-500 hover:bg-stone-200/70 hover:text-stone-800 cursor-pointer"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-700" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Salin
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-teal-700" />
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-stone-700 hover:text-teal-700 hover:underline"
                >
                  {user.website}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Alamat & Perusahaan */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5 rounded-xl border border-border p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <MapPin className="h-3.5 w-3.5 text-amber-600" />
                Alamat
              </div>
              <p className="text-sm font-medium text-stone-900">
                {user.address.street}, {user.address.suite}
              </p>
              <p className="text-xs text-stone-600">
                {user.address.city} · {user.address.zipcode}
              </p>
              <p className="pt-1 font-mono text-[11px] text-stone-400">
                Geo: {user.address.geo.lat}, {user.address.geo.lng}
              </p>
            </div>

            <div className="space-y-1.5 rounded-xl border border-border p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                <Building2 className="h-3.5 w-3.5 text-teal-700" />
                Perusahaan
              </div>
              <p className="text-sm font-medium text-stone-900">
                {user.company.name}
              </p>
              <p className="text-xs italic text-stone-600">
                &ldquo;{user.company.catchPhrase}&rdquo;
              </p>
              <p className="pt-1 text-[11px] text-stone-400">
                {user.company.bs}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Modal */}
        <div className="flex justify-end border-t border-border bg-stone-50/70 px-6 py-3.5">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Tutup
          </Button>
        </div>
      </div>
    </div>
  )
}
