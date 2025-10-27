import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: 'TeluguThodu - Telugu Language AI Assistant',
      description: 'Comprehensive LLM-based application serving Telugu-speaking community',
      challenge: 'Limited AI tools available for Telugu language processing and content generation',
      action: 'Designed and implemented LLM-based application with three core features: intelligent text summarization, bidirectional translation, and AI image generation',
      impact: 'Integrated multiple AI APIs (LLM for text processing, DALL-E/Stable Diffusion for image generation) while preserving contextual meaning and cultural nuances',
      tags: ['LLM', 'NLP', 'AI', 'Translation', 'Image Generation'],
      readTime: '5 min',
    },
    {
      title: 'Cataract Growth Analysis Using AI & ML',
      description: 'CNN-based medical diagnostic tool for early cataract detection',
      challenge: 'Medical field needed early-stage cataract detection using computational methods',
      action: 'Building CNN-based models (ResNet, EfficientNet) with advanced image preprocessing techniques',
      impact: 'Creating diagnostic tool with superior accuracy metrics (AUC-ROC, F1-score) for critical early detection',
      tags: ['CNN', 'Medical AI', 'ResNet', 'EfficientNet', 'Healthcare'],
      readTime: '6 min',
    },
    {
      title: 'Seattle Hotels Recommender System',
      description: 'Data-driven hotel recommendation system using regression diagnostics',
      challenge: 'Hotel industry lacked data-driven recommendation systems for personalized user experiences',
      action: 'Developed regression models to predict optimal accommodations, preprocessing real-world data and handling outliers',
      impact: 'Achieved 84% prediction accuracy (R²=0.84), enabling precise price-quality recommendations with actionable customer insights',
      tags: ['Machine Learning', 'Regression', 'Data Science', 'Recommender Systems'],
      readTime: '4 min',
    },
    {
      title: 'Hamsafar – Tourist Souvenir App',
      description: 'Digital transformation of traditional tourist souvenir experiences',
      challenge: 'Tourism industry sought digital transformation of traditional souvenir experiences',
      action: 'Designed intuitive mobile app with geolocation features and cultural data integration',
      impact: 'Created engaging digital memorabilia platform, recognized at Smart India Hackathon 2024',
      tags: ['Mobile App', 'Geolocation', 'Tourism', 'UX Design'],
      readTime: '4 min',
    },
    {
      title: 'Secure Data Hiding Using Steganography',
      description: 'LSB steganography implementation for secure data transmission',
      challenge: 'Digital communication needed enhanced security without compromising image quality',
      action: 'Implemented LSB steganography techniques for text embedding with cryptographic principles',
      impact: 'Achieved invisible data hiding with zero perceptible quality degradation, enabling secure information exchange',
      tags: ['Cryptography', 'Steganography', 'Security', 'Image Processing'],
      readTime: '5 min',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-primary">
            Featured Projects
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Innovative solutions in AI, machine learning, and software development
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group hover:shadow-hover transition-all duration-300 hover:-translate-y-2 flex flex-col animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-2xl flex-1 group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <Badge variant="outline" className="ml-2 text-xs">
                      {project.readTime}
                    </Badge>
                  </div>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="space-y-4 mb-6 flex-1">
                    <div>
                      <h4 className="font-semibold text-destructive mb-1">Challenge</h4>
                      <p className="text-sm text-foreground">{project.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-secondary mb-1">Action</h4>
                      <p className="text-sm text-foreground">{project.action}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-accent mb-1">Impact</h4>
                      <p className="text-sm text-foreground">{project.impact}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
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

export default Projects;
