import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ExternalLink, Link2, Globe, Terminal, Code2, Server } from "lucide-react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  color: string;
  links: { label: string; href: string; icon: React.ReactNode }[];
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "Full Stack E-Commerce Platform",
    description:
      "A complete e-commerce solution with React frontend, Node.js/Express backend, and PostgreSQL database. Features include real-time inventory, Stripe payments, admin dashboard, and JWT authentication.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe", "JWT", "Docker"],
    icon: <Globe className="w-5 h-5" />,
    color: "oklch(0.72 0.2 195)",
    links: [
      { label: "Live Demo", href: "#", icon: <ExternalLink className="w-3.5 h-3.5" /> },
      { label: "GitHub", href: "#", icon: <Link2 className="w-3.5 h-3.5" /> },
    ],
    featured: true,
  },
  {
    title: "Linux Server Monitoring Dashboard",
    description:
      "Real-time server monitoring tool built with Python and React. Tracks CPU, RAM, disk I/O, and network stats via WebSockets. Sends alerts via email when thresholds are breached.",
    tags: ["Python", "FastAPI", "React", "WebSockets", "Bash", "Nginx"],
    icon: <Server className="w-5 h-5" />,
    color: "oklch(0.75 0.18 150)",
    links: [
      { label: "GitHub", href: "#", icon: <Link2 className="w-3.5 h-3.5" /> },
    ],
    featured: true,
  },
  {
    title: "Automated DevOps Toolkit",
    description:
      "A collection of Bash and Python scripts for automated server provisioning, backup management, log rotation, SSL certificate renewal, and deployment pipelines.",
    tags: ["Bash", "Python", "Cron", "SSH", "Systemd", "OpenSSL"],
    icon: <Terminal className="w-5 h-5" />,
    color: "oklch(0.78 0.18 90)",
    links: [
      { label: "GitHub", href: "#", icon: <Link2 className="w-3.5 h-3.5" /> },
    ],
  },
  {
    title: "RESTful Blog API",
    description:
      "A production-ready RESTful API for a blogging platform built with Django REST Framework. Features pagination, search, filtering, rate limiting, and comprehensive API docs.",
    tags: ["Django", "Python", "PostgreSQL", "Redis", "JWT", "Docker"],
    icon: <Code2 className="w-5 h-5" />,
    color: "oklch(0.65 0.18 260)",
    links: [
      { label: "API Docs", href: "#", icon: <ExternalLink className="w-3.5 h-3.5" /> },
      { label: "GitHub", href: "#", icon: <Link2 className="w-3.5 h-3.5" /> },
    ],
  },
  {
    title: "Web Scraping & Data Pipeline",
    description:
      "Automated data collection pipeline using Python (BeautifulSoup, Scrapy) with scheduled jobs, data cleaning, CSV/JSON export, and a simple React dashboard for visualization.",
    tags: ["Python", "Scrapy", "Pandas", "Cron", "React", "Charts"],
    icon: <Code2 className="w-5 h-5" />,
    color: "oklch(0.7 0.2 310)",
    links: [
      { label: "GitHub", href: "#", icon: <Link2 className="w-3.5 h-3.5" /> },
    ],
  },
  {
    title: "University Management System",
    description:
      "Final year project — a full-featured university management system with student portals, course management, grade tracking, and admin controls. Built for Future University.",
    tags: ["React", "Node.js", "MySQL", "Express", "Tailwind"],
    icon: <Globe className="w-5 h-5" />,
    color: "oklch(0.72 0.2 195)",
    links: [
      { label: "GitHub", href: "#", icon: <Link2 className="w-3.5 h-3.5" /> },
    ],
  },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-widest uppercase">Portfolio</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">Featured Projects</h2>
            <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative flex flex-col p-6 rounded-xl bg-card border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  project.featured ? "border-primary/30 hover:border-primary/60" : "border-border hover:border-border/80"
                }`}
                style={{
                  boxShadow: project.featured ? `0 0 0 1px ${project.color}20` : undefined,
                }}
              >
                {project.featured && (
                  <div className="absolute top-3 right-3 px-2 py-0.5 text-xs font-mono rounded-full"
                    style={{ background: `${project.color}20`, color: project.color }}>
                    Featured
                  </div>
                )}

                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: `${project.color}20`, color: project.color }}
                >
                  {project.icon}
                </div>

                <h3 className="font-bold text-foreground mb-2 leading-tight">{project.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 text-xs font-mono rounded bg-muted text-muted-foreground border border-border">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                    >
                      {link.icon}
                      {link.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
