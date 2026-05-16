import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Code2, Cpu } from 'lucide-react'
import { fadeUp } from '../utils/motion'
import GlowCard from '../ui/GlowCard'
import Chip from '../ui/Chip'
import Button from '../ui/Button'

const DetailLine = ({ label, children }) => (
  <li className="grid grid-cols-[5.25rem_1fr] gap-3 border-t border-slate-800/55 pt-2.5 first:border-t-0 first:pt-0">
    <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-cyan/70">
      {label}
    </span>
    <span className="line-clamp-1 text-xs leading-relaxed text-slate-300 sm:line-clamp-2">
      {children}
    </span>
  </li>
)

const ProjectCard = ({ project }) => {
  const shouldReduceMotion = useReducedMotion()
  const meta = project.meta ?? { label: 'Project', year: '2025' }

  return (
    <motion.article
      variants={fadeUp()}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="h-full min-h-0"
    >
      <GlowCard className="flex h-full min-h-0 flex-col gap-3 !p-4 sm:gap-3.5 sm:!p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-cyan/20 bg-cyan/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-cyan/85">
                {meta.label}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                {meta.year}
              </span>
            </div>
            <h3 className="mt-2 text-xl font-semibold leading-tight text-white">
              {project.title}
            </h3>
          </div>
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-800/70 bg-gradient-to-br from-electric/14 via-graphite to-violet/14 text-cyan">
            <div className="absolute inset-2 rounded-full bg-cyan/15 blur-md" />
            <Cpu size={16} className="relative" />
          </div>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-slate-300 sm:line-clamp-3">
          {project.description}
        </p>

        <div className="grid grid-cols-3 gap-2">
          {project.metrics?.map((metric) => (
            <div
              key={metric}
              className="rounded-xl border border-slate-800/60 bg-slate-950/35 px-2 py-2 text-[9px] font-medium uppercase tracking-[0.1em] text-slate-300 sm:px-2.5 sm:text-[10px]"
            >
              {metric}
            </div>
          ))}
        </div>

        <ul className="rounded-2xl border border-slate-800/55 bg-graphite/40 p-3">
          <DetailLine label="Purpose">{project.purpose}</DetailLine>
          <DetailLine label="Problem">
            {project.problem}
          </DetailLine>
          <DetailLine label="System">
            {project.architecture}
          </DetailLine>
          <DetailLine label="AI/ML">{project.ai}</DetailLine>
          <DetailLine label="Impact">{project.impact}</DetailLine>
        </ul>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Chip
              key={tag}
              className="px-2.5 py-1 text-[10px] text-slate-200 sm:text-[11px]"
            >
              {tag}
            </Chip>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 border-t border-slate-800/60 pt-3">
          <Button
            as="a"
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            variant="primary"
            size="sm"
            className="gap-1.5"
          >
            <ArrowUpRight size={13} />
            Demo
          </Button>
          <Button
            as="a"
            href={project.github}
            target="_blank"
            rel="noreferrer"
            variant="soft"
            size="sm"
            className="gap-1.5"
          >
            <Code2 size={13} />
            GitHub
          </Button>
        </div>
      </GlowCard>
    </motion.article>
  )
}

export default ProjectCard
