import { FileText, Code2, ExternalLink } from "lucide-react";
import { publications } from "@/data/publications";

export default function Publications() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-12 flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Publications</h1>
        <p className="mt-2 text-muted-foreground">Research papers and technical writing.</p>
      </div>

      <ol className="flex flex-col gap-6">
        {publications.map((pub) => (
          <li key={pub.id} className="border border-border rounded-lg p-5 flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="font-semibold text-foreground">{pub.title}</h2>
              <p className="text-sm text-muted-foreground">
                {pub.authors.join(", ")} · <span className="font-medium">{pub.venue}</span> {pub.year}
              </p>
            </div>

            {pub.abstract && (
              <p className="text-sm text-muted-foreground leading-relaxed">{pub.abstract}</p>
            )}

            <div className="flex flex-wrap gap-1.5">
              {pub.tags.map((tag) => (
                <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              {pub.pdfUrl && (
                <a href={pub.pdfUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <FileText size={14} /> PDF
                </a>
              )}
              {pub.codeUrl && (
                <a href={pub.codeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <Code2 size={14} /> Code
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
