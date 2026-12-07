import { motion } from "framer-motion";
import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";
import type { Profile } from "@/hooks/usePortfolioData";

interface HeroSectionProps {
  profile: Profile;
}

const HeroSection = ({ profile }: HeroSectionProps) => {
  const links = [
    { icon: Github, href: profile.githubUrl || "#", label: "GitHub" },
    { icon: Linkedin, href: profile.linkedinUrl || "#", label: "LinkedIn" },
    { icon: Mail, href: profile.email ? `mailto:${profile.email}` : "#", label: "Email" },
  ] as const;

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-14 overflow-hidden bg-gradient-to-b from-background via-background to-secondary/25 scroll-mt-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,hsl(var(--primary)/0.12),transparent_40%),radial-gradient(circle_at_88%_80%,hsl(var(--accent)/0.08),transparent_40%)]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -26 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/70 bg-card/70 text-primary text-xs font-mono uppercase tracking-wider mb-6">
              
            </p>

            <h1 className="font-heading font-bold text-[3.1rem] md:text-[5.8rem] leading-[0.9] text-foreground max-w-[760px]">
              Full-Stack
              <br />
              <span className="text-primary">développeur</span>
            </h1>

            <p className="mt-5 text-muted-foreground text-lg leading-relaxed max-w-xl">
              {profile.bio || "Developpeur full-stack focalisé sur performance, design d'interface et architecture propre."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm shadow-[0_14px_24px_hsl(221_83%_56%_/_0.32)] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-0"
              >
                Voir mes projets <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border/80 text-foreground font-semibold text-sm bg-card/70 hover:bg-card/85 hover:border-primary/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-0"
              >
                Contact
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {links.map(({ icon: Icon, href, label }) => {
                const isExternal = href.startsWith("http");
                return (
                  <a
                    key={label}
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer noopener" : undefined}
                    className="p-2.5 rounded-lg border border-border bg-card text-foreground hover:text-primary hover:border-primary/40 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-0"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="relative flex items-center justify-center xl:justify-end"
          >
            {/* Halo lumineux derrière l'image */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] md:w-[520px] md:h-[520px] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />

            <motion.div
              className="relative w-full max-w-[380px] md:max-w-[420px]"
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
            >
              {/* Cadre décalé décoratif */}
              <div className="absolute -inset-3 rounded-[2rem] pointer-events-none" />

              {/* Conteneur image */}
              <div className="relative aspect-[4/5] rounded-[1.75rem] overflow-hidden bg-gradient-to-b from-primary/10 to-background shadow-[0_40px_80px_-40px_hsl(var(--primary)/0.55)]">
                <img
                  src="/img_portfl.png"
                  alt={profile.displayName || "Portfolio"}
                  loading="eager"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-top select-none"
                />

                {/* Fondu bas : l'image se fond dans le fond de la page */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/90 via-background/30 to-transparent pointer-events-none" />

                {/* Reflet léger en haut */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
