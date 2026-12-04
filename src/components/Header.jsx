import { useRef } from "react";
import { HiBars3 } from "react-icons/hi2";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experiences", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Connect" },
];

export default function Header() {
  const mobileMenu = useRef(null);
  return (
    <header className="portfolio-header">
      <div className="portfolio-shell portfolio-nav-row">
        <a className="portfolio-wordmark" href="#top">Nithish S</a>
        <nav className="portfolio-nav" aria-label="Primary">
          {links.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <details
          ref={mobileMenu}
          className="portfolio-mobile-nav"
          onKeyDown={event => {
            if (event.key !== "Escape" || !mobileMenu.current.open) return;
            mobileMenu.current.open = false;
            mobileMenu.current.querySelector("summary").focus();
          }}
        >
          <summary aria-label="Navigation menu"><HiBars3 aria-hidden="true" /></summary>
          <nav aria-label="Primary">
            {links.map(({ href, label }) => (
              <a key={href} href={href} onClick={() => { mobileMenu.current.open = false; }}>{label}</a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
