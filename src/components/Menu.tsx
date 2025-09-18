import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import mezeSeafood from '@/assets/meze-seafood.jpg';
import mezeTraditional from '@/assets/meze-traditional.jpg';
import mezePlatter from '@/assets/meze-platter.jpg';

const Menu = () => {
  // Comprehensive list of seasonal mezeler for the dialog
  const seasonalMezeler = [
    "Zeytinyağlı Yaprak Sarma",
    "Vişneli Yaprak Sarma",
    "Zeytinyağlı Biber Dolması",
    "Şakşuka",
    "Kuru Patlıcan Dolması",
    "Atom",
    "Hardallı Patates Salatası",
    "Mercimek Köftesi",
    "Pancar Turşusu",
    "Ege Otları Kavurması",
    "Patlıcan Turşusu (gelin)",
    "Barbunya Pilaki",
    "Maş Fasülyesi Salatası",
    "Börülce Salatası",
    "Havuç Tarator",
    "Köz Patlıcan Salatası",
    "Fesleğenli Girit Ezme",
    "Deniz Börülcesi",
    "Kaya Koruğu",
    "Köz Kapya Biber Sarması",
    "Izgara Şeftalili Salata",
    "Yeşil Elmalı - Yoğurtlu Semizotu",
    "Girit Usulü Kabak Sıyırma",
    "Rum Fava",
    "Portakallı Kereviz",
    "Kızartma",
    "Zeytinyağlı Ispanak Kökü",
    "Mantar Kavurması (acılı - acısız)",
    "Susam eşliğinde tereyağlı İstiridye Mantar",
    "Zeytinyağlı Brüksel Lahanası",
    "Zeytin Salatası",
    "Peynirli Kuru Domates Salatası",
    "Kısır / Pancar Kısır"
  ];

  // Comprehensive list of seafood items for the dialog
  const seafoodItems = [
    "Hardal Soslu Levrek Marin",
    "Hamsi Marin",
    "Somon Füme Sarma (Yalancı Sushi)",
    "Yufka Çanağında Ton Balıklı Ezme",
    "Avokadolu Izgara Karides Salatası",
    "Somon Fümeli Kanepe Çeşitleri",
    "Karides Kokteyl",
    "Çipura Salatası",
    "Ahtapot Salatası",
    "Midye Dolma",
    "Lüfer Marin",
    "Palamut Füme",
    "Kalamar Tava",
    "Istakoz Salatası",
    "Somon Steak",
    "Mürekkep Balığı Dolma",
    "Karides Güveç",
    "Ton Balığı Steak",
    "Levrek Buğulama",
    "Uskumru Marin",
    "Kılıç Balığı Izgara",
    "Yengeç Salatası",
    "Deniz Mahsülleri Kokteyl",
    "Füme Somon Platter"
  ];

  // Comprehensive list of special platters for the dialog
  const specialPlatters = [
    "Marin Meze Tabağı",
    "Denizci Tabağı",
    "Vegan Meze Tabağı",
    "Kahvaltı Tabağı",
    "Şarap Tabağı",
    "Çift Kişilik Meze Platter",
    "Aile Boyu Meze Tabağı",
    "Romantik Akşam Yemeği",
    "İş Toplantısı Platter",
    "Düğün Paketi",
    "Doğum Günü Özel",
    "Yılbaşı Özel Platter",
    "Ramazan İftar Tabağı",
    "Sahur Tabağı",
    "Piknik Paketi",
    "Kamp Yemeği",
    "Deniz Ürünleri Büyük Platter",
    "Vejetaryen Büyük Tabağı",
    "Kahvaltı Büyük Boy",
    "Kış Sofrası",
    "Yaz Sofrası",
    "Mediterranean Platter",
    "Türk Mutfağı Klasikleri",
    "Chef'in Özel Seçimi",
    "Mevsim Özel Tabağı"
  ];

  // Soslar & Turşular (dialog full list)
  const saucesAndPickles = [
    "Menemenlik",
    "Acılı Menemenlik",
    "Biber Sos",
    "Kahvaltılık Sos",
  ];

  // Centralized ingredients map for all items shown in dialogs
  const ingredientsByItemName: Record<string, string> = {
    // 🌿 Mevsim Mezeleri
    "Zeytinyağlı Yaprak Sarma": "Asma yaprağı, pirinç, soğan, zeytinyağı, nane, dereotu, kuşüzümü, çam fıstığı, limon, baharat",
    "Vişneli Yaprak Sarma": "Asma yaprağı, pirinç, soğan, zeytinyağı, vişne, nane, dereotu, baharat",
    "Zeytinyağlı Biber Dolması": "Dolmalık biber, pirinç, soğan, domates, zeytinyağı, nane, maydanoz, baharat",
    "Şakşuka": "Kızartılmış patlıcan, kabak, biber, patates, domates sos, sarımsak, zeytinyağı",
    "Kuru Patlıcan Dolması": "Kuru patlıcan, pirinç/bulgur, soğan, salça, zeytinyağı, nane, sumak, baharat",
    "Atom": "Yoğurt, kızdırılmış tereyağı/zeytinyağı, pul biber, sarımsak (opsiyonel)",
    "Hardallı Patates Salatası": "Patates, taneli hardal, zeytinyağı, limon/sirke, taze soğan, dereotu, tuz, biber",
    "Mercimek Köftesi": "Kırmızı mercimek, ince bulgur, soğan, salça, zeytinyağı, kimyon, yeşillik, limon",
    "Pancar Turşusu": "Pancar, su, sirke, tuz, sarımsak (opsiyonel)",
    "Ege Otları Kavurması": "Ebegümeci/şevketibostan/radika vb., zeytinyağı, sarımsak, limon, tuz",
    "Patlıcan Turşusu (gelin)": "Patlıcan, biber, sarımsak, sirke, tuz, su, zeytinyağı",
    "Barbunya Pilaki": "Barbunya, havuç, patates, soğan, domates, zeytinyağı, sarımsak, limon",
    "Maş Fasülyesi Salatası": "Maş fasulyesi, soğan, domates, salatalık, zeytinyağı, limon, nar ekşisi",
    "Börülce Salatası": "Börülce, soğan, domates, zeytinyağı, limon, maydanoz",
    "Havuç Tarator": "Havuç, yoğurt, sarımsak, ceviz (opsiyonel), zeytinyağı",
    "Köz Patlıcan Salatası": "Köz patlıcan, kapya biber, sarımsak, zeytinyağı, limon",
    "Fesleğenli Girit Ezme": "Beyaz peynir, ceviz, zeytinyağı, fesleğen, sarımsak",
    "Deniz Börülcesi": "Deniz börülcesi, zeytinyağı, sarımsak, limon",
    "Kaya Koruğu": "Kaya koruğu, zeytinyağı, limon, sarımsak",
    "Köz Kapya Biber Sarması": "Köz kapya biber, peynir/labne, ceviz, maydanoz",
    "Izgara Şeftalili Salata": "Izgara şeftali, roka/yeşillik, peynir (lor/beyaz), zeytinyağı, bal, ceviz",
    "Yeşil Elmalı - Yoğurtlu Semizotu": "Semizotu, yoğurt, yeşil elma, sarımsak, zeytinyağı, ceviz (opsiyonel)",
    "Girit Usulü Kabak Sıyırma": "Kabak, yoğurt/süzme, sarımsak, zeytinyağı, dereotu",
    "Rum Fava": "Sarı bezelye (fava), soğan, zeytinyağı, limon",
    "Portakallı Kereviz": "Kereviz, portakal suyu, havuç, patates, zeytinyağı",
    "Kızartma": "Patlıcan, kabak, biber, patates, domates sos, sarımsak",
    "Zeytinyağlı Ispanak Kökü": "Ispanak kökü, havuç, patates, soğan, zeytinyağı",
    "Mantar Kavurması (acılı - acısız)": "Mantar, zeytinyağı/tereyağı, sarımsak, biber (acılı için), tuz, karabiber",
    "Susam eşliğinde tereyağlı İstiridye Mantar": "İstiridye mantar, tereyağı, susam, sarımsak, tuz",
    "Zeytinyağlı Brüksel Lahanası": "Brüksel lahanası, havuç, soğan, zeytinyağı, limon",
    "Zeytin Salatası": "Zeytin, domates, soğan, yeşillik, zeytinyağı, limon, kekik",
    "Peynirli Kuru Domates Salatası": "Kuru domates, beyaz peynir, zeytinyağı, fesleğen, ceviz (opsiyonel)",
    "Kısır / Pancar Kısır": "İnce bulgur, domates salçası, nar ekşisi, zeytinyağı, maydanoz; pancarlı versiyonda rendelenmiş pancar",

    // 🐟 Denizden
    "Hardal Soslu Levrek Marin": "Levrek fileto, hardal, limon suyu, zeytinyağı, kapari (opsiyonel), dereotu",
    "Hamsi Marin": "Hamsi, limon/sirke, zeytinyağı, sarımsak, maydanoz",
    "Somon Füme Sarma (Yalancı Sushi)": "Füme somon, pirinç/lavaş, krem peynir/labne, avokado (opsiyonel)",
    "Yufka Çanağında Ton Balıklı Ezme": "Ton balığı, yoğurt/mayo, mısır (opsiyonel), dereotu, yufka",
    "Avokadolu Izgara Karides Salatası": "Karides, avokado, yeşillik, zeytinyağı, limon, cherry domates",
    "Somon Fümeli Kanepe Çeşitleri": "Füme somon, ekmek kraker, krem peynir, dereotu, limon kabuğu",
    "Karides Kokteyl": "Karides, kokteyl sos (ketçap, mayo, worcestershire), limon",
    "Çipura Salatası": "Izgara çipura, yeşillik, zeytinyağı, limon, kapari",
    "Ahtapot Salatası": "Haşlanmış ahtapot, soğan, maydanoz, zeytinyağı, limon",
    "Midye Dolma": "Midye, pirinç, soğan, çam fıstığı, kuşüzümü, baharat",
    "Lüfer Marin": "Lüfer, limon/sirke, zeytinyağı, sarımsak",
    "Palamut Füme": "Füme palamut, zeytinyağı, limon, kırmızı soğan",
    "Kalamar Tava": "Kalamar, un/mısır unu, tuz, kızartma yağı; sos için sarımsaklı yoğurt",
    "Istakoz Salatası": "Istakoz eti, marul, avokado, zeytinyağı, limon",
    "Somon Steak": "Somon, zeytinyağı, limon, tuz, karabiber",
    "Mürekkep Balığı Dolma": "Mürekkep balığı, pirinç iç harcı, soğan, baharat",
    "Karides Güveç": "Karides, tereyağı, domates, biber, sarımsak, kaşar (üst)",
    "Ton Balığı Steak": "Ton balığı, zeytinyağı, limon, tuz, karabiber",
    "Levrek Buğulama": "Levrek, soğan, domates, limon, zeytinyağı",
    "Uskumru Marin": "Uskumru, sirke/limon, zeytinyağı, soğan",
    "Kılıç Balığı Izgara": "Kılıç balığı, zeytinyağı, kekik, limon",
    "Yengeç Salatası": "Yengeç eti (surimi), mısır, yoğurt/mayo, limon, dereotu",
    "Deniz Mahsülleri Kokteyl": "Karışık deniz ürünleri, kokteyl sos, limon",
    "Füme Somon Platter": "Füme somon dilimleri, krem peynir, kapari, limon",

    // 🍽️ Özel Tabaklar
    "Marin Meze Tabağı": "Seçme mevsim mezeleri: humus, şakşuka, fava, köz patlıcan, zeytinyağlılar",
    "Denizci Tabağı": "Karides, ahtapot, midye, füme somon, deniz mahsulleri mezeleri",
    "Vegan Meze Tabağı": "Zeytinyağlılar, salatalar, ezmeler; hayvansal ürün içermez",
    "Kahvaltı Tabağı": "Peynir çeşitleri, zeytin, domates, salatalık, reçel, bal, tereyağı",
    "Şarap Tabağı": "Seçilmiş peynirler, şarküteri (opsiyonel), kuruyemiş, kuru meyve, kraker",
    "Çift Kişilik Meze Platter": "Paylaşımlık 6-8 çeşit meze: zeytinyağlılar, ezmeler, salatalar",
    "Aile Boyu Meze Tabağı": "Paylaşımlık 10-12 çeşit meze, ekmek/kraker eşliğinde",
    "Romantik Akşam Yemeği": "Seçilmiş 6 çeşit meze, deniz ürünleri ve zeytinyağlılar",
    "İş Toplantısı Platter": "Atıştırmalık meze seçkisi, kanepe ve krakerler",
    "Düğün Paketi": "Kalabalık servis için geniş meze seçkisi ve deniz ürünleri",
    "Doğum Günü Özel": "Renkli meze ve kanepe çeşitleri, atıştırmalık tabaklar",
    "Yılbaşı Özel Platter": "Mevsimsel meze, füme ürünler, özel soslar",
    "Ramazan İftar Tabağı": "Zeytinyağlılar, çorbalık eşlikçiler, hafif salatalar",
    "Sahur Tabağı": "Protein odaklı mezeler, yoğurtlu ve zeytinyağlı lezzetler",
    "Piknik Paketi": "Taşınabilir meze kapları, salatalar, sandviçlik eşlikçiler",
    "Kamp Yemeği": "Pratik, dayanıklı meze çeşitleri ve tahıllı salatalar",
    "Deniz Ürünleri Büyük Platter": "Karides, kalamar, ahtapot, marin balıklar, dip soslar",
    "Vejetaryen Büyük Tabağı": "Zeytinyağlı ve sebze ağırlıklı 12+ çeşit meze",
    "Kahvaltı Büyük Boy": "Geniş peynir ve zeytin seçkisi, reçeller, tereyağı ve bal",
    "Kış Sofrası": "Mevsim kök sebzeli zeytinyağlılar, sıcak meze eşlikçileri",
    "Yaz Sofrası": "Serin salatalar, yoğurtlular, zeytinyağlı sebzeler",
    "Mediterranean Platter": "Hummus, baba ganuş, tabule, zeytin, zeytinyağlı sebzeler",
    "Türk Mutfağı Klasikleri": "Humus, şakşuka, fava, köz patlıcan, kısır",
    "Chef'in Özel Seçimi": "Şefin o günkü seçtiği meze ve deniz ürünleri",
    "Mevsim Özel Tabağı": "Mevsimin taze ürünleriyle hazırlanan şef seçkisi",

    // 🫙 Soslar & Turşular
    "Menemenlik": "Domates, biber, soğan, zeytinyağı, tuz, karabiber",
    "Acılı Menemenlik": "Domates, biber, soğan, acı biber, zeytinyağı, pul biber, tuz",
    "Biber Sos": "Kırmızı kapya biber, sarımsak, zeytinyağı, sirke, tuz",
    "Kahvaltılık Sos": "Domates, biber, sarımsak, zeytinyağı, nar ekşisi (opsiyonel), tuz",
  };

  const menuCategories = [
    {
      title: "🐟 Denizden",
      description: "Taze deniz ürünlerinden hazırlanan özel mezelerimiz",
      items: [
        { name: "Hardal Soslu Levrek Marin", description: "Taze levrek, özel hardal sosu", price: "Fiyat için WhatsApp" },
        { name: "Hamsi Marin", description: "Geleneksel hamsi marinasyonu", price: "Fiyat için WhatsApp" },
        { name: "Somon Füme Sarma (Yalancı Sushi)", description: "Füme somon, pirinç sarma", price: "Fiyat için WhatsApp" },
        { name: "Yufka Çanağında Ton Balıklı Ezme", description: "Ton balığı ezmesi, yufka sunumu", price: "Fiyat için WhatsApp" },
        { name: "Avokadolu Izgara Karides Salatası", description: "Izgara karides, avokado, yeşillikler", price: "Fiyat için WhatsApp" },
        { name: "Somon Fümeli Kanepe Çeşitleri", description: "Füme somon, çeşitli kanepe sunumları", price: "Fiyat için WhatsApp" },
      ]
    },
    {
      title: "🌿 Mevsim Mezeleri",
      description: "Geleneksel Türk mutfağından seçme mevsimsel mezeler",
      items: [
        { name: "Zeytinyağlı Yaprak Sarma", description: "Taze yaprak sarma, zeytinyağı", price: "Fiyat için WhatsApp" },
        { name: "Vişneli Yaprak Sarma", description: "Vişne yaprağı, özel sos", price: "Fiyat için WhatsApp" },
        { name: "Zeytinyağlı Biber Dolması", description: "Dolma biber, zeytinyağlı", price: "Fiyat için WhatsApp" },
        { name: "Şakşuka", description: "Geleneksel şakşuka, baharatlı", price: "Fiyat için WhatsApp" },
        { name: "Kuru Patlıcan Dolması", description: "Kuru patlıcan, iç harcın", price: "Fiyat için WhatsApp" },
        { name: "Atom", description: "Geleneksel atom, baharatlı", price: "Fiyat için WhatsApp" },
        { name: "Hardallı Patates Salatası", description: "Patates salatası, hardal sosu", price: "Fiyat için WhatsApp" },
        { name: "Mercimek Köftesi", description: "Mercimek köftesi, baharatlı", price: "Fiyat için WhatsApp" },
      ]
    },
    {
      title: "Özel Tabaklar",
      description: "Ev yapımı özel lezzetlerimiz",
      items: [
        { name: "Marin Meze Tabağı", description: "Karışık meze çeşitleri, özel sunum", price: "Fiyat için WhatsApp" },
        { name: "Denizci Tabağı", description: "Deniz ürünleri mezelerinin karışımı", price: "Fiyat için WhatsApp" },
        { name: "Vegan Meze Tabağı", description: "Sebze ağırlıklı meze çeşitleri", price: "Fiyat için WhatsApp" },
        { name: "Kahvaltı Tabağı", description: "Geleneksel kahvaltı mezeleri", price: "Fiyat için WhatsApp" },
        { name: "Şarap Tabağı", description: "Peynir, kuruyemiş ve kuru meyve eşlikçileri", price: "Fiyat için WhatsApp" },
      ]
    },
    {
      title: "Soslar & Turşular",
      description: "Ev yapımı soslar ve turşular",
      items: [
        { name: "Menemenlik", description: "Domatesli, biberli menemen sosu" },
        { name: "Acılı Menemenlik", description: "Acı biberli menemen sosu" },
        { name: "Biber Sos", description: "Köz kapya biberden özel sos" },
        { name: "Kahvaltılık Sos", description: "Domates ve biberle kahvaltılık sos" },
      ]
    }
  ];

  // Return ingredients/description for a given item if available in the category items
  const getIngredientsFor = (categoryTitle: string, itemName: string): string | undefined => {
    if (ingredientsByItemName[itemName]) return ingredientsByItemName[itemName];
    const category = menuCategories.find((c) => c.title === categoryTitle);
    const item = category?.items.find((i) => i.name === itemName);
    return item?.description;
  };

  return (
    <section id="menu" className="py-20 bg-background relative">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-10 w-40 h-40 border border-navy rounded-full"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 border border-sea rotate-45"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-navy mb-6">
            Menümüz
          </h2>
          <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Denizin bereketiyle hazırladığımız taze ve lezzetli meze çeşitlerimizi keşfedin. 
            Her tabak, özenle seçilmiş malzemeler ve geleneksel tariflerle hazırlanır.
          </p>
          
          {/* Product Images Gallery */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="relative group overflow-hidden rounded-2xl shadow-card hover:shadow-elegant transition-all duration-500 transform hover:-translate-y-2">
              <img
                src={mezeSeafood}
                alt="Marin Meze deniz ürünleri mezeleri - Hamsi marin, levrek, somon füme, kalamar, ahtapot salatası ve daha fazlası"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ocean/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <p className="text-white font-playfair text-lg font-semibold">🐟 Denizden</p>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl shadow-card hover:shadow-elegant transition-all duration-500 transform hover:-translate-y-2">
              <img
                src={mezeTraditional}
                alt="Marin Meze mevsim mezeleri - Zeytinyağlı yaprak sarma, şakşuka, mercimek köftesi, kısır ve geleneksel Türk mezeleri"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ocean/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <p className="text-white font-playfair text-lg font-semibold">🌿 Mevsim Mezeleri</p>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl shadow-card hover:shadow-elegant transition-all duration-500 transform hover:-translate-y-2">
              <img
                src={mezePlatter}
                alt="Marin Meze özel tabakları - Meze platter, kahvaltı tabağı, romantik akşam yemeği, aile boyu meze çeşitleri"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ocean/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <p className="text-white font-playfair text-lg font-semibold">Özel Tabaklar</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {menuCategories.map((category, categoryIndex) => (
            <Card
              key={categoryIndex}
              className={`h-full shadow-card hover:shadow-elegant transition-all duration-500 transform hover:-translate-y-2 border-2 hover:border-navy/20 bg-card/50 backdrop-blur-sm flex flex-col ${category.title === "Soslar & Turşular" ? "lg:col-span-3 md:col-span-2" : ""}`}
            >
              <CardHeader className="text-center pb-4">
                <CardTitle className="font-playfair text-2xl text-navy mb-2">
                  {category.title}
                </CardTitle>
                <CardDescription className="font-inter text-muted-foreground">
                  {category.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col space-y-4">
                {category.title === "Soslar & Turşular" ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="p-4 rounded-xl bg-card/60 border border-border/60">
                        <h4 className="font-inter font-semibold text-foreground mb-1">{item.name}</h4>
                        <p className="text-sm text-muted-foreground font-inter">{item.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <div className="flex-1 space-y-4">
                      {category.items.slice(0, 5).map((item, itemIndex) => (
                        <div key={itemIndex} className="border-b border-border/50 pb-4 last:border-b-0 last:pb-0">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-inter font-semibold text-foreground">
                              {item.name}
                            </h4>
                          </div>
                          <p className="text-sm text-muted-foreground mb-0 font-inter">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Show "View All" button for all categories */}
                    <div className="pt-4 border-t border-border/50 mt-auto">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full bg-navy/5 hover:bg-navy/10 border-navy/20 hover:border-navy/40 text-navy font-inter font-medium transition-all duration-300"
                          >
                            {category.title === "🌿 Mevsim Mezeleri" && `Tüm Mevsim Mezelerini Gör (${seasonalMezeler.length})`}
                            {category.title === "🐟 Denizden" && `Tüm Deniz Ürünlerini Gör (${seafoodItems.length})`}
                            {category.title === "Özel Tabaklar" && `Tüm Özel Tabakları Gör (${specialPlatters.length})`}
                            {category.title === "Soslar & Turşular" && `Tüm Soslar & Turşuları Gör (${saucesAndPickles.length})`}
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="font-playfair text-2xl text-navy flex items-center gap-2">
                              {category.title === "🌿 Mevsim Mezeleri" && "🌿 Tüm Mevsim Mezelerimiz"}
                              {category.title === "🐟 Denizden" && "🐟 Tüm Deniz Ürünlerimiz"}
                              {category.title === "Özel Tabaklar" && "Tüm Özel Tabaklarımız"}
                              {category.title === "Soslar & Turşular" && "🫙 Tüm Soslar & Turşular"}
                            </DialogTitle>
                            <DialogDescription className="font-inter text-muted-foreground">
                              {category.title === "🌿 Mevsim Mezeleri" && "Geleneksel tariflerle hazırladığımız mevsimsel mezelerimizin tam listesi"}
                              {category.title === "🐟 Denizden" && "Taze ve lezzetli deniz ürünlerinin tam çeşitliliği"}
                              {category.title === "Özel Tabaklar" && "Özel günler ve etkinlikler için hazırladığımız özel tabak seçenekleri"}
                              {category.title === "Soslar & Turşular" && "Ev yapımı sos ve turşu çeşitlerimizin tam listesi"}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="grid gap-3 py-4">
                            {(category.title === "🌿 Mevsim Mezeleri" ? seasonalMezeler :
                              category.title === "🐟 Denizden" ? seafoodItems :
                              category.title === "Soslar & Turşular" ? saucesAndPickles :
                              specialPlatters).map((itemName, index) => {
                                const ingredients = getIngredientsFor(category.title, itemName);
                                return (
                                  <div key={index} className="p-3 rounded-lg bg-card/50 border border-border/50 hover:bg-card/80 transition-colors">
                                    <div className="flex items-center gap-3">
                                      <div className="w-2 h-2 bg-navy rounded-full flex-shrink-0"></div>
                                      <span className="font-inter text-foreground font-medium">
                                        {itemName}
                                      </span>
                                    </div>
                                    {ingredients && (
                                      <p className="mt-2 pl-5 text-sm text-muted-foreground font-inter">
                                        {ingredients}
                                      </p>
                                    )}
                                  </div>
                                );
                              })}
                          </div>
                          <div className="flex justify-center pt-4 border-t border-border/50">
                            <Button
                              className="bg-ocean text-primary-foreground hover:bg-navy-light shadow-elegant transition-smooth"
                              onClick={() => {
                                const message = category.title === "🌿 Mevsim Mezeleri" ? "mevsim mezelerimiz" :
                                              category.title === "🐟 Denizden" ? "deniz ürünleri" :
                                              category.title === "Soslar & Turşular" ? "soslar ve turşular" :
                                              "özel tabaklarımız";
                                window.open(`https://wa.me/905330230709?text=Merhaba, ${message} hakkında detaylı bilgi almak istiyorum.`, '_blank');
                              }}
                            >
                              <WhatsAppIcon className="mr-2" size={16} />
                              Sipariş Ver / Fiyat Sor
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gold/10 border-2 border-gold/30 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="font-playfair text-2xl font-bold text-navy mb-4">
              Özel Sipariş
            </h3>
            <p className="font-inter text-muted-foreground mb-6">
              Özel etkinlikleriniz için kişiye özel meze tabakları hazırlıyoruz. 
              Detaylı bilgi ve fiyat teklifi için bizimle iletişime geçin.
            </p>
            <Button 
              size="lg"
              className="bg-ocean text-primary-foreground hover:bg-navy-deep shadow-elegant hover:shadow-glow transition-all duration-500 transform hover:scale-105 font-inter font-semibold"
              onClick={() => window.open('https://wa.me/905330230709?text=Merhaba, menü hakkında bilgi almak istiyorum.', '_blank')}
            >
              <WhatsAppIcon className="mr-2" size={20} />
              Menü Bilgisi Al
            </Button>
          </div>
        </div>

        {/* Sipariş Bilgileri */}
        <div className="text-center mt-12">
          <div className="bg-navy/5 border-2 border-navy/20 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="font-playfair text-2xl font-bold text-navy mb-6">
              Sipariş Bilgileri
            </h3>
            <div className="space-y-4">
              <p className="font-inter text-foreground text-lg flex items-center justify-center gap-2">
                <span>Taptaze ürünlerimiz için lütfen 4 saat önceden sipariş veriniz.</span>
              </p>
              <p className="font-inter text-foreground text-lg">
                Fiyatlarımız kg bazında olup, porsiyonlarımız 250 gr'dır.
              </p>
              <p className="font-inter text-foreground text-lg flex items-center justify-center gap-2">
                <span>1000 TL ve üzeri siparişlerde Aydın içi teslimat ücretsizdir.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;