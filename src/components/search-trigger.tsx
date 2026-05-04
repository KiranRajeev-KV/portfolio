import { useSearch } from '../context/search-context'
import { Search } from 'lucide-react'

export function SearchTrigger() {
  const { open } = useSearch()

  return (
    <button
      onClick={open}
      className="group inline-flex h-10 items-center gap-2 border border-border/70 bg-bg-elevated/70 px-3 font-mono text-xs text-fg-muted backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-fg-subtle hover:bg-bg-subtle hover:text-fg active:translate-y-px"
      aria-label="Search"
    >
      <Search className="h-3.5 w-3.5 transition-colors group-hover:text-accent" />
      <span className="hidden sm:inline">search</span>
    </button>
  )
}
