import { Card, CardContent } from '@/components/ui/card';
import { Anchor, Heart, Utensils, Star } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Anchor className="h-8 w-8" />,
      title: "Denizin Lezzeti",
      description: "Taze deniz ürünlerini geleneksel tariflerle buluşturarak eşsiz tatlar yaratıyoruz."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Özenle Seçilmiş",
      description: "Her malzeme özenle seçilir, her tabak sevgiyle hazırlanır ve taze olarak servis edilir."
    },
    {
      icon: <Utensils className="h-8 w-8" />,
      title: "Ev Yapımı",
      description: "Geleneksel yöntemlerle ev yapımı lezzetler. Hiçbir kimyasal katkı maddesi kullanmayız."
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Kalite Garantisi",
      description: "Müşteri memnuniyeti önceliğimiz. Her siparişte aynı kalite ve lezzet garantisi."
    }
  ];

  return (
    <section id="hakkimizda" className="py-20 bg-wave relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-16 left-16 w-24 h-24 border-2 border-navy rotate-45"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 border border-sea rounded-full"></div>
        <div className="absolute top-1/3 right-1/4 w-20 h-20 border border-gold rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mb-6">
            Hakkımızda
          </h2>
          <div className="max-w-3xl mx-auto">
            <p className="font-inter text-lg text-muted-foreground mb-6 leading-relaxed">
              <span className="font-semibold text-navy">Marin Meze</span>, denizin bereketiyle dolu lezzetleri sofralarınıza taşıma tutkusuyla kuruldu. 
              Türk mutfağının zengin meze kültürünü, taze deniz ürünleriyle harmanlayarak size eşsiz bir deneyim sunuyoruz.
            </p>
            <p className="font-inter text-lg text-muted-foreground leading-relaxed">
              Her tabağımız, denizin sonsuzluğunu ve Türk mutfağının sıcaklığını bir araya getiren özel bir hikaye anlatır. 
              Geleneksel tarifleri modern dokunuşlarla harmanlayarak, her lokmada denizin tadını hissetmenizi sağlıyoruz.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center shadow-card hover:shadow-elegant transition-all duration-500 transform hover:-translate-y-2 border-2 hover:border-navy/20 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-ocean text-primary-foreground rounded-full mb-6 shadow-glow">
                  {feature.icon}
                </div>
                <h3 className="font-playfair text-xl font-bold text-navy mb-4">
                  {feature.title}
                </h3>
                <p className="font-inter text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-navy/5 border border-navy/20 rounded-3xl p-8 md:p-12 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="font-playfair text-3xl font-bold text-navy mb-6">
              Bizim Hikayemiz
            </h3>
            <p className="font-inter text-lg text-muted-foreground mb-6 leading-relaxed">
              Denizci bir aileden gelen geleneksel tarifler ve deniz ürünlerine olan tutkumuz, 
              Marin Meze'nin temellerini oluşturdu. Büyüklerimizden öğrendiğimiz sırları, 
              modern mutfak teknikleriyle harmanlayarak her tabakta bir deneyim yaratıyoruz.
            </p>
            <p className="font-inter text-lg text-mated-foreground leading-relaxed">
              Amacımız sadece lezzetli yemek sunmak değil, her müşterimize denizin huzurunu ve 
              Türk misafirperverliğinin sıcaklığını hissettirmektir. Marin Meze ailesi olarak, 
              sizleri soframıza davet ediyoruz.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;