// Adapted from React Bits AnimatedContent (David Haz). See LICENSE.react-bits.md.
// Uses the portfolio's existing animation runtime for the one-time scroll reveal.
import { motion, useReducedMotion } from "framer-motion";

export default function AnimatedContent({ children, className }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0.65, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0 : 0.35, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
