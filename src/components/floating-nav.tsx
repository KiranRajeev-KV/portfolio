import { Link, useLocation } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { Search } from 'lucide-react'
import { useSearch } from '../context/search-context'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/blog', label: 'Blog' },
  { path: '/library', label: 'Library' },
]

export function FloatingNav() {
  const location = useLocation()
  const { open } = useSearch()

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, delay: 0.15 }}
      className="fixed left-0 right-0 top-0 z-40 hidden border-b border-border/45 bg-bg/72 backdrop-blur-xl md:block"
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6"
      >
        <Link to="/" aria-label="Kiran Rajeev home" className="group flex items-baseline gap-3">
          <span className="font-serif text-2xl leading-none text-fg">Kiran Rajeev</span>
          <span className="font-mono text-[0.68rem] text-fg-subtle transition-colors group-hover:text-accent">
            portfolio
          </span>
        </Link>

        <div className="flex items-center gap-7">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => {
              const active = isActive(item.path)
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={`group relative block py-2 font-mono text-xs transition-colors ${
                      active ? 'text-fg' : 'text-fg-muted hover:text-fg'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-px left-0 h-px bg-accent transition-all duration-300 ${
                        active ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            onClick={open}
            className="group inline-flex h-9 items-center gap-2 border-l border-border pl-6 font-mono text-xs text-fg-muted transition-colors hover:text-fg active:translate-y-px"
            aria-label="Open search"
          >
            <Search className="h-3.5 w-3.5 transition-colors group-hover:text-accent" />
            <span>Search</span>
            <kbd className="border border-border px-1.5 py-0.5 text-[0.62rem] text-fg-subtle">
              /
            </kbd>
          </button>
        </div>
      </nav>
    </motion.header>
  )
}
