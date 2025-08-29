import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, MapPin, Trophy, Users } from "lucide-react";

const About = () => {
  const highlights = [
    { icon: GraduationCap, label: "CGPA", value: "8.43/10", description: "B.Tech CS, IIIT Kalyani" },
    { icon: Trophy, label: "LeetCode", value: "650+", description: "Problems Solved, 1650+ Rating" },
    { icon: Users, label: "Leadership", value: "10L+", description: "Budget Managed in Hackathon" },
    { icon: MapPin, label: "Location", value: "Kolkata", description: "West Bengal, India" },
  ];

  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4">
          About Me
        </Badge>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Passionate Developer & Problem Solver
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          As a Computer Science undergraduate at IIIT Kalyani, I specialize in architecting robust 
          full-stack applications and implementing cutting-edge AI/ML solutions. My work focuses on 
          creating scalable systems that drive measurable business impact and user value.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div className="space-y-6">
          <div className="relative w-64 h-64 mx-auto md:mx-0 mb-8">
            <img 
              src="/lovable-uploads/88195dd4-6584-4229-a7f4-f1f3e00ee35b.png"
              alt="Nitin Pratap"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl"></div>
          </div>
          <h3 className="text-2xl font-semibold text-foreground mb-4">My Journey</h3>
          <p className="text-muted-foreground leading-relaxed">
            My technical journey encompasses developing production-ready applications with demonstrable 
            impact: browser extensions serving 200+ active users, machine learning models achieving 93% 
            accuracy, and full-stack platforms handling 1000+ concurrent operations with sub-second response times.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            In leadership roles as General Secretary (Technical) at IIIT Kalyani and Lead Organizer for 
            hackathons with ₹10L+ budgets, I've coordinated cross-functional teams of 50+ members, 
            driving technical initiatives from strategic planning through successful execution.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">Full Stack Development</Badge>
            <Badge variant="secondary">AI/ML Engineering</Badge>
            <Badge variant="secondary">Team Leadership</Badge>
            <Badge variant="secondary">Problem Solving</Badge>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {highlights.map((item, index) => (
            <Card key={index} className="p-6 glass border-card-border hover:border-primary/50 transition-all duration-300 group">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{item.value}</p>
                  <p className="text-sm font-medium text-primary">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="text-center">
        <p className="text-lg text-muted-foreground">
          Ready to collaborate on your next project?{" "}
          <a href="#contact" className="text-primary hover:text-primary-glow font-semibold transition-colors">
            Let's connect!
          </a>
        </p>
      </div>
    </section>
  );
};

export default About;