import { motion } from 'motion/react'
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
  onClick: () => void
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <motion.button
      layout
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="group relative w-full cursor-pointer overflow-hidden border border-border/80 bg-bg-subtle/35 p-6 text-left transition duration-300 hover:border-[var(--accent)]/45 hover:bg-bg-elevated hover:shadow-[0_24px_70px_oklch(0.07_0.02_235_/_0.3)]"
      style={{ '--accent': project.accent } as React.CSSProperties}
    >
      <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_18%_0%,var(--accent),transparent_60%)] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-15" />
      <div className="relative">
        <div className="mb-3 h-0.5 w-8 bg-[var(--accent)] transition-all group-hover:w-12" />
        <h3 className="font-serif text-2xl font-semibold tracking-tight text-fg">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">{project.description}</p>
      </div>
    </motion.button>
  )
}
