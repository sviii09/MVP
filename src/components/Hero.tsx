import { ArrowDown, Github, Linkedin, Mail, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-secondary/80 to-primary/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6">
            Manasvi Vongur
          </h1>
          <p className="text-2xl md:text-3xl text-primary-foreground/90 mb-4 font-medium">
            AI Engineer | Computer Vision Researcher
          </p>
          <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8">
            B.Tech CSE Student
          </p>
          <p className="text-lg md:text-xl text-primary-foreground/75 mb-12 max-w-3xl mx-auto leading-relaxed">
            Computer Science student with <span className="font-semibold">9.54 CGPA</span> and active
            research at iHub IIIT-H, specializing in advanced computer vision and deep learning.
            Building the future of AI, one model at a time.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              onClick={() => scrollToSection('#projects')}
              className="bg-card text-primary hover:bg-card/90 shadow-lg"
            >
              View Projects
            </Button>
            <a href="/resume_manasvi_vongur.pdf" download>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 justify-center">
            <a
              href="https://github.com/sviii09"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground hover:text-warm transition-all hover:scale-110"
            >
              <Github size={28} />
            </a>
            <a
              href="https://www.linkedin.com/in/manasvi-vongur-530066296/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground hover:text-warm transition-all hover:scale-110"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="mailto:manasvireddy0609@gmail.com"
              className="text-primary-foreground hover:text-warm transition-all hover:scale-110"
            >
              <Mail size={28} />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection('#about')}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-primary-foreground animate-bounce"
        >
          <ArrowDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
