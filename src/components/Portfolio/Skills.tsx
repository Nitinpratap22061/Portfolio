import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Brain, Wrench } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Web Development",
      icon: Code,
      description: "Modern full-stack development tools and frameworks",
      skills: [
        "HTML", "CSS", "JavaScript", "React.js", "Node.js", 
        "Express.js", "MongoDB", "Git", "Postman", "VS Code"
      ],
      color: "text-primary"
    },
    {
      title: "Programming & CS Core",
      icon: Database,
      description: "Core computer science fundamentals and programming languages",
      skills: [
        "Python", "C/C++", "SQL", "Data Structures & Algorithms", 
        "Object-Oriented Programming", "DBMS", "Operating Systems", "Computer Networks"
      ],
      color: "text-accent"
    },
    {
      title: "AI/ML & Data Science",
      icon: Brain,
      description: "Machine learning tools and artificial intelligence frameworks",
      skills: [
        "TensorFlow", "PyTorch", "scikit-learn", "OpenAI API", 
        "HuggingFace", "LangChain", "LangFlow", "FAISS", "Jupyter"
      ],
      color: "text-primary-glow"
    },
    {
      title: "DevOps & Tools",
      icon: Wrench,
      description: "Development tools and deployment technologies",
      skills: [
        "Docker", "Git", "VS Code", "Postman", "Streamlit", 
        "n8n", "ONNX", "PostgreSQL", "Browser Extensions"
      ],
      color: "text-accent-muted"
    }
  ];

  const achievements = [
    { label: "LeetCode Problems", value: "650+", description: "Peak rating of 1650+" },
    { label: "GitHub Repositories", value: "45+", description: "Open source contributions" },
    { label: "Projects Delivered", value: "10+", description: "Full-stack & AI/ML projects" },
    { label: "Contest Rating", value: "1650+", description: "Competitive programming" }
  ];

  return (
    <section id="skills" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4">
          Technical Skills
        </Badge>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Technologies I Work With
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          A comprehensive toolkit spanning modern web development, AI/ML engineering, 
          and software engineering fundamentals.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {skillCategories.map((category, index) => (
          <Card key={index} className="glass border-card-border hover:border-primary/50 transition-all duration-300 group">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <category.icon className={`w-6 h-6 ${category.color}`} />
                </div>
                <div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {category.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    {category.description}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <Badge 
                    key={idx} 
                    variant="secondary" 
                    className="text-xs hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Achievements */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {achievements.map((achievement, index) => (
          <Card key={index} className="text-center glass border-card-border hover:border-primary/50 transition-all duration-300 group">
            <CardContent className="pt-6">
              <p className="text-3xl font-bold text-primary group-hover:scale-110 transition-transform">
                {achievement.value}
              </p>
              <p className="font-semibold text-foreground mt-2">
                {achievement.label}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {achievement.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Skills;