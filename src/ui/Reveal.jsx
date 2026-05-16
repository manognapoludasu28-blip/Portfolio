import { motion } from 'framer-motion'
import { fadeUp } from '../utils/motion'
import { viewReveal } from '../utils/viewport'
import { cn } from '../utils/cn'

const Reveal = ({
  children,
  className,
  delay = 0,
  once = false,
  amount = viewReveal.amount,
  margin = viewReveal.margin,
}) => (
  <motion.div
    variants={fadeUp(delay)}
    initial="hidden"
    whileInView="visible"
    viewport={{ once, amount, margin }}
    className={cn(className)}
  >
    {children}
  </motion.div>
)

export default Reveal
