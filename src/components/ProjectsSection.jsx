import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const ProjectsSection = () => {
  const featuredProjects = projects.slice(0, 3);

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4 mt-12">
          <Link
            to="/projects"
            className="cosmic-button w-fit flex items-center gap-2"
          >
            View All Projects <ArrowRight size={16} />
          </Link>

          <a
            className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 w-fit flex items-center gap-2 font-medium"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/Genrator79"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
