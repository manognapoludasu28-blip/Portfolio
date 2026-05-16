import { cn } from '../utils/cn'

const SectionHeader = ({ eyebrow, title, description, className }) => (
  <div
    className={cn(
      'flex flex-col gap-3 sm:gap-4 md:flex-row md:items-end md:justify-between',
      className
    )}
  >
    <div>
      <p className="text-[11px] uppercase tracking-[0.28em] text-cyan/75">{eyebrow}</p>
      <h2 className="mt-3 max-w-3xl text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-[2.15rem]">
        {title}
      </h2>
    </div>
    {description && (
      <p className="max-w-lg text-sm leading-relaxed text-slate-400 md:pb-1">
        {description}
      </p>
    )}
  </div>
)

export default SectionHeader
