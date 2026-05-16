import { motion } from 'framer-motion'
import { stagger as staggerVariant } from '../utils/motion'
import { viewReveal, viewRevealTight } from '../utils/viewport'
import { cn } from '../utils/cn'

const InView = ({
  children,
  className,
  stagger = 0,
  tight = false,
}) => {
  const viewport = tight ? viewRevealTight : viewReveal

  if (stagger > 0) {
    return (
      <motion.div
        variants={staggerVariant(stagger)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className={cn(className)}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}

export default InView
