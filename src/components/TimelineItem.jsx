import { motion } from 'framer-motion'
import { CalendarDays, Sparkles } from 'lucide-react'
import { fadeUp } from '../utils/motion'
import { cn } from '../utils/cn'

const TimelineItem = ({ item, index }) => {
  const alignRight = index % 2 === 1

  return (
    <motion.li
      variants={fadeUp(index * 0.02)}
      className={cn(
        'relative pl-10 md:min-h-[12rem] md:pl-0',
        alignRight ? 'md:flex md:justify-end' : 'md:flex md:justify-start'
      )}
    >
      <span className="absolute left-[15px] top-5 z-10 h-3 w-3 rounded-full border border-cyan/70 bg-graphite shadow-[0_0_22px_rgba(92,230,255,0.45)] md:left-1/2 md:-translate-x-1/2" />
      <span
        className={cn(
          'hidden md:absolute md:top-6 md:h-px md:w-[calc(50%-2.5rem)] md:bg-gradient-to-r',
          alignRight
            ? 'md:left-1/2 md:from-cyan/45 md:to-transparent'
            : 'md:right-1/2 md:from-transparent md:to-cyan/45'
        )}
      />

      <article
        className={cn(
          'group relative overflow-hidden rounded-2xl border border-slate-800/65 bg-panel/58 p-4 shadow-[0_18px_55px_rgba(2,6,23,0.28)] backdrop-blur-sm transition duration-300 hover:border-slate-600/70 hover:bg-panel/72',
          'md:w-[calc(50%-2.75rem)]'
        )}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-electric/10 via-transparent to-violet/10 opacity-70" />
        <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-cyan/45 to-transparent opacity-70" />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/20 bg-cyan/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-cyan/85">
              <CalendarDays size={12} />
              {item.period}
            </span>
            <span className="rounded-full border border-slate-800/70 bg-graphite/60 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-slate-400">
              {item.track}
            </span>
          </div>

          <h3 className="mt-3 text-base font-semibold leading-tight text-white sm:text-lg">
            {item.role}
          </h3>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
            {item.company}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {item.summary}
          </p>

          <div className="mt-3 rounded-2xl border border-slate-800/55 bg-graphite/45 p-3">
            <div className="mb-1.5 flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-cyan/75">
              <Sparkles size={12} />
              Impact
            </div>
            <p className="text-xs leading-relaxed text-slate-300">{item.impact}</p>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-slate-700/60 bg-graphite/65 px-2.5 py-1 text-[10px] text-slate-300 transition group-hover:border-cyan/25 group-hover:text-slate-100"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-3 grid gap-1.5 sm:grid-cols-3">
            {item.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-xl border border-slate-800/60 bg-slate-950/30 px-2.5 py-2 text-[10px] font-medium uppercase tracking-[0.13em] text-slate-400"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </article>
    </motion.li>
  )
}

export default TimelineItem
