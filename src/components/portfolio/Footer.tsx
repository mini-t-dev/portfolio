import { Code2 } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-primary" />
          <span className="font-mono text-sm text-muted-foreground">
            dev<span className="text-primary">.portfolio</span>
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} — Construit avec passion & code
        </p>
      </div>
    </footer>
  );
};

export default Footer;
