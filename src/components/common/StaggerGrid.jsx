// src/components/common/StaggerGrid.jsx
import { motion, useReducedMotion } from 'framer-motion';

export default function StaggerGrid({ children, sx }) {
  const shouldReduceMotion = useReducedMotion();
  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.09, delayChildren: 0.05 },
    },
  };
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      style={{
        display: 'grid',
        gap: '24px',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(260px, 100%), 1fr))',
        ...sx,
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children }) {
  const shouldReduceMotion = useReducedMotion();
  const item = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };
  return (
    <motion.div variants={item} style={{ height: '100%' }}>
      {children}
    </motion.div>
  );
}
