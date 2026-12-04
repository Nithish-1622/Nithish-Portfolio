import { useRef, useState } from "react";
import { HiArrowUpRight, HiXMark } from "react-icons/hi2";
import AnimatedContent from "./react-bits/AnimatedContent";
import SpotlightCard from "./react-bits/SpotlightCard";

// Category definitions based on technology stacks
const categories = [
  { id: "all", label: "All Projects" },
  { id: "mern", label: "MERN Stack" },
  { id: "ai-ml", label: "AI/ML" },
  { id: "react-native", label: "React Native" },
  { id: "enterprise", label: "Enterprise/Big Data" },
];

const projectsData = [
  {
    title: "Legal Query AI",
    description:
      "A legal question-answering prototype that uses Llama and retrieval-augmented generation through Ollama to return concise, scenario-specific responses.",
    // image: placeholderImages[5],
    techs: ["React", "Node", "Express", "MongoDB"],
    link: "https://play.google.com/store/apps/details?id=com.vijayguhan.fourtrip",
    category: "ai-ml",
    
  },
  {
    title: "TaskRise",
    description:
      "A task management platform for academic institutions enabling HoDs to assign tasks to faculty with role-based authentication, real-time tracking, submission workflows, calendar integration, and analytics dashboards. Features responsive design, JWT authentication, file uploads, and comprehensive reporting",
    // image: placeholderImages[5],
    techs: ["React", "Node", "Express", "MongoDB"],
    link: "https://taskrise.nithish16.me/",
    sample: [
      { label: "Email", value: "mmohammedmustafa" },
      { label: "Password", value: "123", role: "HOD" },
      { label: "Email", value: "gshobana" },
      { label: "Password", value: "123", role: "Faculty" },
    ],
    category: "mern",
  },
  {
    title: "FloatChat",
    description:
      "An AI-driven conversational platform utilizing advanced Llama-based RAG architecture via Ollama. It provides context-aware, multi-perspective responses with real-time data integration, ensuring accurate and relevant interactions across various scenarios.",
    // image: placeholderImages[5],
    techs: ["React", "Node", "Express", "MongoDB"],
    link: "http://floatchat.nithish16.me",
    category: "ai-ml",
    
  },
    {
    title: "MailMate - Email Management Application",
    description:
      "Built a web-based email management platform enabling users to compose, send, receive, and organize emails with secure authentication through traditional login and Google OAuth integration, providing a streamlined alternative to conventional email clients.",
    // image: placeholderImages[5],
    techs: ["React", "Node", "Express", "MongoDB"],
    link: "https://mailmate.nithish16.me",
    category: "mern",
  },

  {
    title: "TalentVault",
    description:
      "Built an AI-powered Resume Repository platform that centralizes candidate data and enables recruiters to semantically search, analyze, and rank resumes using natural language.Transforms raw resumes into structured talent intelligence, significantly reducing manual screening time.",
    // image: placeholderImages[1],
    techs: ["React", "Node", "Express", "MongoDB"],
    link: "https://talent-vault-eight.vercel.app/",
    sample: [
      { label: "Email", value: "anuj@gmail" },
      { label: "Password", value: "anuj@123" },
    ],
    category: "mern",
  },
  {
    title: "LeadFlow CRM",
    description:
      "Lead Management System to streamline lead marketing, tracking, and follow-up. Features lead categorization, WhatsApp marketing, file upload via Cloudinary, and role-specific access for Super Admin, Admin, and Telecallers.",
    // image: placeholderImages[2],
    techs: ["React", "Node", "Express", "MongoDB"],
    link: "https://acs-lead.vercel.app/",
    sample: [
      { label: "Super Admin Email", value: "vijayguhan10@gmail.com" },
      { label: "Password", value: "1234" },
      { label: "Admin Email", value: "manish10@gmail.com" },
      { label: "Password", value: "1234" },
    ],
    category: "mern",
  },
  {
    title: "MetalliSense",
    description:
      "Analyzes spectrometer readings to detect alloy composition deviations in foundries. Recommends real-time corrections and explains the reasoning behind each adjustment.",
    // image: placeholderImages[3],
    techs: ["React", "Node", "Express", "MongoDB"],
    link: "https://metallisense.automconsultancy.in",
    sample: [
      { label: "Admin Username", value: "24GVRADMIN001" },
      { label: "Password", value: "1234" },
      { label: "Manager Username", value: "24Gilbarco002" },
      { label: "Password", value: "123" },
    ],
    category: "mern",
  },
  {
    title: "Revozen - Tyre Fitment Center",
    description:
      "Comprehensive tyre management and fitment center software for inventory, customer tracking, and service scheduling, streamlining operations for automotive businesses.",
    // image: placeholderImages[4],
    techs: ["React", "Node", "Express", "MongoDB"],
    link: "https://revozen-partner.vercel.app",
    sample: [
      { label: "Admin Panel", value: "https://revozen-admin1.vercel.app" },
      { label: "Admin Email", value: "pavithran@gmail.com" },
      { label: "Admin Password", value: "1234" },
      { label: "Fitment Panel", value: "https://revozen-partner.vercel.app" },
      { label: "Fitment Email", value: "ram@gmail.com" },
      { label: "Fitment Password", value: "1234" },
      { label: "Individual User Email", value: "manishrahul1705@gmail.com" },
      { label: "Individual Password", value: "1234567890" },
    ],
    category: "mern",
  },
  {
    title: "StockVision (HDFC)",
    description:
      "The platform visualizes real-time actual prices overlapped with AI-predicted trends and confidence bands on a professional dashboard.Includes deep analytics such as pattern discovery, sector influence, and model performance tracking with real-time updates.",
    // image: placeholderImages[5],
    techs: ["React Native", "Node", "Express", "MongoDB"],
    link: "https://bse-stocks.vercel.app",
    category: "react-native",
  },
  {
    title: "Aegis Runtime",
    description:
      "Streams runtime events through Kafka and reconstructs execution timelines across microservices. Correlates events by trace so developers can follow a request across service boundaries.",
    techs: ["Kafka", "Node", "Express", "PostgreSQL", "Docker"],
    category: "enterprise",
    link : "https://aegis-runtime.nithish16.me",
  },
  {
    title: "RoadWatch",
    description:
      "An AI-powered road safety monitoring system that detects potholes, damages, and anomalies using computer vision. It helps authorities track road conditions in real-time and enables proactive maintenance through intelligent analytics and alerts.",
    techs: ["Python", "TensorFlow", "React", "Flask"],
    category: "ai-ml",
  },
  {
    title: "VigilX",
    description:
      "Monitors application behavior for anomalies and surfaces events for investigation. Combines model-based detection with role-based access control.",
    techs: ["React", "Python", "FastAPI", "MongoDB"],
    link : "https://vigilx.nithish16.me",
    category: "ai-ml",
  },
];

const featuredTitles = ["Aegis Runtime", "VigilX", "MetalliSense"];
const orderedProjects = [
  ...featuredTitles.map(title => projectsData.find(project => project.title === title)),
  ...projectsData.filter(project => !featuredTitles.includes(project.title)),
];

export default function Projects() {
  const [sampleProject, setSampleProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const sampleDialog = useRef(null);

  const filteredProjects = selectedCategory === "all"
    ? orderedProjects
    : orderedProjects.filter(project => project.category === selectedCategory);

  function openSample(project) {
    setSampleProject(project);
    sampleDialog.current.showModal();
  }

  return (
    <section id="projects" className="portfolio-projects" aria-labelledby="projects-title">
      <div className="portfolio-shell">
        <AnimatedContent>
          <h2 id="projects-title">Projects</h2>
        </AnimatedContent>
        <div className="portfolio-filters" role="group" aria-label="Filter projects">
          {categories.map(category => (
            <button
              key={category.id}
              type="button"
              aria-pressed={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{filteredProjects.length} projects shown</p>
        <div className="portfolio-project-grid">
          {filteredProjects.map(project => (
            <SpotlightCard key={project.title}>
              <div className="portfolio-project-body">
                <p className="portfolio-project-category">
                  {categories.find(category => category.id === project.category).label}
                </p>
                <h3>{project.title}</h3>
                <p className="portfolio-project-description">{project.description}</p>
                <ul className="portfolio-tech" aria-label="Technologies">
                  {project.techs.map(tech => <li key={tech}>{tech}</li>)}
                </ul>
              </div>
              {(project.link || project.sample) && (
                <div className="portfolio-project-actions">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`View project: ${project.title}`}>
                      View project <HiArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                  {project.sample && (
                    <button type="button" onClick={() => openSample(project)}>
                      Sample login
                    </button>
                  )}
                </div>
              )}
            </SpotlightCard>
          ))}
        </div>
      </div>
      <dialog ref={sampleDialog} className="portfolio-dialog" aria-labelledby="sample-project-title" onClose={() => setSampleProject(null)}>
        <form method="dialog">
          <button aria-label="Close sample login"><HiXMark aria-hidden="true" /></button>
        </form>
        {sampleProject && (
          <>
            <h3 id="sample-project-title">{sampleProject.title} sample login</h3>
            <dl>
              {sampleProject.sample.map((item, index) => (
                <div key={index}>
                  <dt>{item.label}{item.role && ` (${item.role})`}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </dialog>
    </section>
  );
}
