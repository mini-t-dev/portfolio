import { useEffect, useMemo, useState } from "react";
import { api, withAdminHeaders } from "@/lib/api";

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

export interface Profile {
  id: string;
  displayName: string;
  title: string;
  bio: string;
  photoUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
}

export interface AdminCredentials {
  email: string;
  password: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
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

const ADMIN_TOKEN_STORAGE_KEY = "portfolio_admin_jwt";

const defaultProfile: Profile = {
  id: "default-profile",
  displayName: "Michel",
  title: "Developpeur Full-Stack",
  bio: "Je conçois des produits web et mobile robustes avec un rendu moderne et performant.",
  photoUrl: "",
  githubUrl: "#",
  linkedinUrl: "#",
  email: "tovonirinamichel@gmail.com",
};

export function usePortfolioData() {
  const [skills, setSkills] = useState<Skill[]>(defaultSkills);
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [adminToken, setAdminToken] = useState<string>(() => localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY) ?? "");

  const isAdmin = useMemo(() => Boolean(adminToken), [adminToken]);

  useEffect(() => {
    const fetchPortfolioData = async () => {
      setIsLoading(true);
      const [skillsResult, projectsResult, profileResult] = await Promise.allSettled([
        api.get<Skill[]>("/portfolio/skills"),
        api.get<Project[]>("/portfolio/projects"),
        api.get<Profile>("/portfolio/profile"),
      ]);

      if (skillsResult.status === "fulfilled" && Array.isArray(skillsResult.value.data)) {
        setSkills(skillsResult.value.data);
      }

      if (projectsResult.status === "fulfilled" && Array.isArray(projectsResult.value.data)) {
        setProjects(projectsResult.value.data);
      }

      if (profileResult.status === "fulfilled" && profileResult.value.data) {
        setProfile(profileResult.value.data);
      }

      if (
        skillsResult.status === "rejected" &&
        projectsResult.status === "rejected" &&
        profileResult.status === "rejected"
      ) {
        console.warn("API portfolio indisponible, fallback local actif.");
      }

      setIsLoading(false);
    };

    void fetchPortfolioData();
  }, []);

  const loginAdmin = async (payload: AdminCredentials) => {
    const response = await api.post<{ accessToken: string }>("/auth/admin/login", payload);
    const token = response.data.accessToken;
    setAdminToken(token);
    localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, token);
  };

  const logoutAdmin = () => {
    setAdminToken("");
    localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
    setContactMessages([]);
  };

  const refreshContactMessages = async () => {
    if (!adminToken) return;
    const { data } = await api.get<ContactMessage[]>("/admin/contact-messages", withAdminHeaders(adminToken));
    setContactMessages(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    if (!adminToken) return;
    void refreshContactMessages();
  }, [adminToken]);

  const addSkill = async (skill: Omit<Skill, "id">) => {
    if (!adminToken) throw new Error("Admin token manquant");
    const { data } = await api.post<Skill>("/admin/skills", skill, withAdminHeaders(adminToken));
    setSkills((prev) => [data, ...prev]);
  };

  const removeSkill = async (id: string) => {
    if (!adminToken) throw new Error("Admin token manquant");
    await api.delete(`/admin/skills/${id}`, withAdminHeaders(adminToken));
    setSkills((prev) => prev.filter((s) => s.id !== id));
  };

  const addProject = async (project: Omit<Project, "id">) => {
    if (!adminToken) throw new Error("Admin token manquant");
    const { data } = await api.post<Project>("/admin/projects", project, withAdminHeaders(adminToken));
    setProjects((prev) => [data, ...prev]);
  };

  const removeProject = async (id: string) => {
    if (!adminToken) throw new Error("Admin token manquant");
    await api.delete(`/admin/projects/${id}`, withAdminHeaders(adminToken));
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const sendContactMessage = async (payload: { name: string; email: string; subject: string; message: string }) => {
    await api.post("/portfolio/contact", payload);
    if (adminToken) {
      await refreshContactMessages();
    }
  };

  const updateProfile = async (payload: Partial<Omit<Profile, "id">>) => {
    if (!adminToken) throw new Error("Session admin expirée");
    const { data } = await api.put<Profile>("/admin/profile", payload, withAdminHeaders(adminToken));
    setProfile(data);
  };

  return {
    skills,
    projects,
    profile,
    contactMessages,
    isAdmin,
    isLoading,
    loginAdmin,
    logoutAdmin,
    addSkill,
    removeSkill,
    addProject,
    removeProject,
    updateProfile,
    refreshContactMessages,
    sendContactMessage,
  };
}
