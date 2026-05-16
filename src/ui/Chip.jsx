import { cn } from '../utils/cn'

const Chip = ({ children, className }) => (
  <span
    className={cn(
      'inline-flex items-center rounded-full border border-slate-700/60 bg-panel/70 px-3 py-1 text-xs text-slate-300',
      className
    )}
  >
    {children}
  </span>
)

export default Chip
