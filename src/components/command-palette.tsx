import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Code2,
  CornerDownLeft,
  FileText,
  Newspaper,
  PenLine,
  Search,
  X,
} from 'lucide-react'
import { useSearch, type SearchItem } from '../context/search-context'
import { useFuzzySearch } from '../hooks/use-fuzzy-search'
import { useToast } from './toast'

const typeIcons: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  project: Code2,
  book: BookOpen,
  paper: FileText,
  article: Newspaper,
  blog: PenLine,
}

const typeLabels: Record<string, string> = {
  project: 'project',
  book: 'book',
  paper: 'paper',
  article: 'article',
  blog: 'writing',
}

const destinationLabel = (item: SearchItem) => {
  if (item.type === 'project') return 'projects'
  if (item.type === 'blog') return 'blog'
  if (item.type === 'book' || item.type === 'paper' || item.type === 'article') return 'library'
  return item.url.replace('/', '') || 'home'
}

type NormalizedResult = {
  item: SearchItem
  matches?: unknown
}

function HighlightedText({
  text,
  matches,
  className,
}: {
  text: string
  matches?: readonly { indices?: readonly [number, number][] }[]
  className?: string
}) {
  if (!matches || matches.length === 0) {
    return <span className={className}>{text}</span>
  }

  const allIndices = new Set<number>()
  matches.forEach((match) => {
    match.indices?.forEach(([start, end]) => {
      for (let index = start; index <= end; index += 1) allIndices.add(index)
    })
  })

  return (
    <span className={className}>
      {text.split('').map((char, index) => (
        <span
          key={`${char}-${index}`}
          className={allIndices.has(index) ? 'text-accent' : undefined}
        >
          {char}
        </span>
      ))}
    </span>
  )
}

export function CommandPalette() {
  const { isOpen, close, items } = useSearch()
  const { query, setQuery, results } = useFuzzySearch(items)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const { showToast } = useToast()

  const normalizedResults = useMemo<NormalizedResult[]>(
    () =>
      Array.isArray(results)
        ? results.map((result) => {
            if ('item' in result) {
              return { item: result.item, matches: result.matches }
            }
            return { item: result }
          })
        : [],
    [results]
  )

  const resultItems = normalizedResults.map((result) => result.item)
  const selectedItem = resultItems[selectedIndex]
  const selectedDestination = selectedItem ? destinationLabel(selectedItem) : null

  const resultCounts = useMemo(
    () =>
      resultItems.reduce<Record<string, number>>((counts, item: SearchItem) => {
        const label = typeLabels[item.type] ?? item.type
        counts[label] = (counts[label] ?? 0) + 1
        return counts
      }, {}),
    [resultItems]
  )

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
      setQuery('')
      setSelectedIndex(0)
    }
  }, [isOpen, setQuery])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (!isOpen) return

    const previouslyFocused = document.activeElement as HTMLElement | null

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button, input, [tabindex]:not([tabindex="-1"])'
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [isOpen, close])

  const handleSelect = useCallback(
    (item: SearchItem) => {
      close()
      if (item.type === 'project') {
        navigate({ to: '/projects', search: { open: item.id } })
      } else if (item.type === 'blog') {
        navigate({ to: item.url })
      } else if (item.scrollToId) {
        navigate({ to: item.url }).then(() => {
          window.setTimeout(() => {
            document
              .getElementById(item.scrollToId!)
              ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }, 100)
        })
      } else {
        navigate({ to: item.url })
      }
    },
    [close, navigate]
  )

  const handleCommand = useCallback(
    (command: string) => {
      const commands: Record<string, string> = {
        coffee: 'Powered by too much coffee',
        help: 'Search projects, writing, and library notes',
        exit: '',
      }

      if (command === 'exit') {
        close()
        return
      }

      const message = commands[command]
      if (message) {
        showToast(message)
        close()
      }
    },
    [close, showToast]
  )

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setSelectedIndex((index) => Math.min(index + 1, resultItems.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setSelectedIndex((index) => Math.max(index - 1, 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (query.startsWith('/')) {
        handleCommand(query.slice(1))
      } else if (selectedItem) {
        handleSelect(selectedItem)
      }
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[90] bg-bg/82 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Search portfolio"
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            className="fixed left-1/2 top-[4dvh] z-[91] flex max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 flex-col overflow-hidden border border-border bg-bg shadow-[0_32px_110px_oklch(0.07_0.02_235_/_0.62)] sm:top-[8dvh] sm:max-h-[84dvh]"
          >
            <div className="shrink-0 grid border-b border-border bg-bg-elevated/55 md:grid-cols-[1fr_15rem]">
              <div className="flex items-center gap-4 px-5 py-5">
                <Search className="h-5 w-5 shrink-0 text-accent" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Find projects, writing, books, papers..."
                  className="w-full bg-transparent font-serif text-2xl leading-none text-fg placeholder:text-fg-subtle focus:outline-none sm:text-3xl"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-fg-subtle transition-colors hover:text-fg"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <aside className="hidden border-l border-border px-5 py-4 md:block">
                <p className="font-mono text-[0.68rem] text-fg-subtle">index</p>
                <p className="mt-2 font-mono text-sm text-fg">{items.length} entries</p>
                <p className="mt-4 font-mono text-[0.68rem] text-fg-subtle">
                  {query ? `${resultItems.length} matches` : 'recently indexed'}
                </p>
              </aside>
            </div>

            <div className="grid min-h-0 flex-1 overflow-hidden md:grid-cols-[1fr_15rem]">
              <div className="min-h-0 overflow-y-auto overscroll-contain p-2">
                {resultItems.length === 0 ? (
                  <div className="flex min-h-72 flex-col justify-center px-6 py-10">
                    <p className="font-serif text-4xl leading-none text-fg">No match.</p>
                    <p className="mt-5 max-w-md text-sm leading-7 text-fg-muted">
                      Try a project name, a stack keyword, a library tag, or a command like
                      <span className="font-mono text-fg"> /help</span>.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {normalizedResults.map(({ item, matches }, index) => {
                      if (!item) return null
                      const selected = index === selectedIndex
                      const Icon = typeIcons[item.type] ?? FileText
                      const typeLabel = typeLabels[item.type] ?? item.type

                      return (
                        <motion.button
                          key={`${item.type}-${item.id}`}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.015 }}
                          onClick={() => handleSelect(item)}
                          onMouseEnter={() => setSelectedIndex(index)}
                          className={`group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border px-4 py-4 text-left transition duration-200 active:translate-y-px ${
                            selected
                              ? 'border-accent/55 bg-bg-subtle'
                              : 'border-transparent hover:border-border hover:bg-bg-elevated/55'
                          }`}
                        >
                          <span className="flex h-10 w-10 items-center justify-center border border-border bg-bg">
                            <Icon
                              className="h-4 w-4 text-fg-subtle group-hover:text-accent"
                              style={{ color: selected && item.accent ? item.accent : undefined }}
                            />
                          </span>

                          <span className="min-w-0">
                            <span className="block truncate font-mono text-sm text-fg">
                              <HighlightedText
                                text={item.title}
                                matches={
                                  matches as Array<{ indices?: readonly [number, number][] }>
                                }
                              />
                            </span>
                            <span className="mt-1 block truncate font-mono text-[0.7rem] text-fg-subtle">
                              {item.subtitle}
                            </span>
                            <span className="mt-2 line-clamp-1 block text-sm text-fg-muted">
                              {item.description}
                            </span>
                          </span>

                          <span className="hidden text-right sm:block">
                            <span className="block font-mono text-[0.68rem] text-fg-subtle">
                              {destinationLabel(item)}
                            </span>
                            <span className="mt-2 inline-block border border-border px-2 py-1 font-mono text-[0.62rem] text-fg-subtle">
                              {typeLabel}
                            </span>
                          </span>
                        </motion.button>
                      )
                    })}
                  </div>
                )}
              </div>

              <aside className="hidden min-h-0 overflow-y-auto overscroll-contain border-l border-border bg-bg-elevated/35 p-5 md:block">
                <p className="font-mono text-[0.68rem] text-fg-subtle">selected</p>
                {selectedItem ? (
                  <div className="mt-5">
                    <p className="font-serif text-2xl leading-tight text-fg">
                      {selectedItem.title}
                    </p>
                    <p className="mt-4 text-sm leading-6 text-fg-muted">
                      {selectedItem.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {selectedItem.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="border border-border px-2 py-1 font-mono text-[0.62rem] text-fg-subtle"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="mt-6 border-t border-border pt-4 font-mono text-[0.68rem] text-fg-subtle">
                      opens {selectedDestination}
                    </p>
                  </div>
                ) : (
                  <p className="mt-5 text-sm leading-6 text-fg-muted">
                    Search across indexed projects, writing, and library notes.
                  </p>
                )}

                {Object.keys(resultCounts).length > 0 && (
                  <div className="mt-7 border-t border-border pt-5">
                    <p className="font-mono text-[0.68rem] text-fg-subtle">matches by type</p>
                    <div className="mt-3 space-y-2">
                      {Object.entries(resultCounts).map(([label, count]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between font-mono text-xs"
                        >
                          <span className="text-fg-muted">{label}</span>
                          <span className="text-fg">{count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>

            <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 border-t border-border bg-bg-elevated/55 px-5 py-3 font-mono text-[0.68rem] text-fg-subtle">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1">
                  <ArrowUp className="h-3 w-3" />
                  <ArrowDown className="h-3 w-3" />
                  navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="h-3 w-3" />
                  open
                </span>
              </div>
              <span>esc closes / slash opens anywhere</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
