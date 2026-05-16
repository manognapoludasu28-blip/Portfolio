import { cn } from '../utils/cn'

const baseStyles =
  'inline-flex transform-gpu items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium tracking-[0.02em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary:
    'border-transparent bg-gradient-to-r from-electric via-cyan to-violet text-white shadow-glow-blue hover:-translate-y-0.5 hover:shadow-glow-cyan',
  ghost:
    'border-slate-700/60 bg-white/0 text-slate-200 hover:border-slate-500/60 hover:bg-white/5 hover:text-white',
  soft:
    'border-slate-700/60 bg-panel/70 text-slate-100 hover:border-electric/60 hover:bg-panel/90',
}

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

const Button = ({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  className,
  ...props
}) => {
  const extraProps =
    Component === 'button' && !props.type ? { type: 'button' } : {}

  return (
    <Component
      {...extraProps}
      {...props}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
    />
  )
}

export default Button
