import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, Braces,
  Code2, Cpu, ExternalLink, Github, GraduationCap, Linkedin, Mail, MapPin,
  MessageSquareText, Network, Sparkles, Workflow,
} from "lucide-react";

const projects = [
  {
    number: "01", name: "Shifa Desk", type: "AI · Healthcare · Full-stack",
    description: "An AI-powered clinic appointment management system that brings conversational booking, patient registration and appointment operations together in one platform.",
    stack: ["Python", "FastAPI", "LangChain", "LangGraph", "JavaScript"],
    href: "https://github.com/noumzn/Shifa-Desk", accent: "mint", icon: <MessageSquareText size={25} />,
  },
  {
    number: "02", name: "Clause RAG", type: "Generative AI · RAG",
    description: "A document-based question-answering assistant that retrieves relevant information from a shop handbook and generates context-aware responses.",
    stack: ["Python", "LangChain", "Ollama", "Qdrant"],
    href: "https://github.com/noumzn/clause", accent: "violet", icon: <Network size={25} />,
  },
  {
    number: "03", name: "Termify", type: "AI · Developer Tool",
    description: "An AI-powered terminology explainer designed to make technical concepts easier to understand through concise, structured explanations.",
    stack: ["Python", "FastAPI", "Next.js", "AI"],
    href: "https://github.com/noumzn/termify", accent: "blue", icon: <Braces size={25} />,
  },
];

const skillGroups = [
  { title: "Artificial Intelligence", icon: <BrainCircuit size={19} />, skills: ["Generative AI", "Agentic AI", "AI Automation", "RAG", "AI Agents", "Computer Vision", "Prompt Engineering", "MCP Fundamentals"] },
  { title: "Frameworks & Development", icon: <Code2 size={19} />, skills: ["Python", "FastAPI", "LangChain", "LangGraph", "JavaScript", "Next.js", "HTML", "CSS"] },
  { title: "Tools & Technologies", icon: <Cpu size={19} />, skills: ["Ollama", "Qdrant", "Git", "GitHub", "SQLAlchemy", "REST APIs"] },
];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export default function Home() {
  return (
    <main>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar wrap">
        <a className="brand" href="#home" aria-label="Muhammad Nouman home"><span className="brand-mark">N.</span><span>nouman<span className="brand-dot">.</span></span></a>
        <nav className="nav-links"><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Experience</a></nav>
        <a className="nav-contact" href="mailto:m.nouumxn@gmail.com">Let&apos;s talk <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> OPEN TO LEARNING & OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I&apos;M</p>
          <h1>Muhammad<br /><span>Nouman.</span></h1>
          <div className="hero-role"><span className="role-line" />  Associate AI Engineer</div>
          <p className="hero-intro">I build practical AI-powered applications and explore how intelligent systems can solve real-world problems.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a><a className="button button-ghost" href="mailto:m.nouumxn@gmail.com"><Mail size={16} /> Get in touch</a></div>
          <div className="hero-location"><MapPin size={15} /> Lahore, Pakistan</div>
        </div>
        <div className="hero-art" aria-label="Abstract AI network illustration">
          <div className="art-grid" />
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="core-glow" /><div className="core"><BrainCircuit size={57} strokeWidth={1.25} /></div>
          <div className="float-card card-top"><span className="mini-icon"><Sparkles size={15} /></span><span><b>Generative AI</b><small>Creating with intelligence</small></span></div>
          <div className="float-card card-bottom"><span className="mini-icon violet-icon"><Workflow size={16} /></span><span><b>AI Automation</b><small>From ideas to workflows</small></span></div>
          <div className="art-caption">BUILD · EXPLORE · AUTOMATE</div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <section className="about-section section wrap" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curious by nature.\nBuilder by practice." />
        <div className="about-grid">
          <div className="about-lead"><span className="quote-mark">“</span><p>Turning curiosity about AI into useful, real-world applications.</p></div>
          <div className="about-body"><p>I&apos;m a Computer Science student passionate about Artificial Intelligence, Generative AI, and AI Automation. I focus on building practical AI-powered applications using Python and modern AI frameworks.</p><p>Through hands-on projects, I&apos;ve explored conversational AI, retrieval-augmented generation, intelligent agents, and backend development. I&apos;m continuously learning, experimenting, and strengthening my ability to turn ideas into working solutions.</p><div className="about-facts"><div><span className="fact-label">CURRENT FOCUS</span><b>AI & Intelligent Automation</b></div><div><span className="fact-label">BASED IN</span><b>Lahore, Pakistan</b></div></div></div>
        </div>
      </section>

      <section className="skills-section section" id="skills"><div className="wrap"><SectionHeading eyebrow="MY TOOLKIT" title="Skills & technologies" text="Tools and concepts I use while learning, building, and experimenting." /><div className="skill-grid">{skillGroups.map((group) => <article className="skill-card" key={group.title}><div className="skill-card-head"><span className="skill-icon">{group.icon}</span><h3>{group.title}</h3></div><div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div></div></section>

      <section className="projects-section section wrap" id="projects"><SectionHeading eyebrow="SELECTED WORK" title="Projects that make ideas real." text="A few practical projects exploring AI, retrieval, automation, and application development." /><div className="project-list">{projects.map((project) => <article className={`project-card ${project.accent}`} key={project.name}><div className="project-top"><span className="project-number">/{project.number}</span><span className="project-type">{project.type}</span><span className="project-symbol">{project.icon}</span></div><div className="project-main"><div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div><a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}><ArrowUpRight size={21} /></a></div><div className="project-bottom"><span>PERSONAL PROJECT</span><a href={project.href} target="_blank" rel="noreferrer">View on GitHub <ExternalLink size={13} /></a></div></article>)}</div></section>

      <section className="experience-section section" id="experience"><div className="wrap"><SectionHeading eyebrow="MY JOURNEY" title="Learning through experience." /><div className="journey-grid"><article className="journey-card"><div className="journey-icon"><Sparkles size={20} /></div><div className="journey-content"><div className="journey-meta"><span>SEPTEMBER 2026 — DECEMBER 2026</span><span className="journey-label">TRAINING</span></div><h3>AI Trainee</h3><h4>Generative AI & Agentic AI · Corvit Systems</h4><ul><li>Completed specialized training in Generative AI and Agentic AI, developing practical knowledge of modern AI technologies and intelligent automation.</li><li>Explored LLMs, RAG, AI Agents, chatbot development, prompt engineering, and MCP fundamentals.</li><li>Gained hands-on exposure to AI-powered applications, multimodal AI integration, and Computer Vision through practical learning and projects.</li></ul></div></article><article className="journey-card education-card"><div className="journey-icon"><GraduationCap size={21} /></div><div className="journey-content"><div className="journey-meta"><span>UNDERGRADUATE</span><span className="journey-label">EDUCATION</span></div><h3>BS Computer Science</h3><h4>Virtual University of Pakistan</h4><p>Currently pursuing a Bachelor&apos;s degree in Computer Science, building a foundation in computing and software development.</p></div></article></div></div></section>

      <section className="contact-section section wrap" id="contact"><div className="contact-panel"><div className="contact-orb" /><span className="eyebrow">HAVE A PROJECT OR AN IDEA?</span><h2>Let&apos;s build something<br /><span>meaningful.</span></h2><p>I&apos;m always interested in learning, collaborating, and exploring opportunities in AI and software development.</p><a className="button button-primary" href="mailto:m.nouumxn@gmail.com">Say hello <ArrowUpRight size={17} /></a></div></section>

      <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">N.</span><span>nouman<span className="brand-dot">.</span></span></a><span className="footer-copy">Designed & built by Muhammad Nouman · © 2026</span><div className="social-links"><a href="https://github.com/noumzn" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href="https://www.linkedin.com/in/muhammad-nouman-573b81445" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="mailto:m.nouumxn@gmail.com" aria-label="Email"><Mail size={18} /></a></div></footer>
    </main>
  );
}
