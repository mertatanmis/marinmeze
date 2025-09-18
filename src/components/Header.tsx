import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-md border-b border-border shadow-card">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-28">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src="/lovable-uploads/662cde71-14fa-4311-8561-390489d050e8.png" 
              alt="Marin Meze Logo" 
              className="h-24 w-24 rounded-full object-cover"
            />
            <div>
              <h1 className="font-playfair text-3xl font-bold text-navy">Marin Meze</h1>
              <p className="text-base text-muted-foreground">meze & graze</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('anasayfa')}
              className="text-foreground hover:text-navy transition-smooth font-inter font-medium"
            >
              Ana Sayfa
            </button>
            <button 
              onClick={() => scrollToSection('hakkimizda')}
              className="text-foreground hover:text-navy transition-smooth font-inter font-medium"
            >
              Hakkımızda
            </button>
            <button 
              onClick={() => scrollToSection('menu')}
              className="text-foreground hover:text-navy transition-smooth font-inter font-medium"
            >
              Menü
            </button>
            <button 
              onClick={() => scrollToSection('iletisim')}
              className="text-foreground hover:text-navy transition-smooth font-inter font-medium"
            >
              İletişim
            </button>
            <Button 
              className="bg-ocean text-primary-foreground hover:bg-navy-light shadow-elegant transition-smooth"
              onClick={() => window.open('https://wa.me/905330230709', '_blank')}
            >
              <WhatsAppIcon className="mr-2" size={16} />
              Sipariş Ver
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg bg-secondary hover:bg-accent transition-smooth"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border bg-background/95 backdrop-blur-md">
            <nav className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('anasayfa')}
                className="text-left px-4 py-2 text-foreground hover:text-navy hover:bg-secondary rounded-lg transition-smooth font-inter font-medium"
              >
                Ana Sayfa
              </button>
              <button 
                onClick={() => scrollToSection('hakkimizda')}
                className="text-left px-4 py-2 text-foreground hover:text-navy hover:bg-secondary rounded-lg transition-smooth font-inter font-medium"
              >
                Hakkımızda
              </button>
              <button 
                onClick={() => scrollToSection('menu')}
                className="text-left px-4 py-2 text-foreground hover:text-navy hover:bg-secondary rounded-lg transition-smooth font-inter font-medium"
              >
                Menü
              </button>
              <button 
                onClick={() => scrollToSection('iletisim')}
                className="text-left px-4 py-2 text-foreground hover:text-navy hover:bg-secondary rounded-lg transition-smooth font-inter font-medium"
              >
                İletişim
              </button>
              <Button 
                className="mx-4 bg-ocean text-primary-foreground hover:bg-navy-light shadow-elegant transition-smooth"
                onClick={() => window.open('https://wa.me/905330230709', '_blank')}
              >
                <WhatsAppIcon className="mr-2" size={16} />
                Sipariş Ver
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;