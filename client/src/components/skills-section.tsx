import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import CircularProgress from "./circular-progress";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", percentage: 90, color: "#3B82F6" },
        { name: "TypeScript", percentage: 85, color: "#10B981" },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", percentage: 88, color: "#3B82F6" },
        { name: "MongoDB", percentage: 80, color: "#10B981" },
      ],
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", percentage: 92, color: "#3B82F6" },
        { name: "AWS", percentage: 75, color: "#10B981" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            Here are the technologies and tools I use to bring ideas to life
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card text-center group hover:bg-secondary/80 transition-all duration-300">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-6 text-accent">
                    {category.title}
                  </h3>
                  <div className="space-y-6">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skill.name} className="skill-item">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-foreground">{skill.name}</span>
                          <span style={{ color: skill.color }}>{skill.percentage}%</span>
                        </div>
                        <div className="flex justify-center">
                          <CircularProgress
                            percentage={skill.percentage}
                            color={skill.color}
                            delay={categoryIndex * 200 + skillIndex * 100}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
