import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import { ArrowUpRight, BrainCircuit, GraduationCap, Sparkles } from 'lucide-react'
import Section from '../ui/Section'
import Button from '../ui/Button'
import { ResumeViewButton } from '../components/ResumeLink'
import { hero } from '../data/siteData'
import { fadeUp, stagger } from '../utils/motion'
import portraitSrc from '../assets/manogna.png'

const Hero = () => (
  <Section id="hero" size="viewport" tone="default">
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger(0.08)}
      className="grid w-full items-center gap-7 lg:grid-cols-[1.03fr_0.97fr] lg:gap-10 xl:gap-14"
    >
      <div className="max-w-3xl space-y-4 sm:space-y-5">
        <motion.div
          variants={fadeUp()}
          className="inline-flex items-center gap-3 rounded-full border border-slate-800/70 bg-panel/70 px-4 py-2 text-[10px] uppercase tracking-[0.28em] text-slate-300 shadow-[0_0_30px_rgba(79,139,255,0.08)]"
        >
          <Sparkles size={14} className="text-cyan" />
          Portfolio
          <span className="h-1 w-1 rounded-full bg-slate-600" />
          Open to roles
        </motion.div>

        <motion.div variants={fadeUp(0.04)} className="space-y-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-cyan/75">
            AI & Data Science Portfolio
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[0.98] text-white sm:text-5xl lg:text-6xl xl:text-[4.65rem]">
            {hero.name}
          </h1>
          <p className="max-w-3xl bg-gradient-to-r from-cyan via-electric to-violet bg-clip-text text-2xl font-semibold leading-tight text-transparent text-glow sm:text-3xl lg:text-4xl">
            {hero.role}
          </p>
        </motion.div>

        <motion.p
          variants={fadeUp(0.08)}
          className="max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:text-base"
        >
          {hero.intro}
        </motion.p>

        <motion.div
          variants={fadeUp(0.12)}
          className="grid max-w-2xl grid-cols-3 gap-2 sm:gap-3"
        >
          {hero.stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-800/60 bg-panel/45 px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
            >
              <p className="text-base font-semibold text-white sm:text-lg">{item.value}</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-slate-500">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp(0.16)}
          className="flex flex-wrap gap-3 sm:gap-4"
        >
          <Button
            as={ScrollLink}
            to="projects"
            smooth
            duration={800}
            offset={-80}
            className="gap-2"
          >
            {hero.primaryCta}
            <ArrowUpRight size={16} />
          </Button>
          <ResumeViewButton variant="soft" label="Resume" className="gap-2" />
          <Button
            as={ScrollLink}
            to="contact"
            smooth
            duration={800}
            offset={-80}
            variant="ghost"
          >
            {hero.secondaryCta}
          </Button>
        </motion.div>
      </div>

      <motion.div
        variants={fadeUp(0.1)}
        className="relative order-last mx-auto w-full max-w-[360px] lg:order-none lg:mx-0 lg:ml-auto lg:max-w-[420px]"
      >
        <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-electric/18 via-cyan/6 to-violet/18 blur-2xl opacity-60" />
        <div className="relative rounded-[1.75rem] border border-slate-800/70 bg-gradient-to-br from-panel/95 via-graphite to-graphite-2 p-3 shadow-[0_26px_90px_rgba(15,23,42,0.52)]">
          <div className="absolute inset-0 rounded-[1.55rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.13),transparent_58%)]" />
          <div className="relative aspect-[4/5] max-h-[min(62vh,520px)] overflow-hidden rounded-[1.25rem] border border-slate-800/60 bg-graphite/70">
            <img
              src={portraitSrc}
              alt="Portrait of Poludasu Manogna"
              className="h-full w-full object-cover object-top"
              loading="eager"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-graphite via-graphite/70 to-transparent" />
          </div>
          <div className="relative mt-3 grid grid-cols-2 gap-2 text-[10px] uppercase tracking-[0.2em] text-slate-400">
            <span className="rounded-xl border border-slate-800/70 bg-graphite/60 px-3 py-2">
              Recruiter ready
            </span>
            <span className="rounded-xl border border-cyan/20 bg-cyan/10 px-3 py-2 text-cyan">
              AI systems
            </span>
          </div>
        </div>

        <div className="absolute -left-5 top-8 hidden rounded-2xl border border-slate-800/70 bg-graphite/85 px-4 py-3 shadow-[0_18px_50px_rgba(2,6,23,0.35)] backdrop-blur-md sm:block">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <GraduationCap size={15} className="text-cyan" />
            AI & Data Science
          </div>
          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-slate-500">
            B.Tech graduate
          </p>
        </div>

        <div className="absolute -right-4 bottom-20 hidden rounded-2xl border border-slate-800/70 bg-graphite/85 px-4 py-3 shadow-[0_18px_50px_rgba(2,6,23,0.35)] backdrop-blur-md sm:block">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <BrainCircuit size={15} className="text-violet" />
            AI + full-stack
          </div>
          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-slate-500">
            Product builder
          </p>
        </div>
      </motion.div>
    </motion.div>
  </Section>
)

export default Hero
