import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const HEX_RE = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i

function normalizeHex(value: string): string | null {
  const match = value.trim().match(HEX_RE)
  if (!match) return null
  let hex = match[1]
  if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("")
  return `#${hex.toUpperCase()}`
}

interface HexColorInputProps {
  value: string
  onChange: (value: string) => void
  className?: string
}

export function HexColorInput({ value, onChange, className }: HexColorInputProps) {
  const [draft, setDraft] = useState(value.replace(/^#/, "").toUpperCase())

  useEffect(() => {
    // Sync when the color changes from outside (presets / color picker)
    if (normalizeHex(draft) !== normalizeHex(value)) {
      setDraft(value.replace(/^#/, "").toUpperCase())
    }
  }, [value])

  const isValid = normalizeHex(draft) !== null

  return (
    <div className={cn("relative w-28", className)}>
      <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-sm text-muted-foreground">
        #
      </span>
      <Input
        value={draft}
        maxLength={7}
        spellCheck={false}
        autoComplete="off"
        aria-label="Cor em hexadecimal"
        aria-invalid={!isValid}
        placeholder="6B7280"
        className="h-7 pl-6 font-mono text-xs uppercase"
        onChange={(e) => {
          const next = e.target.value.replace(/[^0-9a-f#]/gi, "").replace(/(?!^)#/g, "")
          setDraft(next.replace(/^#/, "").toUpperCase())
          const hex = normalizeHex(next)
          if (hex) onChange(hex)
        }}
        onBlur={() => {
          if (!isValid) setDraft(value.replace(/^#/, "").toUpperCase())
        }}
      />
    </div>
  )
}
