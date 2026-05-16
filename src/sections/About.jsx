import { Bot, Languages, UsersRound } from 'lucide-react'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import GlowCard from '../ui/GlowCard'
import { about, aboutFeatures } from '../data/siteData'
import { cn } from '../utils/cn'
import portraitSrc from '../assets/manogna.png'

const featureIcons = {
  leadership: UsersRound,
  language: Languages,
  automation: Bot,
}

const featureLayouts = ['sm:translate-y-2', 'sm:-translate-y-1', 'sm:col-span-2']

const About = () => (
  <Section id="about" tone="muted" size="viewport">
    <div className="grid w-full items-center gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 xl:gap-14">
      <Reveal className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:mx-0 lg:max-w-[440px]">
        <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-electric/14 via-transparent to-violet/14 blur-2xl opacity-50" />
        <div className="relative rounded-[1.75rem] border border-slate-800/70 bg-gradient-to-br from-panel/90 via-graphite to-graphite-2 p-3 shadow-[0_24px_80px_rgba(15,23,42,0.45)]">
          <div className="absolute inset-0 rounded-[1.55rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_60%)]" />
          <div className="relative aspect-[4/5] max-h-[min(60vh,520px)] overflow-hidden rounded-[1.25rem] border border-slate-800/60 bg-graphite/70">
            <img
              src={portraitSrc}
              alt="Portrait of Poludasu Manogna"
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-graphite via-graphite/90 to-transparent px-3 pb-3 pt-16">
              <div className="glass rounded-2xl px-3 py-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
                  {about.snapshot.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-100">
                  {about.snapshot.title}
                </p>
                <p className="text-xs text-cyan/85">{about.snapshot.detail}</p>
              </div>
            </div>
          </div>
          <div className="relative mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-2xl border border-slate-800/70 bg-gradient-to-br from-graphite/80 via-panel/70 to-graphite/60 px-3 py-2.5">
              <p className="text-lg font-semibold text-white">8.8</p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                CGPA
              </p>
            </div>
            <div className="rounded-2xl border border-cyan/20 bg-gradient-to-br from-cyan/12 via-graphite/70 to-graphite/60 px-3 py-2.5">
              <p className="text-lg font-semibold text-cyan">AI</p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-cyan/70">
                Builder path
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="flex flex-col justify-center gap-4 sm:gap-5">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.28em] text-cyan/75">
            {about.eyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-[2.15rem]">
            {about.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            {about.paragraph}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-slate-400">
            Leadership &amp; Technical Identity
            <span className="h-px flex-1 bg-gradient-to-r from-cyan/40 to-transparent" />
          </div>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {aboutFeatures.map((item, index) => {
            const Icon = featureIcons[item.icon] ?? Bot
            return (
              <Reveal
                key={item.title}
                delay={0.12 + index * 0.04}
                className={cn(featureLayouts[index])}
              >
                <GlowCard className="h-full !p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800/70 bg-graphite/70 text-cyan">
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </GlowCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </div>
  </Section>
)

export default About
