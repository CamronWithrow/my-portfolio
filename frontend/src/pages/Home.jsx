import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <main className="max-w-5xl mx-auto px-4 py-16 flex flex-col gap-16">
      {/* Hero */}
      <section className="flex flex-col items-center gap-4 max-w-2xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
          Hi, I'm <span className="text-primary">Camron Withrow</span>
        </h1>
        <div className="flex flex-wrap justify-center gap-2">
          {["Data Scientist & AI", "Geographic Data Science", "PhD · Algebraic Geometry"].map((tag) => (
            <span key={tag} className="text-sm bg-muted text-muted-foreground px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-4 mt-2">
          <Link to="/projects" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
            View Projects <ArrowRight size={16} />
          </Link>
          <Link to="/contact" className="inline-flex items-center gap-2 border border-border px-4 py-2 rounded-md text-sm font-medium hover:bg-muted transition-colors">
            Get in Touch
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="flex flex-col gap-4 max-w-2xl mx-auto text-center">
        <h2 className="text-xl font-semibold text-foreground">About</h2>
        <p className="text-muted-foreground leading-relaxed">
          A PhD in algebraic geometry trained me to make real progress on unsolved problems — breaking
          them down, asking the right questions, and pivoting fast when the first approach doesn't work.
          Data science turned out to be a natural home for that kind of thinking.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          At Socially Determined, I apply it to something that matters. Geographic data science and
          predictive modeling can reveal the social conditions driving poor health outcomes — and in a
          healthcare system that leaves too many people behind, that's work worth doing.
        </p>
      </section>

      {/* Featured projects */}
      {featured.length > 0 && (
        <section className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Featured Projects</h2>
            <Link to="/projects" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors">
              All projects <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </section>
      )}
    </main>
  );
}
