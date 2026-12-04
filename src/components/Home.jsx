import { HiArrowDown, HiArrowUpRight } from "react-icons/hi2";
import profileImage from "../assets/Nith2.jpg";
import BlurText from "./react-bits/BlurText";
import Magnet from "./react-bits/Magnet";
import TiltedCard from "./react-bits/TiltedCard";

export default function Home() {
  return (
    <section id="top" aria-labelledby="portfolio-title" className="portfolio-hero">
      <div className="portfolio-shell portfolio-hero-grid">
        <div>
          <p className="portfolio-kicker">Software developer · AI & Data Science</p>
          <h1 id="portfolio-title"><BlurText text="Nithish S." /></h1>
          <p className="portfolio-hero-subtitle">Backend engineering & distributed systems.</p>
          <p className="portfolio-hero-description">
            I build full-stack applications, with a focus on how services communicate,
            handle data, and stay observable.
          </p>
          <div className="portfolio-actions">
            <Magnet>
              <a href="#projects" className="portfolio-button portfolio-button-primary">
                View projects <HiArrowDown aria-hidden="true" />
              </a>
            </Magnet>
            <a
              href="https://drive.google.com/file/d/13-TnHrLQBW_ekoWBmODQ5JR1CtZn2uGR/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-button"
            >
              Résumé <HiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <TiltedCard src={profileImage} alt="Portrait of Nithish S." />
      </div>
    </section>
  );
}
