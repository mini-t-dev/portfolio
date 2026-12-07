import { motion } from "framer-motion";
import { Plus, X, Zap } from "lucide-react";
import { useState } from "react";
import type { Skill } from "@/hooks/usePortfolioData";

interface SkillsSectionProps {
  skills: Skill[];
  isAdmin: boolean;
  onAdd: (skill: Omit<Skill, "id">) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}

const SkillsSection = ({ skills, isAdmin, onAdd, onRemove }: SkillsSectionProps) => {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [level, setLevel] = useState(80);
  const [category, setCategory] = useState("Frontend");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const categories = [...new Set(skills.map((s) => s.category))];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await onAdd({ name: name.trim(), level, category });
      setName("");
      setLevel(80);
      setShowForm(false);
      setSubmitError(null);
    } catch {
      setSubmitError("Impossible d'ajouter la compétence (token admin/API).");
    }
  };

  return (
    <section id="skills" className="py-24 relative scroll-mt-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,hsl(var(--primary)/0.10),transparent_45%),radial-gradient(circle_at_85%_80%,hsl(190_90%_58%/0.08),transparent_45%)]" />
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-5 h-5 text-primary" />
            <span className="text-sm font-mono text-primary tracking-widest uppercase">Compétences</span>
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground">
            Technologies & <span className="text-gradient">Expertise</span>
          </h2>
        </motion.div>

        {categories.map((cat) => (
          <div key={cat} className="mb-10">
            <h3 className="font-mono text-sm text-muted-foreground mb-4 tracking-wider uppercase">{cat}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skills
                .filter((s) => s.category === cat)
                .map((skill, i) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    className="group relative p-4 rounded-xl bg-card border border-border hover:border-primary/20 transition-all"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-heading font-semibold text-foreground">{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono text-primary">{skill.level}%</span>
                        {isAdmin && (
                          <button
                            onClick={() => void onRemove(skill.id)}
                            aria-label={`Supprimer ${skill.name}`}
                            className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-destructive/10 text-destructive transition-all"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 + 0.3, duration: 0.8, ease: "easeOut" }}
                        className="h-full rounded-full bg-primary"
                      />
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        ))}

        {isAdmin && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8">
            {!showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-primary/30 text-primary hover:bg-primary/5 transition-colors font-mono text-sm"
              >
                <Plus className="w-4 h-4" />
                Ajouter une compétence
              </button>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 rounded-xl bg-card border border-border max-w-md space-y-4">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nom de la compétence"
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 font-body"
                />
                <div>
                  <label htmlFor="skill-level" className="text-sm text-muted-foreground font-mono mb-1 block">Niveau: {level}%</label>
                  <input
                    id="skill-level"
                    type="range"
                    min={10}
                    max={100}
                    value={level}
                    onChange={(e) => setLevel(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                </div>
                <select
                  aria-label="Categorie de competence"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:border-primary/50"
                >
                  {["Frontend", "Backend", "Database", "DevOps", "Tools", "Autre"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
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
export default SkillsSection;
