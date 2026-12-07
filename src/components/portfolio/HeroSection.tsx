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
              Portfolio 2026
            </p>

            <h1 className="font-heading font-bold text-[3.1rem] md:text-[5.8rem] leading-[0.9] text-foreground max-w-[760px]">
              Full-Stack
              <br />
              <span className="text-primary">Coder</span> & more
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
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative h-[600px] flex items-center justify-center group"
            style={{ perspective: "1000px" }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/15 blur-3xl pointer-events-none" />

            <motion.div
              className="relative w-full max-w-sm transform-style-3d"
              whileHover={{ scale: 1.05 }}
              style={{ rotateX: 0, rotateY: 0 }}
            >
              <div className="relative bg-card/60 backdrop-blur-sm rounded-2xl border border-border/70 p-4 shadow-2xl shadow-primary/5">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden relative bg-gradient-to-b from-primary/10 via-background to-background/50 border border-border/70 shadow-[0_30px_80px_-45px_hsl(var(--primary)/0.65)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,hsl(var(--primary)/0.18),transparent_42%),radial-gradient(circle_at_88%_82%,hsl(var(--accent)/0.12),transparent_48%)] opacity-80" />
                  
                  <img
                    src="/img_portfolio.png"
                    alt={profile.displayName || "Portfolio"}
                    className="relative z-10 w-full h-full object-cover object-center"
                  />

                  {/* glare + depth */}
                  <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/15 via-transparent to-white/10" />
                  
                  {/* modern ring */}
                  <div className="absolute -inset-px rounded-2xl border border-[hsl(var(--primary)/0.35)] opacity-60 pointer-events-none" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
