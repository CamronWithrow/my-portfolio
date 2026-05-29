import { Code2, ExternalLink, FileText } from "lucide-react";

export default function ProjectCard({ project }) {
  const { title, description, tags, githubUrl, demoUrl, paperUrl } = project;

  return (
    <div className="border border-border rounded-lg p-5 flex flex-col gap-3 bg-card hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-card-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground flex-1">{description}</p>

      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-3 mt-1">
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <Code2 size={14} /> Code
          </a>
        )}
        {demoUrl && (
          <a href={demoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <ExternalLink size={14} /> Demo
          </a>
        )}
        {paperUrl && (
          <a href={paperUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <FileText size={14} /> Paper
          </a>
        )}
      </div>
    </div>
  );
}
