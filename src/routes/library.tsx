import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { BookOpen, Bookmark, Library, Search } from 'lucide-react'
import { libraryItems } from '../data/library'
import { LibraryCard } from '../components/library-card'
import { useSearch, type SearchItem } from '../context/search-context'
import { SearchTrigger } from '../components/search-trigger'
import { easing } from '../utils/easing'

const typeFilterOptions = ['All', 'Books', 'Papers', 'Articles'] as const
const statusFilterOptions = ['All', 'Reading', 'Read', 'Queued'] as const

const typeMap: Record<string, 'book' | 'paper' | 'article'> = {
  Books: 'book',
  Papers: 'paper',
  Articles: 'article',
}

const statusMap: Record<string, 'read' | 'reading' | 'queued'> = {
  Reading: 'reading',
  Read: 'read',
  Queued: 'queued',
}

const statusCopy = {
  reading: 'open on the desk',
  read: 'marked and kept',
  queued: 'waiting on a shelf',
}

const typeCopy = {
  book: 'bound volume',
  paper: 'research file',
  article: 'field note',
}

export const Route = createFileRoute('/library')({
  component: LibraryPage,
})

function LibraryPage() {
  const [activeTypeFilter, setActiveTypeFilter] = useState('All')
  const [activeStatusFilter, setActiveStatusFilter] = useState('All')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)
  const { setItems } = useSearch()

  useEffect(() => {
    setLoaded(true)
  }, [])

  useEffect(() => {
    const searchItems: SearchItem[] = libraryItems.map((item) => ({
      id: item.id,
      type: item.type,
      title: item.title,
      subtitle: `${item.author} · ${item.year}`,
      description: item.note,
      url: '/library',
      tags: item.tags,
      accent: item.accent,
      scrollToId: `library-${item.id}`,
    }))
    setItems(searchItems)
  }, [setItems])

  const filtered = libraryItems.filter((item) => {
    const typeMatch = activeTypeFilter === 'All' || item.type === typeMap[activeTypeFilter]
    const statusMatch =
      activeStatusFilter === 'All' || item.status === statusMap[activeStatusFilter]
    return typeMatch && statusMatch
  })

  const readingItems = libraryItems.filter((item) => item.status === 'reading')
  const readItems = libraryItems.filter((item) => item.status === 'read')
  const queuedItems = libraryItems.filter((item) => item.status === 'queued')
  const leadItem = readingItems[0] ?? readItems[0] ?? libraryItems[0]
  const shelfItems = libraryItems.slice(0, 14)
  const allTags = new Set(libraryItems.flatMap((item) => item.tags)).size

  return (
    <main className="min-h-dvh overflow-hidden px-5 pb-28 pt-28 sm:px-6 lg:pt-36">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easing.primary }}
          className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(22rem,0.72fr)] lg:items-end"
        >
          <section aria-labelledby="library-title">
            <div className="mb-8 flex items-center justify-between gap-4">
              <p className="font-mono text-xs text-fg-subtle">personal reading room / catalog</p>
              <SearchTrigger />
            </div>
            <h1
              id="library-title"
              className="max-w-5xl font-serif text-[clamp(4.2rem,15vw,13rem)] leading-[0.78] text-fg"
            >
              Library
            </h1>
            <div className="mt-8 max-w-2xl border-l border-accent/50 pl-5">
              <p className="font-serif text-2xl leading-snug text-fg sm:text-3xl">
                A working shelf of books, papers, and essays that keep changing how I build.
              </p>
              <p className="mt-4 max-w-xl text-base leading-8 text-fg-muted">
                The page behaves like a small catalog: some titles are finished and annotated, some
                are open, and the rest are waiting their turn.
              </p>
            </div>
          </section>

          <aside
            aria-label="Library shelf summary"
            className="relative border border-border bg-bg-elevated/70 p-4 shadow-2xl shadow-bg/40 backdrop-blur"
          >
            <div className="absolute -left-6 top-8 hidden h-40 w-6 border-y border-l border-border bg-bg-subtle/70 lg:block" />
            <div className="border border-border/80 bg-bg p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-fg-subtle">currently open</p>
                  <h2 className="mt-2 font-serif text-3xl leading-none text-fg">
                    {leadItem.title}
                  </h2>
                </div>
                <BookOpen className="h-6 w-6 text-accent" />
              </div>
              <p className="mt-4 text-sm leading-7 text-fg-muted">{leadItem.note}</p>
              <div className="mt-6 grid grid-cols-3 border-t border-border pt-4 font-mono text-xs">
                <span>
                  <strong className="block text-lg font-medium text-fg">
                    {libraryItems.length}
                  </strong>
                  items
                </span>
                <span>
                  <strong className="block text-lg font-medium text-fg">{allTags}</strong>
                  subjects
                </span>
                <span>
                  <strong className="block text-lg font-medium text-fg">
                    {readingItems.length}
                  </strong>
                  open
                </span>
                <span className="col-span-3 mt-4 border-t border-border pt-3">
                  <strong className="block text-lg font-medium text-fg">
                    {queuedItems.length}
                  </strong>
                  waiting on the shelf
                </span>
              </div>
            </div>
            <div className="mt-4 flex h-44 items-end gap-1 border-x border-b border-border bg-[linear-gradient(to_bottom,transparent_0_78%,color-mix(in_oklch,var(--color-border)_80%,transparent)_78%_80%,transparent_80%)] px-4 pb-4">
              {shelfItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setExpandedId(item.id)
                    document
                      .getElementById(`library-${item.id}`)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  }}
                  aria-label={`Jump to ${item.title}`}
                  className="group min-w-0 flex-1 origin-bottom transition-transform duration-300 hover:-translate-y-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:translate-y-0"
                  style={{ height: `${58 + (index % 5) * 11}%` }}
                >
                  <span
                    className="block h-full border border-bg/60 shadow-lg shadow-bg/30"
                    style={{
                      background: `linear-gradient(90deg, color-mix(in oklch, ${item.accent} 74%, var(--color-bg-elevated)), color-mix(in oklch, ${item.accent} 34%, var(--color-bg-subtle)))`,
                    }}
                  />
                </button>
              ))}
            </div>
          </aside>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easing.primary, delay: 0.15 }}
          className="mt-20 grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]"
        >
          <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Library filters">
            <div className="border border-border bg-bg-elevated/60 p-5">
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <Library className="h-4 w-4 text-accent" />
                <p className="font-mono text-xs text-fg-subtle">catalog drawers</p>
              </div>

              <div className="mt-5 space-y-6">
                <div>
                  <p className="mb-3 font-mono text-xs text-fg-subtle">format</p>
                  <div className="grid grid-cols-2 gap-2">
                    {typeFilterOptions.map((option, i) => (
                      <motion.button
                        key={option}
                        type="button"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.04 }}
                        onClick={() => {
                          setActiveTypeFilter(option)
                          setExpandedId(null)
                        }}
                        className={`border px-3 py-2 text-left font-mono text-xs transition duration-200 active:translate-y-px ${
                          activeTypeFilter === option
                            ? 'border-accent bg-accent/10 text-fg'
                            : 'border-border text-fg-muted hover:border-fg-subtle hover:text-fg'
                        }`}
                      >
                        {option}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 font-mono text-xs text-fg-subtle">shelf</p>
                  <div className="space-y-2">
                    {statusFilterOptions.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setActiveStatusFilter(option)
                          setExpandedId(null)
                        }}
                        className={`flex w-full items-center justify-between border px-3 py-2 text-left font-mono text-xs transition duration-200 active:translate-y-px ${
                          activeStatusFilter === option
                            ? 'border-accent bg-accent/10 text-fg'
                            : 'border-border text-fg-muted hover:border-fg-subtle hover:text-fg'
                        }`}
                      >
                        <span>{option}</span>
                        <span>
                          {option === 'All'
                            ? libraryItems.length
                            : libraryItems.filter((item) => item.status === statusMap[option])
                                .length}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 border border-border/80 bg-bg/60 p-5">
              <div className="flex items-start gap-3">
                <Search className="mt-1 h-4 w-4 text-fg-subtle" />
                <p className="text-sm leading-6 text-fg-muted">
                  Search opens the full command palette. Filters only reshape this room.
                </p>
              </div>
            </div>
          </aside>

          <section aria-label="Library catalog" className="min-w-0">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs text-fg-subtle">
                  showing {filtered.length} of {libraryItems.length}
                </p>
                <h2 className="mt-2 font-serif text-4xl leading-none text-fg">Shelf ledger</h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-fg-muted">
                Click any marked title for the longer note or original source.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filtered.map((item, i) => (
                  <motion.div
                    key={item.id}
                    id={`library-${item.id}`}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22, delay: i * 0.015 }}
                  >
                    <LibraryCard
                      item={item}
                      typeLabel={typeCopy[item.type]}
                      statusLabel={statusCopy[item.status]}
                      expanded={expandedId === item.id}
                      onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filtered.length === 0 && (
              <div className="border border-dashed border-border py-16 text-center">
                <Bookmark className="mx-auto h-5 w-5 text-fg-subtle" />
                <p className="mt-4 font-mono text-sm text-fg-muted">No titles match this drawer.</p>
              </div>
            )}
          </section>
        </motion.div>
      </div>
    </main>
  )
}
