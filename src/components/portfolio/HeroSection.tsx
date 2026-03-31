import { motion } from "framer-motion";
import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";
import type { Profile } from "@/hooks/usePortfolioData";

interface HeroSectionProps {
  profile: Profile;
}

const HeroSection = ({ profile }: HeroSectionProps) => {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-14 overflow-hidden bg-gradient-to-b from-background via-background to-blue-50/30">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,hsl(var(--primary)/0.12),transparent_40%),radial-gradient(circle_at_88%_80%,hsl(var(--accent)/0.08),transparent_40%)]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -26 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-200 bg-white/85 text-blue-700 text-xs font-mono uppercase tracking-wider mb-6">
              Portfolio 2026
            </p>

            <h1 className="font-heading font-bold text-[3.1rem] md:text-[5.8rem] leading-[0.9] text-slate-950 max-w-[760px]">
              Full-Stack
              <br />
              <span className="text-blue-600">Coder</span> & more
            </h1>

            <p className="mt-5 text-slate-600 text-lg leading-relaxed max-w-xl">
              {profile.bio || "Developpeur full-stack focalisé sur performance, design d'interface et architecture propre."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-blue-600 text-white font-semibold text-sm shadow-[0_14px_24px_rgba(46,104,255,0.32)] hover:bg-blue-700 transition-colors">
                Voir mes projets <ArrowDownRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-slate-300 text-slate-700 font-semibold text-sm bg-white/70 hover:bg-white transition-colors">
                Contact
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Github, href: profile.githubUrl || "#", label: "GitHub" },
                { icon: Linkedin, href: profile.linkedinUrl || "#", label: "LinkedIn" },
                { icon: Mail, href: profile.email ? `mailto:${profile.email}` : "#", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} className="p-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:text-blue-600 hover:border-blue-300 transition-all" aria-label={label}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative h-[600px] flex items-center justify-center group"
            style={{ perspective: "1000px" }}
          >
            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/15 blur-3xl pointer-events-none" />
            
            {/* Image container with 3D tilt effect */}
            <motion.div
              className="relative w-full max-w-sm transform-style-3d"
              whileHover={{ scale: 1.05 }}
              style={{ rotateX: 0, rotateY: 0 }} // Initial values
            >
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-4 shadow-2xl shadow-blue-900/10">
                <div className="aspect-[3/4] rounded-xl overflow-hidden relative">
                  <img
                    src="/img_portfl.png"
                    alt={profile.displayName || "Portfolio"}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-white/5" />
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
