import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Check, Clock3, Code2, Copy, FileText, Mail, MapPin } from 'lucide-react'
import { useToast } from './toast'
import { Section } from './section'
import { easing } from '../utils/easing'

const email = 'kiranrajeevkv@gmail.com'

const contactLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/KiranRajeev-KV',
    detail: 'code, experiments, unfinished systems',
    icon: Code2,
  },
  {
    label: 'Email',
    href: `mailto:${email}`,
    detail: email,
    icon: Mail,
  },
]

const signals = [
  ['status', 'open to internships'],
  ['window', 'Summer 2026'],
  ['reply', 'usually same day'],
]

export function ContactSection() {
  const { showToast } = useToast()
  const [emailCopied, setEmailCopied] = useState(false)

  const handleResumeClick = () => {
    showToast('Resume available on request')
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setEmailCopied(true)
      showToast('Email copied')
      window.setTimeout(() => setEmailCopied(false), 1800)
    } catch {
      showToast(email)
    }
  }

  return (
    <section className="relative overflow-hidden px-5 pb-28 pt-10 sm:px-6 lg:pb-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-14 h-px bg-gradient-to-r from-transparent via-border to-transparent"
      />
      <div className="mx-auto max-w-7xl">
        <Section>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,0.42fr)] lg:items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: easing.primary }}
              className="relative border border-border bg-bg-elevated/60 p-6 shadow-2xl shadow-bg/40 sm:p-8 lg:p-10"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,color-mix(in_oklch,var(--color-border)_70%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--color-border)_55%,transparent)_1px,transparent_1px)] [background-size:4rem_4rem]"
              />
              <div className="relative">
                <p className="font-mono text-xs text-fg-subtle">contact / handoff</p>
                <h2 className="mt-6 max-w-4xl font-serif text-[clamp(3.8rem,10vw,9.5rem)] leading-[0.82] text-fg">
                  Send the next constraint.
                </h2>
                <p className="mt-8 max-w-2xl text-lg leading-8 text-fg-muted">
                  I am easiest to reach by email. Send the context, the rough shape of the work, and
                  whatever deadline is real.
                </p>

                <div className="mt-10 grid gap-3 sm:grid-cols-[1fr_auto]">
                  <a
                    href={`mailto:${email}?subject=Project%20or%20internship%20conversation`}
                    className="group inline-flex min-h-16 items-center justify-between gap-5 border border-accent/60 bg-accent px-5 py-4 text-bg transition duration-300 hover:-translate-y-0.5 hover:bg-fg active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span className="font-mono text-sm font-medium">write an email</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-16 items-center justify-center gap-3 border border-border bg-bg/70 px-5 py-4 font-mono text-sm text-fg-muted transition duration-300 hover:border-fg-subtle hover:bg-bg-subtle hover:text-fg active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {emailCopied ? (
                      <Check className="h-4 w-4 text-accent" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    {emailCopied ? 'copied' : 'copy email'}
                  </button>
                </div>

                <div className="mt-12 grid gap-px bg-border/70 sm:grid-cols-3">
                  {signals.map(([label, value]) => (
                    <div key={label} className="bg-bg/80 p-4">
                      <p className="font-mono text-[0.68rem] text-fg-subtle">{label}</p>
                      <p className="mt-3 font-mono text-sm text-fg">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: easing.primary, delay: 0.08 }}
              className="grid gap-3"
              aria-label="Contact details"
            >
              <div className="border border-border bg-bg p-5">
                <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
                  <div>
                    <p className="font-mono text-xs text-fg-subtle">availability</p>
                    <p className="mt-2 font-serif text-3xl leading-none text-fg">Open channel.</p>
                  </div>
                  <Clock3 className="h-5 w-5 text-accent" />
                </div>
                <div className="mt-5 space-y-4 text-sm leading-6 text-fg-muted">
                  <p>
                    Best fit: backend systems, infrastructure-heavy product work, AI tooling, and
                    interfaces that need careful state.
                  </p>
                  <p className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
                    <MapPin className="h-3.5 w-3.5" />
                    Kerala, India / remote-friendly
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResumeClick}
                className="group flex items-center justify-between gap-5 border border-border bg-bg-elevated/70 p-5 text-left transition duration-300 hover:-translate-y-0.5 hover:border-fg-subtle hover:bg-bg-subtle active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>
                  <span className="block font-mono text-xs text-fg-subtle">resume</span>
                  <span className="mt-2 block font-mono text-sm text-fg">Available on request</span>
                </span>
                <FileText className="h-4 w-4 text-fg-subtle transition-colors group-hover:text-fg" />
              </button>

              <div className="grid gap-3">
                {contactLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-5 border border-border bg-bg/70 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-fg-subtle hover:bg-bg-subtle active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 font-mono text-sm text-fg">
                          <Icon className="h-4 w-4 text-accent" />
                          {link.label}
                        </span>
                        <span className="mt-2 block truncate font-mono text-xs text-fg-subtle">
                          {link.detail}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
                    </a>
                  )
                })}
              </div>
            </motion.aside>
          </div>
        </Section>
      </div>
    </section>
  )
}
