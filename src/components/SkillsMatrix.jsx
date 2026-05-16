import { motion, useReducedMotion } from 'framer-motion'
import {
  BrainCircuit,
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Workflow,
} from 'lucide-react'
import { fadeUp, stagger } from '../utils/motion'
import { viewReveal } from '../utils/viewport'
import { cn } from '../utils/cn'

const categoryMeta = {
  Programming: {
    icon: Braces,
    accent: '#5ce6ff',
    gradient: 'from-cyan/18 via-electric/8 to-transparent',
    layout: 'lg:col-span-3 lg:row-span-1',
  },
  Frontend: {
    icon: Code2,
    accent: '#4f8bff',
    gradient: 'from-electric/18 via-cyan/8 to-transparent',
    layout: 'lg:col-span-4 lg:row-span-1',
  },
  Backend: {
    icon: Layers3,
    accent: '#8b5cf6',
    gradient: 'from-violet/18 via-electric/8 to-transparent',
    layout: 'lg:col-span-3 lg:row-span-1',
  },
  'AI/ML': {
    icon: BrainCircuit,
    accent: '#7dd3fc',
    gradient: 'from-cyan/18 via-violet/10 to-transparent',
    layout: 'lg:col-span-5 lg:row-span-1',
  },
  'Data & Visualization': {
    icon: Database,
    accent: '#a78bfa',
    gradient: 'from-violet/18 via-cyan/8 to-transparent',
    layout: 'lg:col-span-4 lg:row-span-1',
  },
  'Automation/RPA': {
    icon: Workflow,
    accent: '#67e8f9',
    gradient: 'from-cyan/16 via-electric/8 to-transparent',
    layout: 'lg:col-span-3 lg:row-span-1',
  },
  Tools: {
    icon: GitBranch,
    accent: '#93c5fd',
    gradient: 'from-electric/16 via-violet/8 to-transparent',
    layout: 'lg:col-span-2 lg:row-span-1',
  },
}

const StackCluster = ({ group, index }) => {
  const shouldReduceMotion = useReducedMotion()
  const meta = categoryMeta[group.title] ?? categoryMeta.Programming
  const Icon = meta.icon

  return (
    <motion.div
      variants={fadeUp(index * 0.015)}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className={cn(
        'group relative min-h-[7rem] overflow-hidden rounded-2xl border border-slate-800/55 bg-graphite/45 p-3.5 backdrop-blur-sm sm:min-h-[8.25rem]',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-300 hover:border-slate-600/70 hover:bg-panel/50',
        'sm:p-4',
        meta.layout
      )}
      style={{ '--accent': meta.accent }}
    >
      <div
        className={cn(
          'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80',
          meta.gradient
        )}
      />
      <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent)] to-transparent opacity-50" />
      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/70 bg-graphite/70 text-[color:var(--accent)] shadow-[0_0_22px_rgba(79,139,255,0.12)]">
                <Icon size={15} />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
                  {group.signal}
                </p>
                <h3 className="text-sm font-semibold text-white">{group.title}</h3>
              </div>
            </div>
          </div>
          <span className="rounded-full border border-slate-700/70 bg-black/20 px-2 py-0.5 text-[10px] text-slate-400">
            {String(group.items.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex flex-1 flex-wrap content-start gap-2">
          {group.items.map((skill) => (
            <span
              key={skill}
              className="relative inline-flex transform-gpu items-center rounded-full border border-slate-700/65 bg-slate-950/45 px-3 py-1.5 text-[11px] font-medium text-slate-200 transition duration-300 hover:border-[color:var(--accent)] hover:bg-slate-900/80 hover:text-white hover:shadow-[0_0_18px_rgba(92,230,255,0.12)]"
            >
              <span
                className="mr-2 h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: meta.accent }}
              />
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

const SkillsMatrix = ({ groups }) => {
  const totalSkills = groups.reduce((total, group) => total + group.items.length, 0)

  return (
    <motion.div
      variants={stagger(0.045)}
      initial="hidden"
      whileInView="visible"
      viewport={viewReveal}
      className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-[1.75rem] border border-slate-800/60 bg-panel/35 p-3 shadow-[0_20px_70px_rgba(2,6,23,0.26)] backdrop-blur-sm sm:p-4 lg:p-5"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.045]" />
      <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
      <div className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full bg-cyan/8 blur-[72px]" />
      <div className="pointer-events-none absolute -bottom-28 left-12 h-64 w-64 rounded-full bg-violet/8 blur-[78px]" />

      <motion.div
        variants={fadeUp()}
        className="relative z-10 mb-3 grid gap-3 lg:grid-cols-[1fr_0.72fr] lg:items-center"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-cyan/90">
            Developer Stack
          </span>
          <span className="text-xs text-slate-400">
            {totalSkills} technologies across product, data, AI, and automation layers
          </span>
        </div>
        <div className="hidden rounded-2xl border border-slate-800/60 bg-black/20 px-4 py-2.5 font-mono text-[10px] leading-relaxed text-slate-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:block">
          <p>
            <span className="text-cyan">stack</span>.compose(
            <span className="text-slate-200">React</span>,{' '}
            <span className="text-slate-200">FastAPI</span>,{' '}
            <span className="text-slate-200">ML</span>,{' '}
            <span className="text-slate-200">RPA</span>)
          </p>
        </div>
      </motion.div>

      <div className="relative z-10 grid flex-1 auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        {groups.map((group, index) => (
          <StackCluster key={group.title} group={group} index={index} />
        ))}
      </div>

      <motion.div
        variants={fadeUp(0.08)}
        className="relative z-10 mt-3 grid gap-2 text-[10px] uppercase tracking-[0.18em] text-slate-500 sm:grid-cols-3"
      >
        <div className="rounded-full border border-slate-800/60 bg-graphite/50 px-3 py-2 text-center">
          <span className="text-cyan/80">Build</span> interfaces + APIs
        </div>
        <div className="rounded-full border border-slate-800/60 bg-graphite/50 px-3 py-2 text-center">
          <span className="text-cyan/80">Model</span> data + intelligence
        </div>
        <div className="rounded-full border border-slate-800/60 bg-graphite/50 px-3 py-2 text-center">
          <span className="text-cyan/80">Automate</span> workflows + delivery
        </div>
      </motion.div>
    </motion.div>
  )
}

export default SkillsMatrix
