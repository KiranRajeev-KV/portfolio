import { motion } from 'motion/react'
import { useIntersection } from '../hooks/use-intersection'
import { easing } from '../utils/easing'

interface SectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function Section({ children, className = '', delay = 0 }: SectionProps) {
  const { ref, isVisible } = useIntersection()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{
        duration: 0.6,
        ease: easing.primary,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
