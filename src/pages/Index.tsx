import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";
import { usePortfolioData } from "@/hooks/usePortfolioData";

const Index = () => {
  const { skills, projects, isAdmin, setIsAdmin, addSkill, removeSkill, addProject, removeProject } = usePortfolioData();

  return (
    <div className="min-h-screen bg-background">
      <Navbar isAdmin={isAdmin} onToggleAdmin={() => setIsAdmin((prev) => !prev)} />
      <HeroSection />
      <SkillsSection skills={skills} isAdmin={isAdmin} onAdd={addSkill} onRemove={removeSkill} />
      <ProjectsSection projects={projects} isAdmin={isAdmin} onAdd={addProject} onRemove={removeProject} />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
