import { Award, Code2, Trophy, Users } from "lucide-react";

const achievements = [
  {
    title: "1st Place — Newton Fest Hackathon",
    description:
      "Won 1st place for a team project focused on solving a real-world problem.",
    icon: Trophy,
  },
  {
    title: "2nd Runner-Up — College GDG Competition",
    description:
      "Secured 2nd runner-up position at the college Google Developer Groups (GDG) competition.",
    icon: Award,
  },
  {
    title: "500+ LeetCode Problems Solved",
    description:
      "Strengthened expertise in data structures, algorithms, and competitive problem-solving.",
    icon: Code2,
  },
  {
    title: "NSTBuddy — 300K+ Visits & 1,000+ Learners",
    description:
      "Collaborated with 30+ contributors to ship a group learning platform with a 2,000+ question bank.",
    icon: Users,
  },
];

export const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Key <span className="text-primary">Achievements</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Milestones across hackathons, competitive programming, and collaborative
          student platforms.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="gradient-border p-6 card-hover text-left"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10 shrink-0">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
