import { useEffect } from "react";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import ContactSection from "@/components/contact-section";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function Portfolio() {
  useEffect(() => {
    document.title = "Alex Thompson - Full Stack Developer Portfolio";
    
    // Add meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Full Stack Developer specializing in React, Node.js, and modern web technologies. View my projects and get in touch.");
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = "Full Stack Developer specializing in React, Node.js, and modern web technologies. View my projects and get in touch.";
      document.head.appendChild(meta);
    }
  }, []);

  const handleDownloadCV = async () => {
    try {
      const response = await fetch('/api/download-cv');
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Alex_Thompson_CV.pdf';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        console.error('Failed to download CV');
      }
    } catch (error) {
      console.error('Error downloading CV:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="bg-secondary py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-muted-foreground">
              © 2024 Alex Thompson. All rights reserved. Built with ❤️ and modern web technologies.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating CV Download Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <Button
          onClick={handleDownloadCV}
          size="icon"
          className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
          title="Download CV"
        >
          <Download className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
