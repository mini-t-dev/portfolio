import { motion } from "framer-motion";
import { ExternalLink, FolderOpen, Plus, X } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/hooks/usePortfolioData";

interface ProjectsSectionProps {
  projects: Project[];
  isAdmin: boolean;
  onAdd: (project: Omit<Project, "id">) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

const ProjectsSection = ({ projects, isAdmin, onAdd, onRemove }: ProjectsSectionProps) => {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [link, setLink] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await onAdd({
        title: title.trim(),
        description: description.trim(),
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        link: link.trim() || "#",
        image: "",
      });
      setTitle("");
      setDescription("");
      setTags("");
      setLink("");
      setShowForm(false);
      setSubmitError(null);
    } catch {
      setSubmitError("Impossible d'ajouter le projet (token admin/API).");
    }
  };

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,hsl(var(--primary)/0.10),transparent_42%),radial-gradient(circle_at_15%_90%,hsl(200_90%_55%/0.08),transparent_40%)]" />
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <FolderOpen className="w-5 h-5 text-primary" />
            <span className="text-sm font-mono text-primary tracking-widest uppercase">Projets</span>
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground">
            Réalisations <span className="text-gradient">récentes</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/20 transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Project placeholder visual */}
              <div className="h-44 bg-secondary flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                <FolderOpen className="w-12 h-12 text-muted-foreground/30" />
                {isAdmin && (
                  <button
                    onClick={() => void onRemove(project.id)}
                    aria-label={`Supprimer ${project.title}`}
                    className="absolute top-3 right-3 p-1.5 rounded-lg bg-destructive/80 text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="p-6">
                <h3 className="font-heading font-bold text-xl text-foreground mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-md bg-secondary text-xs font-mono text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  Voir le projet <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {isAdmin && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8">
            {!showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-primary/30 text-primary hover:bg-primary/5 transition-colors font-mono text-sm"
              >
                <Plus className="w-4 h-4" />
                Ajouter un projet
              </button>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 rounded-xl bg-card border border-border max-w-lg space-y-4">
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Titre du projet"
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
                />
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Description"
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 resize-none"
                />
                <input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="Tags (séparés par des virgules)"
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
                />
                <input
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  placeholder="Lien du projet (optionnel)"
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
                />
                <div className="flex gap-3">
                  <button type="submit" className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm">
                    Ajouter
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg border border-border text-muted-foreground text-sm">
                    Annuler
                  </button>
                </div>
                {submitError && <p className="text-xs text-rose-600">{submitError}</p>}
              </form>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
