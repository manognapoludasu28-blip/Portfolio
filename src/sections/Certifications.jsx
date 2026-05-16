import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarDays, Maximize2, X } from 'lucide-react'
import Section from '../ui/Section'
import SectionHeader from '../ui/SectionHeader'
import InView from '../ui/InView'
import { certifications, sectionCopy } from '../data/siteData'
import { fadeUp } from '../utils/motion'

const wrapIndex = (index, length) => (index + length) % length

const preloadImage = (src) => {
  const img = new Image()
  img.src = src
}

const CertificateCard = ({ cert, index, onOpen }) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.button
      type="button"
      variants={fadeUp()}
      onClick={() => onOpen(index)}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      className="group relative flex h-full min-h-[18.5rem] flex-col overflow-hidden rounded-2xl border border-slate-800/70 bg-panel/55 p-3 text-left transition duration-200 hover:border-cyan/35 hover:bg-panel/70 focus-glow"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-slate-800/70 bg-graphite/80 p-3">
        <img
          src={cert.image}
          alt={`${cert.title} certificate preview`}
          className="h-full w-full object-contain"
          loading="lazy"
          decoding="async"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/60 via-transparent to-transparent" />
      </div>

      <div className="mt-3 flex flex-col gap-2 px-0.5">
        <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-slate-500">
          <span className="rounded-full border border-cyan/20 bg-cyan/10 px-2.5 py-1 text-cyan/80">
            {cert.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays size={12} />
            {cert.date}
          </span>
        </div>
        <h3 className="text-sm font-semibold leading-snug text-white">
          {cert.title}
        </h3>
        <p className="text-xs text-slate-400">{cert.issuer}</p>
      </div>

      <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-slate-700/70 bg-graphite/80 text-slate-500 opacity-0 transition duration-200 group-hover:opacity-100 group-hover:text-cyan">
        <Maximize2 size={14} />
      </span>
    </motion.button>
  )
}

const CertificateModal = ({ activeIndex, onClose, onMove }) => {
  const [zoomed, setZoomed] = useState(false)
  const cert = certifications[activeIndex]
  const positionLabel = `${activeIndex + 1} / ${certifications.length}`

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
      if (event.key === 'ArrowRight') {
        onMove(1)
      }
      if (event.key === 'ArrowLeft') {
        onMove(-1)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.documentElement.classList.add('lenis-stopped')

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.documentElement.classList.remove('lenis-stopped')
    }
  }, [onClose, onMove])

  useEffect(() => {
    setZoomed(false)
    const prev = certifications[wrapIndex(activeIndex - 1, certifications.length)]
    const next = certifications[wrapIndex(activeIndex + 1, certifications.length)]
    preloadImage(prev.image)
    preloadImage(next.image)
  }, [activeIndex])

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      data-lenis-prevent
    >
      <button
        type="button"
        tabIndex={-1}
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        aria-label="Close certificate viewer backdrop"
      />
      <motion.div
        className="relative z-10 flex max-h-[94dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-700/70 bg-graphite/96 shadow-[0_22px_70px_rgba(0,0,0,0.45)]"
        initial={{ scale: 0.96, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.98, y: 10 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${cert.title} certificate viewer`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-800/70 px-4 py-3">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.2em] text-cyan/75">
              {positionLabel} · {cert.category}
            </p>
            <h3 className="truncate text-sm font-semibold text-white sm:text-base">
              {cert.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-700/70 bg-panel/80 text-slate-300 transition hover:border-cyan/40 hover:text-white focus-glow"
            aria-label="Close certificate viewer"
          >
            <X size={17} />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black/35 p-3 sm:p-4">
          <AnimatePresence mode="wait">
            <motion.img
              key={cert.image}
              src={cert.image}
              alt={`${cert.title} certificate`}
              className={`max-h-[72dvh] w-full object-contain transition-transform duration-300 ${
                zoomed ? 'scale-[1.06] cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              loading="eager"
              decoding="async"
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
              onDoubleClick={() => setZoomed((prev) => !prev)}
            />
          </AnimatePresence>

          <button
            type="button"
            onClick={() => onMove(-1)}
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700/70 bg-graphite/80 text-slate-200 transition hover:border-cyan/40 hover:text-cyan focus-glow"
            aria-label="Previous certificate"
          >
            <ArrowLeft size={17} />
          </button>
          <button
            type="button"
            onClick={() => onMove(1)}
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700/70 bg-graphite/80 text-slate-200 transition hover:border-cyan/40 hover:text-cyan focus-glow"
            aria-label="Next certificate"
          >
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="flex flex-col gap-1 border-t border-slate-800/70 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-300">{cert.issuer}</p>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            {cert.date}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

const Certifications = () => {
  const [activeIndex, setActiveIndex] = useState(null)

  const closeModal = useCallback(() => setActiveIndex(null), [])
  const moveModal = useCallback((direction) => {
    setActiveIndex((current) =>
      current === null ? current : wrapIndex(current + direction, certifications.length)
    )
  }, [])

  const categories = useMemo(() => {
    const unique = Array.from(new Set(certifications.map((cert) => cert.category)))
    return unique.slice(0, 6)
  }, [])

  return (
    <Section id="certifications" tone="muted" size="viewport">
      <div className="section-stack">
        <SectionHeader
          eyebrow={sectionCopy.certifications.eyebrow}
          title={sectionCopy.certifications.title}
          description={sectionCopy.certifications.description}
        />

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <span
              key={category}
              className="rounded-full border border-slate-800/70 bg-graphite/60 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-slate-400"
            >
              {category}
            </span>
          ))}
        </div>

        <InView
          stagger={0.03}
          tight
          className="grid min-h-0 flex-1 auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {certifications.map((cert, index) => (
            <CertificateCard
              key={`${cert.title}-${cert.issuer}`}
              cert={cert}
              index={index}
              onOpen={setActiveIndex}
            />
          ))}
        </InView>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <CertificateModal
            activeIndex={activeIndex}
            onClose={closeModal}
            onMove={moveModal}
          />
        )}
      </AnimatePresence>
    </Section>
  )
}

export default Certifications
