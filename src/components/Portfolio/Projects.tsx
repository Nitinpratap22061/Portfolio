import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Zap, Users, Target } from "lucide-react";
import aiPattern from "@/assets/ai-pattern.jpg";
import fullstackDev from "@/assets/fullstack-dev.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Emergency Vehicle Detection System",
      description: "Real-time AI system using YOLOv5 for emergency vehicle detection with 96% precision, automated SMS alerts, and PostgreSQL logging for 1K+ processed frames.",
      image: aiPattern,
      technologies: ["Python", "YOLOv5", "OpenCV", "ONNX", "PostgreSQL", "Streamlit"],
      metrics: [
        { icon: Target, label: "Precision", value: "96%" },
        { icon: Zap, label: "Accuracy Boost", value: "22%" },
        { icon: Users, label: "Frames Processed", value: "1K+" }
      ],
      links: {
        website: "https://majorprojectcse-3rdyear.streamlit.app/",
        github: "https://github.com/Nitinpratap22061/majorProjectcse"
      },
      category: "AI/ML"
    },
    {
      title: "GroqRAG PDF QA Chatbot",
      description: "Intelligent chatbot leveraging Groq's LLaMA 3.1 with RAG pipeline for PDF document queries, achieving 92%+ accuracy with sub-1s response times.",
      image: fullstackDev,
      technologies: ["LangChain", "Groq", "FAISS", "HuggingFace", "LLaMA 3.1", "Streamlit"],
      metrics: [
        { icon: Target, label: "Query Accuracy", value: "92%+" },
        { icon: Zap, label: "Response Time", value: "<1s" },
        { icon: Users, label: "PDF Queries", value: "1000+" }
      ],
      links: {
        website: "https://groqragapp-jrzpegljefwtekb5lhr65h.streamlit.app/",
        github: "https://github.com/Nitinpratap22061/groqragapp/tree/main"
      },
      category: "AI/ML"
    },
    {
      title: "InterviewAI Practice Hub",
      description: "AI-powered platform for technical interview practice in Java, Node.js, and MERN stack with intelligent question generation, user authentication, and automated feedback system.",
      image: fullstackDev,
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "GenAI"],
      metrics: [
        { icon: Target, label: "Languages", value: "3+" },
        { icon: Zap, label: "AI Generated", value: "100%" },
        { icon: Users, label: "Practice Sessions", value: "500+" }
      ],
      links: {
        website: "https://65cc833d0cc2ec8ac4d3cf80--delicate-chimera-0f4997.netlify.app/",
        github: "https://github.com/Nitinpratap22061/Ai-Interview-System"
      },
      category: "Full Stack"
    },
    {
      title: "Urban Sound Classification",
      description: "Deep learning model using TensorFlow/Keras to classify urban sounds from UrbanSound8K dataset with 93% accuracy, deployed via Streamlit for real-time predictions.",
      image: aiPattern,
      technologies: ["TensorFlow", "Keras", "Python", "MFCC", "Librosa", "Streamlit"],
      metrics: [
        { icon: Target, label: "Accuracy", value: "93%" },
        { icon: Zap, label: "Sound Classes", value: "10" },
        { icon: Users, label: "Dataset Size", value: "8K+" }
      ],
      links: {
        website: "https://nitinpratap22061-audio-classification-app-o78nhw.streamlit.app/",
        github: "https://github.com/Nitinpratap22061/Audio_Classification"
      },
      category: "AI/ML"
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4">
          Featured Projects
        </Badge>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Building Solutions That Matter
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          From full-stack web applications to cutting-edge AI/ML models, here are some projects 
          that showcase my technical expertise and problem-solving approach.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <Card key={index} className="group overflow-hidden glass border-card-border hover:border-primary/50 transition-all duration-500 hover:shadow-elegant">
            <div className="relative overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4">
                <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                  {project.category}
                </Badge>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            <CardHeader>
              <CardTitle className="text-xl group-hover:text-primary transition-colors">
                {project.title}
              </CardTitle>
              <CardDescription className="text-muted-foreground leading-relaxed">
                {project.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="text-center">
                    <div className="flex justify-center mb-2">
                      <metric.icon className="w-4 h-4 text-primary" />
                    </div>
                    <p className="text-lg font-bold text-foreground">{metric.value}</p>
                    <p className="text-xs text-muted-foreground">{metric.label}</p>
                  </div>
                ))}
              </div>
              
              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
              
              {/* Links */}
              <div className="flex gap-3">
                <Button size="sm" variant="default" className="flex-1" asChild>
                  <a href={project.links.website} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                </Button>
                <Button size="sm" variant="outline" className="flex-1" asChild>
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <Button variant="outline" size="lg" asChild>
          <a href="https://github.com/Nitinpratap22061?tab=repositories" target="_blank" rel="noopener noreferrer">
            <Github className="w-5 h-5" />
            View All Projects on GitHub
          </a>
        </Button>
      </div>
    </section>
  );
};

export default Projects;