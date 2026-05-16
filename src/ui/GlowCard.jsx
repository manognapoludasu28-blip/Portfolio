import { cn } from '../utils/cn'

const GlowCard = ({ children, className }) => (
  <div
    className={cn(
      'group relative overflow-hidden rounded-2xl border border-slate-800/70 bg-panel/70 p-4 shadow-[0_0_0_1px_rgba(148,163,184,0.05)] backdrop-blur-sm transition duration-200 hover:border-slate-600/70 before:pointer-events-none before:absolute before:inset-0 before:z-0 before:rounded-2xl before:bg-gradient-to-br before:from-electric/7 before:via-transparent before:to-violet/8 before:opacity-0 before:transition-opacity before:duration-300 group-hover:before:opacity-100 sm:p-5',
      className
    )}
  >
    <div className="relative z-10">{children}</div>
  </div>
)

export default GlowCard
