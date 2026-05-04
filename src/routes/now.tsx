import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Section } from '../components/section'
import { VelocityText } from '../components/velocity-text'
import { now } from '../data/now'
import { easing } from '../utils/easing'

export const Route = createFileRoute('/now')({
  beforeLoad: () => {
    throw redirect({ to: '/' })
  },
  component: NowPage,
})

function NowPage() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  const [primaryFocus, secondaryFocus, personalFocus] = now.paragraphs

  return (
    <main className="min-h-dvh overflow-hidden px-6 pb-24 pt-28 md:px-12 md:pt-32">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_18%_10%,oklch(0.31_0.045_210_/_0.22),transparent_32rem),radial-gradient(circle_at_80%_26%,oklch(0.42_0.06_78_/_0.1),transparent_34rem)]" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easing.primary }}
          className="grid gap-12 lg:grid-cols-[1fr_0.4fr] lg:items-end"
        >
          <div>
            <p className="flex items-center gap-3 font-mono text-xs text-fg-subtle">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 bg-accent" />
              </span>
              last updated / {now.lastUpdated}
            </p>
            <VelocityText as="h1" intensity={0.003}>
              <h1 className="mt-6 max-w-5xl font-serif text-[clamp(5rem,14vw,13rem)] font-bold leading-[0.76] tracking-tight text-fg">
                Now
              </h1>
            </VelocityText>
          </div>

          <div className="border-l border-border pl-5">
            <p className="max-w-md font-serif text-2xl leading-tight tracking-tight text-fg">
              A snapshot of what is taking my attention right now.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex font-mono text-xs text-accent underline decoration-border underline-offset-4 transition-colors hover:text-fg"
            >
              about me →
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easing.primary, delay: 0.15 }}
          className="mt-20 grid gap-14 lg:grid-cols-[0.72fr_0.28fr]"
        >
          <Section>
            <article className="border-y border-border py-12">
              <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                main thread
              </span>
              <p className="mt-8 max-w-4xl font-serif text-[clamp(2rem,4.8vw,5.4rem)] font-semibold leading-[0.92] tracking-tight text-fg">
                {primaryFocus}
              </p>
            </article>
          </Section>

          <Section delay={0.1}>
            <aside className="space-y-px bg-border/70">
              <div className="bg-bg p-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                  reading
                </span>
                <p className="mt-6 text-sm leading-7 text-fg-muted">{secondaryFocus}</p>
              </div>
              <div className="bg-bg p-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                  outside code
                </span>
                <p className="mt-6 text-sm leading-7 text-fg-muted">{personalFocus}</p>
              </div>
            </aside>
          </Section>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easing.primary, delay: 0.3 }}
          className="mt-20"
        >
          <Section delay={0.18}>
            <div className="grid gap-10 border-t border-border pt-12 lg:grid-cols-[0.38fr_1fr]">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                  active stack
                </span>
                <h2 className="mt-5 max-w-md font-serif text-[clamp(2.4rem,5vw,5.2rem)] font-semibold leading-[0.9] tracking-tight text-fg">
                  Tools on the desk this month.
                </h2>
              </div>

              <div className="grid gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-3">
                {now.currentStack.map((tech, index) => (
                  <div
                    key={tech}
                    className="group bg-bg p-5 transition duration-300 hover:bg-bg-elevated"
                  >
                    <div className="font-mono text-[10px] text-fg-subtle">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div className="mt-8 font-mono text-lg text-fg">{tech}</div>
                  </div>
                ))}
              </div>
            </div>
          </Section>
        </motion.div>
      </div>
    </main>
  )
}
