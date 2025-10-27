import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center gap-4">
          <p className="text-center flex items-center gap-2">
            Built with <Heart className="h-4 w-4 text-warm fill-warm" /> by Manasvi Vongur
          </p>
          <p className="text-sm text-primary-foreground/70">
            © {currentYear} Manasvi Vongur. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
