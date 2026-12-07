import { Code2 } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-primary" />
          <span className="font-mono text-sm text-muted-foreground">
            mini-t-dev
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          © Passion de développement et d'innovation. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
