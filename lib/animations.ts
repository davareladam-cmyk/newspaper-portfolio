import type { Variants } from 'framer-motion'

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export const mastheadVariants: Variants = {
  full: {
    height: 'auto',
    transition: { duration: 0.3, ease: 'easeInOut' },
  },
  slim: {
    height: '60px',
    transition: { duration: 0.3, ease: 'easeInOut' },
  },
}

export const pageTransition: Variants = {
  initial: { scaleX: 0, transformOrigin: 'left' },
  animate: { scaleX: 1, transformOrigin: 'left', transition: { duration: 0.4, ease: 'easeInOut' } },
  exit: { scaleX: 0, transformOrigin: 'right', transition: { duration: 0.4, ease: 'easeInOut' } },
}

export const cardHover = {
  rest: { y: 0, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  hover: {
    y: -4,
    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
    transition: { duration: 0.2, ease: 'easeOut' },
  },
}

export const pullQuoteVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export const columnRuleVariants: Variants = {
  hidden: { scaleY: 0, transformOrigin: 'top' },
  visible: {
    scaleY: 1,
    transformOrigin: 'top',
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

export const heroHeadlineVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04 },
  },
}

export const heroWordVariants: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
}
