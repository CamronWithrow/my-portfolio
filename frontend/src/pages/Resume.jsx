import { Download } from "lucide-react";

export default function Resume() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-12 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Resume</h1>
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Download size={16} /> Download PDF
        </a>
      </div>
      <div className="border border-border rounded-lg overflow-hidden" style={{ height: "80vh" }}>
        <iframe
          src="/resume.pdf"
          title="Resume"
          className="w-full h-full"
        />
      </div>
    </main>
  );
}
