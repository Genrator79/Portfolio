import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Languages
  { name: "C++", category: "languages" },
  { name: "JavaScript", category: "languages" },
  { name: "Python", category: "languages" },
  { name: "TypeScript", category: "languages" },

  // Frontend
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML", category: "frontend" },
  { name: "CSS", category: "frontend" },
  { name: "Figma", category: "frontend" },

  // Backend
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "FastAPI", category: "backend" },

  // ML & Deep Learning
  { name: "NumPy", category: "ml" },
  { name: "Pandas", category: "ml" },
  { name: "Scikit-learn", category: "ml" },
  { name: "TensorFlow", category: "ml" },
  { name: "PyTorch", category: "ml" },
  { name: "Hugging Face", category: "ml" },

  // Generative AI & LLMs
  { name: "RAG", category: "genai" },
  { name: "Transformers & Generative Models", category: "genai" },
  { name: "LangChain", category: "genai" },
  { name: "LangGraph", category: "genai" },
  { name: "GenAI", category: "genai" },

  // Databases
  { name: "MySQL", category: "databases" },
  { name: "NoSQL", category: "databases" },
  { name: "MongoDB", category: "databases" },
  { name: "PostgreSQL", category: "databases" },
  { name: "Prisma ORM", category: "databases" },

  // Cloud & DevOps
  { name: "Git & GitHub", category: "cloud" },
  { name: "GitHub Actions", category: "cloud" },
  { name: "AWS", category: "cloud" },
  { name: "DevOps", category: "cloud" },
  { name: "Render", category: "cloud" },
  { name: "Vercel", category: "cloud" },

  // Other Tools
  { name: "Postman", category: "other" },
  { name: "VS Code", category: "other" },
  { name: "Chart.js", category: "other" },
];

const categories = [
  "all",
  "languages",
  "frontend",
  "backend",
  "ml",
  "genai",
  "databases",
  "cloud",
  "other",
];

const categoryLabels = {
  all: "All",
  languages: "Languages",
  frontend: "Frontend",
  backend: "Backend",
  ml: "ML & Deep Learning",
  genai: "GenAI & LLMs",
  databases: "Databases",
  cloud: "Cloud & DevOps",
  other: "Other Tools",
};

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-all duration-300 text-sm font-medium cursor-pointer",
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                  : "bg-card text-foreground/80 border border-border hover:border-primary hover:text-primary"
              )}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={`${skill.category}-${skill.name}`}
              className="bg-card p-6 rounded-lg shadow-xs card-hover border border-border/50"
            >
              <div className="text-left">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {categoryLabels[skill.category]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
