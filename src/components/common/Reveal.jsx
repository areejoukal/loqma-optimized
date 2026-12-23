// src/components/common/Reveal.jsx
import { motion, useReducedMotion } from 'framer-motion';

export default function Reveal({ children, delay = 0, direction = 'up' }) {
  const shouldReduceMotion = useReducedMotion();
  const offsets = {
    up: { y: 28 },
    down: { y: -28 },
    left: { x: 28 },
    right: { x: -28 },
    none: {},
  };
  const initial = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, ...offsets[direction] };

  return (
    <motion.div
      initial={initial}
      whileInView={{ y: 0, x: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ height: '100%' }}
    >
      {children}
    </motion.div>
  );
}
