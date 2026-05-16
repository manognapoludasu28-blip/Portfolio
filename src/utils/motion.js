export const easeOut = [0.22, 1, 0.36, 1]
export const cinematicEase = [0.16, 1, 0.3, 1]

export const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      delay,
      ease: cinematicEase,
    },
  },
})

export const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.18,
      delay,
      ease: cinematicEase,
    },
  },
})

export const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.22,
      delay,
      ease: cinematicEase,
    },
  },
})

export const stagger = (delay = 0.035) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: delay,
      delayChildren: 0.02,
    },
  },
})
