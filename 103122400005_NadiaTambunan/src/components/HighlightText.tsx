interface HighlightTextProps {
  text: string
  query: string
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

export function HighlightText({ text, query }: HighlightTextProps) {
  const trimmed = query.trim()
  if (!trimmed) {
    return <>{text}</>
  }

  const regex = new RegExp(`(${escapeRegExp(trimmed)})`, "gi")
  const parts = text.split(regex)

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === trimmed.toLowerCase() ? (
          <mark
            key={index}
            className="rounded-xs bg-amber-200/80 px-0.5 text-stone-900"
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  )
}
