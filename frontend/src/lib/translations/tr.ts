import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// Konu Çeviri Sözlüğü (Topic Translations Mapping in Turkish)
const TOPIC_TRANSLATIONS_TR: Record<string, string> = {
  "All": "Tümü",
  "Addiction": "Bağımlılık",
  "ADHD": "DEHB (Dikkat Eksikliği ve Hiperaktivite)",
  "Aggression": "Saldırganlık ve Öfke",
  "Agitation": "Huzursuzluk ve Ajitasyon",
  "Alertness": "Zindelik ve Uyanıklık",
  "Allergies": "Alerjiler",
  "Anger": "Öfke ve Hiddet",
  "Ankle Ache": "Ayak Bileği Ağrısı",
  "Anxiety": "Kaygı ve Endişe",
  "Anxity": "Anksiyete ve Tedirginlik",
  "Arguing": "Tartışma Eğilimi",
  "Attention": "Dikkat ve Odaklanma",
  "Autism": "Otizm Desteği",
  "Back pain": "Sırt ve Bel Ağrısı",
  "Balance": "Denge ve Uyum",
  "Behavioral patterns": "Davranış Kalıpları",
  "Bitterness": "Kırgınlık ve Küskünlük",
  "Bloating": "Şişkinlik",
  "Blood pressure": "Kan Basıncı / Tansiyon",
  "Blood sugar": "Kan Şekeri",
  "Body aches": "Vücut Ağrıları",
  "Body itching": "Vücut Kaşıntısı",
  "Breathing difficulty": "Nefes Darlığı",
  "Calm": "Huzur",
  "Calmness": "Sakinlik",
  "Cold": "Soğuk Algınlığı",
  "Concentration": "Konsantrasyon",
  "Confidence": "Özgüven",
  "Confusion": "Kafa Karışıklığı",
  "Consultation": "Danışmanlık",
  "Control": "Özdenetim",
  "Course": "Terapi Süreci",
  "Covid": "Kovid İyileşme Süreci",
  "CP": "Serebral Palsi (CP)",
  "Crying": "Ağlama Nöbetleri",
  "Dementia": "Demans",
  "Depression": "Depresyon",
  "Detachment": "Kabullenme ve Serbest Bırakma",
  "Diabetes": "Diyabet",
  "Disinterested": "İlgisizlik ve İsteksizlik",
  "Disrespect": "Saygısızlık",
  "Emergency": "Acil Durum ve Kriz Desteği",
  "Emoions": "Duygular",
  "Emotion": "Duygu",
  "Emotional connection": "Duygusal Bağ",
  "Emotional Imbalance": "Duygusal Dengesizlik",
  "Emotions": "Duygular",
  "Enthusiastic": "Coşku ve İstek",
  "Epilepsy": "Epilepsi",
  "Exhaustion": "Tükenmişlik ve Yorgunluk",
  "Extra marital affair": "İlişki Sorunları",
  "Extreme stress": "Aşırı Stres",
  "Facial patches": "Yüz Lekeleri",
  "Fear": "Korku",
  "Fears": "Korkular",
  "Fever": "Ateş",
  "Food poisoning": "Gıda Zehirlenmesi",
  "Grateful": "Minnettarlık",
  "Guilt": "Suçluluk Duygusu",
  "Hair loss": "Saç Dökülmesi",
  "Hairfall": "Saç Dökülmesi",
  "Happiness": "Mutluluk ve Yaşam Sevinci",
  "Headache": "Baş Ağrısı",
  "Hyper": "Hiperaktivite",
  "Illusion": "Yanılsama ve Kuruntular",
  "Impatient": "Sabırsızlık",
  "Improve cource": "Süreç İçinde İyileşme",
  "Insomnia": "Uykusuzluk (İnsomnia)",
  "Interactive": "Etkileşim",
  "Kidney stone": "Böbrek Taşı",
  "Knee arthritis": "Diz Kireçlenmesi (Artrit)",
  "Knee operation": "Diz Ameliyatı",
  "Lack of motivation": "Motivasyon Eksikliği",
  "Loss of cartilage": "Kıkırdak Kaybı",
  "Low BP": "Düşük Tansiyon",
  "Low confidence": "Özgüven Eksikliği",
  "Maigrain": "Migren",
  "Medicine": "İlaç ve Tedavi",
  "Menopause": "Menopoz",
  "Mental issues": "Zihinsel ve Ruhsal Sorunlar",
  "Migraine": "Migren",
  "Mouth burning sensation": "Ağızda Yanma Hissi",
  "Mouth swollen": "Ağız Şişmesi",
  "Negativity": "Olumsuzluk ve Karamsarlık",
  "Not Stepping": "Harekete Geçememe / Tıkanıklık",
  "OCD": "OKB (Obsesif Kompulsif Bozukluk)",
  "Overtired": "Aşırı Yorgunluk",
  "Pain": "Ağrı ve Sızı",
  "Panic attacks": "Panik Ataklar",
  "Past trauma": "Geçmiş Travmalar",
  "Patience": "Sabır",
  "Physical issues": "Fiziksel Rahatsızlıklar",
  "Positive": "Pozitiflik",
  "Quick response": "Hızlı Sonuç",
  "Regret": "Pişmanlık",
  "Relationship issues": "İlişki Problemleri",
  "Relationship probelms": "İlişki Sorunları",
  "Remedies": "Doğal Çözümler ve Kürler",
  "Remedy": "Doğal Çözüm / Öz",
  "Remedy result": "Tedavi Sonucu",
  "Rescue": "Acil Kurtarma / İlk Destek",
  "Rescue remedy": "Rescue Remedy (Acil Durum Kürü)",
  "Rude": "Kırıcılık ve Sertlik",
  "Running nose": "Burun Akıntısı",
  "Sadness": "Hüzün ve Keder",
  "Screen addiction": "Ekran Bağımlılığı",
  "Self doubt": "Kendinden Şüphe Etme",
  "Severe grief": "Derin Yas ve Acı",
  "Shame": "Utanç",
  "Shock": "Şok ve Sarsıntı",
  "Shouting": "Bağırma ve Öfke Patlaması",
  "Sleep": "Uyku",
  "Sleep disorder": "Uyku Bozukluğu",
  "Sleep issue": "Uyku Problemi",
  "Sleep issues": "Uyku Sorunları",
  "Sneezing": "Hapşırma",
  "Stomach pain": "Mide Ağrısı",
  "Stress": "Stres ve Gerginlik",
  "Studies": "Ders ve Sınav Stresi",
  "Stuttering": "Kekemelik",
  "Sulking": "Küsme ve Alınganlık",
  "Surgery": "Ameliyat Süreci",
  "Swelling, tiredness": "Şişlik ve Yorgunluk",
  "Teeth removal": "Diş Çekimi",
  "Throat congestion": "Boğaz Tıkanıklığı / Balgam",
  "Throat pain": "Boğaz Ağrısı",
  "Thyroid": "Tiroid",
  "Trauma": "Travma",
  "Travel anxiety": "Seyahat Kaygısı",
  "Trembling": "Titreme",
  "Urinary incontinence": "İdrar Kaçırma",
  "Vomiting": "Kusma",
  "Weakness": "Halsizlik ve Güçsüzlük",
  "Weight loss": "Kilo Kaybı",
  "Worry": "Endişe ve Kaygı"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "Ana Sayfa",
    "export": "İhracat",
    "therapy": "Terapi",
    "contact": "İletişim",
    "myBookings": "Randevularım",
    "admin": "Yönetici",
    "console": "Konsol",
    "language": "Dil",
    "selectLanguage": "Kutsal Dili Seçin",
    "subTitle": "Tarım & Aura Kliniği",
    "searchPlaceholder": "Dil ara...",
    "toggleMenu": "Gezinme menüsünü aç/kapat",
    "adminTitle": "Yönetici Kontrol Paneli"
  },
  "footer": {
    "desc": "Kurumsal tarımsal tedarik zinciri ve küresel baharat ihracatını üst düzey kuantum ses ve çiçeksel biyofrekans sağlık klinikleriyle birleştiren seçkin, yüksek titreşimli ekosistem.",
    "agriTitle": "Tarımsal Bölüm",
    "wellnessTitle": "Sağlık ve Terapi Bölümü",
    "corpTitle": "Kurumsal Merkez",
    "agriLink1": "Seçkin Baharatlar & Mutfak Mücevherleri",
    "agriLink2": "Arındırılmış Himalaya Şilajit Reçinesi",
    "agriLink3": "Saf Organik Aromaterapi Özleri",
    "agriLink4": "Özel Bitki Sağlığı (Fitossaniter) Sertifikasyonu",
    "agriStatus": "● %100 İzlenebilirlik Denetimli",
    "wellnessLink1": "Bach Çiçekleri Terapisi",
    "wellnessLink2": "Rekkhanoho Terapisi",
    "wellnessLink3": "432Hz Kuvars Polifonik Uyumlamaları",
    "wellnessLink4": "Özel Rezidans Seansı Ayarlayın",
    "corpOffice": "Küresel Ticaret Ofisi:",
    "corpSanctuary": "Sağlık ve Şifa Sığınağı:",
    "rights": "Tüm hakları saklıdır. Tescilli Ticari Kuruluş.",
    "myBookings": "Randevularım",
    "badgeApeda": "APEDA SERTİFİKALI",
    "badgeFssai": "FSSAI STANDART İHRACAT",
    "badgeUsda": "USDA ORGANIC UYUMLU"
  },
  "home": {
    "heroTitle": "Küresel Ticaret ile Bütünsel Şifanın Buluştuğu Nokta",
    "heroSubtitle": "Dharaaveda, üst düzey tarımsal tedarik zincirlerini yenileyici enerjetik terapilerle uyum içinde buluşturur.",
    "ctaExports": "İhracatı Keşfedin",
    "ctaTherapies": "Terapileri Keşfedin",
    "aboutTitle": "Toprağın Bereketini Bireysel İyileşmeyle Birleştiriyoruz",
    "aboutSubtitle": "İKİ SÜTUNLU FELSEFEMİZ",
    "aboutDesc1": "Dharaaveda Global Exim, doğadan ilham alan bütünsel sağlığı teşvik ederken, en yüksek kalitedeki Hint tarım ürünlerini uluslararası pazarlara sunmaya adanmıştır. Uluslararası kalite standartlarını karşılayan etik kaynaklı baharatlar, kurutulmuş sebzeler, meyve ve sebze tozları, şifalı otlar, darı, pirinç, gıda bileşenleri ve katma değerli ürünler konusunda uzmanız.",
    "aboutDesc2": "Küresel ihracat faaliyetlerimizin yanı sıra bütünsel sağlık bölümümüz, fiziksel, duygusal ve zihinsel refahı destekleyen doğal şifa terapileri sunmaktadır. Bach Çiçek Terapisi, sesle şifa, meditasyon, enerji şifası, farkındalık ve diğer bütünsel esenlik uygulamalarıyla bireylerin dengelerini bulmalarına ve daha sağlıklı bir yaşam sürmelerine yardımcı oluyoruz. Kaliteye, sürdürülebilirliğe ve esenliğe olan bağlılığımız dünya çapındaki topluluklar için değer yaratır.",
    "showcaseTitle": "Bölümlerimizi Keşfedin",
    "showcaseSubtitle": "Uzmanlaşmış alanlarımıza adım atmak için bir bölüm seçin",

    "exportCardTitle": "İhracat Bölümü",
    "exportCardSubtitle": "Küresel Kurumsal Ticaret",
    "exportCardBadge": "KÜRESEL TEDARİK ZİNCİRİ",
    "exportCardDesc": "Dharaaveda Global Exim, üstün kaliteli Hint tarım, gıda, sağlık ve Panchgavya ürünleri için güvenilir küresel tedarik ortağınızdır. Tane baharatlar, baharat karışımları, kurutulmuş sebzeler, egzotik taze sebzeler, otlar, meyve ve sebze tozları, darı, pirinç, gıda bileşenleri, atıştırmalıklar, katma değerli gıda ürünleri ve otantik Panchgavya ürünlerini uluslararası pazarlara sunmak için sertifikalı çiftçiler, üreticiler ve kooperatiflerle iş birliği yapıyoruz. Her sevkiyat sorumlu bir şekilde tedarik edilir, gerektiğinde NABL akreditasyonlu laboratuvarlarca test edilir ve uluslararası gıda güvenliği ve ihracat standartlarını karşılar; küresel tedarik zinciri boyunca güvenilirlik, izlenebilirlik ve mükemmellik sağlar.",

    "exportCardHighlight1": "APEDA Tescilli İhracatçı",
    "exportCardHighlight2": "FSSAI Lisanslı İhracatçı",
    "exportCardHighlight3": "IEC & GST Uyumlu",
    "exportCardHighlight4": "NABL Laboratuvarında Test Edilmiş Ürünler",
    "exportCardHighlight5": "İhracat Dokümantasyon Desteği",
    "exportCardHighlight6": "Özel Özel Marka (Private Label) & OEM Ambalajı",
    "exportCardHighlight7": "Deniz, Hava ve Çok Modlu Lojistik",
    "exportCardHighlight8": "Küresel Kalite Güvencesi",
    "exportCardHighlight9": "Sürdürülebilir & Etik Tedarik",
    "exportCardHighlight10": "Toptan & Perakende Ambalaj Çözümleri",

    "exportHighlight1": "APEDA & SGS Sertifikalı",
    "exportHighlight2": "Doğrudan Çiftlikten Tedarik",
    "exportHighlight3": "Küresel Deniz ve Hava Taşımacılığı Güzergahları",
    "exportHighlight4": "Özel Dökme Ambalajlama",

    "exportCardBtn": "İhracat Hizmetlerini Görüntüle",
    "therapyCardTitle": "Terapi Bölümü",

    "therapyCardSubtitle": "Yenileyici & Bütünsel Esenlik",

    "therapyCardBadge": "BİYOFİLD UYUMLAMASI",

    "therapyCardDesc":
      "Bütünsel esenliğe nazik ve kişiselleştirilmiş bir yaklaşımla içsel dengeyi, duygusal hafifliği ve daha derin bir zindelik hissini yeniden kazanın.",

    "therapyCardDesc2":
      "Sağlık seanslarımız, köklü kadim bilgeliği çağdaş esenlik uygulamalarıyla kusursuzca harmanlayarak rahatlama, öz farkındalık, duygusal berraklık, bilinçli tefekkür ve kişisel yenilenme için sakin ve destekleyici bir ortam sunar.",

    "therapySectionTitle": "Terapilerimiz",

    "therapyHighlight1": "Bach Çiçekleri Terapisi",

    "therapyHighlight1Desc":
      "Bireysel ihtiyaçlara göre uyarlanmış; duygusal dengeyi, öz farkındalığı ve içsel huzuru destekleyen kişiye özel çiçek özleri danışmanlığı.",

    "therapyHighlight2": "Duygusal Esenlik Seansları",

    "therapyHighlight2Desc":
      "Duygusal tefekkür, derinlemesine öz anlayış, gevşeme ve içsel uyum için güvenli bir alan yaratan kişiselleştirilmiş ve destekleyici seanslar.",

    "therapyHighlight3": "Rekkhanho Sağlık Terapisi",

    "therapyHighlight3Desc":
      "Derin rahatlama, bilinçli beden farkındalığı ve genel denge ile canlılığı geliştirmeye odaklanan geleneksel bir esenlik uygulaması.",

    "therapyCardBtn": "Sağlık Hizmetlerini Keşfedin",
    "whyTitle": "Neden Dharaaveda'yı Seçmelisiniz?",
    "whySubtitle": "Lojistikte ve Esenlikte Tavizsiz Standartlar",
    "whyTrustTitle": "Mutlak Güven",
    "whyTrustDesc": "Eksiksiz şeffaflık, titiz bitki sağlığı uyumu ve sertifikalı gizlilik protokolleri.",
    "whyQualityTitle": "Vedik Kalite",
    "whyQualityDesc": "Çiftlikten limana doğrudan izlenebilirlik ve özel biyofrekans şifa özleri.",
    "whyExpertiseTitle": "Köklü Uzmanlık",
    "whyExpertiseDesc": "Sertifikalı enerji terapistleri ile bir araya gelen nesiller boyu tarım geleneği.",
    "whyReachTitle": "Küresel Erişim",
    "whyReachDesc": "34'ten fazla ülkedeki önde gelen ithalatçılara hizmet veren güvenilir deniz kargo hatları.",
    "whyHolisticTitle": "Bütünsel Sağlık",
    "whyHolisticDesc": "Bozulmamış dağ sığınaklarında derin hücresel yenilenme.",
    "highlightsTitle": "Öne Çıkan Başlıklar",
    "highlightsSubtitle": "Faaliyet alanlarımızın temel odak noktaları",
    "exportHighlightTitle": "İhracat Bölümü Odağı",
    "therapyHighlightTitle": "Terapi Bölümü Odağı",
    "highlightsExport1": "Tarımsal Ürünler",
    "highlightsExport1Desc": "Elle hasat edilmiş Cavendish muzları, Alphonso mangoları ve organik şeker kamışı özleri.",
    "highlightsExport2": "Seçkin Baharatlar",
    "highlightsExport2Desc": "Salem zerdeçalı, dolgun kakule, Guntur acı biberi ve Malabar tane karabiberi.",
    "highlightsExport3": "Kurutulmuş Ürünler",
    "highlightsExport3Desc": "Düşük sıcaklıkta kurutulmuş soğan pulları, püskürtmeyle kurutulmuş domates ve pancar tozları.",
    "highlightsExport4": "Küresel Lojistik",
    "highlightsExport4Desc": "Özel vakumlu mühürleme, SGS denetimleri ve uçtan uca liman gümrükleme desteği.",
    "highlightsTherapy1": "Bach Çiçekleri Terapisi",
    "highlightsTherapy1Desc": "Bilişsel stres ve nöronal rahatlama için kalibre edilmiş özel hazırlanmış sıvı özler.",
    "highlightsTherapy2": "Rekkhanoho",
    "highlightsTherapy2Desc": "Nazik biyofield çakra hizalaması ve kromatik enerji alanı uyumlaması.",
    "highlightsTherapy3": "Duygusal Esenlik",
    "highlightsTherapy3Desc": "Kronik tükenmişlik durumlarını çözmek için yapılandırılmış sinir sistemi restorasyon protokolleri.",
    "highlightsTherapy4": "Enerji Şifası",
    "highlightsTherapy4Desc": "Elektromanyetik korumalı alanlarda 432Hz polifonik kuvars çanak uyumlamaları.",
    "statsTitle": "Operasyonel Varlığımız",
    "statsSubtitle": "Küresel etkimizin ve iyileşme sonuçlarımızın ölçümü",
    "statCountries": "Hizmet Verilen Ülkeler",
    "statProducts": "Ürün Kategorileri",
    "statSessions": "Tamamlanan Seanslar",
    "statSatisfaction": "Müşteri Memnuniyeti",
    "testimonialsTitle": "Rezonansın Sesleri",
    "testimonialsSubtitle": "Ticari ortaklarımızdan ve terapi konuklarımızdan geri bildirimler",
    "ctaTitle": "Yolculuğunuza Başlayın",
    "ctaSubtitle": "Uzmanlaşmış bölümlerimizle bağlantı kurun",
    "ctaExportBoxTitle": "İhracat Çözümleri mi Arıyorsunuz?",
    "ctaExportBoxDesc": "Büyük ölçekli konteyner sözleşmeleri, özel ambalajlama veya lojistik süreçler için emtia ticareti masamızla iletişime geçin.",
    "ctaExportBoxBtn": "İhracat Masasına Ulaşın",
    "ctaTherapyBoxTitle": "Bütünsel Şifa mı Arıyorsunuz?",
    "ctaTherapyBoxDesc": "Özel bir danışmanlık planlayın veya biyofrekans uyumlaması için Wayanad'daki dağ sığınağımızda bir villa konaklaması ayırtın.",
    "ctaTherapyBoxBtn": "Sığınak Başvurusu Yapın"
  },
  "export": {
    "division": "Uluslararası Ticaret Bölümü",
    "heroTitle": "KÜRESEL TEDARİK ZİNCİRİNDE MÜKEMMELLİK",
    "heroDesc": "Dharaaveda Global Exim, birinci sınıf tarım ürünleri, gıda bileşenleri ve doğal sağlık ürünlerini dünya çapındaki müşterilere ihraç etme konusunda uzmanlaşmıştır. Tedarik, kalite güvencesi ve lojistikten oluşan entegre ağımız; güvenilir sevkiyatlar, uçtan uca izlenebilirlik ve uluslararası ticaret ve gıda güvenliği standartlarına tam uyum sağlar.",
    "apedaAuth": "Etik Tedarik",
    "sgsPurity": "Küresel Lojistik",
    "cargoTransit": "KÜRESEL KARGO TRANSİTİ",
    "cargoDesc": "Deniz & Hava Taşımacılığı Rotaları",
    "secure": "GÜVENLİ",
    "catalogue": "DİNAMİK KATALOG",
    "selectGoods": "Tarımsal Ürünleri Seçin",
    "searchPlaceholder": "Kategori veya ürün arayın...",
    "noMatch": "Kriterlerinize uyan kategori veya ürün bulunamadı.",
    "adjustSearch": "Arama teriminizi değiştirmeyi deneyin.",
    "freightNetworks": "Küresel Kargo Ağları",
    "operationsTitle": "Dürüstlük ve Güven Üzerine Kurulu Ticaret",
    "sgsTitle": "Kapsamlı SGS Doğrulaması",
    "sgsDesc": "Her parti gaz kromatografisi ve saflık testlerinden geçer. Bitki sağlığı uyumu, limanlarda sorunsuz gümrük geçişini garanti eder.",
    "isoTitle": "Karşılıklı ISO Standartları",
    "isoDesc": "Katı uluslararası hijyen standartlarına göre çalışılır. Vakumlu ambalajlar UV ışınlarını engeller ve nakliye süresince tazeliği korur.",
    "originTitle": "Doğrudan Wayanad Menşei",
    "originDesc": "Baharat tarlalarımız aracıları ortadan kaldırarak doğrudan yerel Vedik çiftçilere adil getiri sağlar.",
    "fastTrack": "HIZLI TEKLİF",
    "speakArbitrage": "Emtia Ticareti Masamızla Görüşün",
    "arbitrageDesc": "Özel nem seviyeleri, büyük tonajlar veya deniz konteyneri sözleşmeleri mi gerekiyor? Öncelikli hizmet için doğrudan bize ulaşın.",
    "cargoTimelines": "Tipik Kargo Teslimat Süreleri",
    "sgsClearance": "SGS Analiz Onayı:",
    "sgsDays": "4-5 İş Günü",
    "packagingPrep": "Özel Ambalaj Hazırlığı:",
    "packagingDays": "5-7 İş Günü",
    "portOfLoad": "FOB Yükleme Limanı:",
    "portName": "Nhava Sheva, Mumbai",
    "secureTransit": "GÜVENLİ TRANSİT",
    "readyStatus": "%100 HAZIR",
    "qualityHighlights": "İhracat Kalite Standartları",
    "keyBenefits": "Temel Avantajlar",
    "shippingPacking": "Küresel Sevkiyat & Ambalaj",
    "packageLabel": "Ambalaj:",
    "capabilityLabel": "Kapasite:",
    "showcaseCategories": {
      "spices": {
        "badge": "Baharat & Çeşni Masası",
        "title": "Seçkin Baharatlar & Otantik Çeşniler",
        "description": "Vedik standartlarda aromalar, acı biberler ve en sıkı mikrobiyolojik güvenlik standartlarında öğütülmüş ince mutfak tozları. Doğrudan çiftlikten tedarik, yüksek uçucu yağ seviyelerini ve yoğun lezzet profillerini garanti eder.",
        "highlights": [
          "Curcumin Gold Zerdeçal Seçkisi (>%5)",
          "Piperin Testli Tellicherry Tane Karabiber",
          "Sudan Boyası İçermeyen Guntur Acı Biberi",
          "Kriyojenik, Hijyenik Düşük Sıcaklık Öğütme"
        ],
        "benefits": [
          "Uçucu eterik yağların yüksek oranda korunması",
          "Olağanüstü aroma ve lezzet kararlılığı",
          "Katkısız %100 organik işleme",
          "Aflatoksin güvenli küresel uyumluluk"
        ],
        "packaging": "Polietilen astarlı 25 kg çok katlı kraft torbalar, vakumlu ambalaj seçenekleri.",
        "capability": "Konsolide karma LCL konteyner sevkiyatları veya FCL başına 20 tona kadar.",
        "shippingInfo": "FOB Nhava Sheva (Mumbai) veya Mundra Limanı. Öncelikli hava kargo rotaları.",
        "features": [
          {
            "title": "Curcumin Gold",
            "desc": "Gıda ve sağlık uygulamaları için %5'in üzerinde aktif kurkumin içeren altın zerdeçal tozu."
          },
          {
            "title": "Malabar Karabiberi",
            "desc": "Yoğun piperin acılığı ve karmaşık orman notaları ile öne çıkan ekstra dolgun siyah karabiber taneleri."
          },
          {
            "title": "Kriyo-Öğütülmüş Biber",
            "desc": "Isı kaynaklı uçucu yağ kaybını önlemek için kriyojenik olarak öğütülmüş Guntur Sannam acı biber tozu."
          },
          {
            "title": "Narenciye Kişniş",
            "desc": "Ferahlatıcı narenciye aromaları bakımından zengin, ince öğütülmüş birinci sınıf Malwa tohumları."
          }
        ]
      },
      "veg_powders": {
        "badge": "Sebze Tozu Masası",
        "title": "Saf Kurutulmuş Sebze Tozları",
        "description": "Doğanın İyiliği, Ustalıkla Korunmuş\n\nDharaaveda Global Exim, modern dehidrasyon teknolojisi kullanılarak özenle seçilmiş taze sebzelerden üretilen birinci sınıf kurutulmuş sebze tozları sunmaktadır. Ürünlerimiz doğal rengini, aromasını, tadını ve besin değerini koruyarak çeşitli gıda işleme ve endüstriyel uygulamalar için mükemmel bir uyum sağlar.\n\nSıkı hijyenik koşullarda ve uluslararası kalite standartlarına uygun olarak üretilen sebze tozlarımıza dünya genelindeki gıda üreticileri, nutrasötik şirketleri, çeşni üreticileri ve ihracatçılar güvenmektedir. Küresel müşterilerimizin farklı ihtiyaçlarını karşılamak için tutarlı kalite, güvenilir tedarik ve özel ambalajlama çözümleri sunuyoruz.",
        "highlights": [
          "%100 Doğal & Üstün Kalite",
          "Hijyenik Olarak İşlenmiş",
          "Yapay Renklendirici veya Koruyucu İçermez",
          "İhracat Pazarları İçin İstikrarlı Kalite",
          "Toptan ve Perakende Ambalaj Seçenekleri",
          "Talep Üzerine Özel Spesifikasyonlar"
        ],
        "benefits": [
          "Hızlı suda çözünme ve rehidrasyon oranları",
          "Doğal lezzetlerin yoğun konsantrasyonu",
          "Doğal vitamin ve liflerin muhafazası",
          "Doğal bitkisel pigmentlerin mükemmel korunumu"
        ],
        "packaging": "Çift polietilen iç torbalı fiber variller (20 kg / 25 kg).",
        "capability": "FCL başına 12-15 ton. Özel baharat/sebze harmanlama desteği.",
        "shippingInfo": "Küresel limanlara sıcaklık kontrollü reefer konteynerlerde deniz taşımacılığı.",
        "features": [
          {
            "title": "Püskürtmeyle Kurutulmuş Domates",
            "desc": "Anında zengin umami derinliği sağlayan, likopen zengini çözünür kırmızı domates püresi tozu."
          },
          {
            "title": "Betalain Kırmızı Pancar",
            "desc": "Yoğun doğal mor renk ve zengin nitrat içeriği sunan ince öğütülmüş pancar tozu."
          },
          {
            "title": "Klorofil Ispanak",
            "desc": "Değerli bitkisel demir ve klorofil içeren açık yeşil çözünür ıspanak tozu."
          },
          {
            "title": "Allisin Sarımsak",
            "desc": "Hızlı dağılım ve dolgun lezzet sağlayan seçkin dişlerden üretilmiş keskin sarımsak tozu."
          }
        ]
      },
      "fruit_powders": {
        "badge": "Meyve Tozu Masası",
        "title": "Meyve Tozları & Çözünür Özler",
        "description": "Küresel Gıda Endüstrisi İçin Üstün Meyve Tozları\n\nDharaaveda Global Exim, gelişmiş kurutma teknolojisi ile özenle seçilmiş kaliteli meyvelerden üretilen birinci sınıf kurutulmuş meyve tozları sunmaktadır. Meyve tozlarımız taze meyvelerin doğal lezzetini, aromasını, rengini ve besin değerini koruyarak gıda, içecek, nutrasötik ve şekerleme üreticileri için ideal bir bileşendir.\n\nEn katı hijyen standartlarında ve uluslararası kalite normlarına göre üretilen ürünlerimize dünya genelindeki içecek üreticileri, takviye gıda markaları ve ithalatçılar güvenmektedir.",
        "highlights": [
          "%100 Doğal & Premium Kalite",
          "Hijyenik Olarak İşlenmiş",
          "Yapay Renklendirici, Aroma veya Koruyucu İçermez",
          "Zengin Doğal Lezzet & Koku",
          "İhracat Kalitesinde Ürünler",
          "Toptan ve Perakende Ambalaj Seçenekleri",
          "Talep Üzerine Özel Spesifikasyonlar"
        ],
        "benefits": [
          "Saf meyve aroması ve otantik meyve tadı",
          "Yüksek C vitamini ve biyoaktif bileşen koruması",
          "Süt ürünleri ve unlu mamuller için mükemmel karışabilirlik",
          "Temiz etiket (Clean-label) uyumlu bileşenler"
        ],
        "packaging": "Güçlendirilmiş ana kolilerde alüminyum folyolu vakumlu torbalar.",
        "capability": "FCL başına 8-10 ton. Özel marka ambalajlama desteği.",
        "shippingInfo": "Hızlı hava kargo veya sıcaklık izlemeli deniz konteyneri taşımacılığı.",
        "features": [
          {
            "title": "Cavendish Muzu",
            "desc": "Dirençli nişasta bakımından zengin, glutensiz karışımlar için ideal yeşil ve olgun muz tozu."
          },
          {
            "title": "Kesar Mango",
            "desc": "Elle hasat edilmiş Hint mangolarının tatlı aromasını taşıyan altın rengi meyve tozu."
          },
          {
            "title": "Askorbik Amla",
            "desc": "Yüksek konsantrasyonlu doğal C vitamini içeren organik kaynaklı Bektaşi üzümü tozu."
          },
          {
            "title": "Antioksidan Nar",
            "desc": "Zengin polifenoller ve parlak yakut tonu sunan püskürtmeyle kurutulmuş nar suyu tozu."
          }
        ]
      },
      "moringa": {
        "badge": "Moringa Süper Gıda Masası",
        "title": "Birinci Sınıf Organik Moringa Ürünleri",
        "description": "Hindistan'daki pestisitsiz, yüksek verimli plantasyonlardan elde edilen organik yetiştirilmiş Moringa oleifera yaprakları, tozları, çayları ve özleri. Temel amino asitleri korumak için gölgede kurutma protokolleri altında işlenmiştir.",
        "highlights": [
          "USDA ve APEDA Organik Sertifikalı Ekimler",
          "Yapraklarda Titiz Gölgede Kurutma",
          "Fitokimyasallar ve Flavonoidler Açısından Standardize Edilmiş",
          "%99,9 Saf Yaprak Materyali, Kesinlikle Kumsun/Taşsız"
        ],
        "benefits": [
          "9 temel amino asidi içeren eksiksiz bitkisel protein",
          "Olağanüstü yüksek demir, kalsiyum ve vitamin değerleri",
          "Vakumlu ambalajda uzun süreli tazelik ve raf ömrü",
          "Besin takviyeleri ve kozmetik formülasyonlar için ideal"
        ],
        "packaging": "Güçlendirilmiş karton koliler içinde silika jelli vakumlu bariyer torbalar.",
        "capability": "Parti başına 5-8 ton. Özelleştirilebilir yaprak kesimleri ve dökme paketler.",
        "shippingInfo": "Mühürlü kuru konteynerler, küresel sağlık distribütörlerine öncelikli hava kargo.",
        "features": [
          {
            "title": "Organik Yaprak Tozu",
            "desc": "Zümrüt yeşili rengi ve taze otsu lezzetiyle ince öğütülmüş moringa yaprağı tozu."
          },
          {
            "title": "Saf Kurutulmuş Yapraklar",
            "desc": "Sap, dal ve tozlardan mekanik olarak arındırılmış, gölgede kurutulmuş bütün yapraklar."
          },
          {
            "title": "Moringa Bitki Çayı",
            "desc": "Canlandırıcı bir bitkisel demleme sağlayan poşet çaylık homojen kesilmiş yapraklar."
          },
          {
            "title": "Standardize Ekstre",
            "desc": "Formülasyonlar için standardize bioflavonoid içeriğine sahip konsantre moringa yaprağı özü."
          }
        ]
      },
      "seeds": {
        "badge": "Yağlı Tohumlar Masası",
        "title": "Seçkin Yemeklik Tohumlar & Çekirdekler",
        "description": "Dharaaveda Global Exim, Hindistan genelindeki güvenilir yetiştiricilerden doğrudan temin edilen birinci sınıf ihracat kalitesinde tohumlar sunmaktadır. Her parti, yüksek saflık, tazelik ve uluslararası ihracat ve APEDA standartlarına tam uyum sağlamak için titizlikle temizlenir, elenir ve hijyenik olarak ambalajlanır.",
        "highlights": [
          "İhracat Kalitesi",
          "Yüksek Saflık",
          "Hijyenik Olarak İşlenmiş",
          "APEDA Uyumlu",
          "Toplu Sevkiyata Hazır"
        ],
        "benefits": [
          "Yüksek doğal yağ verimi",
          "Yabancı maddelerden tamamen arındırılmış son derece temiz tohumlar",
          "Eşit tane boyutu ve homojen renk dağılımı",
          "Neme karşı koruyucu ambalajlama"
        ],
        "packaging": "Polipropilen dokuma torbalar veya çok katlı kraft torbalar (25 kg / 50 kg).",
        "capability": "Konteyner başına (FCL) 18-22 ton. Müşteri isteğine göre özel nem oranları.",
        "shippingInfo": "Doğrudan hat kargo gemileri, endüstriyel fırınlara ve toptancılara dökme rotalar.",
        "features": [
          {
            "title": "Keten Tohumu",
            "desc": "Keten tohumu (Linum usitatissimum), Omega-3 (ALA), lif, protein ve mineraller bakımından zengin değerli bir yağlı tohumdur."
          },
          {
            "title": "Susam Tohumu",
            "desc": "Susam tohumu (Sesamum indicum), yüksek yağ içeriği, sağlıklı yağlar, kalsiyum ve demir ile takdir edilen besleyici bir tohumdur."
          },
          {
            "title": "Chia Tohumu",
            "desc": "Chia tohumu (Salvia hispanica), Omega-3 yağ asitleri, lif ve bitkisel proteinlerle dolu besin zengini bir süper gıdadır."
          },
          {
            "title": "Kabak Çekirdeği",
            "desc": "Kabak çekirdeği (Pepitas), protein, sağlıklı yağlar, magnezyum, çinko, demir ve antioksidanlar içeren besleyici bir çekirdektir."
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "Kurutulmuş Sebze Masası",
        "title": "Kurutulmuş Sebzeler Kataloğu",
        "description": "Hindistan'ın güvenilir üreticilerinden temin edilen, doğal tat, renk ve aromasını korumak için özenle işlenmiş birinci sınıf kurutulmuş sebzeler. Gıda üreticileri, HoReCa, toptancılar ve uluslararası distribütörler için uygundur.",
        "highlights": [
          "%100 Hindistan Menşeli",
          "Doğal Lezzet, Renk ve Aromayı Korur",
          "Pul, granül, toz, dilim ve küp kesim seçenekleri",
          "Alıcı spesifikasyonuna göre gıda sınıfı ihracat kalitesi"
        ],
        "benefits": [
          "Uzun raf ömrü ve kolay depolama",
          "Gıda işleme ve HoReCa sektörü için ideal",
          "İç polietilen astarlı torbalarla neme karşı tam koruma",
          "Özel marka (private label) ve dökme ambalajlama imkanı"
        ],
        "packaging": "5 kg, 10 kg, 20 kg, 25 kg & 50 kg Poli/Kraft torbalar, HDPE ve oluklu mukavva koliler.",
        "capability": "FCL başına 10-12 ton. Özel kesim formları ve özel ambalajlama.",
        "shippingInfo": "Endüstriyel baharat ve gıda tesislerine standart kuru konteyner veya reefer sevkiyatı.",
        "features": [
          {
            "title": "Kurutulmuş Soğan & Sarımsak",
            "desc": "Çorbalar, soslar ve baharat karışımları için pul, kıyılmış, granül ve toz formlarda mevcuttur."
          },
          {
            "title": "Kurutulmuş Zencefil & Domates",
            "desc": "Baharat karışımları, içecekler, soslar, fırıncılık ve hazır yemekler için temiz kesilmiş ve toz haline getirilmiş ürünler."
          },
          {
            "title": "Kurutulmuş Havuç & Pancar",
            "desc": "Çorbalar, smoothie'ler, bebek mamaları ve sağlıklı içecekler için doğal renk ve besin zengini sebzeler."
          },
          {
            "title": "Kurutulmuş Ispanak & Lahana",
            "desc": "Hazır erişteler, makarna sosları, çeşniler ve gastronomi için dayanıklı yeşil yapraklar ve lahana kesimleri."
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "Kurutulmuş Meyve Masası",
        "title": "Güneşte Kurutulmuş Meyveler",
        "description": "Elle hasat edilmiş organik meyve bahçelerinden seçkin meyve dilimleri ve şeritleri. Kimyasal koruyucular olmadan doğal meyve şekerlerini, lezzetli dokuları ve hayati vitaminleri korur.",
        "highlights": [
          "İlave şeker veya tatlandırıcı içermez",
          "Sülfit içermez, kimyasal boyalardan tamamen uzaktır",
          "Esnek kesim formları ve ayarlanabilir nem oranları",
          "Pestisit analizli sertifikalı meyve bahçeleri"
        ],
        "benefits": [
          "Doğal tatlılık ve keyifli çiğneme dokusu",
          "Kuru depolamada mükemmel raf ömrü stabilitesi",
          "Atıştırmalıklar ve fırıncılık ürünleri için ideal",
          "Düşük kalıntı ve temiz etiket standartları"
        ],
        "packaging": "Ana koliler içinde oksijen tutuculu BOPP lamine torbalar.",
        "capability": "FCL başına 6-8 ton. İstenilen kesim boyutlarında temin edilebilir.",
        "shippingInfo": "Düşük nem kontrollü kuru konteynerler ve sıcaklık korumalı hava kargo.",
        "features": [
          {
            "title": "Kayısı Dilimleri",
            "desc": "Yoğun meyve aroması ve canlı rengiyle yumuşak, doğal tatlı kayısı dilimleri."
          },
          {
            "title": "İncir Parçaları",
            "desc": "Yüksek lif içeriği ve karamelimsi tatlılığıyla aromatik kuru incir parçaları."
          },
          {
            "title": "Mango Şeritleri",
            "desc": "Tropikal kokusunu ve parlak altın rengini koruyan uzun kuru mango şeritleri."
          },
          {
            "title": "Papaya Cipsi",
            "desc": "İnce dokusu ve mikro besin zenginliği ile takdir edilen kurutulmuş papaya dilimleri."
          }
        ]
      }
    }
  },
  "myBookings": {
    "badge": "Kutsal Kayıtlar",
    "title": "Randevularım",
    "description":
      "Planlanmış yüksek titreşimli terapi seanslarınızı takip edin ve size özel rezidans makbuzlarınızı indirin veya paylaşın.",
    "paid": "Ödendi",
    "viewSlip": "Makbuzu Görüntüle",
    "noResidencies": "Planlanmış Rezidans Yok",
    "noSessions":
      "Henüz herhangi bir terapi seansı ayırtmadınız. Enerji alanınızı dengeleyin ve biyofrekanslarınızı bugün uyumlayın.",
    "scheduleSession": "Seans Planlayın",
    "downloadReceipt": "PDF Makbuzu İndir",
    "shareReceipt": "Makbuzu Paylaş",
    "bookingReference": "Randevu Referans Belgesi",
    "status": "Durum: Onaylanmış Ödenen Hesap",
    "bookingId": "Randevu No",
    "therapyType": "Terapi Türü",
    "date": "Tarih",
    "arrivalTime": "Varış Saati",
    "duration": "Süre",
    "customerEmail": "Müşteri E-Postası",
    "transactionId": "İşlem No",
    "amountPaid": "Ödenen Tutar",
    "generating": "Oluşturuluyor...",
    "downloadPdf": "Makbuzu İndir (PDF)",
    "close": "Kapat",
    "receiptDownloaded": "Makbuz başarıyla indirildi.",
    "receiptDownloadFailed": "PDF makbuzu oluşturulamadı.",
    "receiptShared": "Makbuz başarıyla paylaşıldı.",
    "receiptShareFailed": "Makbuz paylaşılamadı.",
    "receiptGenerateFailed": "Makbuz oluşturulamadı.",
    "receiptShareFailedFallback": "Makbuz paylaşılamadı.",
    "bachFlowerTherapy": "BACH ÇİÇEKLERİ TERAPİSİ"
  },
  "booking": {
    "clinic": "DHARAAVEDA WELLNESS",
    "sanctuary": "Titreşim Sığınağı",
    "desc": "Rahatlama, duygusal denge ve bütünsel esenliği desteklemek için tasarlanmış kişiselleştirilmiş sağlık seanslarını keşfedin. Terapilerimizi inceleyin ve randevu talebinizi iletin.",

    "confidential": "Gizliliğiniz",
    "confidentialDesc": "Randevu bilgileriniz en yüksek özen ve gizlilikle ele alınır.",
    "private": "Kişiye Özel Seanslar",
    "privateDesc": "Mevcut sağlık terapilerini keşfedin ve hedeflerinize en uygun seansı seçin.",
    "aligning": "Yükleniyor...",
    "scheduler": "Sağlık Seansı Randevusu",
    "title": "Terapi Randevusu Alın",
    "formDesc": "Tercih ettiğiniz terapiyi, tarihi ve saati seçin, ardından randevunuzu tamamlamak için iletişim bilgilerinizi girin.",
    "successTitle": "Randevu Talebi Alındı",
    "successDesc": "Teşekkür ederiz, {name}. {service} için randevu talebiniz başarıyla kaydedilmiştir.",
    "slipTitle": "Seans Randevu Özeti",
    "date": "Seans Tarihi",
    "hour": "Seans Süresi",
    "note": "Ek detaylar gerekirse ekibimiz telefon veya e-posta yoluyla sizinle iletişime geçecektir.",
    "anotherBtn": "Yeni Bir Seans Ayarlayın",
    "labelName": "Tam Adınız *",
    "labelEmail": "İletişim E-Posta Adresi *",
    "labelPhone": "Doğrudan Telefon *",
    "labelService": "Terapötik Uyumlanma *",
    "labelDate": "Rezidans Giriş Tarihi *",
    "labelTime": "Tercih Edilen Varış Saati *",
    "labelNotes": "Enerjetik belirtiler, stres tetikleyicileri veya beslenme tercihleri",
    "placeholderName": "Tam adınızı giriniz",
    "placeholderEmail": "E-posta adresinizi giriniz",
    "placeholderPhone": "Telefon numaranızı giriniz",
    "placeholderNotes": "Varsa özel durumlarınızı, tercihlerinizi veya sorularınızı belirtin (isteğe bağlı)",
    "errorFields": "Lütfen * ile işaretlenmiş tüm zorunlu alanları doldurunuz.",
    "submitting": "Randevu talebi gönderiliyor...",
    "submit": "Randevuya Devam Et",
    "loadingModalities": "Mevcut terapiler yükleniyor...",
    "pickSlot": "Saat aralığı seçiniz...",
    "slot1": "08:00 - Sabah Seansı",
    "slot2": "11:00 - Kuşluk Vakti Seansı",
    "slot3": "14:30 - Öğleden Sonra Seansı",
    "slot4": "17:30 - Akşam Seansı",

    "stepTherapy": "Terapi",
    "stepDate": "Tarih",
    "stepTime": "Saat",
    "stepDetails": "Detaylar",
    "stepPayment": "Ödeme",

    "selectTherapy": "Sığınak Terapinizi Seçin",
    "emotionalEnergy": "Duygusal & Enerjetik Yükseliş",
    "connectTherapist": "Mevcut seçenekleri ve size özel seansları değerlendirmek için terapistlerimizle iletişime geçebilirsiniz.",
    "session": "Seans",
    "choose": "Seç",

    "selectDate": "Seans Tarihini Seçin",
    "back": "Geri",
    "selectTimeSlot": "Müsait Zaman Dilimini Seçin",
    "selectedDate": "Seçilen Tarih",
    "change": "Değiştir",
    "loadingSlots": "Rezidans saatleri kontrol ediliyor...",
    "booked": "Dolu",
    "selected": "Seçildi",
    "available": "Müsait",

    "enterDetails": "Bilgilerinizi Girin",
    "fullName": "Tam Adınız *",
    "emailAddress": "E-Posta Adresi *",
    "mobileNumber": "Cep Telefonu Numarası *",
    "namePlaceholder": "Örn. Ahmet Yılmaz",
    "otpPlaceholder": "6 haneli doğrulama kodunu (OTP) girin",
    "sendOtp": "OTP Gönder",
    "sendingOtp": "OTP Gönderiliyor...",
    "verifyOtp": "OTP Doğrula",
    "verifyingOtp": "Doğrulanıyor...",
    "resendOtp": "OTP Tekrar Gönder",
    "emailVerified": "E-posta başarıyla doğrulandı",
    "notesLabel": "Belirtiler, notlar veya özel talepler (İsteğe bağlı)",
    "notesPlaceholder": "Belirtmek istediğiniz ayrıntıları veya özel gereksinimleri yazın...",
    "continueSummary": "Özete Devam Et",

    "healingSubtitle":
      "Doğal terapilerin içsel dengeyi yeniden kazandırdığı sakin bir şifa alanı.",

    "sunriseDewIntake": "Sabah Çiği Girişi",
    "solarZenithSync": "Güneş Zirvesi Senkronizasyonu",
    "afternoonStarlight": "Öğleden Sonra Yıldız Işığı",
    "wayanadSunsetCalm": "Wayanad Gün Batımı Sakinliği",
    "dateNoLongerAvailable":
      "Bu tarih artık müsait değildir. Lütfen bugün veya ileri bir tarih seçiniz."
  },
  "contact": {
    "accessLines": "DOĞRUDAN İLETİŞİM HATLARI",
    "council": "DharaAveda Heyeti ile İletişime Geçin",
    "desc": "İster büyük tonajlı baharat kargo gemilerinin organizasyonu olsun, ister kişiye özel klinik terapi konaklamalarının planlanması, temsilcilerimiz birinci sınıf destek sağlar.",
    "exportDesk": "İHRACAT LOJİSTİK MASASI",
    "cargoAffairs": "Emtia & Deniz Taşımacılığı İşlemleri",
    "sanctuaryAdmissions": "SIĞINAK VİLLALARI KABULÜ",
    "healingReserves": "Bütünsel Şifa Rezervasyonları",
    "responseRate": "Kargo komisyoncularımızın ortalama yanıt süresi 24 iş saatidir.",
    "transmissionSealed": "İletim Mühürlendi",
    "transmissionDesc": "Mesajınız, {name}, başarıyla iletilmiştir. İlgili bölümün koordinatörü en kısa sürede sizinle iletişime geçecektir.",
    "sendAnother": "Yeni Bir Mesaj Gönderin",
    "labelName": "Tam Adınız *",
    "labelEmail": "E-Posta Adresiniz *",
    "labelPhone": "Doğrudan Telefon Numaranız",
    "labelMessage": "Talepleriniz / Gereksinimleriniz *",
    "placeholderName": "Örn. Ahmet Yılmaz",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+91 9175462485",
    "placeholderMessage": "Baharat sevkiyatı gereksinimlerinizi, terapötik tercihlerinizi veya randevu sorularınızı belirtiniz...",
    "submit": "Mesajı Gönder",
    "transmitting": "Mesaj iletiliyor...",
    "errorFields": "Lütfen tüm zorunlu alanları doldurunuz.",
    "addressLine1": "B 501 Springwood, HP akaryakıt istasyonunun yakınında, Mharunji, Pune – 411057, Maharashtra, Hindistan",
    "addressLine2": "B 501 Springwood, HP akaryakıt istasyonunun yakınında, Mharunji, Pune – 411057, Maharashtra, Hindistan",
    "otpSend": "OTP Gönder",
    "otpSending": "Gönderiliyor",
    "otpVerified": "Doğrulandı",
    "otpHeading": "E-Posta Adresini Doğrulayın",
    "otpSentMessage": "6 haneli doğrulama kodu şu adrese gönderildi:",
    "otpPlaceholder": "6 haneli OTP giriniz",
    "otpVerify": "OTP Doğrula",
    "otpVerifying": "Doğrulanıyor",
    "otpResend": "OTP Tekrar Gönder",
    "otpRequired": "Talebinizi göndermeden önce lütfen e-posta adresinizi OTP ile doğrulayınız.",
    "phonePlaceholder": "Telefon numaranızı giriniz"
  },
  "testimonialTopics": {
    "backToWellness": "Sağlık Bölümüne Dön",
    "sectionLabel": "Danışan Deneyimleri",
    "pageTitle": "Ziyaretçilerimizin Deneyimlerini Keşfedin",
    "pageDescription":
      "İlgili konudaki danışan görüşlerini ve geri bildirimlerini okumak için bir başlık seçin.",
    "scrollHint": "← Tüm konuları görmek için kaydırın veya sürükleyin →",

    "topics": Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_TR[topic] || topic])
    )
  },
  "testimonials": {
    "back": "Geri",
    "sectionLabel": "Danışan Deneyimleri",
    "pageTitle": "Ziyaretçi ve Danışan Yorumları",
    "pageDescription":
      "Bütünsel terapilerimiz hakkında danışanlarımızın neler söylediğini keşfedin.",
    "storiesLabel": "Misafir Hikayeleri",
    "storiesTitle": "Gerçek Danışan Deneyimleri",
    "filterLabel": "Konuya Göre Filtrele",
    "loading": "Görüşler yükleniyor...",
    "empty": "Henüz danışan yorumu bulunmamaktadır.",
    "emptyTopic": "Bu konuya ait henüz bir yorum bulunamadı."
  },
  "product": {
    "extendedCatalogue": "GENİŞLETİLMİŞ KATALOG",
    "premiumItems": "Seçkin Ürünler",
    "viewProducts": "Ürünleri İnceleyin",
    "titleCatalogue": "Katalog",
    "modalCloseTitle": "Kataloğu Kapat",
    "aboutProduct": "Ürün Hakkında",
    "applications": "Kullanım Alanları",
    "keyFeatures": "Temel Özellikler",
    "shelfLifeStorage": "Raf Ömrü & Saklama",
    "storage": "Depolama Koşulları",
    "availableCurcuminGrades": "Mevcut Kurkumin Kalite Dereceleri",
    "qualityTesting": "Kalite & Laboratuvar Testleri",
    "benefitsHighCurcumin": "Yüksek Kurkuminli Zerdeçalın Faydaları",
    "gradeApplications": "Kalite Derecesi & Uygulamalar",
    "benefits": "Faydaları",
    "metadataOrigin": "MENŞEİ",
    "metadataPurity": "SAFLIK",
    "metadataGrade": "KALİTE DERECESİ",
    "metadataPackaging": "AMBALAJ",
    "availableCargo": "Mevcut Kargo Partileri",
    "minOrder": "Minimum Sipariş Miktarı",
    "pricingModel": "Fiyatlandırma Modeli",
    "sendInquiry": "Talep / Fiyat Teklifi İsteyin",
    "close": "Kapat",
    "apedaCompliant": "APEDA Uyumlu İhracat Kargo Standardı",
    "inquiryBadge": "ULUSLARARASI TİCARİ TALEP",
    "inquiryRequestQuote": "Fiyat Teklifi İsteyin",
    "inquiryDirectAccess": "Tarımsal ihracat masamıza doğrudan erişim:",
    "inquirySuccessTitle": "Teklif Talebi Kaydedildi",
    "inquirySuccessDesc": "Ticari talebiniz oluşturuldu. Bir kargo uzmanı spesifikasyonlarınızı 24 iş saati içinde inceleyecektir.",
    "inquiryCloseWindow": "Pencereyi Kapat",
    "inquiryLabelName": "Tam Adınız *",
    "inquiryLabelEmail": "Kurumsal E-Posta *",
    "inquiryLabelCompany": "Şirket / Kuruluş",
    "inquiryLabelQuantity": "Hedef Miktar (örn. Ton) *",
    "inquiryPlaceholderName": "Örn. Ahmet Yılmaz",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "Örn. Anadolu Gıda Ltd.",
    "inquiryPlaceholderQuantity": "Örn. 5 Ton",
    "inquiryMessageLabel": "Hedef Liman / Özel Ambalaj Talepleri",
    "inquiryPlaceholderMessage": "Özel vakum gereksinimlerini, tercih edilen limanları (örn. Mersin, Rotterdam) ve gerekli sertifikaları belirtiniz...",
    "inquiryLoggingSpecs": "Kargo verileri kaydediliyor...",
    "inquirySubmit": "Talebi Gönder",
    "inquiryErrorFields": "Lütfen tüm zorunlu alanları doldurunuz.",
    "more": "Daha Fazla",
    "less": "Daha Az",
    "availableForms": "MEVCUT FORMLAR",
    "spicesIntroduction": "Dharaaveda Global Exim'de, her sevkiyatta tutarlı kalite sunmak için titiz tedarik süreçlerini kontrollü işleme yöntemleriyle birleştiriyoruz. Ürünlerimiz, uluslararası gıda güvenliği ve ihracat standartlarını karşılamak üzere gerekli testler ve belgeler eşliğinde, en katı hijyen standartlarında işlenmektedir.\n\nTane baharatlardan ve aromatik bileşenlerden ince öğütülmüş mutfak tozlarına kadar; işleme, ambalajlama ve nakliye boyunca doğal lezzeti, aromayı, rengi ve besin değerini korumaya büyük önem veriyoruz.",
    "sendingOtp": "Gönderiliyor...",
    "verified": "Doğrulandı ✓",
    "sendOtp": "OTP Gönder",
    "orderType": "SİPARİŞ TÜRÜ",
    "sampleOrder": "Numune Siparişi",
    "actualOrder": "Asıl Sipariş",
    "targetQuantity": "HEDEF MİKTAR (KG)",
    "minimumQuantityPlaceholder": "En az 1 kg",
    "phonePlaceholder": "Telefon numaranızı giriniz",
    "emailVerificationOtp": "E-Posta Doğrulama Kodu (OTP)",
    "otpPlaceholder": "6 haneli OTP giriniz",
    "verifyingOtp": "Doğrulanıyor...",
    "verifyOtp": "OTP Doğrula",
    "emailVerified": "E-posta başarıyla doğrulandı"
  },
  "wellness": {
    "floatingCTAText": "Seans Ayarlayın",
    "heroBadge": "",
    "heroTitle": "İÇSEL DENGEYİ YENİDEN YAKALAYIN",
    "heroSubtitle": "Zihin, Beden ve Ruh İçin Şefkatli Destek",
    "heroDesc": "Bach Çiçek Özleri ve Rekkhanho terapisiyle duygusal esenliğe kişiselleştirilmiş bir yaklaşımı keşfedin.\n\nBach Çiçekleri Terapisi; stres, endişe, kaygı, tükenmişlik veya özgüven eksikliği gibi duygusal dengesizlikleri dönüştürmek için nazik bir yol sunar. Rekkhanho Terapisi ise derin rahatlama ve içsel uyumu teşvik eden sakinleştirici bir şifa deneyimi sağlar.\n\nDurun. Nefes alın. Kendinizle yeniden bağ kurun.",
    "heroExploreBtn": "Terapilerimizi Keşfedin",

    "modalitiesBadge": "KİŞİYE ÖZEL ESENLİK",
    "modalitiesTitle": "Sağlık ve Terapi Hizmetlerimiz",
    "modalitiesDesc": "Mevcut sağlık seçeneklerimizi keşfedin ve hedeflerinize en uygun seansı belirlemek için ekibimizle görüşün.",
    "modalityNoServices": "Sağlık hizmetleri hazır olduğunda burada listelenecektir.",
    "modalityTimelineTitle": "Seans Süreci Akışı",
    "modalityRequestBtn": "Seans Talebinde Bulunun",
    "modalityResidence": "TERAPİ REZİDANSI",
    "bookingConsultation": "Danışmanlık Ayarlayın",
    "scheduleHealingSession": "Şifa Seansı Planlayın",
    "requestAppointment": "Randevu Talep Edin",
    "viewAllTestimonials": "Tüm Danışan Yorumlarını Görüntüle",
    "customizedSessionNote": "Mevcut hizmetler ve kişiye özel seanslar için lütfen terapistlerimizle iletişime geçin.",

    "testimonialsBadge": "MÜŞTERİ GERİ BİLDİRİMLERİ",
    "testimonialsTitle": "Ziyaretçilerimizin Deneyimleri",
    "testimonialsNoData": "Danışan değerlendirmeleri geldikçe burada görüntülenecektir.",
    "ratingTitle": "Müşteri Memnuniyet Puanı",
    "ratingSub": "{count} doğrulanmış müşteri değerlendirmesine dayanmaktadır.",
    "writeReview": "Yorum Yazın",

    "reviewsBadge": "DANIŞAN YORUMLARI",
    "reviewsTitle": "Geri Bildirimler & Yorumlar",
    "reviewsDesc": "Sosyal ağlardan ve değerlendirme platformlarından danışanlarımızın gerçek geri bildirimlerini inceleyin.",
    "reviewsEmpty": "Henüz herhangi bir değerlendirme yüklenmedi.",
    "reviewsExpand": "Görseli Büyüt",
    "badgeWhatsapp": "WhatsApp Değerlendirmesi",
    "badgeInstagram": "Instagram Değerlendirmesi",

    "aboutBadge": "KURUCU & WELLNESS TERAPİSTİ",
    "aboutPhilosophyTitle": "Bütünsel Esenliğe Doğru Yolculuğumuz",
    "aboutDefaultRole": "Kurucu & Wellness Terapisti",
    "aboutDefaultText": "Vikranti, kadim şifa gelenekleri, Reiki ve Bach Çiçek Terapisi konusunda derin uzmanlığa sahip deneyimli bir terapisttir.",
    "aboutDefaultPhilosophy": "Yaklaşımımız rahatlama, öz farkındalık ve kişisel yenilenme için güvenli ve huzurlu bir alan sunar.",

    "faqBadge": "SIKÇA SORULAN SORULAR",
    "faqTitle": "Wellness SSS",
    "faqDesc": "Sağlık hizmetlerimiz, seans formatları ve randevu süreciyle ilgili sıkça sorulan soruların yanıtlarını bulun.",
    "faqItems": [
      {
        "question": "Rekkhanho ile Bach Çiçek Terapisi arasında nasıl seçim yapabilirim?",
        "answer": "İlk görüşmenizde kişisel hedeflerinizi ve ihtiyaçlarınızı değerlendirin. Ekibimiz yöntemleri açıklayacak ve sizin için en uygun yaklaşımı seçmenize yardımcı olacaktır."
      },
      {
        "question": "Seanslar yüz yüze mi yoksa çevrim içi mi gerçekleştiriliyor?",
        "answer": "Kullanılabilirlik seçilen terapi türüne bağlıdır. Seansınızın yüz yüze mi yoksa uzaktan mı gerçekleştirilebileceğini öğrenmek için lütfen ekibimizle iletişime geçin."
      },
      {
        "question": "Sağlık seansları tıbbi tedavilerin yerine geçer mi?",
        "answer": "Sağlık hizmetlerimiz kişisel esenliği destekleyici niteliktedir ve asla tıbbi teşhis veya tedavilerin yerine geçmez. Sağlık sorunlarınız için daima uzman hekiminize danışınız."
      }
    ],

    "locationBadge": "KONUMUMUZ",
    "locationTitle": "Şifa Merkezimiz",
    "locationDesc": "Sığınağımız Wayanad, Kerala'da yer almaktadır. Konum detayları, ulaşım ve randevular için ekibimize ulaşabilirsiniz.",
    "locationBanner": "Wayanad, Kerala, Hindistan",

    "visitorEcho": "Ziyaretçi Yankısı",
    "shareReview": "Deneyiminizi Paylaşın",
    "feedbackGuideline": "Geri bildiriminiz hizmetlerimizi sürekli geliştirmemize yardımcı olur. Yorumlar yayınlanmadan önce kısa bir moderasyon kontrolünden geçer.",
    "labelResonanceRating": "Puanınız *",
    "labelSilhouette": "Profil Görseli Seçin (İsteğe bağlı)",
    "placeholderReview": "Deneyiminizi bizimle paylaşın...",
    "btnSubmitReview": "Yorumu Gönder",
    "btnDiscard": "Vazgeç",
    "reviewSuccessTitle": "Yorumunuz Alındı",
    "reviewSuccessDesc": "Geri bildiriminiz için teşekkür ederiz. Kısa bir incelemenin ardından sitede yayınlanacaktır.",
    "btnPerfect": "Tamamla",
    "reviewTransmitting": "Gönderiliyor...",
    "reviewNameLabel": "Tam Adınız *",
    "reviewCityLabel": "Şehir / Ülke (İsteğe bağlı)",
    "reviewAvatarLabel": "Veya özel fotoğraf bağlantısı (URL) girin...",
    "reviewTitleDefault": "Wellness Danışanı",
    "reviewErrorName": "Tam ad gereklidir",
    "reviewErrorContent": "Yorum metni gereklidir",
    "reviewErrorRating": "Değerlendirme 1 ile 5 yıldız arasında olmalıdır",
    "serviceBookBtn": "Danışmanlık Ayarlayın",
    "serviceScheduleBtn": "Şifa Seansı Planlayın",
    "serviceRequestBtn": "Randevu Talep Edin",

    "closeScheduler": "Planlayıcıyı Kapat",
    "bookingLoading": "Randevu sihirbazı yükleniyor...",

    "footerCtaEyebrow": "İçsel Dengelenmenizi Başlatın",
    "footerCtaTitle": "Gerçek Titreşimsel Ritminizi Yeniden Bulmaya Hazır mısınız?",
    "footerCtaDesc": "İster Bach çiçekleri ile duygusal güçlenme ister derin Reiki uyumlaması olsun; usta terapistlerimiz sizi kendi rezonansınıza geri döndürür. Orman bahçelerimizdeki kontenjanlar sınırlıdır.",
    "footerCtaButton": "Şifa Seansı Ayarlayın",

    "reviewModalEyebrow": "Sığınak Rezonansı",
    "reviewModalTitle": "Değerlendirmenizi Paylaşın",
    "reviewModalDesc": "Deneyimleriniz topluluğumuzu zenginleştirir ve moderatörümüz tarafından incelenir.",

    "reviewCityPlaceholder": "Örn. İstanbul, Türkiye",
    "reviewMessagePlaceholder": "Yorumunuz *",
    "reviewPhotoPlaceholder": "Veya fotoğraf URL'si yapıştırın...",
    "reviewRatingSuffix": "Yıldız",

    "ratingSubtitle": "Doğrulanmış {count} rezonans değerlendirmesine dayanmaktadır.",

    "aboutFounderName": "Dr. Vikranti",
    "aboutFounderRole": "Kurucu & Rezonans Simyacısı",
    "aboutFounderDescription": "Vikranti, biyofield şifası ve adaptojenik botanik alanında köklü aile geleneğine sahip manevi bir terapisttir. Batı Ghats ustalarından aldığı kadim bilgiler, Usui Shiki Ryoho Reiki ve klasik Edward Bach Terapisi sertifikalarıyla DharaAveda'nın yenilenme programlarını yönetmektedir.",
    "aboutPhilosophyQuote": "Şifa, eylemlerimizin arasındaki sessizlikte gerçekleşir. Size esenliği dayatmıyoruz; zihinsel yorgunluk, stres ve tortu perdelerini kaldırıyoruz ki öz yaşam enerjiniz yeniden özgürce aksın.",

    "scrollLeftLabel": "Sola kaydır",
    "scrollRightLabel": "Sağa kaydır",

    "expandedReviewImageLabel": "Büyütülmüş Değerlendirme Görünümü",
    "closeImagePreviewLabel": "Görsel önizlemesini kapat",
    "reviewMessageLabel": "Değerlendirme Metni *"
  },
  "seo": {
    "homeTitle": "Baharat, Kurutulmuş Sebze Tozları, Panchgavya & Gomay Ürünleri Tedarikçisi Hindistan | Dharaaveda",
    "homeDesc": "Dharaaveda Global Exim, küresel B2B alıcılar için Hint ihracat baharatları, kurutulmuş meyve tozları, moringa, Panchgavya kompostu, Gomay heykelleri, Diyalar, Havan Samagri ve Dhoop tedarik eder.",
    "exportTitle": "Kurutulmuş Meyve Tozları Tedarikçisi ve İhracatçısı Hindistan | Püskürtme ve Dondurarak Kurutulmuş | Dharaaveda",
    "exportDesc": "Dharaaveda Global Exim, küresel endüstri için kurutulmuş meyve tozları, püskürtme ve dondurarak kurutulmuş gıda bileşenleri, moringa yaprağı tozu, baharatlar ve Panchgavya ürünleri ihraç eder.",
    "exportKeywords": "Meyve tozu tedarikçisi Hindistan, Meyve tozu ihracatçısı, Püskürtmeyle kurutulmuş meyve tozu, Dondurularak kurutulmuş meyve tozu, Moringa tedarikçisi Hindistan, Moringa ihracatçısı, Panchgavya ürünleri, Gomay ürünleri, Havan Samagri, Baharat tedarikçisi Hindistan, Hint baharatları ihracatı",
    "wellnessTitle": "Yenileyici Kuantum Sığınağı & Terapiler | DharaAveda",
    "wellnessDesc": "Wayanad, Kerala'daki dağ sığınağımızda Usui Reiki, Bach Çiçekleri Danışmanlığı ve 432Hz ses terapisini deneyimleyin.",
    "bookingTitle": "Rezidans Seansınızı Planlayın | DharaAveda",
    "bookingDesc": "Reiki, Bach Çiçek Terapisi veya ses şifası için gizli kabul seansınızı ayırtın.",
    "contactTitle": "İhracat ve Ticaret Masası ile İletişime Geçin | Dharaaveda Global Exim",
    "contactDesc": "Toptan ihracat siparişleri, özel ambalajlama ve uluslararası dağıtım için Dharaaveda Global Exim ile iletişime geçin."
  },
  "products": {
    "categories": {
      "spices": {
        "title": "Baharatlar & Çeşniler",
        "desc": "Tane Baharatlar • Baharat Tozları • Pul • Granül • Masala Karışımları • Özel Çeşniler • Toptan & İhracat Tedariki. Vedik standartlarda aromalar, acı baharatlar ve en katı mikrobiyolojik güvenlik standartlarında öğütülmüş seçkin mutfak tozları."
      },
      "veg_powders": {
        "title": "Kurutulmuş Sebze Tozları",
        "desc": "Doğanın İyiliği, Ustalıkla Korunmuş\n\nDharaaveda Global Exim, modern kurutma teknolojisiyle taze sebzelerden özenle üretilmiş birinci sınıf kurutulmuş sebze tozları sunar. Ürünlerimiz renk, aroma, lezzet ve besin değerlerini korur; gıda ve endüstriyel uygulamalar için idealdir."
      },
      "fruit_powders": {
        "title": "Kurutulmuş Meyve Tozları",
        "desc": "Hindistan'dan Meyve Tozları Tedarikçisi ve İhracatçısı | İnce, Püskürtme ve Dondurarak Kurutulmuş Tozlar\n\nDharaaveda Global Exim, küresel gıda, içecek ve nutrasötik endüstrisi için kurutulmuş meyve tozları, ince meyve bileşenleri ve smoothie karışımları tedarik eder."
      },
      "moringa": {
        "title": "Moringa Ürünleri",
        "desc": "Hindistan'dan Moringa Ürünleri Tedarikçisi ve İhracatçısı\n\nDharaaveda Global Exim, dünya çapındaki B2B alıcılar için ihracat kalitesinde Moringa yaprağı tozu, pulları, çayı, tohumları ve tohum yağı sunar."
      },
      "seeds": {
        "title": "Tohumlar & Çekirdekler",
        "desc": "Dharaaveda Global Exim, Hindistan'daki sertifikalı ortak çiftliklerden doğrudan ihracat kalitesinde seçkin tohumlar tedarik eder. Her parti, saflığı ve APEDA uyumunu garanti etmek için elenir, temizlenir ve hijyenik olarak paketlenir."
      },
      "dehydrated_veg": {
        "title": "Kurutulmuş Sebzeler",
        "desc": "Hindistan'ın güvenilir kaynaklarından temin edilen, tat, koku ve rengini korumak için özenle işlenmiş kaliteli kurutulmuş sebzeler. Gıda üreticileri, HoReCa ve uluslararası distribütörler için mükemmeldir."
      },
      "dehydrated_fruits": {
        "title": "Kurutulmuş Meyveler",
        "desc": "Dharaaveda Global Exim, gıda ve içecekler için uzun raf ömrüne sahip, karakteristik aroma ve lezzetini koruyan seçkin kuru meyveler sunar."
      },
      "panchgavya": {
        "title": "Panchgavya & Gomay Ürünleri",
        "desc": "Hindistan'dan Panchgavya ve Gomay Ürünleri Üreticisi ve İhracatçısı\n\nDharaaveda Global Exim; organik gübre, kompost, Gomay Ganeşa heykelleri, Diyalar, Havan odunları, Havan Samagri, Dhoop ve tütsü çubukları gibi geleneksel Panchgavya ve Gomay ürünlerinin küresel pazara öncü üreticisi ve ihracatçısıdır."
      }
    },
    "items": {
      /* ==================== 1. BAHARATLAR & ÇEŞNİLER ==================== */
      "s-turmeric": {
        "name": "Zerdeçal Tozu",
        "desc": "Dharaaveda Global Exim, gıda, nutrasötik ve sağlık uygulamaları için özenle seçilmiş hammaddelerden ve ayarlanabilir kurkumin seviyelerinden üretilen en yüksek kalitede organik Hint zerdeçal tozu sunmaktadır.",
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan (Seçkin zerdeçal yetiştirme bölgelerinden)",
          "availableForms": ["İnce Toz", "Bütün Zerdeçal Parmakları", "Cilalı Zerdeçal Parmakları", "Zerdeçal Granülü", "Özel Öğütme Dereceleri"],
          "packaging": "25 kg & 50 kg gıdaya uygun torbalar • İç astarlı PP torbalar • Kraft torbalar • Özel marka & dökme kargo",
          "purity": "Analiz Sertifikalı (COA) %100 organik & laboratuvar onaylı",
          "grade": "Standart (Kurkumin %3,5+) • Premium Yüksek Kurkumin (Kurkumin %7+)",
          "minOrder": "100 Kilogram"
        },
        "details": {
          "about": "Zerdeçal tozumuz, canlı rengini, karakteristik aromasını ve aktif bileşenlerini korumak için hijyenik koşullarda özenle seçilmiş zerdeçal köklerinden hassas bir şekilde işlenir.",
          "availableCurcuminGrades": "• Standart Kalite: Kurkumin %3,5+\n• Premium Yüksek Kurkumin Kalitesi: Kurkumin %7+\n(Kesin spesifikasyon parti bazlı laboratuvar analizleri/COA ile belgelenir)",
          "qualityTesting": "İhracat gereksinimleri için ürün şu testlere tabi tutulabilir:\n• Kurkumin içeriği\n• Pestisit kalıntıları\n• Ağır metaller\n• Aflatoksinler\n• Mikrobiyolojik parametreler\n• Nem oranı\nPartiye özel Analiz Sertifikası (COA) ve uyumluluk belgeleri müşteri talebine göre sağlanır.",
          "benefitsHighCurcumin": "Zerdeçal doğal olarak kurkuminoidler içerir; kurkumin en önemli biyoaktif bileşendir. Daha yüksek kurkumin değerleri, bu hayati besinlerin son derece konsantre bir kaynağını sunar.",
          "gradeApplications": "• Standart Zerdeçal Tozu (Kurkumin %3,5+): Gıda, baharat karışımları, soslar, atıştırmalıklar\n• Premium Yüksek Kurkuminli Zerdeçal Tozu (Kurkumin %7+): Fonksiyonel gıdalar ve farmasötik formülasyonlar"
        }
      },
      "s-redchilli": {
        "name": "Kırmızı Acı Biber Tozu",
        "desc": "Uluslararası alıcılar için canlı doğal renge ve esnek acılık derecelerine sahip Guntur Sannam Kırmızı Biber Tozu.",
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Guntur Bölgesi, Hindistan",
          "availableForms": ["İnce Toz", "Orta Öğütme", "İri Çekilmiş", "Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel büyük ve küçük ambalajlar",
          "purity": "Aflatoksin ve Sudan Boyası içermez",
          "grade": "Keşmir Parlak Kırmızı Seçkisi",
          "minOrder": "500 Kilogram"
        }
      },
      "s-coriander": {
        "name": "Kişniş Tozu",
        "desc": "Tam aroması, otantik tadı ve tutarlı üstün kalitesiyle seçilmiş kişniş tohumlarından üretilmiştir. Gıda üreticileri ve işleyicileri için idealdir.",
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Rajasthan & Madhya Pradesh, Hindistan",
          "availableForms": ["İnce Toz", "İri Çekilmiş Toz", "Bütün Kişniş Tohumları"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlama seçenekleri",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "İhracat Kalitesi • Makinede Temizlenmiş",
          "minOrder": "500 Kilogram"
        }
      },
      "s-cumin": {
        "name": "Kimyon Tozu",
        "desc": "Topraksı-sıcak aroması ve doğal tazeliğiyle seçkin kimyon tohumlarından ince öğütülmüştür. Baharat karışımlarında ve hazır yemeklerde çok yönlü kullanım.",
        "details": {
          "applications": "• Gıda işleme\n• Baharat karışımları\n• Çeşniler\n• Hazır yemekler\n• Soslar\n• Atıştırmalıklar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Gujarat & Rajasthan, Hindistan",
          "availableForms": ["İnce Toz", "Orta Öğütme", "Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlama seçenekleri",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "s-blackpepper": {
        "name": "Siyah Tane Karabiber",
        "desc": "Yoğun aroması, belirgin acılığı ve yüksek piperin içeriğiyle seçkin karabiber taneleri. Gastronomi, endüstri ve ihracat için mükemmeldir.",
        "details": {
          "applications": "• Gıda işleme\n• Baharat karışımları\n• Çeşniler\n• Marinatlar\n• Farmasötikler\n• Nutrasötikler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Kerala & Karnataka, Hindistan",
          "availableForms": ["Bütün Tane Biber", "Kırık Biber", "Öğütülmüş Biber", "İri Çekilmiş"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "NABL laboratuvarında test edilmiş • Alıcı talebine göre nem oranı",
          "grade": "İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "s-cardamom": {
        "name": "Kakule",
        "desc": "Hindistan'ın ünlü yetiştirme bölgelerinden büyüleyici aroması ve canlı rengiyle birinci sınıf yeşil kakule. Fırıncılık, şekerleme ve sıcak içecekler için uygundur.",
        "details": {
          "applications": "• Gıda işleme\n• Baharat karışımları\n• Unlu mamuller\n• Şekerlemeler\n• İçecekler\n• Farmasötikler\n• Ayurveda"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Idukki, Kerala, Hindistan",
          "availableForms": ["Bütün Yeşil Kakule", "Kakule Tohumları", "Kakule Tozu"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalaj seçenekleri",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Dolgun Yeşil Kakule (Bold Green)",
          "minOrder": "200 Kilogram"
        }
      },
      "s-cloves": {
        "name": "Karanfil",
        "desc": "Yüksek doğal yağ içeriği, yoğun baharat kokusu ve zengin lezzetiyle özenle seçilmiş aromatik karanfiller.",
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Kerala & Tamil Nadu, Hindistan",
          "availableForms": ["Karanfil Tozu", "Karanfil Parçaları", "Bütün Karanfil"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalaj seçenekleri",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Elle Seçilmiş Bütün Karanfil",
          "minOrder": "200 Kilogram"
        }
      },
      "s-cinnamon": {
        "name": "Tarçın",
        "desc": "Sıcak-tatlı aroması ve zarif lezzetiyle seçkin tarçın; fırıncılık, gastronomi ve çay üretimi için hijyenik olarak hazırlanmıştır.",
        "details": {
          "applications": "• Gıda işleme\n• Unlu mamuller\n• Şekerlemeler\n• İçecekler\n• Baharat karışımları\n• Farmasötikler\n• Ayurveda"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Kerala & Tamil Nadu, Hindistan",
          "availableForms": ["Bütün Çubuklar", "Kırık Çubuklar", "Tarçın Tozu", "Tarçın Kırpıntıları"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "İnce Alba Çubukları",
          "minOrder": "500 Kilogram"
        }
      },
      "s-nutmeg": {
        "name": "Muskat (Küçük Hindistan Cevizi)",
        "desc": "Cevizsi-sıcak kokusu ve doğal tazeliğiyle seçkin muskat cevizleri; kaliteli hamur işleri, içecekler ve gurme yemekler için idealdir.",
        "details": {
          "applications": "• Gıda işleme\n• Unlu mamuller\n• Şekerlemeler\n• İçecekler\n• Baharat karışımları\n• Farmasötikler\n• Ayurveda"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Kerala, Hindistan",
          "availableForms": ["Bütün Muskat", "Muskat Tozu", "Kırık Muskat"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "İhracat Kalitesi Bütün Muskat",
          "minOrder": "100 Kilogram"
        }
      },
      "s-staranise": {
        "name": "Yıldız Anason",
        "desc": "Eşsiz yıldız formu ve anasonlu-tatlı kokusuyla aromatik yıldız anason; özenle elenmiş ve işlenmiştir.",
        "details": {
          "applications": "• Mutfak & Aşçılık\n• Baharat karışımları\n• Bitkisel ürünler\n• İçecekler\n• Farmasötikler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Arunachal Pradesh & Kuzeydoğu Hindistan",
          "availableForms": ["Bütün", "Kırık", "Toz"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "İhracat Kalitesi Bütün Yıldız Anason",
          "minOrder": "100 Kilogram"
        }
      },
      "s-fennel": {
        "name": "Rezene Tohumu",
        "desc": "Canlı yeşil rengi ve taze lezzetiyle tatlı-aromatik rezene tohumları; mutfakta ve geleneksel bitkisel tıpta büyük takdir görmektedir.",
        "details": {
          "applications": "• Gıda işleme\n• Baharat karışımları\n• Unlu mamuller\n• Şekerlemeler\n• İçecekler\n• Bitkisel ürünler\n• Ayurveda"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Rajasthan & Gujarat, Hindistan",
          "availableForms": ["Bütün Rezene Tohumları", "Rezene Tozu", "Kırık Rezene"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "İhracat Kalitesi Yeşil Rezene Tohumları",
          "minOrder": "100 Kilogram"
        }
      },
      "s-mustard": {
        "name": "Hardal Tohumu",
        "desc": "Hindistan'ın geleneksel üretim alanlarından yüksek yağ içeriğine ve karakteristik keskinliğe sahip baharatlı hardal tohumları.",
        "details": {
          "applications": "• Gıda işleme\n• Baharat karışımları\n• Turşular\n• Çeşniler\n• Yağ üretimi\n• Marinatlar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Rajasthan & Uttar Pradesh, Hindistan",
          "availableForms": ["Bütün Hardal Tohumu", "Hardal Tozu", "Kırık Hardal"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "İhracat Kalitesi Bütün Hardal Tohumları",
          "minOrder": "100 Kilogram"
        }
      },
      "s-bayleaves": {
        "name": "Defne Yaprağı (Tejpatta)",
        "desc": "Çorbalar, köriler, pilavlar ve et suları için zarif bitkisel aromalara sahip aromatik Hint defne yaprakları (Tejpatta).",
        "details": {
          "applications": "• Gıda işleme\n• Baharat karışımları\n• Çorbalar\n• Köriler\n• Pirinç yemekleri\n• Çeşniler\n• Bitkisel ürünler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Uttarakhand & Himachal Pradesh, Hindistan",
          "availableForms": ["Bütün Yapraklar", "Kırılmış Yapraklar", "Defne Yaprağı Tozu"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel toptan ambalaj",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "s-garammasala": {
        "name": "Garam Masala",
        "desc": "Dengeli sıcak aroması ve geleneksel lezzet derinliğiyle seçkin bütün baharatlardan ustalıkla harmanlanmış baharat karışımı.",
        "details": {
          "applications": "• Yemek pişirme\n• Köriler\n• Soslar\n• Marinatlar\n• Atıştırmalıklar\n• Hazır yemekler\n• Gıda işleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "İri Karışım", "Özel Karışımlar"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Baharat Karışımı",
          "minOrder": "100 Kilogram"
        }
      },
      "s-mixedspice": {
        "name": "Özel Baharat Karışımları",
        "desc": "Dünya genelindeki restoran zincirleri, gıda markaları ve toptancılar için seçkin hammaddelerden özel olarak formüle edilmiş baharat karışımları.",
        "details": {
          "applications": "• Gıda işleme\n• Hazır karışımlar\n• Çeşniler\n• Marinatlar\n• Atıştırmalıklar\n• Soslar\n• Gastronomi & Catering"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "İri Karışım", "Özel Formülasyonlar"],
          "packaging": "25 kg çok katlı kraft torbalar • Dökme ve özel marka ambalajları",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Baharat Karışımı",
          "minOrder": "100 Kilogram"
        }
      },
      "s-kalamasala": {
        "name": "Kala Masala",
        "desc": "Dharaaveda Kala Masala, koyu rengi, zengin aroması ve katkısız hafif acılığıyla kavrulmuş bütün baharatlardan elde edilen geleneksel bir Maharaştra baharat karışımıdır.",
        "details": {
          "applications": "• Maharaştra körileri ve sosları\n• Sebze yemekleri\n• Misal, Usal & Zunka\n• Sokak lezzetleri\n• Pilav & Pulao\n• Mercimek yemekleri\n• Otel ve restoran mutfakları\n• Hazır yemekler & gıda endüstrisi"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan – Maharashtra",
          "availableForms": ["İnce Toz", "Orta Öğütme", "Özel Öğütme Dereceleri"],
          "packaging": "Perakende & Toptan Ambalajlar: 20 g • 50 g • 100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 25 kg",
          "purity": "Saf Otantik Baharat Karışımı • Dolgu maddesi içermez",
          "grade": "Premium Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "200 Kilogram"
        }
      },

      /* ==================== 2. KURUTULMUŞ SEBZE TOZLARI ==================== */
      "vp-beetroot": {
        "name": "Pancar Tozu",
        "desc": "Smoothie'ler, fırıncılık, gıdalar ve doğal renk vericiler için zengin doğal rengi ve ince lezzetiyle kaliteli kırmızı pancardan elde edilmiştir.",
        "details": {
          "applications": "• Sağlıklı gıdalar\n• İçecekler\n• Smoothie'ler\n• Unlu mamuller\n• Gıda işleme\n• Nutrasötikler\n• Doğal gıda renklendiricileri"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-tomatopowder": {
        "name": "Domates Tozu",
        "desc": "Güneşte olgunlaşmış domateslerden üretilmiş, tazeliği, aromayı ve likopen içeriğini korumak için nazikçe kurutulmuş ve ince öğütülmüştür.",
        "details": {
          "applications": "• Çorbalar\n• Soslar\n• Ketçap\n• Çeşniler\n• Atıştırmalıklar\n• Hazır gıdalar\n• Hazır menüler\n• Unlu mamuller\n• Nutrasötikler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Özel Öğütme Dereceleri"],
          "packaging": "1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Özel ambalajlar",
          "purity": "%100 Saf Domates Tozu – Yapay katkı maddesi içermez",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-potato": {
        "name": "Patates Tozu",
        "desc": "Çorbalar, püreler, hamurlar ve atıştırmalıklar için doğal lezzeti ve güvenilir bağlayıcı gücüyle pürüzsüz, iyi çözünür patates tozu.",
        "details": {
          "applications": "• Gıda işleme\n• Çorbalar\n• Soslar\n• Atıştırmalıklar\n• Unlu mamuller\n• Hazır karışımlar\n• Pratik yemekler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-garlic": {
        "name": "Sarımsak Tozu",
        "desc": "Çeşniler ve soslar için yoğun aroması ve hızlı çözünürlüğüyle ince toz haline getirilmiş seçkin sarımsak dişleri.",
        "details": {
          "applications": "• Gıda işleme\n• Çeşniler\n• Baharat karışımları\n• Soslar\n• Atıştırmalıklar\n• Hazır yemekler\n• Unlu mamuller"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "İri Toz", "Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-ginger": {
        "name": "Zencefil Tozu",
        "desc": "Çaylar, unlu mamuller, çeşniler ve bütünsel sağlık ürünleri için ısıtıcı acılığıyla taze rizomlardan elde edilen aromatik zencefil tozu.",
        "details": {
          "applications": "• Gıda işleme\n• İçecekler\n• Unlu mamuller\n• Baharat karışımları\n• Çeşniler\n• Nutrasötikler\n• Ayurveda"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "İri Toz", "Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-onion": {
        "name": "Soğan Tozu",
        "desc": "Soslar, çorbalar ve atıştırmalık baharatları için özenle ayıklanmış soğanlardan elde edilen tam kıvamında, tatlımsı-baharatlı soğan tozu.",
        "details": {
          "applications": "• Gıda işleme\n• Çeşniler\n• Baharat karışımları\n• Çorbalar\n• Soslar\n• Atıştırmalıklar\n• Hazır yemekler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "İri Toz", "Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-spinach": {
        "name": "Ispanak Tozu",
        "desc": "Makarnalar, hamurlar ve sağlıklı içecekler için klorofil, demir ve lif içeriğini koruyacak şekilde nazikçe kurutulmuş taze ıspanak yaprakları.",
        "details": {
          "applications": "• Nutrasötikler & Besin Takviyeleri\n• Smoothie'ler & Fonksiyonel İçecekler\n• Çorbalar & Soslar\n• Unlu Mamuller & Hamur İşleri\n• Erişteler & Hazır Yemekler\n• Çeşniler & Karışımlar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-carrot": {
        "name": "Havuç Tozu",
        "desc": "Çorbalar, bebek mamaları, smoothie'ler ve unlu mamul karışımları için beta-karoten bakımından zengin, ince öğütülmüş taze havuç tozu.",
        "details": {
          "applications": "• Besin Takviyeleri & Nutrasötikler\n• Çorbalar & Soslar\n• Fırıncılık & Şekerleme\n• Hazır Karışımlar\n• Bebek Maması Formülasyonları\n• Smoothie'ler & Canlandırıcı İçecekler\n• Makarna, Erişte & Atıştırmalıklar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-cabbage": {
        "name": "Lahana Tozu",
        "desc": "Hazır çorbalar, erişte karışımları, çeşniler ve endüstriyel hazır gıdalar için taze beyaz lahanadan üretilmiş ince lahana tozu.",
        "details": {
          "applications": "• Çorbalar & Soslar\n• Çeşni & Baharat Karışımları\n• Hazır Karışımlar\n• Pratik Yemekler\n• Unlu Mamuller & Tuzlu Atıştırmalıklar\n• Erişteler & Pratik Gıdalar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Talep Üzerine Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-moringa": {
        "name": "Moringa Sebze Tozu (Drumstick)",
        "desc": "Fonksiyonel gıdalar ve çorbalar için besin profilini koruyacak şekilde işlenmiş taze moringa meyve/sebze kabuklarından elde edilmiştir.",
        "details": {
          "applications": "• Çorbalar & Soslar\n• Çeşni & Baharat Karışımları\n• Hazır Karışımlar\n• Hazır Yemekler\n• Unlu Mamuller & Tuzlu Atıştırmalıklar\n• Fonksiyonel Gıda Formülasyonları"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Talep Üzerine Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-greenchilli": {
        "name": "Yeşil Biber Tozu",
        "desc": "Marinatlar, atıştırmalıklar ve soslar için canlı yeşil rengi ve taze acılığıyla ince toz halinde kurutulmuş taze yeşil biberler.",
        "details": {
          "applications": "• Çorbalar & Soslar\n• Çeşni & Baharat Karışımları\n• Hazır Karışımlar\n• Hazır Yemekler\n• Tuzlu Atıştırmalıklar\n• Dondurulmuş & Hazır Gıdalar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Talep Üzerine Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-corianderleaf": {
        "name": "Kişniş Yaprağı Tozu",
        "desc": "Soslar ve mezeler için taze otsu kokusu ve doğal yeşil rengiyle ince toz haline getirilmiş, nazikçe kurutulmuş kişniş yaprakları.",
        "details": {
          "applications": "• Çorbalar & Soslar\n• Çeşni & Baharat Karışımları\n• Hazır Karışımlar\n• Hazır Yemekler\n• Atıştırmalıklar & Çerezler\n• Marinatlar & Salata Sosları"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Talep Üzerine Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-mintpowder": {
        "name": "Nane Tozu",
        "desc": "İçecekler, çaylar, Hint turşuları (chutney) ve çeşniler için canlandırıcı aroması ve ferahlatıcı tadıyla kurutulmuş nane yapraklarından üretilmiştir.",
        "details": {
          "applications": "• Çeşniler\n• Baharat Karışımları\n• İçecekler\n• Bitki Çayları\n• Chutney & Soslar\n• Atıştırmalıklar\n• Sağlık Formülasyonları"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Orta Öğütme", "Özel Öğütme Dereceleri"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 10 kg • 20 kg • 25 kg • Özel Ambalajlar",
          "purity": "%100 Saf Nane Tozu – Yapay katkı maddesi içermez",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      /* ==================== 3. KURUTULMUŞ MEYVE TOZLARI ==================== */
      "fp-banana": {
        "name": "Muz Tozu",
        "desc": "Unlu mamuller, bebek mamaları ve smoothie'ler için doğal tatlılığı, aromayı ve besin maddelerini koruyacak şekilde güneşte olgunlaşmış muzlardan nazikçe kurutulmuştur.",
        "details": {
          "applications": "• Besin Takviyeleri & Nutrasötikler\n• Bebek Maması & Çocuk Beslenmesi\n• Smoothie'ler & Fonksiyonel İçecekler\n• Fırıncılık & Şekerleme\n• Süt Ürünleri & Dondurma\n• Hazır Karışımlar\n• Kahvaltılık Gevrekler\n• Gıda İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Talep Üzerine Özel Öğütme Dereceleri"],
          "packaging": "25 kg çok katlı kraft torbalar • Özel ambalajlar",
          "purity": "Premium İhracat Kalitesi • Hijyenik Olarak İşlenmiş",
          "grade": "Premium Gıda Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-mango": {
        "name": "Mango Tozu",
        "desc": "Tropikal aroması, canlı altın rengi ve zengin doğal meyve şekerleriyle birinci sınıf Hint mangolarından üretilmiştir.",
        "details": {
          "applications": "• İçecekler & Smoothie Karışımları\n• Fırıncılık & Şekerleme\n• Süt Ürünleri & Dondurma\n• Besin Takviyeleri\n• Hazır Tatlılar\n• Kahvaltılık Gevrekler\n• Gıda İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Ratnagiri & Güney Hindistan Meyve Bahçeleri",
          "availableForms": ["İnce Toz", "Talep Üzerine Özel Öğütme Dereceleri"],
          "packaging": "Ana koliler içinde alüminyum vakumlu torbalar",
          "purity": "%100 meyve püresinden püskürtmeyle kurutulmuş",
          "grade": "Gıda ve İçecek Kalite Sınıfı A",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-pineapple": {
        "name": "Ananas Tozu",
        "desc": "İçecekler ve dolgular için C vitamini ve bromelain açısından zengin, ferahlatıcı tropik lezzetiyle olgun ananaslardan püskürtmeyle kurutulmuştur.",
        "details": {
          "applications": "• İçecekler & Smoothie Karışımları\n• Besin Takviyeleri\n• Fırıncılık & Şekerleme\n• Süt Ürünleri & Dondurma\n• Hazır Karışımlar\n• Meyveli Tatlılar\n• Kahvaltılık Gevrekler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Kerala & Kuzeydoğu Hindistan",
          "availableForms": ["Püskürtmeyle kurutulmuş ince toz", "Talep üzerine dondurularak kurutulmuş toz", "Özel öğütme dereceleri"],
          "packaging": "Gıdaya uygun iç astarlı 25 kg çok katlı kraft torbalar • İhracat için alüminyum vakumlu torbalar",
          "purity": "%100 saf meyve tozu • Yapay renklendirici içermez • İlave şeker içermez",
          "grade": "Premium Gıda ve İçecek Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-papaya": {
        "name": "Papaya Tozu",
        "desc": "Sağlıklı içecekler ve gıdalar için doğal enzimler (papain) ve vitaminler açısından zengin, tam olgun papayalardan nazikçe toz haline getirilmiştir.",
        "details": {
          "applications": "• Gıda ve İçecek Formülasyonları\n• Smoothie'ler, Shake'ler & Canlandırıcı İçecekler\n• Fırıncılık & Şekerleme\n• Tatlılar & Hazır Karışımlar\n• Soslar & Salata Sosları\n• Nutrasötikler & Fonksiyonel Gıdalar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Özel Parçacık Boyutları", "Toptan & Özel Marka Ambalajları"],
          "packaging": "100 g / 250 g / 500 g / 1 kg Perakende Torbalar • 5 kg / 10 kg / 25 kg Toptan Ambalajlar",
          "purity": "%100 Saf Papaya Tozu • Koruyucu madde içermez",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-guava": {
        "name": "Guava Tozu",
        "desc": "Egzotik-hafif aroması, olağanüstü yüksek C vitamini ve lif içeriğiyle taze guavalardan püskürtmeyle kurutulmuştur.",
        "details": {
          "applications": "• İçecekler & Smoothie Karışımları\n• Besin Takviyeleri & Nutrasötikler\n• Fırıncılık & Şekerleme\n• Süt Ürünleri & Dondurma\n• Hazır Karışımlar\n• Meyveli Tatlılar\n• Gevrekler & Gıda İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan (Maharashtra & Andhra Pradesh)",
          "availableForms": ["Püskürtmeyle kurutulmuş ince toz", "Talep üzerine dondurularak kurutulmuş", "Özel öğütme dereceleri"],
          "packaging": "Polietilen astarlı 25 kg çok katlı kraft torbalar • Alüminyum folyolu vakumlu torbalar",
          "purity": "%100 saf guava meyvesi tozu • İlave şeker içermez",
          "grade": "Premium Gıda ve İçecek Kalitesi",
          "minOrder": "500 Kilogram"
        }
      },
      "fp-pomegranate": {
        "name": "Nar Tozu",
        "desc": "Parlak yakut kırmızısı rengi, zengin polifenolleri, antioksidanları ve C vitamini ile nar suyundan elde edilmiştir.",
        "details": {
          "applications": "• İçecekler & Smoothie Karışımları\n• Besin Takviyeleri\n• Fırıncılık & Şekerleme\n• Süt Ürünleri & Dondurma\n• Hazır Karışımlar\n• Meyveli Tatlılar\n• Gıda İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan (Maharashtra & Gujarat)",
          "availableForms": ["Püskürtmeyle kurutulmuş ince toz", "Talep üzerine dondurularak kurutulmuş", "Özel öğütme dereceleri"],
          "packaging": "Polietilen astarlı 25 kg çok katlı kraft torbalar • Alüminyum folyolu vakumlu torbalar",
          "purity": "%100 saf nar meyvesi tozu • Yapay katkı maddesi içermez",
          "grade": "Premium Gıda ve İçecek Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-amla": {
        "name": "Amla Tozu (Hint Bektaşi Üzümü)",
        "desc": "Doğanın en zengin doğal C vitamini kaynaklarından biri olan ve Ayurveda'da köklü bir yere sahip taze Amla meyvelerinden elde edilmiş yüksek kaliteli toz.",
        "details": {
          "applications": "• Canlandırıcı & Sağlık İçecekleri\n• Smoothie'ler & Fonksiyonel İçecekler\n• Ayurvedik & Bitkisel Formülasyonlar\n• Nutrasötikler\n• Besin Takviyeleri\n• Bitki Çayları\n• Kozmetik & Saç Bakım Ürünleri"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Amla Tozu", "Özel Öğütme Dereceleri", "Toptan & Özel Marka"],
          "packaging": "100 g - 1 kg Torbalar • 5 kg - 25 kg Toptan Ambalajlar • Gıdaya uygun iç astarlı kraft torbalar",
          "purity": "%100 Amla Tozu – Renklendirici ve koruyucu içermez",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-strawberry": {
        "name": "Çilek Tozu",
        "desc": "Shake'ler, dondurmalar, çikolatalar ve tatlılar için zengin meyve aroması ve çekici kırmızı rengiyle nazikçe kurutulmuş çilek tozu.",
        "details": {
          "applications": "• Smoothie'ler, Shake'ler & İçecekler\n• Hazır İçecek Karışımları\n• Fırıncılık & Şekerleme\n• Pastalar, Bisküviler & Tatlılar\n• Dondurma & Yoğurt\n• Çikolata & Dolgular\n• Müsli & Kahvaltılık Gevrekler\n• Nutrasötikler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan (Mahabaleshwar Bahçeleri)",
          "availableForms": ["İnce Çilek Tozu", "Özel Öğütme Dereceleri", "Toptan & Özel Marka"],
          "packaging": "100 g - 1 kg Torbalar • 5 kg - 25 kg Toptan Ambalajlar • İç astarlı kraft torbalar",
          "purity": "%100 Çilek Tozu – Yapay aroma ve boya içermez",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-apple": {
        "name": "Elma Tozu",
        "desc": "Fırıncılık, kahvaltılık gevrekler ve soslar için zarif meyvemsi aroması ve doğal pektin yapısıyla taze çıtır elmalardan üretilmiştir.",
        "details": {
          "applications": "• Smoothie'ler, Shake'ler & Sağlık İçecekleri\n• Fırıncılık & Şekerleme\n• Tatlılar, Dondurma & Yoğurt\n• Hazır İçecek Tozları\n• Gevrekler, Granola & Müsli\n• Fonksiyonel Gıdalar\n• Meyveli Dolgular & Soslar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan (Himachal Pradesh & Keşmir)",
          "availableForms": ["İnce Elma Tozu", "Özel Parçacık Boyutları", "Toptan & Özel Marka"],
          "packaging": "100 g - 1 kg Torbalar • 5 kg - 25 kg Toptan Ambalajlar • İç astarlı kraft torbalar",
          "purity": "%100 saf elma meyve tozu",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-orange": {
        "name": "Portakal Tozu",
        "desc": "Ferahlatıcı içecekler, marinatlar ve şekerlemeler için canlı narenciye lezzetiyle güneş altında olgunlaşmış portakallardan elde edilmiş ince meyve tozu.",
        "details": {
          "applications": "• Smoothie'ler, Shake'ler & Canlandırıcı İçecekler\n• Fırıncılık & Şekerleme\n• Hazır İçecek Karışımları\n• Kekler, Kurabiyeler & Tatlılar\n• Dondurma, Yoğurt & Süt Ürünleri\n• Soslar & Salata Sosları\n• Baharat & Aroma Karışımları"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan (Nagpur Bahçeleri)",
          "availableForms": ["İnce Portakal Tozu", "Özel Öğütme Dereceleri", "Toptan & Özel Marka"],
          "packaging": "100 g - 1 kg Torbalar • 5 kg - 25 kg Toptan Ambalajlar • İç astarlı kraft torbalar",
          "purity": "%100 Portakal Tozu – Boya ve koruyucu içermez",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-lemon": {
        "name": "Limon Tozu",
        "desc": "İçecekler, limonatalar, fırıncılık ve marinatlar için doğal asitliği ve taze limon yağı ile taze limonlardan elde edilmiştir.",
        "details": {
          "applications": "• Hazır İçecekler, Meyve Suları & Karışımlar\n• Limonatalar & Sağlık İçecekleri\n• Tatlılar, Dondurma & Yoğurt\n• Soslar, Salata Sosları & Marinatlar\n• Çeşni & Baharat Karışımları\n• Atıştırmalıklar & Çerezler\n• Fırıncılık & Şekerleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Limon Tozu", "Özel Parçacık Boyutları", "Toptan & Özel Marka"],
          "packaging": "100 g - 1 kg Torbalar • 5 kg - 25 kg Toptan Ambalajlar • İç astarlı kraft torbalar",
          "purity": "%100 saf limon tozu – kimyasal katkı içermez",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-dragonfruit": {
        "name": "Ejder Meyvesi Tozu (Pitaya)",
        "desc": "Göz alıcı smoothie kaseleri, tatlılar ve içecekler için antioksidan ve lif açısından zengin, parlak mor-pembe ejder meyvesi tozu.",
        "details": {
          "applications": "• Smoothie'ler\n• İçecekler\n• Sağlık İçecekleri\n• Unlu Mamuller\n• Tatlılar\n• Dondurma\n• Şekerleme\n• Doğal Renklendirme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Dondurularak Kurutulmuş Toz"],
          "packaging": "1 kg • 5 kg • 10 kg • 25 kg gıdaya uygun ambalaj • İhracat paketleri",
          "purity": "%100 saf ejder meyvesi tozu – Yapay katkı içermez",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-jackfruit": {
        "name": "Ekmek Ağacı Meyvesi Tozu (Jackfruit)",
        "desc": "Bitki bazlı tatlılar ve pudingler için egzotik meyve aroması ve değerli diyet lifleriyle tam olgun jak meyvelerinden elde edilmiştir.",
        "details": {
          "applications": "• Fırıncılık & Şekerleme\n• Smoothie'ler, Shake'ler & İçecekler\n• Tatlılar, Dondurma & Pudingler\n• Besleyici & Sağlıklı Karışımlar\n• Hazır Karışımlar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan – seçkin yetiştirme alanlarından temin edilmiştir",
          "availableForms": ["İnce Toz", "Dondurularak Kurutulmuş Toz"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg • Neme dayanıklı ihracat ambalajı",
          "purity": "%100 saf jak meyvesi tozu • Yapay renk ve aroma içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • B2B ve endüstriyel kullanım",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-chikoo": {
        "name": "Çiku Tozu (Sapodilla)",
        "desc": "Milkshake'ler, dondurmalar ve tatlılar için eşsiz karamelimsi meyve tadıyla olgun çiku meyvesinden elde edilmiş doğal tatlı toz.",
        "details": {
          "applications": "• Smoothie'ler\n• Milkshake'ler\n• İçecekler\n• Tatlılar\n• Dondurma\n• Fırıncılık\n• Şekerleme\n• Besin Karışımları\n• Doğal Tatlandırıcı & Aroma"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Dondurularak Kurutulmuş Toz"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 25 kg • Toptan Ambalajlar",
          "purity": "%100 saf çiku tozu • Yapay aroma içermez",
          "grade": "Gıda Kalitesi • Premium Kalite • İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-coconut": {
        "name": "Hindistan Cevizi Tozu",
        "desc": "Fırıncılık, köriler, tatlılar ve şekerlemeler için kremsi tadı ve zarif kokusuyla taze Hindistan cevizi etinden üretilmiştir.",
        "details": {
          "applications": "• Unlu Mamuller\n• Şekerleme\n• Pralin & Çikolata\n• Tatlılar\n• Atıştırmalıklar\n• Köriler & Soslar\n• Hindistan Cevizli İçecekler\n• Hazır Karışımlar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Alıcı talebine göre özel öğütme dereceleri"],
          "packaging": "İç astarlı 25 kg gıdaya uygun PP torbalar • Özel marka & toptan ambalaj",
          "purity": "%100 Hindistan Cevizi • Koruyucu içermez • Hijyenik olarak işlenmiş",
          "grade": "Gıda Kalitesi • İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-fig": {
        "name": "İncir Tozu",
        "desc": "Barlar, unlu mamuller ve shake'ler için zengin lif içeriği ve hafif karamel tatlılığıyla kuru incirlerden nazikçe öğütülmüştür.",
        "details": {
          "applications": "• Smoothie'ler\n• Milkshake'ler\n• Unlu Mamuller\n• Şekerleme\n• Tatlılar\n• Sağlık İçecekleri\n• Besin Karışımları\n• Bebek Maması Tarifleri"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Dondurularak Kurutulmuş Toz"],
          "packaging": "İç astarlı 25 kg PP/HDPE torbalar • Özel ambalajlar",
          "purity": "%100 saf incir tozu • Şeker ilavesiz • Koruyucu içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstri & Ticaret için",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-watermelon": {
        "name": "Karpuz Tozu",
        "desc": "İçecekler ve cilt bakım ürünleri için ferahlatıcı meyvemsi tadı ve nemlendirici özellikleriyle olgun karpuzlardan elde edilmiş %100 doğal karpuz tozu.",
        "details": {
          "applications": "• Smoothie'ler\n• İçecekler\n• Hazır İçecek Karışımları\n• Tatlılar\n• Fırıncılık\n• Nutrasötikler\n• Kozmetik & Cilt Bakım Formülasyonları"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Dondurularak Kurutulmuş Toz"],
          "packaging": "500 g - 25 kg gıdaya uygun ambalajlar • Özel seçenekler",
          "purity": "%100 karpuz tozu, renklendirici ve koruyucu içermez (Saflık ≥%99)",
          "grade": "Gıda Kalitesi • İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 4. MORİNGA ÜRÜNLERİ ==================== */
      "m-leaf-powder": {
        "name": "Moringa Yaprağı Tozu",
        "desc": "Özenle hasat edilmiş moringa yapraklarından elde edilen ince işlenmiş yaprak tozu. Besin takviyeleri ve smoothie'ler için protein, demir ve vitaminler açısından zengindir.",
        "details": {
          "applications": "• Smoothie'ler & Canlandırıcı İçecekler\n• Besin İçecekleri\n• Sağlık & Takviye Ürünleri\n• Fonksiyonel Gıdalar\n• Çorbalar & Soslar\n• Bitkisel Formülasyonlar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Özel Öğütme Dereceleri", "Toptan Miktarlar"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg & 25 kg",
          "purity": "%100 Saf Moringa Yaprağı Tozu",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "200 Kilogram"
        }
      },
      "m-leaf-flakes": {
        "name": "Moringa Yaprak Pulları",
        "desc": "Canlı yeşil rengini ve taze kokusunu koruyacak şekilde pul halinde nazikçe kurutulmuş moringa yaprakları.",
        "details": {
          "applications": "• Bitki Çayları\n• Çorbalar\n• Çeşniler\n• Gıda Hazırlıkları\n• Besin Karışımları"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Kurutulmuş Pullar", "Özel Kesim Boyutları"],
          "packaging": "100 g - 25 kg",
          "purity": "%100 Saf Moringa",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "200 Kilogram"
        }
      },
      "m-tea": {
        "name": "Moringa Çayı",
        "desc": "Şifalı ve canlandırıcı bir bitki çayı demlemek için ideal boyutta kesilmiş seçkin kurutulmuş moringa yaprakları.",
        "details": {
          "applications": "• Bitki Çayı Karışımları\n• Sağlık İçecekleri\n• Süzen Poşet Çaylar\n• Dökme Çay\n• Fonksiyonel İçecekler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Dökme Yapraklar", "İnce Kesim", "Poşet Çay Kalitesi"],
          "packaging": "Perakende poşetler, çay poşetleri ve toptan paketler",
          "purity": "%100 Saf Moringa",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seed-powder": {
        "name": "Moringa Tohumu Tozu",
        "desc": "Seçkin nutrasötik, kozmetik ve endüstriyel uygulamalar için temizlenmiş moringa tohumlarından ince öğütülmüş toz.",
        "details": {
          "applications": "• Nutrasötik Formülasyonlar\n• Fonksiyonel Gıdalar\n• Araştırma & Özel Bileşenler\n• Bitkisel Formülasyonlar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["İnce Toz", "Müşteri Spesifikasyonları"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "%100 Saf Moringa",
          "grade": "Kullanım amacına göre Gıda / Endüstriyel Kalite",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seeds": {
        "name": "Moringa Tohumları",
        "desc": "Tarımsal ekim, yağ üretimi ve ileri işleme için Hindistan'dan seçilmiş, temizlenmiş moringa tohumları.",
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Bütün Tohumlar", "Temizlenmiş & Elenmiş Tohumlar"],
          "packaging": "1 kg, 5 kg, 10 kg, 25 kg & Toptan Paketler",
          "purity": "%100 Saf Moringa",
          "grade": "İhracat Kalitesi",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seed-oil": {
        "name": "Moringa Tohum Yağı (Behen Yağı)",
        "desc": "Kozmetik, cilt bakımı ve yaşlanma karşıtı formüllerde son derece değerli kabul edilen, moringa tohumlarından soğuk sıkım yöntemiyle elde edilmiş saf yağ.",
        "details": {
          "applications": "• Kozmetik\n• Cilt Bakım Formülasyonları\n• Saç Bakım Ürünleri\n• Vücut Bakımı\n• Doğal Yağ Karışımları"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Filtre Edilmiş Yağ", "Spesifikasyona göre rafine dereceler"],
          "packaging": "100 ml, 250 ml, 500 ml, 1 L, 5 L & Variller",
          "purity": "%100 Saf Moringa Yağı",
          "grade": "Kozmetik / Endüstriyel Kalite",
          "minOrder": "200 Kilogram"
        }
      },
      "m-leaf-extract": {
        "name": "Moringa Yaprak Ekstresi",
        "desc": "İlaç ve besin takviyesi ürünleri için standardize biyoflavonoid içeriğine sahip son derece konsantre moringa yaprağı özü.",
        "details": {
          "applications": "• Nutrasötikler\n• Besin Takviyeleri\n• Fonksiyonel Gıdalar\n• Bitkisel Formülasyonlar\n• İçecekler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Toz Ekstre", "Standardize Ekstreler"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "%100 Saf Moringa",
          "grade": "Gıda / Nutrasötik Kalitesi",
          "minOrder": "200 Kilogram"
        }
      },
      "m-capsules": {
        "name": "Moringa Kapsülleri / Tabletleri",
        "desc": "Özel markalar ve distribütörler için katı regülasyon standartlarına göre üretilmiş, tüketime hazır moringa takviyeleri.",
        "details": {
          "applications": "• Besin Takviyeleri\n• Sağlık Ürünleri\n• Özel Markalı (Private Label) Ürünler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Kapsüller", "Tabletler"],
          "packaging": "Şişeler, Kavanozlar, Blisterler, Koliler",
          "purity": "%100 Saf Moringa",
          "grade": "Besin Takviyesi Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 5. TOHUMLAR & ÇEKİRDEKLER ==================== */
      "sd-flax": {
        "name": "Keten Tohumu",
        "desc": "Omega-3 yağ asitleri (ALA), lif, protein ve mineraller açısından zengin keten tohumu (Linum usitatissimum). Fırıncılık, müsli ve soğuk sıkım yağlar için idealdir.",
        "details": {
          "applications": "• Fırıncılık & Pastacılık\n• Kahvaltılık Gevrekler & Granola\n• Sağlıklı Gıdalar & Takviyeler\n• Smoothie'ler & Fonksiyonel İçecekler\n• Soğuk Sıkım Yağ Üretimi\n• Hayvan & Kanatlı Yemi\n• Gıda İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Bütün Keten Tohumu", "Kahverengi Keten Tohumu", "Altın Keten Tohumu", "Keten Tohumu Unu", "Soğuk Sıkım Keten Yağı"],
          "packaging": "25 kg PP Torbalar • 50 kg PP Torbalar • HDPE Torbalar • Kraft Torbalar • Big Bag (500–1000 kg) • İhracat Ambalajları",
          "purity": "• %99 – %99,99 • Nem: Maks. %8",
          "grade": "Makinede Temizlenmiş • Sortex Temizlenmiş • İhracat Kalitesi",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-pumpkin": {
        "name": "Kabak Çekirdeği",
        "desc": "Çinko, magnezyum, sağlıklı yağlar ve bitkisel protein açısından zengin, yüksek besin değerine sahip yemeklik kabak çekirdeği (Pepitas).",
        "details": {
          "applications": "• Sağlıklı Atıştırmalıklar\n• Fırıncılık & Pastacılık\n• Kahvaltılık Gevrekler & Müsli\n• Enerji Barları & Kuruyemiş Karışımları\n• Besin Takviyeleri\n• Salata Sosları & Topping\n• Yağ Üretimi\n• Gıda İşleme",
          "keyFeatures": "• Protein ve doymamış yağlar açısından zengin\n• Mükemmel çinko ve magnezyum kaynağı\n• Yüksek saflık ve homojen boyut\n• Hijyenik olarak hazırlanmış\n• Uluslararası ihracat standartları\n• Esnek ambalajlı büyük partiler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Kabuklu Kabak Çekirdeği", "Soyulmuş Çekirdek", "Çiğ Kabak Çekirdeği", "Kavrulmuş Kabak Çekirdeği"],
          "packaging": "10 kg Gıdaya Uygun Torbalar • 25 kg PP Torbalar • Big Bag (500–1000 kg) • Özel Marka",
          "purity": "• %99 – %99,99 • Nem: Maks. %8",
          "grade": "Makinede Temizlenmiş • Sortex Temizlenmiş • İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-sesame": {
        "name": "Susam Tohumu",
        "desc": "Tahin, fırıncılık, helva ve yağ üretimi için kalsiyum, demir ve antioksidanlar açısından zengin, yüksek yağ oranına sahip seçkin susam tohumları.",
        "details": {
          "applications": "• Fırıncılık & Şekerleme\n• Tahin & Susam Ezmesi\n• Yemeklik Yağ Üretimi\n• Atıştırmalıklar & Enerji Barları\n• Kahvaltılık Gevrekler & Granola\n• Çeşniler & Üst Süslemeler\n• Sağlıklı Gıdalar & Nutrasötikler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Doğal Beyaz Susam", "Soyulmuş Beyaz Susam", "Siyah Susam", "Kahverengi Susam", "Kavrulmuş Susam", "Susam Yağı"],
          "packaging": "10 kg Torbalar • 25 kg PP Torbalar • 50 kg PP Torbalar • Kraft Torbalar • Big Bag (500–1000 kg)",
          "purity": "• %99 – %99,99 • Nem: Maks. %8 • Yabancı Madde: Maks. %1",
          "grade": "Makinede Temizlenmiş • Sortex Temizlenmiş • İhracat Kalitesi",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-sunflower": {
        "name": "Ayçekirdeği",
        "desc": "Fırıncılık ve atıştırmalıklar için E vitamini, doymamış yağlar ve protein açısından zengin, hafif cevizsi tada sahip seçkin yemeklik ayçekirdeği.",
        "details": {
          "applications": "• Sağlıklı Atıştırmalıklar\n• Fırıncılık & Pastacılık\n• Kahvaltılık Gevrekler & Müsli\n• Kuruyemiş Karışımları & Barlar\n• Salatalar & Topping\n• Yemeklik Yağ Üretimi\n• Kuş & Evcil Hayvan Yemi",
          "keyFeatures": "• E vitamini ve sağlıklı yağlar açısından zengin\n• Yüksek protein ve lif içeriği\n• Eşit tane boyutu ve istikrarlı kalite\n• Hijyenik olarak işlenmiş\n• İhracat kalitesi\n• Toptan sevkiyata hazır"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Kabuklu Ayçekirdeği", "İç Ayçekirdeği (Soyulmuş)", "Çiğ", "Kavrulmuş", "Tuzlu", "Ayçiçek Yağı"],
          "packaging": "10 kg Torbalar • 25 kg PP Torbalar • 50 kg Torbalar • Kraft Torbalar • Big Bag",
          "purity": "• %99 – %99,99 • Nem: Maks. %8 • Yabancı Madde: Maks. %1",
          "grade": "Makinede Temizlenmiş • Sortex Temizlenmiş • İhracat Kalitesi",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-chia": {
        "name": "Chia Tohumu",
        "desc": "Pudingler, içecekler ve müsli için bitkisel Omega-3 yağ asitleri, çözünür lifler ve proteinler açısından zengin üstün besin kaynağı Chia tohumu (Salvia hispanica).",
        "details": {
          "applications": "• Sağlıklı Gıdalar & Süper Besinler\n• Smoothie'ler & Fonksiyonel İçecekler\n• Fırıncılık & Pastacılık\n• Kahvaltılık Gevrekler & Granola\n• Enerji Barları & Atıştırmalıklar\n• Pudingler & Tatlılar\n• Besin Takviyeleri",
          "keyFeatures": "• Omega-3 yağ asitleri açısından zengin\n• Mükemmel lif ve bitkisel protein kaynağı\n• Yüksek kalsiyum ve magnezyum içeriği\n• Doğal olarak glutensiz\n• Hijyenik olarak işlenmiş\n• Uluslararası ihracata uygun"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Siyah Chia Tohumu", "Beyaz Chia Tohumu", "Organik Chia Tohumu", "Chia Tohumu Tozu", "Chia Yağı"],
          "packaging": "10 kg Torbalar • 25 kg PP Torbalar • HDPE Torbalar • Kraft Torbalar • Big Bag",
          "purity": "• %99 – %99,99 • Nem: Maks. %8 • Yabancı Madde: Maks. %1",
          "grade": "Makinede Temizlenmiş • Sortex Temizlenmiş • İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-watermelon": {
        "name": "Karpuz Çekirdeği (Magaz)",
        "desc": "Geleneksel Hint tatlıları ve atıştırmalıklar için magnezyum ve protein açısından zengin, soyulmuş veya kabuklu, geleneksel olarak değerli yemeklik karpuz çekirdeği (Magaz).",
        "details": {
          "applications": "• Sağlıklı Çerezlik Çekirdekler\n• Fırıncılık & Pastacılık\n• Kuruyemiş Karışımları & Barlar\n• Kahvaltılık Gevrekler\n• Salata Sosları & Topping\n• Geleneksel Tatlılar & Şekerlemeler\n• Besin Takviyeleri"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Kabuklu Bütün Çekirdek", "Soyulmuş Karpuz Çekirdeği (Magaz)", "Çiğ", "Kavrulmuş", "Tuzlu", "Karpuz Çekirdeği Yağı"],
          "packaging": "10 kg Torbalar • 25 kg PP Torbalar • 50 kg Torbalar • Kraft Torbalar • Big Bag",
          "purity": "• %99 – %99,99 • Nem: Maks. %8 • Yabancı Madde: Maks. %1",
          "grade": "Makinede Temizlenmiş • Sortex Temizlenmiş • İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-basil": {
        "name": "Fesleğen Tohumu (Sabja)",
        "desc": "Falooda, içecekler ve pudingler için güçlü şişme kabiliyeti ve serinletici özellikleri olan, lif ve demir açısından zengin Fesleğen Tohumu (Sabja Tohumları).",
        "details": {
          "applications": "• Serinletici & Fonksiyonel İçecekler\n• Falooda & Geleneksel Tatlılar\n• Smoothie'ler & Detoks İçecekleri\n• Dondurma & Yoğurt Sosları\n• Fırıncılık & Pastacılık\n• Besin Takviyeleri\n• Kilo Kontrolü Ürünleri"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Bütün Fesleğen Tohumu (Sabja)", "Siyah Tatlı Fesleğen Tohumları", "Makinede Temizlenmiş", "Sortex Temizlenmiş", "Organik Kalite", "Fesleğen Tohumu Tozu"],
          "packaging": "10 kg Torbalar • 25 kg PP Torbalar • 50 kg Torbalar • Kraft Torbalar • Big Bag",
          "purity": "• %99 – %99,99 • Nem: Maks. %8 • Yabancı Madde: Maks. %1",
          "grade": "Makinede Temizlenmiş • Sortex Temizlenmiş • İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      /* ==================== 6. KURUTULMUŞ SEBZELER ==================== */
      "dv-onion": {
        "name": "Kurutulmuş Soğan",
        "desc": "Taze ve özenle seçilmiş soğanlardan elde edilir. Dehidrasyon işlemi doğal aromayı korur ve soğutma gerektirmeden uzun bir raf ömrü sağlar.",
        "details": {
          "applications": "• Hazır çorbalarda, hazır yemeklerde, soslarda, baharat karışımlarında, atıştırmalıklarda, endüstriyel mutfaklarda ve gıda imalatında yaygın kullanım."
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan – ünlü soğan üretim bölgelerinden",
          "availableForms": ["Soğan Pulları", "Kıyılmış Soğan", "İnce Kıyılmış Soğan (Minced)", "Soğan Granülü", "Soğan Tozu"],
          "packaging": "Neme dayanıklı iç astarlı 5 kg, 10 kg, 20 kg ve 25 kg gıdaya uygun torbalar veya koliler",
          "purity": "%100 saf soğan • Doğal aroma ve tadı muhafaza eder",
          "grade": "Gıdaya Uygun İhracat Kalitesi • Özel Kesim Boyutları",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-garlic": {
        "name": "Kurutulmuş Sarımsak",
        "desc": "Temizlenmiş, dilimlenmiş ve nazikçe kurutulmuş sarımsak dişlerinden üretilmiştir. Uzun saklama ömrü boyunca belirgin lezzetini ve tazeliğini korur.",
        "details": {
          "applications": "• Gıda işleme\n• Çeşni & Baharat Karışımları\n• Hazır Yemekler & Yarı Mamuller\n• Çorbalar & Soslar\n• Atıştırmalıklar & Çerezler\n• Hazır Erişte & Makarnalar\n• Et & Tavuk Hazırlıkları\n• Marinatlar & Turşular\n• Gastronomi & Catering"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan (Gujarat, Madhya Pradesh & Rajasthan)",
          "availableForms": ["Sarımsak Pulları", "Kıyılmış Sarımsak (Minced)", "Sarımsak Granülü", "Sarımsak Tozu", "Kırık Sarımsak (Kibbled)"],
          "packaging": "10 kg Polietilen Torba • 20 kg Oluklu Mukavva Koliler • İç astarlı 25 kg HDPE/Kraft Torbalar • Özel Marka",
          "purity": "%100 Saf Sarımsak • Hijyenik Olarak İşlenmiş",
          "grade": "Premium İhracat Kalitesi • Sınıf A • Standart Spesifikasyonlar",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-ginger": {
        "name": "Kurutulmuş Zencefil",
        "desc": "Baharat karışımları, fırıncılık, çaylar ve hazır yemekler için ısıtıcı acılığı ve tam aromasıyla nazikçe kurutulmuş zencefil.",
        "details": {
          "applications": "• Baharat Karışımları & Masalalar\n• Zencefil Çayı & Sıcak İçecekler\n• Çorbalar, Soslar & Köriler\n• Fırıncılık & Şekerleme\n• Hazır Yemekler & Pratik Menüler\n• Atıştırmalıklar & Çeşniler\n• Bitkisel & Sağlık Formülleri\n• Endüstriyel Gıda İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan – titizlikle tedarik edilmiş ve hijyenik olarak işlenmiştir",
          "availableForms": ["Zencefil Tozu", "Zencefil Pulları", "Zencefil Granülü", "Zencefil Dilimleri", "Kıyılmış Zencefil"],
          "packaging": "1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Özel Markalı Ambalajlar",
          "purity": "Homojen Renk & Yoğun Lezzet • Düşük Nem Oranı",
          "grade": "Premium İhracat Kalitesi • Gıda Kalitesi • Talep Üzerine Laboratuvar Belgeleri",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-tomato": {
        "name": "Kurutulmuş Domates",
        "desc": "Canlı rengini, umami lezzetini ve besin değerini koruyacak şekilde yıkanmış, dilimlenmiş ve nazikçe kurutulmuş güneşte olgunlaşmış domatesler.",
        "details": {
          "applications": "• Çorbalar, soslar, pizza malzemeleri, makarna yemekleri, çeşniler, hazır gıdalar, atıştırmalıklar ve endüstriyel gıda hazırlıkları.",
          "shelfLifeStorage": "• Raf Ömrü: Orijinal mühürlü ambalajında serin ve kuru ortamda 12-18 ay.\n• Saklama: Doğrudan güneş ışığından uzak, serin ve kuru bir yerde muhafaza ediniz."
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Domates Pulları", "Domates Dilimleri", "Domates Granülü", "Domates Tozu", "Domates Parçaları (Chunks)"],
          "packaging": "İç astarlı 10 kg / 20 kg / 25 kg dökme torbalar veya koliler • Özel ambalajlar",
          "purity": "%100 Saf Domates • Doğal rengini ve zengin lezzetini korur",
          "grade": "Gıda Kalitesi / İhracat Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-carrot": {
        "name": "Kurutulmuş Havuç",
        "desc": "Çorbalar, hazır erişteler ve bebek mamaları için canlı doğal rengi, tatlımsı aroması ve zengin beta-karoten içeriğiyle nazikçe kurutulmuş havuçlar.",
        "details": {
          "applications": "• Çorbalar, Soslar & Güveçler\n• Hazır Yemekler & Pratik Öğünler\n• Çeşni & Sebze Karışımları\n• Erişte & Makarna\n• Tuzlu Atıştırmalıklar\n• Unlu Mamuller\n• Bebek Maması & Besin Karışımları\n• Gastronomi & Endüstriyel İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Havuç Pulları", "Havuç Granülü", "Havuç Tozu", "Havuç Dilimleri", "Küp Kesim Havuç (Dices)"],
          "packaging": "100 g - 25 kg Toptan Ambalajlar • Müşteriye özel ihracat ambalajı",
          "purity": "Nazikçe Kurutulmuş • Doğal renk ve lezzeti muhafaza eder",
          "grade": "Premium Gıda Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-beetroot": {
        "name": "Kurutulmuş Kırmızı Pancar",
        "desc": "Besin zengini bir sebze bileşeni veya doğal kırmızı gıda renklendiricisi olarak temizlenmiş ve nazikçe kurutulmuş pancar parçaları ve pulları.",
        "details": {
          "applications": "• Gıda ve İçecek Üretimi\n• Çorbalar, Soslar & Püreler\n• Fırıncılık & Şekerleme\n• Smoothie'ler & Canlandırıcı İçecekler\n• Çeşni & Renk Karışımları\n• Doğal Gıda Renklendirme\n• Hazır Karışımlar\n• Atıştırmalıklar & Fonksiyonel Gıdalar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan – kontrollü hijyenik koşullarda işlenmiştir",
          "availableForms": ["Pancar Pulları", "Pancar Tozu", "Granül", "Dilimler", "Küp Kesim"],
          "packaging": "100 g - 25 kg • Büyük ihracat ambalajı: Gıdaya uygun iç astar ve PP/HDPE dış torba",
          "purity": "Kontrollü hijyenik işleme • Renk ve aromayı korur",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Talep üzerine premium dereceler",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-spinach": {
        "name": "Kurutulmuş Ispanak",
        "desc": "Güçlü yeşil rengini, tadını ve besin değerlerini koruyacak şekilde yıkanmış ve nazikçe kurutulmuş taze ıspanak yaprakları.",
        "details": {
          "applications": "• Ispanak Pulları\n• Ispanak Granülü\n• Ispanak Tozu\n• İri Kıyılmış Ispanak\n• Kırık Ispanak",
          "storage": "• Nemden ve doğrudan güneş ışığından uzakta, serin ve kuru bir ortamda saklayınız."
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Ispanak Pulları", "Ispanak Granülü", "Ispanak Tozu", "Kıyılmış Ispanak", "Kırık Ispanak"],
          "packaging": "100 g - 25 kg • Alıcı gereksinimlerine göre büyük ambalajlar",
          "purity": "Karakteristik yeşil rengini ve doğal kokusunu korur",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-cabbage": {
        "name": "Kurutulmuş Lahana",
        "desc": "Hazır çorbalar, erişte yemekleri, sebze karışımları ve restoranlar için temiz kesilmiş ve kurutulmuş beyaz lahana.",
        "details": {
          "applications": "• Hazır Çorbalar & Poşet Çorbalar\n• Erişte, Makarna & Pratik Öğünler\n• Chutney & Turşular\n• Çeşni & Sebze Karışımları\n• Atıştırmalık Çeşnileri\n• Soslar & Köri Tarifleri\n• Fırıncılık & Tuzlu Dolgular\n• Toplu Yemek Üretimi & Gıda Endüstrisi"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Pullar", "Granül", "Toz", "Şerit/Dilim", "Küp Kesim"],
          "packaging": "5 kg, 10 kg, 20 kg, 25 kg, 50 kg • Özel Ambalajlar",
          "purity": "Temizlenmiş, kesilmiş ve kurutulmuş • Doğal tadını korur",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Toptan Satış Kalitesi",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 7. KURUTULMUŞ MEYVELER ==================== */
      "df-banana": {
        "name": "Kuru Muz Dilimleri",
        "desc": "Müsliler, barlar ve sağlıklı atıştırmalıklar için doğal tatlılığıyla tam olgunlaşmış muzlardan elde edilmiş çıtır veya yumuşak kurutulmuş muz dilimleri.",
        "details": {
          "applications": "• Kahvaltılık Gevrekler\n• Granola & Müsli\n• Kuruyemiş Karışımları & Barlar\n• Unlu Mamuller\n• Şekerleme\n• Çerezlik Atıştırmalıklar\n• Smoothie'ler\n• Tatlılar\n• Bebek Maması\n• Gıda Endüstrisi"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Dilimler", "Cips", "Küp Kesim", "Parçalar", "Pullar", "Toz"],
          "packaging": "100 g - 25 kg • Özel Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-mango": {
        "name": "Kuru Mango Şeritleri",
        "desc": "Güneşte olgunlaşmış mangoların aromatik şeritler halinde kesilip nazikçe kurutulmasıyla elde edilen, tam tropik lezzette ve yumuşak dokuda mangolar.",
        "details": {
          "applications": "• Atıştırmalıklar\n• Kuruyemiş Karışımları\n• Kahvaltılık Gevrekler\n• Fırıncılık\n• Şekerleme\n• Tatlılar\n• Smoothie'ler\n• Meyveli Karışımlar\n• Gıda İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Pullar", "Parçalar", "Toz", "Şeritler/Dilimler", "Küp Kesim", "Chunks"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-pineapple": {
        "name": "Kuru Ananas Dilimleri",
        "desc": "Unlu mamuller, müsliler ve çerezler için olgun tropik ananaslardan üretilmiş tatlı-mayhoş, aromatik ve sulu ananas parçaları.",
        "details": {
          "applications": "• Fırıncılık\n• Şekerleme\n• Gevrekler & Müsli\n• Granola & Kuruyemiş Karışımları\n• Tatlılar & Atıştırmalıklar\n• İçecekler & Meyve Karışımları\n• Yoğurt Ürünleri\n• Gıda İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Pullar", "Chunks", "Toz", "Dilimler", "Küp Kesim", "Parçalar"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-apple": {
        "name": "Kuru Elma Dilimleri",
        "desc": "Çay karışımları, müsli ve atıştırmalıklar için taze gevrek elmalardan üretilmiş, karakteristik meyve aromalı kuru elma halkaları ve parçaları.",
        "details": {
          "applications": "• Gevrekler & Granola\n• Unlu Mamuller\n• Şekerleme\n• Çerez Karışımları\n• Çay Karışımları\n• Tatlılar\n• Meyve Karışımları & Soslar\n• Gıda İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Pullar", "Chunks", "Toz", "Dilimler", "Küp Kesim", "Parçalar"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-papaya": {
        "name": "Kuru Papaya Dilimleri",
        "desc": "Barlar, unlu mamuller ve atıştırmalıklar için lif ve doğal meyve şekeri açısından zengin, nazikçe kurutulmuş seçkin papaya parçaları.",
        "details": {
          "applications": "• Unlu Mamuller\n• Şekerleme\n• Meyve Karışımları\n• Gevrekler & Granola\n• Kuruyemiş Karışımları\n• Tatlılar & Atıştırmalıklar\n• İçecekler & Gıda Üretimi"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Pullar", "Chunks", "Toz", "Dilimler", "Küp Kesim", "Parçalar"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-strawberry": {
        "name": "Kuru Çilek Dilimleri",
        "desc": "Çikolatalar, tahıllar ve çaylar için canlı kırmızı rengi ve yoğun meyve lezzetiyle dondurularak veya havayla kurutulmuş çilek dilimleri.",
        "details": {
          "applications": "• Gevrekler & Granola\n• Unlu Mamuller\n• Pralin & Çikolata\n• Tatlılar & Dondurma\n• Yoğurt & Smoothie'ler\n• Çerez Karışımları\n• İçecek Uygulamaları"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Pullar", "Yarımlar", "Toz", "Dilimler", "Küp Kesim", "Parçalar", "Kırık"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-guava": {
        "name": "Kuru Guava Dilimleri",
        "desc": "Müsli, enerji barları ve hamur işleri için hoş meyve aroması ve doğal besin yoğunluğuyla kurutulmuş tropik guava parçaları.",
        "details": {
          "applications": "• Atıştırmalıklar & Çerezler\n• Meyve Karışımları\n• Gevrekler & Granola\n• Fırıncılık & Şekerleme\n• İçecekler & Tatlılar\n• Smoothie'ler\n• Gıda İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Pullar", "Chunks", "Toz", "Dilimler", "Küp Kesim", "Parçalar"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Orange": {
        "name": "Kuru Portakal Dilimleri",
        "desc": "Sıcak ve soğuk içecekler, süsleme, pastacılık ve baharatlı içecekler için yoğun narenciye kokulu kurutulmuş portakal halkaları ve dilimleri.",
        "details": {
          "applications": "• Çay Karışımları\n• İçecekler & Kokteyller\n• Unlu Mamuller\n• Şekerleme\n• Tatlılar & Gevrekler\n• Çerez Karışımları\n• Garnitür & Dekor\n• Soslar & Çeşniler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Pullar", "Halkalar (Wheels)", "Toz", "Dilimler", "Kabuk (Zest)", "Parçalar"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Lemon": {
        "name": "Kuru Limon Dilimleri",
        "desc": "Çaylar, kokteyller, marinatlar ve gurme hamur işleri için taze narenciye asitliği ve doğal aromasıyla kurutulmuş limon tekerlekleri ve kabukları.",
        "details": {
          "applications": "• Çay & Demleme Karışımları\n• İçecekler\n• Unlu Mamuller & Tatlılar\n• Şekerleme\n• Çeşniler & Soslar\n• Marinatlar\n• Dekorasyon & Garnitür\n• Gıda Üretimi"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Dilimler", "Tekerlekler", "Parçalar", "Zest", "Kabuk", "Pullar", "Toz"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Watermelon": {
        "name": "Kuru Karpuz Dilimleri",
        "desc": "Yazlık atıştırmalık karışımları, müsli ve hamur işleri için tatlı meyvemsi lezzetiyle nazikçe kurutulmuş karpuz parçaları.",
        "details": {
          "applications": "• Meyve Atıştırmalıkları\n• Kuruyemiş Karışımları\n• Gevrekler & Müsli\n• Granola\n• Şekerleme & Unlu Mamuller\n• Tatlılar\n• İçecekler\n• Meyve Karışımları"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Dilimler", "Küp Kesim", "Parçalar", "Pullar", "Toz"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Jackfruit": {
        "name": "Kuru Ekmek Ağacı Meyvesi (Jackfruit) Dilimleri",
        "desc": "Egzotik atıştırmalıklar ve karışımlar için eşsiz lezzeti ve hoş çiğneme dokusuyla kurutulmuş tropikal jak meyvesi parçaları.",
        "details": {
          "applications": "• Atıştırmalıklar\n• Kuruyemiş Karışımları\n• Gevrekler & Granola\n• Fırıncılık & Şekerleme\n• Tatlılar\n• Meyve Karışımları\n• İçecekler\n• Gıda İşleme"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Dilimler", "Chunks", "Parçalar", "Küp Kesim", "Pullar", "Toz"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Amla": {
        "name": "Kuru Amla Parçaları",
        "desc": "Geleneksel olarak çok yönlü kullanılan, doğal C vitamini ve tanenler bakımından zengin kurutulmuş Hint bektaşi üzümü parçaları.",
        "details": {
          "applications": "• Bitkisel Ürünler\n• Fonksiyonel Gıdalar\n• Özel Atıştırmalıklar\n• Şekerleme\n• İçecekler & Çay Karışımları\n• Diyetik Formülasyonlar\n• Meyve Karışımları"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Dilimler", "Parçalar", "Küp Kesim", "Pullar", "Kırılmış", "Toz"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Coconut": {
        "name": "Kurutulmuş Hindistan Cevizi",
        "desc": "Pastacılık, çikolata, köriler ve tatlılar için taze olgun Hindistan cevizlerinden elde edilmiş aromatik rende, pul ve cipsler.",
        "details": {
          "applications": "• Fırıncılık & Pastacılık\n• Çikolata & Pralin\n• Gevrekler & Müsli\n• Tatlılar & Dondurma\n• Köriler & Soslar\n• Atıştırmalık Çerezler\n• Gıda Endüstrisi"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Rende Hindistan Cevizi", "Pullar", "Cips", "Şeritler", "Dilimler", "Küp Kesim", "Toz"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Kiwi": {
        "name": "Kuru Kivi Dilimleri",
        "desc": "Müsli, tatlılar, çikolata ve seçkin meyve karışımları için canlı yeşil rengiyle mayhoş-taze kurutulmuş kivi dilimleri.",
        "details": {
          "applications": "• Gevrekler & Granola\n• Kuruyemiş Karışımları\n• Unlu Mamuller\n• Şekerleme & Çikolata\n• Tatlılar & Dondurma\n• Yoğurt & Smoothie'ler\n• Atıştırmalıklar"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Dilimler", "Küp Kesim", "Parçalar", "Chunks", "Pullar", "Toz"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Pomegranate": {
        "name": "Kuru Nar Taneleri (Arils)",
        "desc": "Çikolata, müsli, salata ve çaylar için yakut kırmızısı rengi ve tatlı-ekşi meyve aromasıyla nazikçe kurutulmuş nar taneleri.",
        "details": {
          "applications": "• Gevrekler & Granola\n• Kuruyemiş Karışımları & Barlar\n• Fırıncılık & Pastacılık\n• Tatlılar & Dondurma\n• İçecekler & Çaylar\n• Atıştırmalık Ürünler\n• Gıda Üretimi"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Arils (Taneler)", "Tohumlar", "Parçalar", "Pullar", "Kırılmış", "Toz"],
          "packaging": "100 g - 25 kg • Büyük Ambalajlar",
          "purity": "Şeker ilavesiz, sülfitsiz, renklendirici içermez",
          "grade": "Gıda Kalitesi • İhracat Kalitesi • Endüstriyel Kalite",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 8. PANCHGAVYA & GOMAY ÜRÜNLERİ ==================== */
      "pg-ganesh": {
        "name": "Gomay Ganeşa Heykeli",
        "desc": "Saf inek gübresi (Gomay) ve doğal bitkisel bağlayıcılardan geleneksel yöntemlerle el işçiliğiyle üretilmiş Ganeşa heykeli. Çevre dostudur, suda çözünür ve ibadetle onurlandırılır.",
        "details": {
          "applications": "• Ganeş Çaturti Festivali\n• Evde Puja & İbadet\n• Ofis & Çalışma Alanı Dekoru\n• Bayram Kutlamaları\n• Manevi Hediyeler\n• Çevre Dostu Kutlamalar",
          "benefits": "• Doğa dostu festivalleri destekler\n• Tamamen doğal hammaddelerden üretilmiştir\n• Geleneksel el işçiliği\n• Biyolojik olarak tamamen çözünür\n• Alçı heykellere kutsal ve çevre dostu bir alternatif"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["2 inç", "3 inç", "7 inç", "Özel Boyutlar ve Tasarımlar"],
          "packaging": "Koruyucu Ambalaj • Hediye Kutuları • Toplu Paketler • İhracat Ambalajı",
          "purity": "Doğal • Çevre Dostu • El Yapımı",
          "grade": "Geleneksel El Sanatı",
          "minOrder": "100 Adet"
        }
      },
      "pg-shreeyantra": {
        "name": "Gomay Şri Yantra",
        "desc": "Kadim Hint tapınak geleneklerine göre Gomay ve doğal bitkisel materyallerden sanatkarlıkla hazırlanmış kutsal Şri Yantra rölyefi.",
        "details": {
          "applications": "• Puja Odaları\n• Ev Dekorasyonu\n• Ofisler\n• Tapınaklar\n• Meditasyon Alanları\n• Manevi Hediyelikler",
          "benefits": "• Geleneksel manevi sembolizm\n• Saf doğal materyaller\n• Meditasyon ve odaklanma için ideal\n• Değerli kültürel bir hediye\n• Çevreye duyarlı dekorasyon"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Standart Boyut", "Duvar Formatı", "Masaüstü Standı", "Özel Tasarımlar"],
          "packaging": "Koruyucu Ambalaj • Hediye Kutusu • İhracat Ambalajı",
          "purity": "Doğal • Çevre Dostu • El Yapımı",
          "grade": "Geleneksel El Sanatı",
          "minOrder": "100 Adet"
        }
      },
      "pg-shubhlabh": {
        "name": "Gomay Shubh Labh",
        "desc": "Doğal Gomay'dan elde üretilmiş, giriş kapıları ve bayramlar için bereket ve uğur getiren Shubh Labh seti.",
        "details": {
          "applications": "• Ev Giriş Kapısı Dekoru\n• Puja Odaları\n• Mağazalar & Butikler\n• Ofisler\n• Divali Bayramı\n• Hediyelikler"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Shubh Labh Seti", "Duvar Askısı", "Kapı Montajı", "Masaüstü"],
          "packaging": "Tekli Paket • Hediye Setleri • Toptan Ambalaj",
          "purity": "Doğal • Çevre Dostu • El Yapımı",
          "grade": "Geleneksel El Sanatı",
          "minOrder": "100 Set"
        }
      },
      "pg-mobilestand": {
        "name": "Gomay Telefon Standı",
        "desc": "Sıkıştırılmış Gomay ve doğal reçinelerden üretilmiş çevre dostu masaüstü telefon tutucu. Geleneksel materyalleri modern kullanımla buluşturur.",
        "details": {
          "applications": "• Akıllı Telefon Standı\n• Ev Ofis & Çalışma Masası\n• İşyeri Masaları\n• Komodin\n• Sürdürülebilir Hediye"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Standart Stand", "Yatay Tasarım", "Dikey Tasarım", "Özel Formlar"],
          "packaging": "Koruyucu Ambalaj • Hediye Paketi • Toptan Kargo",
          "purity": "Doğal • Çevre Dostu • El Yapımı",
          "grade": "Geleneksel El Sanatı",
          "minOrder": "100 Adet"
        }
      },
      "pg-antiradiation": {
        "name": "Gomay Radyasyon Önleyici Plaket",
        "desc": "Geleneksel ayurvedik prensiplere göre üretilmiş, cep telefonlarına ve elektronik cihazlara yapıştırılmak üzere tasarlanmış kompakt Gomay plaketi.",
        "details": {
          "applications": "• Cep Telefonları\n• Dizüstü Bilgisayarlar\n• Modemler & Monitörler\n• Ofis Çalışma Alanları\n• Yaşam Tarzı Aksesuarı"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Yuvarlak", "Kare", "Dekoratif Formlar", "Özel Tasarımlar"],
          "packaging": "Tekli Torbalar • Hediye Kutuları • Toptan Paketler",
          "purity": "Doğal • Çevre Dostu • El Yapımı",
          "grade": "Geleneksel El Sanatı",
          "minOrder": "500 Adet"
        }
      },
      "pg-dhoop": {
        "name": "Panchgavya Dhoop Tütsüsü",
        "desc": "Dua ve meditasyon esnasında ortamı arındıran kokular yaymak üzere Panchgavya bitkisel karışımları, doğal reçineler ve aromatik ağaçlardan üretilmiş geleneksel tütsü.",
        "details": {
          "applications": "• Puja\n• Meditasyon\n• İbadet Odaları\n• Tapınaklar\n• Ortam Kokulandırma & Arındırma\n• Manevi Törenler\n• Ritüeller"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Dhoop Çubukları", "Dhoop Konileri", "Dhoop Kapları (Cups)", "Tabletler", "Özel Formlar"],
          "packaging": "10 Adet • 20 Adet • 50 Adet • 100 Adet • 250 g • 500 g • İhracat Ambalajı",
          "purity": "Doğal • Çevre Dostu • Kömürsüz (Charcoal Free)",
          "grade": "Ritüel Kalitesi",
          "minOrder": "200 Paket"
        }
      },
      "pg-diya": {
        "name": "Panchgavya Diya (Kandil / Yağ Lambası)",
        "desc": "Gomay ve doğal bağlayıcılardan el yapımı bayram kandilleri. Yandıktan sonra geride kimyasal atık bırakmadan tamamen doğal küle dönüşür.",
        "details": {
          "applications": "• Divali Işık Festivali\n• Puja & Dua\n• Dini Merasimler\n• Tapınaklar\n• Ortam Aydınlatması\n• Bayram Hediyeleri"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Tekli Diya", "Diya Setleri", "Dekoratif Diyalar", "Bayram Hediye Setleri"],
          "packaging": "Tekli Paket • 2/4/6/12'li Setler • Hediye Kutuları • Toptan Paket",
          "purity": "Doğal • Çevre Dostu • Tamamen Kompostlanabilir",
          "grade": "Geleneksel El Sanatı",
          "minOrder": "500 Adet"
        }
      },
      "pg-havansamagri": {
        "name": "Panchgavya Havan Samagri",
        "desc": "Vedik ateş törenleri için kutsal bitkiler, Panchgavya bileşenleri, sade yağ (Ghee) ve aromatik kökler içeren otantik adak bitkisi karışımı.",
        "details": {
          "applications": "• Havan\n• Yajna\n• Puja\n• Dini Merasimler\n• Tapınak Törenleri\n• Geleneksel Ritüeller",
          "benefits": "• Otantik Vedik Formül\n• Seçkin Saf Doğal Bitkiler\n• Kutsal Ateş Törenleri İçin Özel Olarak Geliştirilmiştir"
        },
        "pricing": "Ticaret Masasına Danışın",
        "spec": {
          "origin": "Hindistan",
          "availableForms": ["Toz", "Granül", "Bitkisel Karışım", "Geleneksel Karışım", "Özel Formülasyonlar"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg Toptan Ambalajlar",
          "purity": "Doğal • Saf Ritüel Karışımı",
          "grade": "Ritüel Kalitesi • İhracat Kalitesi",
          "minOrder": "200 Kilogram"
        }
      }
    }
  }
};
