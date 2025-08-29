import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Github, Linkedin, Code, ExternalLink, MessageCircle } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "pratapnitin87@gmail.com",
      href: "mailto:pratapnitin87@gmail.com",
      description: "Best way to reach me"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-6205815679",
      href: "tel:+916205815679",
      description: "Available 9 AM - 8 PM IST"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Kolkata, West Bengal",
      href: "#",
      description: "India"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      username: "@Nitinpratap22061",
      href: "https://github.com/Nitinpratap22061",
      description: "45+ repositories",
      color: "hover:shadow-primary"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      username: "Nitin Pratap",
      href: "https://www.linkedin.com/in/nitin-pratap-a0a555268?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      description: "Professional networking",
      color: "hover:shadow-accent"
    },
    {
      icon: Code,
      label: "LeetCode",
      username: "nitinpratap",
      href: "https://leetcode.com/u/nitinpratap/",
      description: "650+ problems solved",
      color: "hover:shadow-primary"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4">
          Get In Touch
        </Badge>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Let's Build Something Amazing
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Interested in discussing technical opportunities, collaborative projects, or innovative solutions? 
          I'm always open to meaningful conversations about technology and its potential impact.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        {/* Contact Information */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <Card key={index} className="glass border-card-border hover:border-primary/50 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{item.label}</p>
                        <a 
                          href={item.href}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {item.value}
                        </a>
                        <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-6">Connect With Me</h3>
            <div className="space-y-4">
              {socialLinks.map((social, index) => (
                <Card key={index} className={`glass border-card-border hover:border-primary/50 transition-all duration-300 group ${social.color}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          {social.label === 'LeetCode' ? (
                            <div className="text-primary">
                              <span className="w-5 h-5 text-lg font-bold flex items-center justify-center">&lt;/&gt;</span>
                            </div>
                          ) : (
                            <social.icon className="w-5 h-5 text-primary" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{social.label}</p>
                          <p className="text-muted-foreground">{social.username}</p>
                          <p className="text-xs text-muted-foreground mt-1">{social.description}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" asChild>
                        <a href={social.href} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="space-y-8">
          <Card className="glass border-card-border p-8 text-center">
            <div className="space-y-6">
              <div className="p-4 rounded-full bg-primary/10 w-fit mx-auto">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">Ready to Collaborate?</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  I'm seeking opportunities to contribute to innovative projects where I can apply 
                  my expertise in full-stack development, AI/ML engineering, and technical leadership. 
                  Let's explore how we can build scalable solutions that drive real business value.
                </p>
              </div>
              <div className="space-y-4">
                <Button size="lg" variant="hero" className="w-full group" asChild>
                  <a href="mailto:pratapnitin87@gmail.com">
                    <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Send Me an Email
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="w-full group" asChild>
                  <a href="https://www.linkedin.com/in/nitin-pratap-a0a555268?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Connect on LinkedIn
                  </a>
                </Button>
              </div>
            </div>
          </Card>

          <Card className="glass border-card-border p-6">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-lg">Currently Available For</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Badge variant="secondary" className="justify-center py-2">
                  Full-time Roles
                </Badge>
                <Badge variant="secondary" className="justify-center py-2">
                  Freelance Projects
                </Badge>
                <Badge variant="secondary" className="justify-center py-2">
                  Internships
                </Badge>
                <Badge variant="secondary" className="justify-center py-2">
                  Collaborations
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground text-center mt-4">
                Open to opportunities in Full Stack Development and AI/ML
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="text-center">
        <p className="text-muted-foreground">
          Thank you for visiting my portfolio. Looking forward to connecting with you! 🚀
        </p>
      </div>
    </section>
  );
};

export default Contact;