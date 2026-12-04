import { FaLinkedin, FaGithub, FaXTwitter, FaInstagram } from "react-icons/fa6";
import AnimatedContent from "./react-bits/AnimatedContent";

export default function AboutMe() {
  return (
    <section id="about" aria-labelledby="about-title" className="portfolio-about">
      <AnimatedContent className="portfolio-shell portfolio-about-grid">
        <h2 id="about-title">About me</h2>
        <div>
          <p>
            I’m studying Artificial Intelligence and Data Science. I work across full-stack development,
            machine learning, and automation, with a particular interest in backend architecture.
            Lately I’ve been building tools for runtime observability and retrieval-augmented AI.
          </p>
          <details className="portfolio-about-details">
            <summary>Technical focus</summary>
            <dl>
              <div><dt>Primary stack</dt><dd>Spring Boot, Django, React</dd></div>
              <div><dt>Areas of interest</dt><dd>Backend architecture, distributed systems</dd></div>
            </dl>
          </details>
          <div className="portfolio-socials">
            <a href="https://www.linkedin.com/in/nithish-s-2298421b2/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://github.com/NithishS365" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://x.com/SNithish35980?t=9Ah7yv9MQJ4TWkrdH2MXvw&s=08" target="_blank" rel="noopener noreferrer" aria-label="X"><FaXTwitter /></a>
            <a href="https://www.instagram.com/nithish_1622?igsh=MTJmN3N6ZGhhbGY1aQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
