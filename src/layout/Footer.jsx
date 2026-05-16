import { Code, Globe, Mail } from 'lucide-react'
import Container from '../ui/Container'
import { footerLinks } from '../data/siteData'

const iconMap = {
  github: Code,
  linkedin: Globe,
  mail: Mail,
}

const Footer = () => (
  <footer className="relative border-t border-slate-800/40 bg-graphite py-10 sm:py-12 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-slate-600/25 before:to-transparent">
    <Container className="flex flex-col gap-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-slate-400">
          © 2026 Poludasu Manogna · Software & AI Developer
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {footerLinks.map((link) => {
          const Icon = iconMap[link.icon]
          return (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-800/70 bg-panel/60 px-3 py-1 text-xs text-slate-300 transition hover:border-slate-500/70 hover:text-white"
            >
              <Icon size={14} />
              {link.label}
            </a>
          )
        })}
      </div>
    </Container>
  </footer>
)

export default Footer
