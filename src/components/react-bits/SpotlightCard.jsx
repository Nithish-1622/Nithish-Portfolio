// Adapted from React Bits SpotlightCard (David Haz). See LICENSE.react-bits.md.
export default function SpotlightCard({ children }) {
  function moveSpotlight(event) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <article className="portfolio-project-card" onPointerMove={moveSpotlight}>
      {children}
    </article>
  );
}
