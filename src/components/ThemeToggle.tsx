import { motion } from 'motion/react'
import { Moon, Sun } from 'lucide-react'

import { useContent } from '../i18n'
import { useTheme } from '../theme'

// Bright mode is the default and shows a sun; dark mode shows a moon.
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { theme: labels } = useContent()
  const isDark = theme === 'dark'
  const label = isDark ? labels.toLight : labels.toDark
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="grid size-10 shrink-0 place-items-center rounded-[12px] text-fg transition-colors hover:bg-fg/[0.06]"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="grid place-items-center"
      >
        {isDark ? (
          <Moon className="size-[18px] text-accent-2" aria-hidden />
        ) : (
          <Sun className="size-[18px] text-accent" aria-hidden />
        )}
      </motion.span>
    </button>
  )
}
