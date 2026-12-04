import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StarBackground } from "@/components/StarBackground";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const Projects = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col">
      <ThemeToggle />
      <StarBackground />

      <main className="flex-1 py-20 px-4 relative z-10">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-10 flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-300"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-center">
            All <span className="text-primary">Projects</span>
          </h1>

          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            A complete collection of my projects across full-stack web
            development, AI integrations, and developer tools.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              className="cosmic-button w-fit flex items-center mx-auto gap-2"
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/Genrator79"
            >
              Check My Github <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
