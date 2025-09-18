import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Menu from '@/components/Menu';
import Contact from '@/components/Contact';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="bg-ocean text-primary-foreground relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 100 100">
            <defs>
              <pattern id="wave" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M0,10 Q5,0 10,10 T20,10" stroke="currentColor" strokeWidth="0.5" fill="none"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#wave)"/>
          </svg>
        </div>
        
        <div className="container mx-auto px-4 py-12 relative z-10">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Logo & Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/lovable-uploads/662cde71-14fa-4311-8561-390489d050e8.png" 
                  alt="Marin Meze Logo" 
                  className="h-20 w-20 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-playfair text-2xl font-bold">Marin Meze</h3>
                  <p className="text-sm opacity-80">meze & graze</p>
                </div>
              </div>
              <p className="font-inter text-sm opacity-90 leading-relaxed max-w-md">
                Denizin bereketiyle dolu lezzetleri sofralarınıza taşıyoruz. 
                Geleneksel Türk mutfağının sıcaklığını modern dokunuşlarla harmanlıyoruz.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-playfair text-lg font-semibold mb-4">Hızlı Erişim</h4>
              <nav className="flex flex-col space-y-2">
                <button 
                  onClick={() => document.getElementById('anasayfa')?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-inter text-sm opacity-80 hover:opacity-100 text-left transition-opacity"
                >
                  Ana Sayfa
                </button>
                <button 
                  onClick={() => document.getElementById('hakkimizda')?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-inter text-sm opacity-80 hover:opacity-100 text-left transition-opacity"
                >
                  Hakkımızda
                </button>
                <button 
                  onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-inter text-sm opacity-80 hover:opacity-100 text-left transition-opacity"
                >
                  Menü
                </button>
                <button 
                  onClick={() => document.getElementById('iletisim')?.scrollIntoView({ behavior: 'smooth' })}
                  className="font-inter text-sm opacity-80 hover:opacity-100 text-left transition-opacity"
                >
                  İletişim
                </button>
              </nav>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-playfair text-lg font-semibold mb-4">İletişim</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <WhatsAppIcon size={16} />
                  <a 
                    href="https://wa.me/905330230709" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-inter text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    +90 533 023 07 09
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <a 
                    href="https://instagram.com/marinmeze" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-inter text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    @marinmeze
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <span className="font-inter text-sm opacity-80">
                    📍 Aydın / Efeler
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="font-inter text-sm opacity-70 mb-4 md:mb-0">
              © 2024 Marin Meze. Tüm hakları saklıdır.
            </p>
            <p className="font-inter text-sm opacity-60 italic">
              "Denizin lezzetini sofralarınıza taşıyoruz"
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
