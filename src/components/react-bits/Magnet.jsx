// Adapted from React Bits Magnet (David Haz). See LICENSE.react-bits.md.
import { motion, useReducedMotion, useSpring } from "framer-motion";

export default function Magnet({ children }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 200, damping: 24 });
  const y = useSpring(0, { stiffness: 200, damping: 24 });

  function move(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = event.clientX - bounds.left - bounds.width / 2;
    const offsetY = event.clientY - bounds.top - bounds.height / 2;
    x.set(Math.max(-3, Math.min(3, offsetX * 0.05)));
    y.set(Math.max(-3, Math.min(3, offsetY * 0.1)));
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <span className="inline-flex" onPointerMove={move} onPointerLeave={reset} onBlur={reset}>
      <motion.span className="inline-flex" style={reduced ? undefined : { x, y }}>
        {children}
      </motion.span>
    </span>
  );
}
