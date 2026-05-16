import { cn } from '../utils/cn'
import Container from './Container'

const tones = {
  default: '',
  muted: 'bg-panel/[0.14]',
  subtle: 'bg-gradient-to-b from-panel/[0.1] via-transparent to-transparent',
}

const sizes = {
  viewport:
    'min-h-[100svh] min-h-[100dvh] snap-start scroll-mt-20',
  relaxed:
    'min-h-[88svh] min-h-[88dvh] snap-start scroll-mt-20',
  auto: 'scroll-mt-20',
}

const Section = ({
  id,
  className,
  children,
  noContainer = false,
  tone = 'default',
  size = 'viewport',
  containerClassName,
}) => (
  <section
    id={id}
      className={cn(
      'section-frame relative isolate flex flex-col',
      sizes[size],
      tones[tone],
      className
    )}
  >
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-20 bg-gradient-to-b from-graphite/90 via-graphite/40 to-transparent"
      aria-hidden
    />
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-graphite via-graphite/50 to-transparent"
      aria-hidden
    />

    {noContainer ? (
      children
    ) : (
      <Container
        className={cn(
          'relative z-[2] flex w-full flex-1 flex-col justify-center py-[clamp(1.5rem,3.4vh,2.5rem)]',
          containerClassName
        )}
      >
        {children}
      </Container>
    )}
  </section>
)

export default Section
