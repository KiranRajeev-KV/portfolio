import { motion } from 'motion/react'

interface Skill {
  name: string
  weight: number
  note: string
}

interface SkillCloudProps {
  label: string
  skills: Skill[]
}

export function SkillCloud({ label, skills }: SkillCloudProps) {
  return (
    <section className="border-t border-border py-6 first:border-t-0 first:pt-0">
      <div className="grid gap-5 md:grid-cols-[9rem_1fr]">
        <div>
          <h3 className="font-mono text-xs text-fg">{label}</h3>
          <p className="mt-2 font-mono text-[0.68rem] text-fg-subtle">{skills.length} tools</p>
        </div>

        <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.li
              key={skill.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.25, delay: index * 0.018 }}
              className="group border border-border bg-bg/70 px-4 py-3 transition duration-200 hover:-translate-y-0.5 hover:border-fg-subtle hover:bg-bg-elevated active:translate-y-px"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="font-mono text-sm text-fg">{skill.name}</h4>
                <span className="h-1.5 w-1.5 shrink-0 bg-accent opacity-60 transition-opacity group-hover:opacity-100" />
              </div>
              <p className="mt-2 text-sm leading-6 text-fg-muted">{skill.note}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
