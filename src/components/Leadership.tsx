import { Users, Heart } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Leadership = () => {
  const roles = [
    {
      title: 'Chairman, Computer Society',
      organization: 'IEEE',
      period: 'Sep 2023 - Present',
      location: 'Hyderabad',
      type: 'Leadership',
      achievements: [
        'Lead technical innovation and professional development initiatives',
        'Orchestrated multiple technical events, workshops, and awareness campaigns',
        'Enhanced student engagement in technology and professional skills development',
      ],
    },
    {
      title: 'Secretary',
      organization: 'IEEE',
      period: 'Jul 2023 - Present',
      location: 'Hyderabad',
      type: 'Leadership',
      achievements: [
        'Managed critical branch communications and comprehensive documentation',
        'Organized and participated in SYW GRSS 2024 event as key team member',
        'Coordinated branch initiatives and technical development events',
      ],
    },
    {
      title: 'Literature Club Head',
      organization: 'KL University',
      period: '2023 - Present',
      location: 'Hyderabad',
      type: 'Leadership',
      achievements: [
        'Led literary and cultural initiatives on campus',
        'Organized creative writing workshops and reading sessions',
        'Fostered creative expression and literary appreciation among students',
      ],
    },
    {
      title: 'Volunteer Tutor',
      organization: 'Independent',
      period: 'Aug 2024 - Jan 2025',
      location: 'Hyderabad',
      type: 'Volunteering',
      achievements: [
        'Provided personalized tutoring in Mathematics, Physics, Chemistry, and Java programming',
        'Helped high school and undergraduate students improve conceptual understanding',
        'Enhanced academic performance through tailored teaching approaches',
      ],
    },
  ];

  return (
    <section id="leadership" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Users className="h-10 w-10 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              Leadership & Volunteering
            </h2>
          </div>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Community engagement and giving back
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {roles.map((role, index) => (
              <Card
                key={index}
                className="group hover:shadow-hover transition-all duration-300 hover:-translate-y-1 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1 group-hover:text-primary transition-colors">
                        {role.title}
                      </CardTitle>
                      <CardDescription>{role.organization}</CardDescription>
                    </div>
                    <Badge
                      variant={role.type === 'Leadership' ? 'default' : 'secondary'}
                      className="ml-2"
                    >
                      {role.type === 'Leadership' ? (
                        <Users className="h-3 w-3 mr-1" />
                      ) : (
                        <Heart className="h-3 w-3 mr-1" />
                      )}
                      {role.type}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {role.period} • {role.location}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {role.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start text-sm">
                        <span className="text-primary mr-2">•</span>
                        <span className="text-foreground">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
