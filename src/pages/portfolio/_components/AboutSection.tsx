import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { GraduationCap, MapPin, Award, Star } from "lucide-react";

const stats = [
  { label: "Years Experience", value: "4+" },
  { label: "Projects Completed", value: "20+" },
  { label: "Technologies", value: "15+" },
  { label: "CGPA", value: "1st Class" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-card/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Section heading */}
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-widest uppercase">About Me</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">Who I Am</h2>
            <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4" />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: text */}
            <div className="space-y-6">
              <p className="text-muted-foreground text-lg leading-relaxed">
                I am <span className="text-foreground font-semibold">Engr. Sulaiman Ibrahim</span>, a passionate
                software engineer and technology enthusiast with a First Class Honours degree in Information
                Technology from{" "}
                <span className="text-primary font-medium">Future University, Khartoum, Sudan</span>.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My expertise spans the full spectrum of modern software development — from crafting beautiful,
                responsive web interfaces to architecting robust backend systems. I have deep experience in
                Linux system administration, enabling me to deploy, secure, and scale applications with
                confidence.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I am not building web applications, I am writing Python scripts to automate workflows,
                crafting bash scripts to tame servers, or exploring the latest in open-source technology.
                I believe that great software is not just functional — it is elegant, maintainable, and built
                to last.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">Khartoum, Sudan</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <GraduationCap className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">
                    B.Sc. Information Technology — Future University
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Award className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">First Class Graduate (Highest Honour)</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Star className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">Open Source Contributor & Tech Advocate</span>
                </div>
              </div>
            </div>

            {/* Right: stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="p-6 rounded-xl bg-card border border-border text-center hover:border-primary/50 transition-colors group"
                >
                  <div className="text-3xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}

              {/* Fun fact card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="col-span-2 p-6 rounded-xl bg-primary/10 border border-primary/20"
              >
                <div className="font-mono text-xs text-primary mb-2 uppercase tracking-widest">
                  $ whoami
                </div>
                <div className="font-mono text-sm text-foreground leading-relaxed">
                  {'> Engineer. Problem solver. Linux nerd.'}
                  <br />
                  {'> Building the web, one commit at a time.'}
                  <span className="animate-pulse text-primary">▌</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
