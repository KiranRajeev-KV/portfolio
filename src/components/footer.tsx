import { motion } from 'motion/react'
import { ArrowUp, Code2, Mail } from 'lucide-react'

const footerLinks = [
  { label: 'email', href: 'mailto:kiranrajeevkv@gmail.com', icon: Mail },
  { label: 'github', href: 'https://github.com/KiranRajeev-KV', icon: Code2 },
]

const signalBars = [42, 68, 36, 76, 54, 88, 48, 64, 32, 72, 50, 82]

export function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative mt-32 overflow-hidden border-t border-border px-5 py-14 sm:px-6 lg:py-18">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/55 to-transparent"
      />
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.42fr)] lg:items-end">
          <div>
            <p className="font-mono text-[0.7rem] text-fg-subtle">end of page / still building</p>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45 }}
              className="mt-5 max-w-3xl font-serif text-[clamp(3rem,8vw,7.5rem)] leading-[0.85] text-fg"
            >
              Thanks for reading this far.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="border border-border bg-bg-elevated/55 p-5"
          >
            <div className="flex h-24 items-end gap-1 border-b border-border pb-4">
              {signalBars.map((height, index) => (
                <motion.span
                  key={`${height}-${index}`}
                  className="flex-1 bg-accent/55"
                  style={{ height: `${height}%` }}
                  animate={{ scaleY: [0.55, 1, 0.72] }}
                  transition={{
                    duration: 1.8 + index * 0.08,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut',
                    delay: index * 0.06,
                  }}
                />
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-px bg-border/70 font-mono">
              <div className="bg-bg p-3">
                <p className="text-[0.65rem] text-fg-subtle">status</p>
                <p className="mt-2 text-xs text-fg">open to internships</p>
              </div>
              <div className="bg-bg p-3">
                <p className="text-[0.65rem] text-fg-subtle">local</p>
                <p className="mt-2 text-xs text-fg">Kerala, India</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
          <div className="font-mono text-xs leading-7 text-fg-subtle">
            <span>Kiran Rajeev</span>
            <span className="mx-2 text-border">/</span>
            <span>{year}</span>
            <span className="mx-2 text-border">/</span>
            <span>designed and built by me</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {footerLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group inline-flex items-center gap-2 border border-border px-3 py-2 font-mono text-xs text-fg-muted transition duration-200 hover:-translate-y-0.5 hover:border-fg-subtle hover:bg-bg-subtle hover:text-fg active:translate-y-px"
                >
                  <Icon className="h-3.5 w-3.5 text-fg-subtle transition-colors group-hover:text-accent" />
                  {link.label}
                </a>
              )
            })}
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ y: 1 }}
              className="inline-flex items-center gap-2 border border-border bg-bg-elevated/60 px-3 py-2 font-mono text-xs text-fg-muted transition-colors hover:border-fg-subtle hover:bg-bg-subtle hover:text-fg"
              aria-label="Back to top"
            >
              top
              <ArrowUp className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
