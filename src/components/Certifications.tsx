import { Award, Filter } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

const Certifications = () => {
  const certifications = [
    { name: 'Fortinet Network Security', provider: 'Fortinet', category: 'Security' },
    { name: 'GitHub Foundations', provider: 'GitHub', category: 'Development' },
    { name: 'MongoDB Associate Developer', provider: 'MongoDB', category: 'Database' },
    { name: 'AWS Cloud Foundations', provider: 'AWS', category: 'Cloud' },
    { name: 'Automation Anywhere Advanced', provider: 'Automation Anywhere', category: 'Automation' },
    { name: 'Full Stack Python Java', provider: 'Udemy', category: 'Development' },
    { name: 'SQL Fundamentals', provider: 'Great Learning', category: 'Database' },
    { name: 'Prompt Engineering', provider: 'Coursera', category: 'AI' },
  ];

  const categories = ['All', 'Security', 'Development', 'Database', 'Cloud', 'Automation', 'AI'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCerts =
    selectedCategory === 'All'
      ? certifications
      : certifications.filter((cert) => cert.category === selectedCategory);

  return (
    <section id="certifications" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Award className="h-10 w-10 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-primary">Certifications</h2>
          </div>
          <p className="text-center text-muted-foreground mb-8 text-lg">
            Professional certifications and continuous learning
          </p>

          {/* Filter */}
          <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
            <Filter className="h-4 w-4 text-muted-foreground" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Certifications Grid */}
          <div className="flex flex-wrap gap-3 justify-center animate-fade-in">
            {filteredCerts.map((cert, index) => (
              <div
                key={index}
                className="group animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Badge
                  variant="outline"
                  className="px-4 py-2 text-sm hover:bg-primary-light hover:border-primary transition-all cursor-pointer"
                >
                  <Award className="h-3 w-3 mr-2 text-accent" />
                  <span className="font-medium">{cert.name}</span>
                  <span className="mx-2 text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{cert.provider}</span>
                </Badge>
              </div>
            ))}
          </div>

          {filteredCerts.length === 0 && (
            <p className="text-center text-muted-foreground mt-8">
              No certifications found in this category.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
