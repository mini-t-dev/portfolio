import { motion } from "framer-motion";
import { Code2, Lock, Unlock } from "lucide-react";

interface NavbarProps {
  isAdmin: boolean;
  onToggleAdmin: () => void;
}

const navLinks = [
  { label: "Accueil", href: "#hero" },
  { label: "Compétences", href: "#skills" },
  { label: "Projets", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Navbar = ({ isAdmin, onToggleAdmin }: NavbarProps) => {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <div
          className="flex items-center gap-2 cursor-pointer select-none"
          onDoubleClick={onToggleAdmin}
        >
          <Code2 className="w-6 h-6 text-primary" />
          <span className="font-mono font-bold text-lg text-foreground">
            dev<span className="text-primary">.portfolio</span>
          </span>
          {isAdmin && <Unlock className="w-4 h-4 text-primary ml-1" />}
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-primary transition-colors font-medium text-sm tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </div>

        {isAdmin && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30"
          >
            <Lock className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-mono text-primary">Admin</span>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
