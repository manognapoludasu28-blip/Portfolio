import { useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { ResumeViewButton } from '../components/ResumeLink'
import { navLinks } from '../data/siteData'
import { cn } from '../utils/cn'

const NavLink = ({ to, children, onClick, className }) => (
  <ScrollLink
    to={to}
    spy
    smooth
    duration={800}
    offset={-80}
    onClick={onClick}
    activeClass="text-white after:w-full after:opacity-100"
    className={cn(
      'relative cursor-pointer text-sm font-medium text-slate-300 transition hover:text-white after:absolute after:-bottom-2 after:left-0 after:h-[1px] after:w-0 after:rounded-full after:bg-gradient-to-r after:from-cyan after:via-electric after:to-violet after:opacity-0 after:transition-all after:duration-300 hover:after:w-full hover:after:opacity-100',
      className
    )}
  >
    {children}
  </ScrollLink>
)

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      <div className="glass border-b border-slate-800/60">
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric/80 via-cyan/50 to-violet/70 text-xs font-semibold text-white shadow-glow-blue">
              M
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-white">Manogna</p>
              <p className="text-xs text-slate-400">AI Portfolio</p>
            </div>
          </div>
          <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
            {navLinks.map((item) => (
              <NavLink key={item.id} to={item.id}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <ResumeViewButton
              variant="soft"
              size="sm"
              label="Resume"
              className="border-cyan/20 bg-cyan/5 text-cyan hover:border-cyan/45 hover:bg-cyan/10"
            />
            <Button
              as={ScrollLink}
              to="contact"
              smooth
              duration={800}
              offset={-80}
              size="sm"
            >
              Let's Talk
            </Button>
          </div>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/60 text-slate-200 transition hover:border-slate-500/60 hover:text-white lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </Container>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden"
          >
            <div className="glass border-b border-slate-800/60">
              <Container className="flex flex-col gap-4 py-6">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.id}
                    to={item.id}
                    onClick={() => setOpen(false)}
                    className="text-base"
                  >
                    {item.label}
                  </NavLink>
                ))}
                <Button
                  as="a"
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="soft"
                  size="sm"
                  className="mt-2 w-full border-cyan/20 bg-cyan/5 text-cyan hover:border-cyan/45 hover:bg-cyan/10"
                  onClick={() => setOpen(false)}
                >
                  Resume
                </Button>
                <Button
                  as={ScrollLink}
                  to="contact"
                  smooth
                  duration={800}
                  offset={-80}
                  size="sm"
                  className="mt-2 w-full"
                  onClick={() => setOpen(false)}
                >
                  Let's Talk
                </Button>
              </Container>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
