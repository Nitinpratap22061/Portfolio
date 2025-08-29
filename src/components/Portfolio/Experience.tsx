import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Building, Award } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      role: "Full Stack Developer Intern",
      company: "Programming with Maurya",
      type: "Remote",
      period: "Mar 2025 – May 2025",
      achievements: [
        "Developed 'ExplainGithub' browser extension used by 200+ users, offering inline summaries via OpenAI API",
        "Created and integrated 6 RESTful endpoints and 4 reusable React components for GitHub UI enhancement",
        "Accelerated average summary load time by 40% through refined API batching and response caching"
      ],
      technologies: ["React.js", "Node.js", "OpenAI API", "REST APIs", "Browser Extension Development"],
      icon: Building
    },
    {
      role: "Machine Learning Intern",
      company: "IIIT Kalyani – Govt. Sponsored Project",
      type: "Kalyani, India",
      period: "Jan 2025 – Apr 2025",
      achievements: [
        "Engineered YOLOv5-based custom model improving emergency vehicle detection accuracy by 22%",
        "Implemented voice-enabled TTS alerts and distance estimation logic that reduced false alerts by 30%",
        "Collaborated with Prof. Oishila Bandyopadhyay and delivered 3 milestones ahead of schedule"
      ],
      technologies: ["YOLOv5", "Python", "OpenCV", "Computer Vision", "TensorFlow", "ONNX"],
      icon: Award
    }
  ];

  const leadership = [
    {
      title: "Lead Organizer – Status Code 1 Hackathon",
      description: "Coordinated a 36-hour event with a 10L+ budget, achieving 4000+ registrations and managing a 50L+ prize distribution",
      period: "2024",
      impact: "4000+ participants, 50L+ prize pool"
    },
    {
      title: "General Secretary (Technical) – IIIT Kalyani",
      description: "Elected to head the student technical society; organized 12+ coding workshops, hackathons, and tech sessions",
      period: "2023-2024",
      impact: "12+ events organized, campus-wide impact"
    },
    {
      title: "Codacharya Competition Winner",
      description: "Achieved Top 3 rank out of 500+ participants by solving complex algorithmic challenges",
      period: "2023",
      impact: "Top 3 out of 500+ participants"
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4">
          Experience
        </Badge>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Professional Journey
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Hands-on experience in full-stack development and AI/ML engineering, 
          combined with strong leadership in technical communities.
        </p>
      </div>

      {/* Professional Experience */}
      <div className="mb-16">
        <h3 className="text-2xl font-semibold mb-8 text-center">Professional Experience</h3>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="glass border-card-border hover:border-primary/50 transition-all duration-300 group">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <exp.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors">
                        {exp.role}
                      </CardTitle>
                      <CardDescription className="flex items-center gap-4 mt-2">
                        <span className="flex items-center gap-1">
                          <Building className="w-4 h-4" />
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.type}
                        </span>
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground leading-relaxed">{achievement}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-card-border">
                  {exp.technologies.map((tech, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Leadership & Achievements */}
      <div>
        <h3 className="text-2xl font-semibold mb-8 text-center">Leadership & Achievements</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {leadership.map((item, index) => (
            <Card key={index} className="glass border-card-border hover:border-primary/50 transition-all duration-300 group text-center">
              <CardHeader>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                  {item.title}
                </CardTitle>
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {item.period}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
                <div className="pt-4 border-t border-card-border">
                  <p className="text-sm font-semibold text-primary">{item.impact}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;