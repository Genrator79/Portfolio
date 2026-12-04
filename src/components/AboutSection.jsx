import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Full-stack Developer & Problem Solver
            </h3>

            <p className="text-muted-foreground">
              Currently pursuing a B.Tech in Computer Science and Artificial Intelligence
              (2024–2028, CGPA: 7.9/10.0) at Newton School of Technology, Rishihood University.
              I focus on building scalable, production-ready web applications with a strong
              foundation in data structures, algorithms, and modern software engineering practices.
            </p>

            <p className="text-muted-foreground">
              I’m deeply passionate about Machine Learning, Deep Learning, and Generative AI—working
              with RAG, LangChain, LangGraph, PyTorch, TensorFlow, and Hugging Face to build
              intelligent systems. I aim to combine strong full-stack engineering with advanced
              AI/LLM techniques to create impactful, future-ready solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Get In Touch
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Full-stack Development</h4>
                  <p className="text-muted-foreground">
                    Building end-to-end web applications with React, Next.js, Node.js,
                    PostgreSQL(Prisma), and modern deployment platforms.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">AI &amp; GenAI Integration</h4>
                  <p className="text-muted-foreground">
                    Building intelligent applications with Gemini AI, Vercel AI SDK,
                    LangChain, LangGraph, RAG, Deepgram, and ElevenLabs.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Problem Solving</h4>
                  <p className="text-muted-foreground">
                    Strong algorithmic thinking with 500+ problems solved on
                    LeetCode, 2-Star rating on CodeChef, and hackathon wins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
