import { Code2, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-auto py-8">
      <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <span>© {new Date().getFullYear()} Camron Withrow</span>
        <div className="flex gap-4">
          <a href="https://github.com/CamronWithrow" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-foreground transition-colors">
            <Code2 size={18} />
          </a>
          <a href="https://linkedin.com/in/camron-withrow" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-foreground transition-colors">
            <Globe size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
