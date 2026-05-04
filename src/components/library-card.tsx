import { useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ExternalLink, Plus } from 'lucide-react'
import type { LibraryItem } from '../data/library'
import { easing } from '../utils/easing'

const statusColors: Record<string, string> = {
  read: 'oklch(0.72 0.12 78)',
  reading: 'oklch(0.78 0.13 88)',
  queued: 'oklch(0.54 0.035 72)',
}

interface LibraryCardProps {
  item: LibraryItem
  typeLabel?: string
  statusLabel?: string
  expanded: boolean
  onToggle: () => void
}

export function LibraryCard({
  item,
  typeLabel = item.type,
  statusLabel = item.status,
  expanded,
  onToggle,
}: LibraryCardProps) {
  const contentRef = useRef<HTMLDivElement>(null)
  const isExpandable = !!(item.fullNote || item.link)

  return (
    <motion.div
      layout
      onClick={isExpandable ? onToggle : undefined}
      className={`group relative min-h-full overflow-hidden border border-border transition duration-300 ${
        isExpandable ? 'cursor-pointer' : ''
      } ${
        expanded
          ? 'bg-bg-subtle shadow-2xl shadow-bg/30'
          : isExpandable
            ? 'bg-bg-elevated/75 hover:-translate-y-1 hover:bg-bg-subtle/85'
            : 'bg-bg-elevated/75 hover:bg-bg-subtle/60'
      }`}
      style={{
        borderTopColor: expanded ? item.accent : undefined,
        boxShadow: expanded
          ? `inset 0 1px 0 ${item.accent}45, 0 24px 60px -34px ${item.accent}60`
          : `inset 0 1px 0 rgba(255,255,255,0.03)`,
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
      <div
        className="absolute inset-y-0 left-0 w-3 border-r border-bg/60"
        style={{
          background: `linear-gradient(180deg, ${item.accent}, color-mix(in oklch, ${item.accent} 36%, var(--color-bg)))`,
        }}
      />
      <div className="absolute bottom-0 left-3 right-0 h-px bg-border" />

      <div className="flex min-h-full pl-3">
        <div
          aria-hidden="true"
          className="hidden w-10 shrink-0 items-center justify-center border-r border-border/80 bg-bg/45 sm:flex"
        >
          <span className="rotate-180 text-center font-mono text-[0.62rem] text-fg-subtle [writing-mode:vertical-rl]">
            {item.year} / {item.type}
          </span>
        </div>

        <div className="min-w-0 flex-1 px-5 py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.7rem] text-fg-subtle">
                <span>{typeLabel}</span>
                <span aria-hidden="true">/</span>
                <span style={{ color: statusColors[item.status] }}>{statusLabel}</span>
                <span aria-hidden="true">/</span>
                <span>{item.year}</span>
              </div>

              <h3 className="font-serif text-2xl leading-tight text-fg">{item.title}</h3>
              <p className="mt-2 font-mono text-xs text-fg-muted">{item.author}</p>
            </div>

            {isExpandable && (
              <motion.div
                className="shrink-0 border border-border bg-bg/60 p-2 text-fg-subtle transition-colors group-hover:border-fg-subtle group-hover:text-fg"
                animate={{ rotate: expanded ? 45 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <Plus className="h-4 w-4" />
              </motion.div>
            )}
          </div>

          <p className="mt-5 max-w-xl font-serif text-base leading-7 text-fg-muted">{item.note}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="border border-border bg-bg/50 px-2 py-1 font-mono text-[0.68rem] text-fg-muted transition-colors group-hover:border-fg-subtle group-hover:text-fg"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {isExpandable && (
        <AnimatePresence>
          {expanded && (
            <motion.div
              ref={contentRef}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: easing.text }}
              className="overflow-hidden"
            >
              <div className="border-t border-border bg-bg/35 px-5 pb-5 pt-4 sm:ml-10">
                {item.fullNote && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ delay: 0.08, duration: 0.2 }}
                    className="max-w-2xl font-serif text-base leading-7 text-fg"
                  >
                    {item.fullNote}
                  </motion.p>
                )}
                {item.link && (
                  <motion.a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ delay: 0.16, duration: 0.2 }}
                    className="mt-5 inline-flex items-center gap-2 border border-border px-3 py-2 font-mono text-xs text-fg-muted transition duration-200 hover:border-fg-subtle hover:text-fg active:translate-y-px"
                  >
                    View source
                    <ExternalLink className="h-3.5 w-3.5" />
                  </motion.a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.div>
  )
}
