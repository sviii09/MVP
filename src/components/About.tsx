import { Badge } from '@/components/ui/badge';

const About = () => {
  const skills = {
    languages: ['Python', 'Java', 'C', 'SQL', 'English', 'Telugu', 'Hindi', 'German'],
    frameworks: ['PyTorch', 'TensorFlow', 'OpenCV', 'YOLO'],
    tools: ['AWS', 'MongoDB', 'PostgreSQL', 'BigQuery', 'PowerBI', 'Docker'],
    soft: ['Research Methodology', 'Problem Solving', 'Critical Thinking', 'Communication', 'Time Management'],
  };

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-primary animate-fade-in">
            About Me
          </h2>

          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-lg mb-12 animate-scale-in">
            <p className="text-lg text-foreground leading-relaxed mb-6">
              I'm a Computer Science student at KL University with a strong passion for artificial
              intelligence and computer vision. Currently conducting research at iHub IIIT-H, I focus
              on optimizing YOLO architectures and advancing real-time object detection systems.
            </p>
            <p className="text-lg text-foreground leading-relaxed mb-6">
              With a <span className="font-semibold text-primary">9.54 CGPA</span>, I've built a solid
              foundation in machine learning frameworks including TensorFlow and PyTorch. My hands-on
              experience spans model fine-tuning, neural network architectures, and AI system deployment.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              Beyond academics, I serve as Chairman of the IEEE Computer Society and actively contribute
              to the tech community through workshops, technical events, and volunteer tutoring.
            </p>
          </div>

          {/* Skills Section */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="animate-slide-in">
              <h3 className="text-2xl font-bold mb-4 text-secondary">Programming & Languages</h3>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="animate-slide-in" style={{ animationDelay: '0.1s' }}>
              <h3 className="text-2xl font-bold mb-4 text-secondary">ML/DL Frameworks</h3>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="animate-slide-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-bold mb-4 text-secondary">Tools & Platforms</h3>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="animate-slide-in" style={{ animationDelay: '0.3s' }}>
              <h3 className="text-2xl font-bold mb-4 text-secondary">Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.soft.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
