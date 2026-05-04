import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { about } from '../data/about'
import { Section } from '../components/section'
import { SkillCloud } from '../components/skill-tag'
import { Timeline } from '../components/timeline'
import { VelocityText } from '../components/velocity-text'
import { easing } from '../utils/easing'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  const bioParagraphs = about.bio.split('\n\n')
  const facts = [
    ['location', about.location],
    ['university', about.university],
    ['degree', about.major],
    ['graduation', about.graduation],
  ]
  const currentNotes = [
    ['building', about.currentlyBuilding],
    ['reading', about.currentlyReading],
  ]
  const skillGroups = Object.entries(about.skills)

  return (
    <main className="min-h-dvh overflow-hidden px-6 pb-24 pt-28 md:px-12 md:pt-32">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_12%_16%,oklch(0.3_0.04_210_/_0.22),transparent_30rem),radial-gradient(circle_at_88%_20%,oklch(0.42_0.06_78_/_0.11),transparent_34rem)]" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easing.primary }}
          className="grid gap-12 lg:grid-cols-[1fr_0.48fr] lg:items-end"
        >
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
              about / {about.pronouns}
            </span>
            <VelocityText as="h1" intensity={0.003}>
              <h1 className="mt-6 max-w-5xl font-serif text-[clamp(4.4rem,12vw,12rem)] font-bold leading-[0.78] tracking-tight text-fg">
                I learn by building the thing I wish existed.
              </h1>
            </VelocityText>
          </div>

          <div className="border-l border-border pl-5">
            <p className="max-w-md font-serif text-2xl leading-tight tracking-tight text-fg">
              Problems bother me until they become projects.
            </p>
            <p className="mt-5 max-w-md text-sm leading-7 text-fg-muted">
              That is the throughline behind the backend systems, research tooling, and small
              interfaces I keep making.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="mt-20 grid gap-14 lg:grid-cols-[0.68fr_0.32fr]"
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easing.primary, delay: 0.15 }}
        >
          <div className="space-y-14">
            <Section>
              <div className="border-y border-border py-10">
                <blockquote className="max-w-3xl font-serif text-[clamp(2rem,4vw,4.8rem)] font-semibold leading-[0.9] tracking-tight text-fg">
                  "The best way to predict the future is to invent it."
                </blockquote>
                <p className="mt-5 font-mono text-xs text-fg-subtle">Alan Kay</p>
              </div>
            </Section>

            <Section delay={0.08}>
              <div className="grid gap-8 md:grid-cols-[0.28fr_1fr]">
                <p className="font-mono text-[10px] tracking-[0.2em] text-accent">bio</p>
                <div>
                  {bioParagraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className="mb-6 max-w-3xl font-serif text-xl leading-9 text-fg last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </Section>

            {about.timeline.length > 0 && (
              <Section delay={0.1}>
                <Timeline items={about.timeline} />
              </Section>
            )}
          </div>

          <aside>
            <Section delay={0.15}>
              <div className="sticky top-28 space-y-px bg-border/70">
                <dl className="bg-bg">
                  {facts.map(([label, value]) => (
                    <div key={label} className="border-b border-border/70 p-5 last:border-b-0">
                      <dt className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                        {label}
                      </dt>
                      <dd className="mt-3 font-mono text-sm leading-6 text-fg">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="bg-bg-subtle/60 p-5">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                    current state
                  </span>
                  <div className="mt-6 space-y-5">
                    {currentNotes.map(([label, value]) => (
                      <div key={label}>
                        <p className="font-mono text-xs text-fg-subtle">{label}</p>
                        <p className="mt-2 text-sm leading-7 text-fg-muted">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>
          </aside>
        </motion.div>

        <motion.div
          className="mt-24"
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easing.primary, delay: 0.3 }}
        >
          <Section delay={0.2}>
            <div className="grid gap-10 border-t border-border pt-12 lg:grid-cols-[0.42fr_1fr]">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                  working set
                </span>
                <h2 className="mt-5 max-w-md font-serif text-[clamp(2.5rem,5vw,5.5rem)] font-semibold leading-[0.9] tracking-tight text-fg">
                  Tools I reach for when the problem is real.
                </h2>
                <p className="mt-6 max-w-sm text-sm leading-7 text-fg-muted">
                  Not a ranking. Just the tools I can reach for without turning the work into
                  archaeology.
                </p>
              </div>

              <div>
                {skillGroups.map(([label, skills]) => (
                  <SkillCloud key={label} label={label} skills={skills} />
                ))}
              </div>
            </div>
          </Section>
        </motion.div>
      </div>
    </main>
  )
}
