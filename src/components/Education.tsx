import { GraduationCap, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Education = () => {
  const education = [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'KL University',
      location: 'Hyderabad, India',
      period: 'July 2023 - Present',
      gpa: '9.54 CGPA',
      description: 'Pursuing B.Tech with exceptional academic performance, consistently ranking among top performers while actively engaged in research and leadership activities',
    },
    {
      degree: 'General Education Diploma (GED)',
      institution: 'Narayana Junior College',
      location: 'Hyderabad, India',
      period: 'May 2021 - March 2023',
      gpa: '9.4 GPA',
      description: 'Built strong programming foundation with early exposure to Java, C, and problem-solving fundamentals',
    },
    {
      degree: 'High School',
      institution: "St. Joseph's School",
      location: 'India',
      period: '2011 - 2021',
      gpa: '9.3 GPA',
      description: 'Developed fundamental academic skills and early interest in computer science',
    },
  ];

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <GraduationCap className="h-10 w-10 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Education</h2>
          </div>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Academic journey and achievements
          </p>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="group hover:shadow-hover transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2 group-hover:text-primary transition-colors">
                        {edu.degree}
                      </CardTitle>
                      <CardDescription className="text-lg">
                        {edu.institution} • {edu.location}
                      </CardDescription>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-2">
                      <span className="text-sm text-muted-foreground font-medium">
                        {edu.period}
                      </span>
                      <div className="flex items-center gap-2 bg-accent/10 px-3 py-1 rounded-full">
                        <Award className="h-4 w-4 text-accent" />
                        <span className="font-bold text-accent">{edu.gpa}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground">{edu.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
