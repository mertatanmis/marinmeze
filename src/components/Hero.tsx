import { Button } from '@/components/ui/button';
import { Instagram } from 'lucide-react';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

const Hero = () => {
  return (
    <section id="anasayfa" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-28">
      {/* Background Food Image */}
      <div className="absolute inset-0">
        <img
          src="/Google_AI_Studio_2025-09-10T23_04_40.306Z.png"
          alt="Marin Meze - Taze deniz ürünleri ve geleneksel Türk mezeleri, Aydın'da lezzet durağı"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70"></div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 z-10">
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-navy rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border-2 border-sea rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border-2 border-gold rotate-45"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-20">
        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
          {/* Logo - Main Focal Point */}
          <div className="mb-12 animate-in fade-in duration-1000">
            <img 
              src="/lovable-uploads/662cde71-14fa-4311-8561-390489d050e8.png" 
              alt="Marin Meze Logo" 
              className="h-64 w-64 md:h-80 md:w-80 rounded-full object-cover mx-auto drop-shadow-2xl border-4 border-white/20"
            />
          </div>

          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg animate-in fade-in duration-1000">
            Marin Meze
          </h1>
          <p className="font-inter text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed animate-in slide-in-from-bottom-4 duration-1000 delay-400 drop-shadow-md">
            Denizin tadını sofralarınıza taşıyoruz. Taze ve lezzetli meze çeşitlerimiz ile
            benzersiz bir deneyim yaşayın.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in slide-in-from-bottom-4 duration-1000 delay-500">
            <Button 
              size="lg"
              className="bg-ocean text-primary-foreground hover:bg-navy-deep shadow-elegant hover:shadow-glow transition-all duration-500 transform hover:scale-105 font-inter font-semibold px-8 py-4"
              onClick={() => window.open('https://wa.me/905330230709', '_blank')}
            >
              <WhatsAppIcon className="mr-2" size={20} />
              WhatsApp'tan Sipariş Ver
            </Button>
            
            <Button 
              variant="outline"
              size="lg"
              className="border-2 border-navy text-navy hover:bg-navy hover:text-primary-foreground shadow-card hover:shadow-elegant transition-all duration-500 transform hover:scale-105 font-inter font-semibold px-8 py-4"
              onClick={() => window.open('https://instagram.com/marinmeze', '_blank')}
            >
              <Instagram className="mr-2 h-5 w-5" />
              Instagram'ı Takip Et
            </Button>
          </div>

          {/* Contact Info */}
          <div className="mt-12 animate-in fade-in duration-1000 delay-700">
            <p className="text-white/80 font-inter drop-shadow-md">
              Sipariş Hattı: 
              <a href="tel:+905330230709" className="text-white font-semibold hover:text-white/90 ml-2 transition-smooth">
                +90 533 023 07 09
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-navy rounded-full flex justify-center">
          <div className="w-1 h-3 bg-navy rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;