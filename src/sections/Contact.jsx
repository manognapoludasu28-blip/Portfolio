import { ArrowUpRight, Code, Globe, Mail, Send } from 'lucide-react'
import Section from '../ui/Section'
import SectionHeader from '../ui/SectionHeader'
import GlowCard from '../ui/GlowCard'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { contactLinks, sectionCopy } from '../data/siteData'

const iconMap = {
  mail: Mail,
  linkedin: Globe,
  github: Code,
}

const Contact = () => (
  <Section id="contact" tone="muted" size="viewport">
    <div className="grid w-full items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
      <div className="flex flex-col justify-center space-y-6">
        <Reveal>
          <SectionHeader
            eyebrow={sectionCopy.contact.eyebrow}
            title={sectionCopy.contact.title}
            description={sectionCopy.contact.description}
          />
        </Reveal>

        <div className="grid gap-3">
          {contactLinks.map((link, index) => {
            const Icon = iconMap[link.icon]
            return (
              <Reveal key={link.label} delay={0.04 * index}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex transform-gpu items-center justify-between rounded-2xl border border-slate-800/70 bg-panel/60 p-4 text-sm text-slate-200 transition duration-300 hover:-translate-y-0.5 hover:border-cyan/35 hover:bg-panel/80 hover:shadow-[0_18px_45px_rgba(2,6,23,0.28)]"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800/70 bg-graphite/70 text-cyan transition group-hover:border-cyan/35 group-hover:bg-cyan/10">
                      <Icon size={16} />
                    </span>
                    <span>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-400">
                        {link.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-slate-200">
                        {link.value}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                  />
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>

      <Reveal delay={0.1} className="flex items-center">
        <GlowCard className="w-full">
          <form className="space-y-4">
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Name
              </label>
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                className="focus-glow mt-2 w-full rounded-xl border border-slate-800/70 bg-graphite/70 px-3 py-2.5 text-sm text-slate-100 transition placeholder:text-slate-600"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Email
              </label>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@company.com"
                className="focus-glow mt-2 w-full rounded-xl border border-slate-800/70 bg-graphite/70 px-3 py-2.5 text-sm text-slate-100 transition placeholder:text-slate-600"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Message
              </label>
              <textarea
                rows={3}
                name="message"
                placeholder="Role, team, and timeline."
                className="focus-glow mt-2 w-full resize-none rounded-xl border border-slate-800/70 bg-graphite/70 px-3 py-2.5 text-sm text-slate-100 transition placeholder:text-slate-600"
              />
            </div>
            <Button className="w-full gap-2" size="md">
              Send Message
              <Send size={15} />
            </Button>
          </form>
        </GlowCard>
      </Reveal>
    </div>
  </Section>
)

export default Contact
