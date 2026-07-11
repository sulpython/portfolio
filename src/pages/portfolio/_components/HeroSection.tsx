import { motion } from "motion/react";
import { ArrowDown, Link2, Users, Mail, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";

const HERO_BG = "https://hercules-cdn.com/file_OrtnEo80rQuXnRxLehpRa6AK";
const AVATAR = "https://hercules-cdn.com/file_nCioJfUXuMHClrBs43tEwqfX";

const roles = ["Full Stack Developer", "Linux System Administrator", "Python Expert", "Bash Scripter"];

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />
      <div className="absolute inset-0 bg-background/75" />

      {/* Animated grid overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(oklch(0.72 0.2 195) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.2 195) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, oklch(0.72 0.2 195), transparent 70%)" }}
      />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-8"
        style={{ background: "radial-gradient(circle, oklch(0.65 0.18 260), transparent 70%)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-mono mb-6"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Available for work</span>
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance mb-4"
            >
              Engr. Sulaiman
              <br />
              <span className="text-primary">Ibrahim</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-4"
            >
              {roles.map((role) => (
                <span
                  key={role}
                  className="px-3 py-1 text-xs font-mono rounded-md bg-muted text-muted-foreground border border-border"
                >
                  {role}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
            >
              First Class Graduate in Information Technology from{" "}
              <span className="text-foreground font-medium">Future University, Khartoum, Sudan</span>.
              Building elegant solutions with modern web technologies, systems expertise, and scripting mastery.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <Button
                size="lg"
                onClick={() => scrollTo("contact")}
                className="px-8 font-semibold shadow-lg shadow-primary/30"
              >
                Get in Touch
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => scrollTo("projects")}
                className="px-8 font-semibold"
              >
                View Projects
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex items-center justify-center lg:justify-start gap-4 mt-8"
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer"
              >
                <Link2 className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer"
              >
                <Users className="w-4 h-4" />
              </a>
              <a
                href="mailto:sulaiman@example.com"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative flex-shrink-0"
          >
            <div className="relative w-64 h-64 lg:w-80 lg:h-80">
              {/* Rotating ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-spin"
                style={{ animationDuration: "20s" }}
              />
              <div className="absolute inset-4 rounded-full border border-primary/20" />
              <div className="absolute inset-8 rounded-full overflow-hidden border-2 border-primary/50 shadow-2xl shadow-primary/30">
                <img
                  src={AVATAR}
                  alt="Engr. Sulaiman Ibrahim"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                1st Class
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="flex justify-center mt-16 pb-8"
        >
          <button
            onClick={() => scrollTo("about")}
            className="text-muted-foreground hover:text-primary transition-colors cursor-pointer flex flex-col items-center gap-2"
          >
            <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
