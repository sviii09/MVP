import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'manasvireddy0609@gmail.com',
      href: 'mailto:manasvireddy0609@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 7013331481',
      href: 'tel:+917013331481',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Hyderabad, Telangana, India',
      href: null,
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/sviii09',
      username: '@sviii09',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/manasvi-vongur-530066296/',
      username: 'Manasvi Vongur',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary-foreground">
              Let's Connect
            </h2>
            <p className="text-xl text-primary-foreground/90">
              I'm always open to discussing new projects, opportunities, or collaborations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary-foreground mb-4">Get in Touch</h3>
              {contactInfo.map((contact, index) => (
                <Card
                  key={index}
                  className="bg-card/90 backdrop-blur hover:bg-card transition-all animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-4">
                    {contact.href ? (
                      <a
                        href={contact.href}
                        className="flex items-center gap-3 group"
                      >
                        <contact.icon className="h-5 w-5 text-primary group-hover:text-primary-hover transition-colors" />
                        <div>
                          <p className="text-sm text-muted-foreground">{contact.label}</p>
                          <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {contact.value}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center gap-3">
                        <contact.icon className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm text-muted-foreground">{contact.label}</p>
                          <p className="font-medium text-foreground">{contact.value}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary-foreground mb-4">Connect Online</h3>
              {socialLinks.map((social, index) => (
                <Card
                  key={index}
                  className="bg-card/90 backdrop-blur hover:bg-card transition-all animate-fade-in"
                  style={{ animationDelay: `${(index + 3) * 0.1}s` }}
                >
                  <CardContent className="p-4">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 group"
                    >
                      <social.icon className="h-5 w-5 text-primary group-hover:text-primary-hover transition-colors" />
                      <div>
                        <p className="text-sm text-muted-foreground">{social.label}</p>
                        <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {social.username}
                        </p>
                      </div>
                    </a>
                  </CardContent>
                </Card>
              ))}

              {/* CTA Button */}
              <Button
                size="lg"
                className="w-full mt-6 bg-card text-primary hover:bg-card/90 shadow-lg"
                onClick={() => window.location.href = 'mailto:manasvireddy0609@gmail.com'}
              >
                <Send className="mr-2 h-5 w-5" />
                Send me an Email
              </Button>
            </div>
          </div>

          {/* Additional Message */}
          <Card className="bg-card/90 backdrop-blur animate-fade-in">
            <CardContent className="p-6 text-center">
              <p className="text-foreground text-lg">
                Whether you have a question, want to discuss a project, or just want to say hi,
                I'll do my best to get back to you as soon as possible!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
