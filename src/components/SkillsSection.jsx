import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Programming Languages
  { name: "JavaScript", level: 90, category: "languages" },
  { name: "Python", level: 95, category: "languages" },
  { name: "c++", level: 80, category: "languages" },
  { name: "TypeScript", level: 70, category: "languages" },


  // Frontend
  { name: "HTML", level: 95, category: "frontend" },
  { name: "CSS", level: 90, category: "frontend" },
  { name: "React", level: 95, category: "frontend" },
  { name: "Next.js", level: 85, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "Figma", level: 75, category: "frontend" },

  // Backend
  { name: "Node.js", level: 90, category: "backend" },
  { name: "Express.js", level: 85, category: "backend" },

  // Databases
  { name: "SQL", level: 95, category: "databases" },
  { name: "MongoDB", level: 90, category: "databases" },

  // Cloud & DevOps
  { name: "Render", level: 85, category: "cloud" },
  { name: "Vercel", level: 80, category: "cloud" },

  // Data & Analytics
  { name: "Pandas", level: 75, category: "data" },
  { name: "NumPy", level: 75, category: "data" },

  // Visualization Libraries
  { name: "Chart.js", level: 75, category: "visualization" },

  // Other Tools
  { name: "Postman", level: 85, category: "other" },
  { name: "VS Code", level: 95, category: "other" },
  { name: "Prisma ORM", level: 75, category: "other" },
  { name: "Git/GitHub", level: 95, category: "cloud" }
];

const categories = [
  "languages",
  "frontend",
  "backend",
  "databases",
  "cloud",
  "other"
];

const categoryLabels = {
  languages: "Programming Languages",
  frontend: "Frontend",
  backend: "Backend",
  databases: "Databases",
  cloud: "Cloud & DevOps",
  other: "Other Tools"
};

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => skill.category === activeCategory
  );
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-forefround hover:bd-secondary"
              ), "cosmic-button"}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg"> {skill.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
