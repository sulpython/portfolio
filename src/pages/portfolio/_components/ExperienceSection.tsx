import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

type TimelineItem = {
  type: "work" | "education";
  title: string;
  org: string;
  period: string;
  description: string;
  highlights: string[];
};

const timeline: TimelineItem[] = [
  {
    type: "work",
    title: "Full Stack Web Developer",
    org: "Freelance / Remote",
    period: "2022 — Present",
    description:
      "Delivering full-stack web applications for clients across various industries. Specializing in React frontends, Node/Django backends, and Linux server deployment.",
    highlights: [
      "Built 10+ production-grade web apps",
      "Managed Linux VPS deployments with Nginx & SSL",
      "Developed REST APIs consumed by mobile and web clients",
    ],
  },
  {
    type: "work",
    title: "Linux System Administrator",
    org: "Tech Startup, Khartoum",
    period: "2021 — 2022",
    description:
      "Maintained and optimized Linux-based server infrastructure. Automated repetitive tasks using Bash and Python scripts, significantly reducing manual effort.",
    highlights: [
      "Managed 15+ Ubuntu/CentOS servers",
      "Wrote Bash scripts to automate deployments and backups",
      "Reduced server downtime by 40% through proactive monitoring",
    ],
  },
  {
    type: "education",
    title: "B.Sc. Information Technology",
    org: "Future University, Khartoum, Sudan",
    period: "2018 — 2022",
    description:
      "Graduated with First Class Honours. Specialized in software engineering, networking, and systems programming. Completed a capstone project on university management systems.",
    highlights: [
      "First Class Graduate — Highest Academic Honour",
      "Final Year Project: University Management System",
      "Active member of the Computer Science student society",
    ],
  },
  {
    type: "work",
    title: "Junior Web Developer (Intern)",
    org: "IT Solutions Company, Khartoum",
    period: "2020 — 2021",
    description:
      "Internship focused on frontend development with React and backend work with PHP/MySQL. Gained hands-on experience in production codebases.",
    highlights: [
      "Developed responsive UI components in React",
      "Worked on REST API integration",
      "Participated in agile development cycles",
    ],
  },
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-widest uppercase">Journey</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">Experience & Education</h2>
            <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4" />
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className={`relative flex gap-8 md:w-1/2 ${
                    i % 2 === 0 ? "md:ml-auto md:pl-10" : "md:pr-10 md:text-right"
                  } pl-12 md:pl-0`}
                >
                  {/* Dot */}
                  <div
                    className={`absolute w-8 h-8 rounded-full border-2 border-background flex items-center justify-center z-10 ${
                      item.type === "work" ? "bg-primary" : "bg-chart-3"
                    } ${i % 2 === 0 ? "md:-left-4 left-0" : "md:-right-4 left-0"}`}
                  >
                    {item.type === "work" ? (
                      <Briefcase className="w-3.5 h-3.5 text-primary-foreground" />
                    ) : (
                      <GraduationCap className="w-3.5 h-3.5 text-primary-foreground" />
                    )}
                  </div>

                  {/* Card */}
                  <div className="flex-1 p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
                    <div className={`flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2 ${i % 2 !== 0 ? "md:justify-end" : ""}`}>
                      <Calendar className="w-3 h-3" />
                      {item.period}
                    </div>
                    <h3 className="font-bold text-foreground text-lg leading-tight">{item.title}</h3>
                    <div className="text-primary text-sm font-medium mb-3">{item.org}</div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.description}</p>
                    <ul className={`space-y-1 ${i % 2 !== 0 ? "md:items-end" : ""}`}>
                      {item.highlights.map((h) => (
                        <li key={h} className={`flex items-start gap-2 text-xs text-muted-foreground ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
                          <span className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
