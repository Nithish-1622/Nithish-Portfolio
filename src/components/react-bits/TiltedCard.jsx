// Adapted from React Bits TiltedCard (David Haz). See LICENSE.react-bits.md.
import { motion, useReducedMotion, useSpring } from "framer-motion";

export default function TiltedCard({ src, alt }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 180, damping: 25 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 25 });

  function tilt(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rotateX.set((0.5 - (event.clientY - bounds.top) / bounds.height) * 9);
    rotateY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 9);
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <figure className="portfolio-portrait" onPointerMove={tilt} onPointerLeave={reset}>
      <motion.img
        src={src}
        alt={alt}
        width={960}
        height={1280}
        style={reduced ? undefined : { rotateX, rotateY }}
      />
    </figure>
  );
}
