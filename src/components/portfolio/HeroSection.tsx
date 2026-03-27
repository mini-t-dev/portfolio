import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

const codeLines = [
  { indent: 0, text: '<div className="developer">', delay: 0 },
  { indent: 1, text: '<h1>Salut, moi c\'est</h1>', delay: 0.3 },
  { indent: 1, text: '<span className="name">', delay: 0.6 },
  { indent: 2, text: 'Votre Nom', delay: 0.9, highlight: true },
  { indent: 1, text: '</span>', delay: 1.1 },
  { indent: 1, text: '<p>Passionné du web</p>', delay: 1.3 },
  { indent: 0, text: '</div>', delay: 1.5 },
];

const FloatingTag = ({ children, className, delay }) => (
  <motion.span
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 0.15, scale: 1 }}
    transition={{ delay, duration: 0.8 }}
    className={`absolute font-mono text-primary text-xs md:text-sm select-none pointer-events-none ${className}`}
  >
    {children}
  </motion.span>
);

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(175 80% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(175 80% 50%) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* Gradient orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

      {/* Floating code tags */}
      <FloatingTag className="top-[15%] left-[8%] rotate-[-12deg]" delay={2}>{"<html>"}</FloatingTag>
      <FloatingTag className="top-[20%] right-[10%] rotate-[8deg]" delay={2.3}>{"</body>"}</FloatingTag>
      <FloatingTag className="bottom-[25%] left-[12%] rotate-[6deg]" delay={2.6}>{"<script>"}</FloatingTag>
      <FloatingTag className="bottom-[20%] right-[8%] rotate-[-5deg]" delay={2.9}>{"{ }"}</FloatingTag>
      <FloatingTag className="top-[40%] left-[5%] rotate-[3deg]" delay={3.1}>{"const"}</FloatingTag>
      <FloatingTag className="top-[35%] right-[6%] rotate-[-8deg]" delay={3.3}>{"=>"}</FloatingTag>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-mono text-muted-foreground">Disponible pour collaborer</span>
            </motion.div>

            <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 text-foreground">
              Salut 👋
              <br />
              moi c'est <span className="text-gradient">Votre Nom</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mb-8 leading-relaxed">
              Je construis des expériences web qui allient
              <span className="text-primary"> design soigné</span> et
              <span className="text-primary"> code propre</span>.
            </p>

            <div className="flex items-center gap-4 mb-10">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Voir mes projets
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-secondary transition-colors"
              >
                Me contacter
              </a>
            </div>

            <div className="flex items-center gap-4">
              {[
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Mail, href: "#", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="p-3 rounded-xl border border-border text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Code block illustration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div className="relative rounded-2xl bg-card border border-border p-6 shadow-lg overflow-hidden">
              {/* Editor top bar */}
              <div className="flex items-center gap-2 mb-5 pb-4 border-b border-border">
                <span className="w-3 h-3 rounded-full bg-destructive/60" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <span className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-3 text-xs font-mono text-muted-foreground">portfolio.jsx</span>
              </div>

              {/* Line numbers + code */}
              <div className="font-mono text-sm leading-7">
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: line.delay + 0.5, duration: 0.4 }}
                    className="flex"
                  >
                    <span className="w-8 text-right mr-4 text-muted-foreground/40 select-none text-xs leading-7">
                      {i + 1}
                    </span>
                    <span style={{ paddingLeft: `${line.indent * 20}px` }}>
                      {line.highlight ? (
                        <span className="text-primary font-bold text-base">{line.text}</span>
                      ) : (
                        <span className="text-muted-foreground">{line.text}</span>
                      )}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Blinking cursor */}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="inline-block w-2 h-5 bg-primary ml-12 mt-1 rounded-sm"
              />

              {/* Subtle glow */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-primary/10 blur-[60px]" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ArrowDown className="w-5 h-5 text-muted-foreground animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
