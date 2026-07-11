import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

type Skill = {
  name: string;
  level: number;
  category: string;
};

const skills: Skill[] = [
  // Web Dev
  { name: "React / Next.js", level: 92, category: "Frontend" },
  { name: "TypeScript", level: 88, category: "Frontend" },
  { name: "HTML5 / CSS3", level: 95, category: "Frontend" },
  { name: "Tailwind CSS", level: 90, category: "Frontend" },
  // Backend
  { name: "Node.js / Express", level: 88, category: "Backend" },
  { name: "Django / FastAPI", level: 85, category: "Backend" },
  { name: "REST API Design", level: 90, category: "Backend" },
  { name: "PostgreSQL / MySQL", level: 82, category: "Backend" },
  // Systems
  { name: "Linux Administration", level: 93, category: "Systems" },
  { name: "Bash Scripting", level: 90, category: "Systems" },
  { name: "Docker / Nginx", level: 80, category: "Systems" },
  { name: "Git / CI-CD", level: 85, category: "Systems" },
  // Python
  { name: "Python", level: 92, category: "Python" },
  { name: "Automation / Scripting", level: 90, category: "Python" },
  { name: "Data Processing", level: 78, category: "Python" },
  { name: "Web Scraping", level: 82, category: "Python" },
];

const categories = ["Frontend", "Backend", "Systems", "Python"];

const categoryColors: Record<string, string> = {
  Frontend: "oklch(0.72 0.2 195)",
  Backend: "oklch(0.65 0.18 260)",
  Systems: "oklch(0.75 0.18 150)",
  Python: "oklch(0.78 0.18 90)",
};

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-widest uppercase">Expertise</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">Technical Skills</h2>
            <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {categories.map((cat, catIdx) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, x: catIdx % 2 === 0 ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: catIdx * 0.15 }}
                className="p-6 rounded-xl bg-card border border-border"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: categoryColors[cat] }}
                  />
                  <h3 className="font-semibold text-foreground">{cat}</h3>
                </div>

                <div className="space-y-4">
                  {skills
                    .filter((s) => s.category === cat)
                    .map((skill, i) => (
                      <div key={skill.name}>
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-sm text-muted-foreground font-medium">{skill.name}</span>
                          <span
                            className="text-xs font-mono font-bold"
                            style={{ color: categoryColors[cat] }}
                          >
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: categoryColors[cat] }}
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                            transition={{ duration: 1, delay: catIdx * 0.15 + i * 0.08 + 0.3, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tech badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 p-6 rounded-xl bg-card border border-border"
          >
            <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-4">
              Also familiar with
            </h3>
            <div className="flex flex-wrap gap-2">
              {["MongoDB", "Redis", "AWS", "Vim/Neovim", "Ansible", "Apache", "SSH/SSL", "Systemd",
                "Cron Jobs", "WebSockets", "GraphQL", "Flask", "NumPy", "Pandas", "JWT", "OAuth2"].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-mono rounded-md bg-muted text-muted-foreground border border-border hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
