import { useMemo, useState } from "react";
import { Camera, FolderKanban, ListChecks, Mail, ShieldCheck, Trash2 } from "lucide-react";
import type { ContactMessage, Profile, Project, Skill } from "@/hooks/usePortfolioData";

interface AdminSectionProps {
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  contactMessages: ContactMessage[];
  onUpdateProfile: (payload: Partial<Omit<Profile, "id">>) => Promise<void>;
  onAddSkill: (payload: Omit<Skill, "id">) => Promise<void>;
  onRemoveSkill: (id: string) => Promise<void>;
  onAddProject: (payload: Omit<Project, "id">) => Promise<void>;
  onRemoveProject: (id: string) => Promise<void>;
}

const AdminSection = ({
  profile,
  skills,
  projects,
  contactMessages,
  onUpdateProfile,
  onAddSkill,
  onRemoveSkill,
  onAddProject,
  onRemoveProject,
}: AdminSectionProps) => {
  const [formData, setFormData] = useState({
    displayName: profile.displayName,
    title: profile.title,
    bio: profile.bio,
    photoUrl: profile.photoUrl,
    githubUrl: profile.githubUrl,
    linkedinUrl: profile.linkedinUrl,
    email: profile.email,
  });
  const [skillDraft, setSkillDraft] = useState({ name: "", level: 80, category: "Frontend" });
  const [projectDraft, setProjectDraft] = useState({
    title: "",
    description: "",
    tags: "",
    link: "",
  });
  const [status, setStatus] = useState<string | null>(null);

  const dashboardStats = useMemo(
    () => [
      { label: "Competences", value: skills.length },
      { label: "Projets", value: projects.length },
      { label: "Messages", value: contactMessages.length },
    ],
    [skills.length, projects.length, contactMessages.length],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onUpdateProfile(formData);
      setStatus("Profil mis à jour.");
    } catch {
      setStatus("Echec de mise à jour du profil.");
    }
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onAddSkill({
        name: skillDraft.name.trim(),
        level: skillDraft.level,
        category: skillDraft.category,
      });
      setSkillDraft({ name: "", level: 80, category: "Frontend" });
      setStatus("Competence ajoutee.");
    } catch {
      setStatus("Impossible d'ajouter la competence.");
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onAddProject({
        title: projectDraft.title.trim(),
        description: projectDraft.description.trim(),
        tags: projectDraft.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
        link: projectDraft.link.trim() || "#",
        image: "",
      });
      setProjectDraft({ title: "", description: "", tags: "", link: "" });
      setStatus("Projet ajoute.");
    } catch {
      setStatus("Impossible d'ajouter le projet.");
    }
  };

  return (
    <section id="admin" className="py-14 relative">
      <div className="container mx-auto px-6">
        <div className="rounded-3xl border border-primary/30 bg-card/90 p-6 md:p-8 shadow-[0_0_60px_hsl(var(--primary)/0.12)]">
          <div className="flex items-center gap-3 mb-6">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <h3 className="font-heading text-2xl font-bold">Dashboard Admin Complet</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {dashboardStats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-border bg-background/50 px-4 py-3">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-heading font-bold text-foreground">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-border bg-background/40 p-5 space-y-4">
              <div className="flex items-center gap-2 text-primary"><Camera className="w-4 h-4" /><span className="font-mono text-xs uppercase">Profil et Photo</span></div>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input value={formData.displayName} onChange={(e) => setFormData((prev) => ({ ...prev, displayName: e.target.value }))} placeholder="Nom affiché" className="px-4 py-3 rounded-xl bg-secondary border border-border" />
                <input value={formData.title} onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))} placeholder="Titre" className="px-4 py-3 rounded-xl bg-secondary border border-border" />
                <input value={formData.photoUrl} onChange={(e) => setFormData((prev) => ({ ...prev, photoUrl: e.target.value }))} placeholder="URL Photo" className="md:col-span-2 px-4 py-3 rounded-xl bg-secondary border border-border" />
                <textarea value={formData.bio} onChange={(e) => setFormData((prev) => ({ ...prev, bio: e.target.value }))} placeholder="Bio" rows={3} className="md:col-span-2 px-4 py-3 rounded-xl bg-secondary border border-border resize-none" />
                <input value={formData.githubUrl} onChange={(e) => setFormData((prev) => ({ ...prev, githubUrl: e.target.value }))} placeholder="GitHub URL" className="px-4 py-3 rounded-xl bg-secondary border border-border" />
                <input value={formData.linkedinUrl} onChange={(e) => setFormData((prev) => ({ ...prev, linkedinUrl: e.target.value }))} placeholder="LinkedIn URL" className="px-4 py-3 rounded-xl bg-secondary border border-border" />
                <input value={formData.email} onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))} placeholder="Email" className="md:col-span-2 px-4 py-3 rounded-xl bg-secondary border border-border" />
                <button type="submit" className="md:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold">Sauvegarder</button>
              </form>
            </div>

            <div className="rounded-2xl border border-border bg-background/40 p-5 space-y-4">
              <div className="flex items-center gap-2 text-primary"><ListChecks className="w-4 h-4" /><span className="font-mono text-xs uppercase">CRUD Competences</span></div>
              <form onSubmit={handleAddSkill} className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input value={skillDraft.name} onChange={(e) => setSkillDraft((prev) => ({ ...prev, name: e.target.value }))} placeholder="Nom" className="px-4 py-3 rounded-xl bg-secondary border border-border" />
                <input type="number" min={1} max={100} value={skillDraft.level} onChange={(e) => setSkillDraft((prev) => ({ ...prev, level: Number(e.target.value) }))} placeholder="Niveau" className="px-4 py-3 rounded-xl bg-secondary border border-border" />
                <input value={skillDraft.category} onChange={(e) => setSkillDraft((prev) => ({ ...prev, category: e.target.value }))} placeholder="Categorie" className="px-4 py-3 rounded-xl bg-secondary border border-border" />
                <button type="submit" className="md:col-span-3 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold">Ajouter competence</button>
              </form>
              <div className="space-y-2 max-h-56 overflow-auto pr-1">
                {skills.map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between rounded-xl border border-border bg-card px-3 py-2">
                    <span className="text-sm">{skill.name} ({skill.level}%)</span>
                    <button onClick={() => void onRemoveSkill(skill.id)} className="p-2 rounded-lg text-destructive hover:bg-destructive/10" aria-label={`Supprimer ${skill.name}`}><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-background/40 p-5 space-y-4 xl:col-span-2">
              <div className="flex items-center gap-2 text-primary"><FolderKanban className="w-4 h-4" /><span className="font-mono text-xs uppercase">CRUD Projets</span></div>
              <form onSubmit={handleAddProject} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input value={projectDraft.title} onChange={(e) => setProjectDraft((prev) => ({ ...prev, title: e.target.value }))} placeholder="Titre" className="px-4 py-3 rounded-xl bg-secondary border border-border" />
                <input value={projectDraft.link} onChange={(e) => setProjectDraft((prev) => ({ ...prev, link: e.target.value }))} placeholder="Lien" className="px-4 py-3 rounded-xl bg-secondary border border-border" />
                <input value={projectDraft.tags} onChange={(e) => setProjectDraft((prev) => ({ ...prev, tags: e.target.value }))} placeholder="Tags: React, Nest" className="md:col-span-2 px-4 py-3 rounded-xl bg-secondary border border-border" />
                <textarea value={projectDraft.description} onChange={(e) => setProjectDraft((prev) => ({ ...prev, description: e.target.value }))} placeholder="Description" rows={3} className="md:col-span-2 px-4 py-3 rounded-xl bg-secondary border border-border resize-none" />
                <button type="submit" className="md:col-span-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold">Ajouter projet</button>
              </form>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-56 overflow-auto pr-1">
                {projects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between rounded-xl border border-border bg-card px-3 py-2 gap-2">
                    <span className="text-sm truncate">{project.title}</span>
                    <button onClick={() => void onRemoveProject(project.id)} className="p-2 rounded-lg text-destructive hover:bg-destructive/10" aria-label={`Supprimer ${project.title}`}><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-background/40 p-5 space-y-4 xl:col-span-2">
              <div className="flex items-center gap-2 text-primary"><Mail className="w-4 h-4" /><span className="font-mono text-xs uppercase">Messages recus</span></div>
              <div className="space-y-3 max-h-72 overflow-auto pr-1">
                {contactMessages.length === 0 && <p className="text-sm text-muted-foreground">Aucun message pour le moment.</p>}
                {contactMessages.map((message) => (
                  <div key={message.id} className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center justify-between gap-3 mb-1">
                      <p className="font-semibold text-sm">{message.name} - {message.subject}</p>
                      <span className="text-xs text-muted-foreground">{new Date(message.createdAt).toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-primary mb-2">{message.email}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{message.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {status && <p className="mt-4 text-sm text-muted-foreground">{status}</p>}
        </div>
      </div>
    </section>
  );
};

export default AdminSection;
