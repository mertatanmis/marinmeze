import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import { Instagram, Phone, MapPin, Star } from 'lucide-react';

const Contact = () => {
  return (
    <section id="iletisim" className="py-12 bg-background relative">

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mb-6">
            İletişim
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto">
            Lezzetli mezelerimizi sipariş etmek veya sorularınız için bizimle iletişime geçin. 
            Size en iyi hizmeti sunmak için buradayız.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-4 mb-8">
          {/* WhatsApp Card */}
          <Card className="shadow-card border bg-card h-full flex flex-col">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-center gap-3">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500 text-white rounded-full">
                  <WhatsAppIcon size={24} />
                </div>
                <CardTitle className="font-playfair text-xl text-navy">WhatsApp</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col items-center text-center gap-3">
              <p className="font-inter text-muted-foreground text-sm">
                Hızlı sipariş ve anında iletişim için WhatsApp'ı kullanın
              </p>
              <div className="space-y-2">
                <p className="font-inter font-semibold text-navy text-lg">
                  +90 533 023 07 09
                </p>
              </div>
              <Button 
                className="mt-auto w-full bg-green-500 hover:bg-green-600 text-white shadow-card font-inter font-semibold"
                onClick={() => window.open('https://wa.me/905330230709?text=Merhaba, Marin Meze hakkında bilgi almak istiyorum.', '_blank')}
              >
                <WhatsAppIcon className="mr-2" size={20} />
                WhatsApp'tan Yaz
              </Button>
            </CardContent>
          </Card>

          {/* Instagram Card */}
          <Card className="shadow-card border bg-card h-full flex flex-col">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-center gap-3">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full">
                  <Instagram className="h-6 w-6" />
                </div>
                <CardTitle className="font-playfair text-xl text-navy">Instagram</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col items-center text-center gap-3">
              <p className="font-inter text-muted-foreground text-sm">
                Lezzetli fotoğraflarımızı görün ve güncel duyurularımızı takip edin
              </p>
              <div className="space-y-2">
                <p className="font-inter font-semibold text-navy text-lg">
                  @marinmeze
                </p>
              </div>
              <Button 
                className="mt-auto w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-card font-inter font-semibold"
                onClick={() => window.open('https://instagram.com/marinmeze', '_blank')}
              >
                <Instagram className="mr-2 h-4 w-4" />
                Takip Et
              </Button>
            </CardContent>
          </Card>

          {/* Phone Card */}
          <Card className="shadow-card border bg-card md:col-span-2 lg:col-span-1 h-full flex flex-col">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-center gap-3">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-ocean text-primary-foreground rounded-full">
                  <Phone className="h-6 w-6" />
                </div>
                <CardTitle className="font-playfair text-xl text-navy">Telefon</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col items-center text-center gap-3">
              <p className="font-inter text-muted-foreground text-sm">
                Direkt arama yaparak sipariş verebilir ve bilgi alabilirsiniz
              </p>
              <div className="space-y-2">
                <p className="font-inter font-semibold text-navy text-lg">
                  +90 533 023 07 09
                </p>
              </div>
              <Button 
                className="mt-auto w-full bg-ocean text-primary-foreground hover:bg-navy-deep shadow-card font-inter font-semibold"
                onClick={() => window.open('tel:+905330230709', '_self')}
              >
                <Phone className="mr-2 h-4 w-4" />
                Hemen Ara
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Service Information */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Card className="text-center shadow-card bg-card">
            <CardContent className="p-4">
              <MapPin className="h-8 w-8 text-navy mx-auto mb-3" />
              <h3 className="font-playfair text-lg font-bold text-navy mb-1">📍 Lokasyon</h3>
              <p className="font-inter text-muted-foreground text-base font-semibold">
                Aydın / Efeler
              </p>
              <p className="font-inter text-xs text-muted-foreground mt-1">
                Tüm şehir genelinde teslimat
              </p>
            </CardContent>
          </Card>

          <Card className="text-center shadow-card bg-card">
            <CardContent className="p-4">
              <Star className="h-8 w-8 text-navy mx-auto mb-3" />
              <h3 className="font-playfair text-lg font-bold text-navy mb-1">Kalite Garantisi</h3>
              <p className="font-inter text-muted-foreground text-sm">%100 müşteri memnuniyeti • Taze ve kaliteli ürünler</p>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="bg-ocean text-primary-foreground rounded-2xl p-6 md:p-8 text-center shadow-card">
          <h3 className="font-playfair text-2xl font-bold mb-4">
            Hemen Sipariş Verin
          </h3>
          <p className="font-inter text-base mb-6 opacity-90 max-w-2xl mx-auto">
            Lezzetli mezelerimizi denemek için bugün sipariş verin. 
            WhatsApp'tan kolayca iletişime geçin ve siparişinizi tamamlayın.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button 
              className="bg-white text-navy hover:bg-cream shadow-card font-inter font-semibold px-6"
              onClick={() => window.open('https://wa.me/905330230709?text=Merhaba, sipariş vermek istiyorum.', '_blank')}
            >
              <WhatsAppIcon className="mr-2" size={18} />
              Sipariş Ver
            </Button>
            <Button 
              className="bg-white text-navy hover:bg-cream shadow-card font-inter font-semibold px-6"
              onClick={() => window.open('tel:+905330230709', '_self')}
            >
              <Phone className="mr-2 h-4 w-4" />
              Telefon Et
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;