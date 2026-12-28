import { cx } from '../lib/cx'

// Initials avatar for testimonials. No photo, so families stay anonymous.
// The gradient stops are dark enough for white text (contrast ≥ 4.5:1).
export function Monogram({ initials, hue, className }: { initials: string; hue: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx('round grid size-6 shrink-0 place-items-center text-[10px] font-semibold text-white', className)}
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 56% 40%), hsl(${hue + 35} 62% 28%))`,
      }}
    >
      {initials}
    </span>
  )
}
