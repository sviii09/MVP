import { Briefcase, Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Experience = () => {
  const experiences = [
    {
      role: 'Research Intern',
      organization: 'IHub, IIIT-H',
      location: 'Hyderabad, India',
      period: 'Jun 2025 - Present',
      type: 'Current',
      description: 'Computer Vision Research',
      achievements: [
        'Conducting advanced research on YOLO model optimization and architecture improvements',
        'Tweaking and fine-tuning YOLOv8 models for enhanced object detection performance',
        'Developing comprehensive thesis on YOLOv11 architecture and implementation strategies',
        'Contributing to cutting-edge computer vision research in real-time object detection',
      ],
      tags: ['Computer Vision', 'YOLO', 'Deep Learning', 'Research'],
    },
    {
      role: 'Student Ambassador',
      organization: 'IEEExtreme',
      location: 'Hyderabad, India',
      period: 'Jun 2025 - Present',
      type: 'Current',
      description: 'Global Coding Competition Promotion',
      achievements: [
        'Promoted global coding competition awareness across campus',
        'Facilitated student registrations and coordinated outreach strategies',
        'Encouraged participation through engagement and awareness campaigns',
      ],
      tags: ['Leadership', 'Community', 'IEEE'],
    },
    {
      role: 'Student Intern',
      organization: 'Microsoft',
      location: 'Remote',
      period: 'Apr 2025 - May 2025',
      type: 'Completed',
      description: 'AI Foundations Training',
      achievements: [
        'Completed 4-week intensive internship on Foundations of AI',
        'Gained hands-on experience in core AI concepts and tools',
        'Applied AI fundamentals to real-world problem-solving scenarios',
      ],
      tags: ['AI', 'Microsoft', 'Training'],
    },
    {
      role: 'Student Intern',
      organization: 'IBM',
      location: 'Remote',
      period: 'Jan 2025 - Feb 2025',
      type: 'Completed',
      description: 'Cybersecurity Training',
      achievements: [
        'Participated in comprehensive cybersecurity training program',
        'Developed practical expertise through IBM\'s professional platform',
      ],
      tags: ['Cybersecurity', 'IBM', 'Security'],
    },
    {
      role: 'FMML Student',
      organization: 'IHub, IIIT-H',
      location: 'Hyderabad, India',
      period: 'Sep 2024 - Mar 2025',
      type: 'Completed',
      description: 'Machine Learning Training',
      achievements: [
        'Attended comprehensive ML training with weekly in-person sessions',
        'Gained hands-on experience in NLP and data preprocessing methodologies',
        'Developed practical expertise in advanced machine learning techniques',
      ],
      tags: ['Machine Learning', 'NLP', 'Data Science'],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-primary">
            Experience
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Research, internships, and professional development
          </p>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <Card
                key={index}
                className="group hover:shadow-hover transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="h-5 w-5 text-primary" />
                        <CardTitle className="text-2xl">{exp.role}</CardTitle>
                      </div>
                      <CardDescription className="text-lg">
                        {exp.organization} • {exp.location}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm font-medium">{exp.period}</span>
                      {exp.type === 'Current' && (
                        <Badge variant="default" className="ml-2 bg-accent text-accent-foreground">
                          Current
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold text-secondary mb-3">{exp.description}</p>
                  <ul className="space-y-2 mb-4">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        <span className="text-foreground">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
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

export default Experience;
