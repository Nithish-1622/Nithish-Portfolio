// Adapted from React Bits BlurText (David Haz). See LICENSE.react-bits.md.
import { motion, useReducedMotion } from "framer-motion";

export default function BlurText({ text }) {
  const reduced = useReducedMotion();
  if (reduced) return text;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, index) => (
          <span key={index}>
            {index > 0 && " "}
            <motion.span
              className="inline-block"
              initial={{ filter: "blur(5px)", opacity: 0, y: 8 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.055, ease: "easeOut" }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </>
  );
}
