import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import CurrentWork from '@/components/CurrentWork';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Leadership from '@/components/Leadership';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <CurrentWork />
      <Experience />
      <Projects />
      <Education />
      <Leadership />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
