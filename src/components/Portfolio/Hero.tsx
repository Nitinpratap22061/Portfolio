import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Code, ExternalLink } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-background/90"></div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full animate-float"></div>
      <div className="absolute bottom-32 right-16 w-16 h-16 bg-accent/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-primary-glow/30 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-card/30 backdrop-blur-sm border border-card-border rounded-full px-4 py-2 mb-6">
            <Code className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Full Stack Developer & AI/ML Enthusiast</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent animate-glow">
            Nitin Pratap
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            B.Tech CS Student at <span className="text-primary font-semibold">IIIT Kalyani</span>
          </p>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Engineering innovative solutions through full-stack development and artificial intelligence. 
            Delivering scalable applications and leading technical initiatives with{" "}
            <span className="text-accent font-semibold">650+ LeetCode</span> solutions and{" "}
            <span className="text-primary font-semibold">8.43 CGPA</span> academic excellence.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" variant="hero" className="group" asChild>
              <a href="mailto:pratapnitin87@gmail.com">
                <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Get In Touch
              </a>
            </Button>
            <Button size="lg" variant="glass" className="group" asChild>
              <a href="#projects">
                <ExternalLink className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                View Projects
              </a>
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-6">
            <a 
              href="https://github.com/Nitinpratap22061" 
              className="group p-3 rounded-full glass hover:shadow-primary transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <Github className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href="https://www.linkedin.com/in/nitin-pratap-a0a555268?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
              className="group p-3 rounded-full glass hover:shadow-accent transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href="https://leetcode.com/u/nitinpratap/" 
              className="group p-3 rounded-full glass hover:shadow-primary transition-all duration-300"
              aria-label="LeetCode Profile"
            >
              <span className="w-6 h-6 group-hover:scale-110 transition-transform text-lg font-bold flex items-center justify-center">&lt;/&gt;</span>
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;