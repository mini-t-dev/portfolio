import { useState, useEffect } from "react";

export interface Skill {
  id: string;
  name: string;
  level: number;
  category: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
  image: string;
}

const defaultSkills: Skill[] = [
  { id: "1", name: "React.js", level: 95, category: "Frontend" },
  { id: "2", name: "TypeScript", level: 90, category: "Frontend" },
  { id: "3", name: "Node.js", level: 85, category: "Backend" },
  { id: "4", name: "Python", level: 80, category: "Backend" },
  { id: "5", name: "PostgreSQL", level: 75, category: "Database" },
  { id: "6", name: "Docker", level: 70, category: "DevOps" },
  { id: "7", name: "Git", level: 90, category: "Tools" },
  { id: "8", name: "Tailwind CSS", level: 92, category: "Frontend" },
];

const defaultProjects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "Application e-commerce complète avec panier, paiement Stripe et tableau de bord admin.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    link: "#",
    image: "",
  },
  {
    id: "2",
    title: "Task Manager Pro",
    description: "Gestionnaire de tâches collaboratif avec temps réel, drag & drop et notifications.",
    tags: ["React", "Socket.io", "MongoDB"],
    link: "#",
    image: "",
  },
  {
    id: "3",
    title: "API Analytics Dashboard",
    description: "Dashboard de monitoring d'APIs avec graphiques interactifs et alertes en temps réel.",
    tags: ["React", "D3.js", "Python", "FastAPI"],
    link: "#",
    image: "",
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
  } catch {}
  return fallback;
}

export function usePortfolioData() {
  const [skills, setSkills] = useState<Skill[]>(() => loadFromStorage("portfolio_skills", defaultSkills));
  const [projects, setProjects] = useState<Project[]>(() => loadFromStorage("portfolio_projects", defaultProjects));
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    localStorage.setItem("portfolio_skills", JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    localStorage.setItem("portfolio_projects", JSON.stringify(projects));
  }, [projects]);

  const addSkill = (skill: Omit<Skill, "id">) => {
    setSkills((prev) => [...prev, { ...skill, id: Date.now().toString() }]);
  };

  const removeSkill = (id: string) => {
    setSkills((prev) => prev.filter((s) => s.id !== id));
  };

  const addProject = (project: Omit<Project, "id">) => {
    setProjects((prev) => [...prev, { ...project, id: Date.now().toString() }]);
  };

  const removeProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return { skills, projects, isAdmin, setIsAdmin, addSkill, removeSkill, addProject, removeProject };
}
