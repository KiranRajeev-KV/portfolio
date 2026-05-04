import { Link, useLocation } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Search, X } from 'lucide-react'
import { useState } from 'react'
import { useSearch } from '../context/search-context'

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/blog', label: 'Blog' },
  { path: '/library', label: 'Library' },
]

export function MobileNav() {
  const location = useLocation()
  const { open } = useSearch()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  const handleSearch = () => {
    setMenuOpen(false)
    open()
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-border/50 bg-bg/82 backdrop-blur-xl md:hidden">
      <nav aria-label="Primary navigation">
        <div className="flex h-15 items-center justify-between px-5">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="font-serif text-xl leading-none text-fg"
          >
            Kiran
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSearch}
              className="flex h-10 w-10 items-center justify-center text-fg-muted transition-colors hover:text-fg active:translate-y-px"
              aria-label="Open search"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center border border-border text-fg-muted transition-colors hover:border-fg-subtle hover:text-fg active:translate-y-px"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
              className="overflow-hidden border-t border-border/50"
            >
              <ul className="px-5 py-3">
                {navItems.map((item) => {
                  const active = isActive(item.path)
                  return (
                    <li key={item.path} className="border-b border-border/50 last:border-b-0">
                      <Link
                        to={item.path}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between py-4 font-mono text-sm transition-colors ${
                          active ? 'text-fg' : 'text-fg-muted hover:text-fg'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className={`h-1.5 w-1.5 ${active ? 'bg-accent' : 'bg-border'}`} />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
