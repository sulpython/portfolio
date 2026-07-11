import Navbar from "./portfolio/_components/Navbar.tsx";
import HeroSection from "./portfolio/_components/HeroSection.tsx";
import AboutSection from "./portfolio/_components/AboutSection.tsx";
import SkillsSection from "./portfolio/_components/SkillsSection.tsx";
import ProjectsSection from "./portfolio/_components/ProjectsSection.tsx";
import ExperienceSection from "./portfolio/_components/ExperienceSection.tsx";
import ContactSection from "./portfolio/_components/ContactSection.tsx";
import Footer from "./portfolio/_components/Footer.tsx";

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
