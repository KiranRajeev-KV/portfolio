import { createContext, useCallback, useContext, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

interface Toast {
  id: number
  message: string
}

interface ToastContextType {
  showToast: (message: string) => void
}

const ToastContext = createContext<ToastContextType | null>(null)
const TOAST_DURATION = 2400

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

let toastId = 0

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message: string) => {
      const id = ++toastId
      setToasts((prev) => {
        const next = [...prev, { id, message }]
        return next.length > 3 ? next.slice(next.length - 3) : next
      })
      window.setTimeout(() => dismissToast(id), TOAST_DURATION)
    },
    [dismissToast]
  )

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex flex-col items-stretch gap-2 sm:inset-x-auto sm:right-6 sm:w-80"
        role="status"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.button
              key={toast.id}
              type="button"
              onClick={() => dismissToast(toast.id)}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              className="pointer-events-auto group overflow-hidden border border-border bg-bg-elevated/95 text-left shadow-[0_18px_70px_oklch(0.07_0.02_235_/_0.45)] backdrop-blur-md"
            >
              <div className="grid grid-cols-[0.35rem_1fr_auto] items-stretch">
                <span className="bg-accent" aria-hidden="true" />
                <span className="px-4 py-3">
                  <span className="block font-mono text-[0.65rem] text-fg-subtle">
                    notification
                  </span>
                  <span className="mt-1 block font-mono text-sm leading-6 text-fg">
                    {toast.message}
                  </span>
                </span>
                <span className="px-3 py-3 font-mono text-[0.65rem] text-fg-subtle transition-colors group-hover:text-fg">
                  close
                </span>
              </div>
              <motion.span
                aria-hidden="true"
                className="block h-px origin-left bg-accent"
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: TOAST_DURATION / 1000, ease: 'linear' }}
              />
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}
