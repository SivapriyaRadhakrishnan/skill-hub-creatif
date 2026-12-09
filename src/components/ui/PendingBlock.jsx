import { Clock3 } from 'lucide-react'
import Button from './Button'

/** Placeholder for course details that have not been supplied yet. */
export default function PendingBlock({ title, text, cta = null }) {
  return (
    <div className="flex flex-col items-start gap-5 rounded-3xl border border-dashed border-brand/30 bg-blush/40 p-7 sm:flex-row sm:items-center sm:p-8">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-brand shadow-sm">
        <Clock3 className="size-5" aria-hidden="true" />
      </span>
      <div className="flex-1">
        <p className="font-bold text-ink">{title}</p>
        <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{text}</p>
      </div>
      {cta && (
        <Button to={cta.to} variant="outline" arrow className="shrink-0">
          {cta.label}
        </Button>
      )}
    </div>
  )
}
