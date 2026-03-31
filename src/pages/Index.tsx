import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";
import { usePortfolioData } from "@/hooks/usePortfolioData";

const Index = () => {
  const {
    skills,
    projects,
    profile,
    isLoading,
    addSkill,
    removeSkill,
    addProject,
    removeProject,
    sendContactMessage,
  } = usePortfolioData();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection profile={profile} />
      {isLoading && <p className="container mx-auto px-6 text-sm text-muted-foreground">Chargement des données...</p>}
      <SkillsSection skills={skills} isAdmin={false} onAdd={addSkill} onRemove={removeSkill} />
      <ProjectsSection projects={projects} isAdmin={false} onAdd={addProject} onRemove={removeProject} />
      <ContactSection onSubmitMessage={sendContactMessage} />
      <Footer />
    </div>
  );
};

export default Index;
