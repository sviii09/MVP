import { Brain, Leaf, PenTool } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const CurrentWork = () => {
  const currentProjects = [
    {
      icon: Brain,
      title: 'Cataract Growth Analysis',
      description:
        'Exploring the use of Convolutional Neural Networks (CNNs) for detecting and tracking cataract progression — looking forward to turning this into my thesis work.',
      color: 'text-accent',
    },
    {
      icon: Leaf,
      title: 'Pollution Prediction Models',
      description:
        'Experimenting with machine learning techniques that analyze GRSS (satellite) readings to estimate pollution levels and identify environmental trends.',
      color: 'text-secondary',
    },
    {
      icon: PenTool,
      title: 'Blogging & Documentation',
      description:
        "Building a personal blog to share my learning journeys, research experiences, and reflections on tech and life.",
      color: 'text-warm',
    },
  ];

  return (
    <section id="current-work" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
              What I'm Up To
            </h2>
            <p className="text-muted-foreground text-lg">
              Current research projects and explorations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {currentProjects.map((project, index) => (
              <Card
                key={index}
                className="group hover:shadow-hover transition-all duration-300 hover:-translate-y-2 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center">
                    <div
                      className={`mb-4 p-4 rounded-full bg-muted ${project.color} transition-transform group-hover:scale-110`}
                    >
                      <project.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurrentWork;
