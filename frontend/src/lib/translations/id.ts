import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// Kamus terjemahan topik testimoni (Topic Translations Mapping in Indonesian)
const TOPIC_TRANSLATIONS_ID: Record<string, string> = {
  "All": "Semua",
  "Addiction": "Kecanduan & Ketergantungan",
  "ADHD": "ADHD",
  "Aggression": "Agresi & Kemarahan",
  "Agitation": "Agitasi & Kegelisahan",
  "Alertness": "Kewaspadaan & Kesadaran",
  "Allergies": "Alergi",
  "Anger": "Kemarahan & Amarah",
  "Ankle Ache": "Nyeri Pergelangan Kaki",
  "Anxiety": "Kecemasan & Kegelisahan",
  "Anxity": "Gangguan Kecemasan",
  "Arguing": "Pertengkaran & Konflik",
  "Attention": "Perhatian & Konsentrasi",
  "Autism": "Dukungan Autisme",
  "Back pain": "Sakit Punggung",
  "Balance": "Keseimbangan & Harmoni",
  "Behavioral patterns": "Pola Perilaku",
  "Bitterness": "Kepahitan Hati",
  "Bloating": "Perut Kembung",
  "Blood pressure": "Tekanan Darah",
  "Blood sugar": "Gula Darah",
  "Body aches": "Pegal Linu & Nyeri Tubuh",
  "Body itching": "Gatal-gatal Tubuh",
  "Breathing difficulty": "Sesak Napas / Kesulitan Bernapas",
  "Calm": "Ketenangan",
  "Calmness": "Ketenangan Batin",
  "Cancer": "Dukungan Kanker",
  "Career": "Karier & Ambisi",
  "Chest congestion": "Dada & Saluran Napas Tersumbat",
  "Clarity": "Kejernihan Pikiran",
  "Comfort": "Kenyamanan & Kelegaan",
  "Communication": "Komunikasi",
  "Concentration": "Konsentrasi & Fokus",
  "Confidence": "Kepercayaan Diri",
  "Confusion": "Kebingungan",
  "Connection": "Koneksi & Kedekatan",
  "Constipation": "Sembelit & Konstipasi",
  "Courage": "Keberanian & Keteguhan",
  "Cough": "Batuk",
  "Depression": "Depresi & Rasa Tertekan",
  "Determination": "Tekad & Kegigihan",
  "Diabetes": "Diabetes & Kontrol Gula",
  "Digestion": "Pencernaan",
  "Disc herniation": "Hernia Diskus (Saraf Terjepit)",
  "Discipline": "Disiplin",
  "Dizziness": "Pusing & Vertigo",
  "Emotional balance": "Keseimbangan Emosional",
  "Emotional distress": "Tekanan Emosional",
  "Emotional Eating": "Makan Emosional",
  "Emotional healing": "Pemulihan Emosional",
  "Emotional stability": "Stabilitas Emosional",
  "Emotional well-being": "Kesejahteraan Emosional",
  "Empathy": "Empati & Kepedulian",
  "Energy": "Energi & Vitalitas",
  "Energy booster": "Peningkat Energi",
  "Energy level": "Tingkat Energi",
  "Eye problems": "Masalah Penglihatan",
  "Family bonding": "Keharmonisan Keluarga",
  "Fatigue": "Kelelahan & Keletihan",
  "Fear": "Rasa Takut & Fobia",
  "Financial stress": "Stres Keuangan",
  "Focus": "Fokus",
  "Forgiveness": "Pengampunan & Pemaafan",
  "Frustration": "Frustrasi",
  "Gas": "Gas Lambung / Kembung",
  "Grief": "Duka & Kesedihan Mendalam",
  "Guilt": "Rasa Bersalah",
  "Happiness": "Kebahagiaan & Keceriaan",
  "Headache": "Sakit Kepala",
  "Healing": "Penyembuhan & Pemulihan",
  "Health": "Kesehatan",
  "Heart health": "Kesehatan Jantung",
  "Heavy head": "Kepala Berat",
  "Holistic health": "Kesehatan Holistik",
  "Hope": "Harapan & Optimisme",
  "Hyperactivity": "Hiperaktivitas",
  "Hypertension": "Hipertensi (Tekanan Darah Tinggi)",
  "Immunity": "Sistem Imun & Kekebalan",
  "Inner peace": "Kedamaian Batin",
  "Inner strength": "Kekuatan Batin",
  "Insecurity": "Rasa Tidak Aman (Insecurity)",
  "Insomnia": "Insomnia & Gangguan Tidur",
  "Intestinal health": "Kesehatan Usus",
  "Irritability": "Lekas Marah / Iritabilitas",
  "Joint pain": "Nyeri Sendi",
  "Joy": "Sukacita",
  "Kidney health": "Kesehatan Ginjal",
  "Leadership": "Kepemimpinan",
  "Loneliness": "Kesepian",
  "Love": "Cinta & Kasih Sayang",
  "Memory": "Daya Ingat & Memori",
  "Menopause": "Menopause & Perubahan Hormon",
  "Mental clarity": "Kejernihan Mental",
  "Migraine": "Migrain",
  "Mindfulness": "Kesadaran Penuh (Mindfulness)",
  "Mood swings": "Perubahan Suasana Hati",
  "Motivation": "Motivasi",
  "Muscle pain": "Nyeri Otot",
  "Nausea": "Mual",
  "Neck pain": "Sakit Leher",
  "Nervousness": "Kegugupan & Rasa Cemas",
  "Optimism": "Optimisme",
  "Overthinking": "Terlalu Banyak Berpikir (Overthinking)",
  "Pain relief": "Pereda Nyeri",
  "Panic attacks": "Serangan Panik",
  "Patience": "Kesabaran",
  "Peace": "Kedamaian",
  "Physical health": "Kesehatan Fisik",
  "Positivity": "Sikap Positif",
  "Pregnancy": "Dukungan Kehamilan",
  "Procrastination": "Kebiasaan Menunda Pekerjaan",
  "PTSD": "PTSD & Trauma Psikis",
  "Reconciliation": "Rekonsiliasi & Perdamaian",
  "Relationships": "Hubungan & Relasi",
  "Relaxation": "Relaksasi",
  "Resilience": "Ketahanan Diri & Resiliensi",
  "Restlessness": "Kegelisahan",
  "Sadness": "Kesedihan & Kemurungan",
  "Self-care": "Perawatan Diri",
  "Self-confidence": "Percaya Diri",
  "Self-esteem": "Harga Diri & Penghargaan Diri",
  "Self-love": "Mencintai Diri Sendiri",
  "Skin allergies": "Alergi Kulit",
  "Skin itching": "Gatal-gatal Kulit",
  "Sleep": "Kualitas Tidur",
  "Sleep quality": "Kualitas Tidur",
  "Spiritual growth": "Pertumbuhan Spiritual",
  "Stamina": "Stamina & Daya Tahan",
  "Stress": "Stres & Tekanan",
  "Stress relief": "Pereda Stres",
  "Success": "Keberhasilan & Kesuksesan",
  "Tension": "Ketegangan",
  "Tiredness": "Kelelahan Fisik",
  "Trauma": "Pemulihan Trauma",
  "Trust": "Kepercayaan",
  "Vitality": "Vitalitas Hidup",
  "Weight loss": "Penurunan Berat Badan",
  "Worry": "Kekhawatiran"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "Beranda",
    "export": "Ekspor",
    "therapy": "Terapi",
    "contact": "Kontak",
    "myBookings": "Pemesanan Saya",
    "admin": "Admin",
    "console": "Konsol",
    "language": "Bahasa",
    "selectLanguage": "Pilih Bahasa Sakral",
    "subTitle": "Pertanian & Klinik Aura",
    "searchPlaceholder": "Cari bahasa...",
    "toggleMenu": "Buka/tutup navigasi",
    "adminTitle": "Papan Kendali Administrator"
  },
  "footer": {
    "desc": "Ekosistem bergetar tinggi yang memadukan rantai pasok pertanian perusahaan dan distribusi rempah global dengan klinik kebugaran frekuensi bio-bunga dan suara kuantum kelas atas.",
    "agriTitle": "Divisi Pertanian",
    "wellnessTitle": "Divisi Kebugaran",
    "corpTitle": "Meja Korporat",
    "agriLink1": "Rempah-Rempah Unggulan & Permata Kuliner",
    "agriLink2": "Damar Shilajit Himalaya Murni",
    "agriLink3": "Ekstrak Aromaterapi Organik Murni",
    "agriLink4": "Sertifikasi Fitosanitari Kustom",
    "agriStatus": "● 100% Diaudit & Terlacak",
    "wellnessLink1": "Bach Flower",
    "wellnessLink2": "Terapi Rekkhanoho",
    "wellnessLink3": "Penyelarasan Polifonik Kuarsa 432Hz",
    "wellnessLink4": "Jadwalkan Sesi Residensi Privat",
    "corpOffice": "Kantor Perdagangan Global:",
    "corpSanctuary": "Suaka Kebugaran:",
    "rights": "Hak cipta dilindungi undang-undang. Entitas Perdagangan Terdaftar.",
    "myBookings": "Pemesanan Saya",
    "badgeApeda": "BERSERTIFIKAT APEDA",
    "badgeFssai": "STANDAR EKSPOR FSSAI",
    "badgeUsda": "Sesuai Standar ORGANIK USDA"
  },
  "home": {
    "heroTitle": "Titik Temu Perdagangan Global & Penyembuhan Holistik",
    "heroSubtitle": "Dharaaveda menyelaraskan rantai pasok pertanian kelas dunia dengan terapi pemulihan energi getaran tinggi.",
    "ctaExports": "Jelajahi Ekspor",
    "ctaTherapies": "Jelajahi Terapi",
    "aboutTitle": "Menghubungkan Kelimpahan Bumi dengan Pemulihan Individu",
    "aboutSubtitle": "FILOSOFI DUA PILAR KAMI",
    "aboutDesc1": "Dharaaveda Global Exim berdedikasi untuk menghadirkan produk pertanian India berkualitas premium ke pasar internasional, sekaligus menumbuhkan kesejahteraan holistik yang berakar pada alam. Kami mengkhususkan diri dalam pengadaan rempah-rempah etis, sayuran dehidrasi, bubuk buah dan sayuran, rempah herbal, milet, beras, bahan makanan, dan produk bernilai tambah yang memenuhi standar kualitas internasional.",
    "aboutDesc2": "Bersamaan dengan operasi ekspor global kami, Divisi Kebugaran Holistik kami menawarkan terapi penyembuhan alami yang mendukung kesehatan fisik, emosional, dan mental. Melalui Terapi Bunga Bach, penyembuhan suara, meditasi, penyembuhan energi, kesadaran penuh (mindfulness), dan praktik kebugaran holistik lainnya, kami membantu individu memulihkan keseimbangan dan menjalani hidup yang lebih selaras. Bersama-sama, komitmen kami terhadap kualitas, keberlanjutan, dan kesejahteraan menciptakan nilai bagi komunitas di seluruh dunia.",
    "showcaseTitle": "Jelajahi Divisi Kami",
    "showcaseSubtitle": "Pilih sektor untuk memasuki ruang lingkup khusus kami",

    "exportCardTitle": "Divisi Ekspor",
    "exportCardSubtitle": "Perdagangan Komersial Global",
    "exportCardBadge": "RANTAI PASOK GLOBAL",
    "exportCardDesc": "Dharaaveda Global Exim adalah mitra pengadaan global tepercaya untuk produk pertanian, pangan, kebugaran, dan Panchgavya India berkualitas tinggi. Kami bermitra dengan petani bersertifikat, produsen, dan kelompok tani untuk memasok rempah utuh, bumbu racikan, sayuran dehidrasi, sayuran segar eksotis, herba, bubuk buah & sayuran, milet, beras, bahan makanan olahan, camilan bernutrisi, produk bernilai tambah, dan produk Panchgavya murni ke pasar internasional. Setiap pengiriman diperoleh secara bertanggung jawab, terjamin kualitasnya melalui pengujian laboratorium terakreditasi NABL jika diperlukan, dan mematuhi regulasi keamanan pangan serta standar ekspor global demi memastikan keandalan, ketertelusuran, dan keunggulan dalam rantai pasok global.",

    "exportCardHighlight1": "Eksportir Terdaftar APEDA",
    "exportCardHighlight2": "Eksportir Berlisensi FSSAI",
    "exportCardHighlight3": "Kepatuhan Penuh IEC & GST",
    "exportCardHighlight4": "Produk Teruji Laboratorium NABL",
    "exportCardHighlight5": "Dukungan Lengkap Dokumen Ekspor",
    "exportCardHighlight6": "Kemasan Label Privat & OEM Kustom",
    "exportCardHighlight7": "Logistik Laut, Udara, & Multimoda",
    "exportCardHighlight8": "Jaminan Kualitas Standar Global",
    "exportCardHighlight9": "Pengadaan Berkelanjutan & Etis",
    "exportCardHighlight10": "Solusi Kemasan Curah & Eceran",

    "exportHighlight1": "Tersertifikasi APEDA & SGS",
    "exportHighlight2": "Pengadaan Langsung dari Petani Asli",
    "exportHighlight3": "Jalur Kargo Laut & Udara Internasional",
    "exportHighlight4": "Kemasan Curah Khusus Industri",

    "exportCardBtn": "Lihat Layanan Ekspor",
    "therapyCardTitle": "Divisi Terapi",

    "therapyCardSubtitle": "Pemulihan & Kebugaran Holistik",

    "therapyCardBadge": "PENYELARASAN MEDAN BIO",

    "therapyCardDesc":
      "Temukan kembali keseimbangan batin, ketenangan emosional, dan rasa kebugaran yang mendalam melalui pendekatan kebugaran holistik yang dipersonalisasi dan disesuaikan secara khusus.",

    "therapyCardDesc2":
      "Sesi kebugaran kami memadukan kebijaksanaan kuno dan praktik kesehatan kontemporer secara harmonis, menciptakan ruang yang tenang dan aman untuk relaksasi, penemuan jati diri, kejernihan emosi, refleksi penuh kesadaran, serta pembaharuan diri.",

    "therapySectionTitle": "Terapi Kami",

    "therapyHighlight1": "Terapi Bunga Bach (Bach Flower)",

    "therapyHighlight1Desc":
      "Konsultasi sari bunga personal yang dirancang untuk mendukung keseimbangan emosional, kesadaran diri, dan ketenangan batin sesuai kebutuhan unik setiap individu.",

    "therapyHighlight2": "Sesi Kesejahteraan Emosional",

    "therapyHighlight2Desc":
      "Sesi privat dan suportif yang memberikan ruang aman untuk refleksi emosional, pemahaman diri yang lebih dalam, relaksasi batin, serta keharmonisan pikiran.",

    "therapyHighlight3": "Terapi Kebugaran Rekkhanho",

    "therapyHighlight3Desc":
      "Praktik kebugaran tradisional yang berfokus pada relaksasi mendalam, kesadaran tubuh yang penuh, serta pemupukan keseimbangan dan energi vital.",

    "therapyCardBtn": "Jelajahi Layanan Kebugaran",
    "whyTitle": "Mengapa Memilih Dharaaveda",
    "whySubtitle": "Standar tanpa kompromi dalam logistik global dan pemulihan kesehatan",
    "whyTrustTitle": "Kepercayaan Mutlak",
    "whyTrustDesc": "Transparansi penuh, kepatuhan fitosanitari ketat, dan protokol kerahasiaan tersertifikasi.",
    "whyQualityTitle": "Kualitas Weda Murni",
    "whyQualityDesc": "Ketertelusuran langsung dari ladang ke pelabuhan dan formula bio-frekuensi yang disesuaikan secara presisi.",
    "whyExpertiseTitle": "Keahlian Teruji",
    "whyExpertiseDesc": "Warisan pertanian turun-temurun berpadu dengan terapis energi bersertifikat internasional.",
    "whyReachTitle": "Jangkauan Global",
    "whyReachDesc": "Jalur pengiriman kargo andal yang melayani importir terkemuka di lebih dari 34 negara.",
    "whyHolisticTitle": "Kebugaran Holistik",
    "whyHolisticDesc": "Penyembuhan tingkat seluler mendalam di cagar alam pegunungan yang asri dan murni.",
    "highlightsTitle": "Sorotan Utama",
    "highlightsSubtitle": "Bidang fokus utama dari seluruh operasi kami",
    "exportHighlightTitle": "Fokus Divisi Ekspor",
    "therapyHighlightTitle": "Fokus Divisi Terapi",
    "highlightsExport1": "Hasil Pertanian Segar",
    "highlightsExport1Desc": "Pisang Cavendish pilihan tangan, Mangga Alphonso, dan ekstrak tebu organik murni.",
    "highlightsExport2": "Rempah-Rempah Unggulan",
    "highlightsExport2Desc": "Kunyit Salem, Kapulaga utuh beraroma kuat, Cabai Guntur pedas, dan Lada Hitam Malabar.",
    "highlightsExport3": "Hasil Dehidrasi Berkualitas",
    "highlightsExport3Desc": "Serpihan bawang bombay suhu rendah, bubuk tomat kering semprot, dan bubuk bit merah.",
    "highlightsExport4": "Logistik Global Terpadu",
    "highlightsExport4Desc": "Segel penghalang vakum kustom, sertifikasi inspeksi SGS, dan bea cukai pelabuhan lancar.",
    "highlightsTherapy1": "Terapi Bunga Bach",
    "highlightsTherapy1Desc": "Remedi cair yang dipersonalisasi untuk meredakan stres kognitif dan menenangkan sistem saraf.",
    "highlightsTherapy2": "Rekkhanoho",
    "highlightsTherapy2Desc": "Penyelarasan cakra medan-bio non-invasif dan pemulihan getaran spektrum medan energi.",
    "highlightsTherapy3": "Kesejahteraan Emosional",
    "highlightsTherapy3Desc": "Protokol pemulihan sistem saraf yang dirancang untuk mengatasi kelelahan kronis dan kejenuhan.",
    "highlightsTherapy4": "Penyembuhan Energi",
    "highlightsTherapy4Desc": "Penyelarasan mangkuk kristal kuarsa polifonik 432Hz di ruang terlindung elektromagnetik.",
    "statsTitle": "Jejak Operasional Kami",
    "statsSubtitle": "Tolok ukur dampak global dan keberhasilan klinis kami",
    "statCountries": "Negara Dilayani",
    "statProducts": "Kategori Produk",
    "statSessions": "Sesi Terapi",
    "statSatisfaction": "Tingkat Kepuasan",
    "testimonialsTitle": "Suara Resonansi",
    "testimonialsSubtitle": "Umpan balik dari mitra dagang global dan tamu suaka kebugaran kami",
    "ctaTitle": "Mulai Perjalanan Anda",
    "ctaSubtitle": "Terhubung dengan meja divisi spesialis kami",
    "ctaExportBoxTitle": "Mencari Solusi Ekspor?",
    "ctaExportBoxDesc": "Hubungi meja Arbitrase Komoditas kami untuk kontrak kontainer curah, pengemasan kustom, atau kepatuhan logistik.",
    "ctaExportBoxBtn": "Bicara dengan Meja Ekspor",
    "ctaTherapyBoxTitle": "Mencari Penyembuhan Holistik?",
    "ctaTherapyBoxDesc": "Jadwalkan konsultasi rahasia atau pesan penginapan di suaka pegunungan Wayanad kami untuk penyelarasan medan-bio.",
    "ctaTherapyBoxBtn": "Pesan Sesi di Suaka"
  },
  "export": {
    "division": "Divisi Perdagangan Internasional",
    "heroTitle": "KEUNGGULAN RANTAI PASOK GLOBAL",
    "heroDesc": "Dharaaveda Global Exim mengkhususkan diri dalam mengekspor produk pertanian premium, bahan makanan olahan, dan produk kesehatan alami ke pembeli di seluruh dunia. Jaringan pengadaan terintegrasi, jaminan kualitas, dan logistik kami memastikan pengiriman yang andal, ketertelusuran penuh, serta kepatuhan terhadap regulasi perdagangan internasional dan keamanan pangan.",
    "apedaAuth": "Pengadaan Etis",
    "sgsPurity": "Logistik Seluruh Dunia",
    "cargoTransit": "TRANSIT KARGO GLOBAL",
    "cargoDesc": "Rute Kargo Angkutan Laut & Udara",
    "secure": "AMAN",
    "catalogue": "KATALOG DINAMIS",
    "selectGoods": "Pilih Komoditas Pertanian",
    "searchPlaceholder": "Cari kategori atau produk...",
    "noMatch": "Tidak ada kategori atau produk yang sesuai dengan parameter Anda.",
    "adjustSearch": "Coba sesuaikan kata kunci pencarian Anda.",
    "freightNetworks": "Jaringan Pengangkutan Global",
    "operationsTitle": "Operasi Perdagangan Berlandaskan Integritas",
    "sgsTitle": "Verifikasi Lengkap SGS",
    "sgsDesc": "Setiap lot kargo menjalani kromatografi gas & uji kemurnian analitis. Kepatuhan fitosanitari menjamin kelancaran prosedur kepabeanan pelabuhan tanpa kendala.",
    "isoTitle": "Standar Timbal Balik ISO",
    "isoDesc": "Beroperasi di bawah pedoman kebersihan internasional yang ketat. Kemasan kedap vakum menghalangi sinar UV kosmik, menjaga kesegaran tetap utuh selama masa transit.",
    "originTitle": "Asal Langsung Wayanad",
    "originDesc": "Perkebunan rempah kami memotong perantara dagang yang tidak perlu, memastikan kompensasi upah yang adil dan maksimal langsung kepada petani kecil Weda setempat.",
    "fastTrack": "PENAWARAN JALUR CEPAT",
    "speakArbitrage": "Bicara dengan Meja Arbitrase Komoditas Kami",
    "arbitrageDesc": "Membutuhkan kadar air khusus, tonase volume tinggi, atau kontrak pengiriman kontainer laut? Hubungi langsung untuk penanganan perdagangan prioritas.",
    "cargoTimelines": "Perkiraan Garis Waktu Kargo",
    "sgsClearance": "Izin analisis SGS:",
    "sgsDays": "4-5 Hari Kerja",
    "packagingPrep": "Persiapan kemasan kustom:",
    "packagingDays": "5-7 Hari Kerja",
    "portOfLoad": "Pelabuhan muat FOB:",
    "portName": "Nhava Sheva, Mumbai",
    "secureTransit": "TRANSIT AMAN",
    "readyStatus": "100% SIAP",
    "qualityHighlights": "Sorotan Kualitas Ekspor",
    "keyBenefits": "Manfaat Utama",
    "shippingPacking": "Pengiriman & Pengemasan Global",
    "packageLabel": "Kemasan:",
    "capabilityLabel": "Kapasitas Pasok:",
    "showcaseCategories": {
      "spices": {
        "badge": "Divisi Rempah & Bumbu Masak",
        "title": "Rempah-Rempah Unggulan & Bumbu Autentik",
        "description": "Bahan aromatik berstandar Weda, cabai pedas, dan bubuk kuliner kompleks yang digiling sesuai standar keamanan mikrobiologis mutlak. Pengadaan langsung dari petani menjamin kandungan minyak atsiri yang melimpah dan profil rasa yang kaya.",
        "highlights": [
          "Pilihan kunyit Curcumin Gold (>5%)",
          "Lada hitam Tellicherry teruji piperin",
          "Cabai Guntur negatif pewarna Sudan",
          "Penggilingan higienis kriogenik suhu rendah"
        ],
        "benefits": [
          "Retensi minyak atsiri volatil yang tinggi",
          "Stabilitas aroma dan cita rasa murni",
          "100% pemrosesan organik tanpa zat aditif",
          "Kepatuhan global bebas aflatoksin"
        ],
        "packaging": "Karung Kraft multi-lapis 25kg dengan pelapis dalam poli, opsi kemasan vakum tersedia.",
        "capability": "Pengiriman konsolidasi kontainer LCL campuran atau hingga 20 Metrik Ton per FCL.",
        "shippingInfo": "FOB Nhava Sheva (Mumbai) atau Pelabuhan Mundra. Rute prioritas kargo udara.",
        "features": [
          {
            "title": "Curcumin Gold",
            "desc": "Bubuk kunyit keemasan dengan kadar kurkumin aktif melebihi 5% untuk keperluan kuliner dan klinis."
          },
          {
            "title": "Lada Malabar",
            "desc": "Biji lada hitam ekstra besar yang bernilai tinggi karena rasa pedas piperin pekat dan aroma kayu hutan alami."
          },
          {
            "title": "Cabai Giling Kriogenik",
            "desc": "Bubuk cabai Guntur Sannam yang digiling di bawah kendali kriogenik untuk mencegah hilangnya minyak akibat panas."
          },
          {
            "title": "Ketumbar Sitrus",
            "desc": "Biji ketumbar Malwa premium yang digiling halus, menyimpan fraksi volatil sitrus yang hangat."
          }
        ]
      },
      "veg_powders": {
        "badge": "Meja Bubuk Sayuran",
        "title": "Bubuk Sayuran Dehidrasi Murni",
        "description": "Kebaikan Alam yang Terjaga dengan Ahli\n\nDharaaveda Global Exim menyediakan rangkaian bubuk sayuran dehidrasi premium yang diproduksi dari sayuran segar pilihan menggunakan teknologi dehidrasi mutakhir. Produk kami mempertahankan warna alami, aroma, rasa, dan nilai gizi, menjadikannya ideal untuk berbagai pengolahan makanan dan aplikasi industri.\n\nDiproses di bawah kondisi higienis yang ketat dan mematuhi standar mutu internasional, bubuk sayuran kami dipercaya oleh produsen makanan, perusahaan nutrasetikal, pembuat bumbu, dan eksportir di seluruh dunia. Kami berkomitmen untuk menghadirkan kualitas yang konsisten, pasokan yang andal, dan solusi pengemasan khusus untuk memenuhi beragam kebutuhan pelanggan global.",
        "highlights": [
          "100% Alami & Kualitas Premium",
          "Diproses Secara Higienis",
          "Tanpa Pewarna Buatan atau Pengawet",
          "Kualitas Konsisten untuk Pasar Ekspor",
          "Opsi Kemasan Curah & Eceran",
          "Spesifikasi Kustom Tersedia Berdasarkan Permintaan"
        ],
        "benefits": [
          "Rasio rekonstitusi air instan",
          "Konsentrasi rasa organik yang kuat",
          "Mempertahankan vitamin dan serat alami",
          "Retensi pigmen visual alami yang sempurna"
        ],
        "packaging": "Drum fiber dengan kantong dalam polietilena ganda (20 kg / 25 kg).",
        "capability": "12-15 Metrik Ton per FCL. Formulasi racikan rempah/sayuran kustom.",
        "shippingInfo": "Transit laut melalui kontainer reefer berpendingin dengan suhu terkontrol ke pelabuhan global.",
        "features": [
          {
            "title": "Tomat Kering Semprot",
            "desc": "Bubuk pasta tomat merah larut air kaya likopen, memberikan rasa gurih umami yang instan."
          },
          {
            "title": "Bit Merah Betalain",
            "desc": "Bubuk bit giling halus yang memberikan warna merah tua pekat alami dan kaya akan nitrat sehat."
          },
          {
            "title": "Bayam Klorofil",
            "desc": "Bubuk bayam larut air berwarna hijau cerah yang mengunci zat besi dan klorofil alami."
          },
          {
            "title": "Bawang Putih Alisin",
            "desc": "Bubuk bawang putih aromatik tajam digiling dari siung pilihan, menawarkan pelarutan dan rasa yang cepat."
          }
        ]
      },
      "fruit_powders": {
        "badge": "Meja Bubuk Buah",
        "title": "Bubuk Buah Kebun & Konsentrat Larut Air",
        "description": "Bubuk Buah Premium untuk Industri Pangan Global\n\nDharaaveda Global Exim menawarkan rangkaian bubuk buah dehidrasi premium yang dihasilkan dari buah-buahan berkualitas tinggi pilihan menggunakan teknologi dehidrasi mutakhir. Bubuk buah kami menjaga cita rasa alami, aroma, warna, dan kebaikan nutrisi buah segar, menjadikannya bahan ideal untuk berbagai aplikasi makanan, minuman, nutrasetikal, dan kembang gula.\n\nDiproduksi di bawah kondisi higienis ketat dan mematuhi standar kualitas internasional, produk kami dipercaya oleh pengolah makanan, produsen minuman, perusahaan suplemen kesehatan, dan importir global. Kami berkomitmen memberikan kualitas konsisten, pasokan andal, dan solusi kemasan khusus untuk memenuhi kebutuhan pasar internasional yang terus berkembang.",
        "highlights": [
          "100% Alami & Kualitas Premium",
          "Diproses Secara Higienis",
          "Tanpa Pewarna, Perisa, atau Pengawet Buatan",
          "Rasa & Aroma Alami yang Kaya" ,
          "Produk Kualitas Ekspor",
          "Opsi Kemasan Curah & Eceran",
          "Spesifikasi Kustom Tersedia Berdasarkan Permintaan"
        ],
        "benefits": [
          "Aroma buah murni dan keasaman manis segar",
          "Kandungan Vitamin C dan senyawa bioaktif tinggi",
          "Pencampuran sempurna untuk produk susu dan panggangan",
          "Bahan berlabel bersih (clean-label compliant)"
        ],
        "packaging": "Kantong aluminium foil tersegel vakum di dalam master box bergelombang kokoh.",
        "capability": "8-10 Metrik Ton per FCL. Dukungan kemasan label privat (OEM).",
        "shippingInfo": "Kargo udara ekspres atau transportasi kontainer laut dengan pemantauan suhu.",
        "features": [
          {
            "title": "Pisang Cavendish",
            "desc": "Bubuk pisang hijau dan matang yang kaya akan pati resisten, ideal untuk campuran bebas gluten."
          },
          {
            "title": "Mangga Kesar",
            "desc": "Ekstrak padatan buah keemasan yang menangkap aroma manis mangga India yang dipanen dengan tangan."
          },
          {
            "title": "Amla Askorbat",
            "desc": "Bubuk buah amla organik pilihan dengan kandungan Vitamin C alami berkonsentrasi sangat tinggi."
          },
          {
            "title": "Delima Antioksidan",
            "desc": "Bubuk sari buah delima kering semprot yang kaya akan polifenol dan memberikan rona merah muda visual yang cantik."
          }
        ]
      },
      "moringa": {
        "badge": "Meja Superfood Kelor (Moringa)",
        "title": "Produk Kelor Organik Premium",
        "description": "Daun kelor (Moringa oleifera) yang dibudidayakan secara organik, bubuk, teh, dan ekstrak yang diperoleh dari perkebunan India bebas pestisida berdaya hasil tinggi. Diproses di bawah protokol pengeringan teduh (shadow-drying) untuk melindungi asam amino esensial.",
        "highlights": [
          "Tanaman bersertifikat Organik USDA & APEDA",
          "Pengeringan teduh daun dengan pengawasan ketat",
          "Terstandardisasi fitokimia dan flavonoid",
          "99,9% bahan daun bersih, bebas pasir"
        ],
        "benefits": [
          "Protein nabati lengkap dengan 9 asam amino esensial",
          "Kandungan zat besi, kalsium, dan vitamin yang luar biasa",
          "Masa simpan sangat stabil dalam segel vakum",
          "Sangat cocok untuk suplemen dan produk kosmetik"
        ],
        "packaging": "Kantong penghalang vakum dengan sisipan gel silika, dikemas dalam kotak yang diperkuat.",
        "capability": "5-8 Metrik Ton per batch. Potongan daun yang dapat disesuaikan dan paket grosir.",
        "shippingInfo": "Kontainer kering tersegel, pengiriman kargo udara prioritas ke distributor kebugaran global.",
        "features": [
          {
            "title": "Bubuk Daun Organik",
            "desc": "Bubuk daun kelor giling halus dengan warna zamrud pekat dan aroma herba segar."
          },
          {
            "title": "Daun Kering Bersih",
            "desc": "Daun utuh kering teduh yang disortir secara mekanis untuk membuang ranting, batang, dan debu."
          },
          {
            "title": "Teh Kelor Herbal",
            "desc": "Daun berpotongan seragam yang dioptimalkan untuk kantong teh, menawarkan seduhan herbal kebugaran yang menyegarkan."
          },
          {
            "title": "Ekstrak Terstandardisasi",
            "desc": "Ekstrak daun kelor pekat yang terstandardisasi bioflavonoid total untuk formulasi klinis."
          }
        ]
      },
      "seeds": {
        "badge": "Meja Biji Penghasil Minyak",
        "title": "Biji Pangan & Minyak Pilihan Premium",
        "description": "Dharaaveda Global Exim menyediakan biji kualitas ekspor premium yang bersumber langsung dari pertanian terpercaya di seluruh India. Setiap kelompok produk dibersihkan secara teliti, dipilah, dan dikemas di bawah standar kebersihan ketat, memastikan kemurnian tinggi, kesegaran, serta kepatuhan terhadap persyaratan ekspor internasional dan mutu APEDA.",
        "highlights": [
          "Kualitas Ekspor",
          "Kemurnian Tinggi",
          "Diproses Secara Higienis",
          "Kepatuhan Penuh APEDA",
          "Pasokan Curah Tersedia"
        ],
        "benefits": [
          "Rasio ekstraksi minyak alami yang tinggi",
          "Biji sangat bersih tanpa kotoran tanah",
          "Dimensi biji dan profil warna yang seragam",
          "Dikemas untuk menahan kelembapan atmosfer"
        ],
        "packaging": "Karung anyaman polipropilena atau kantong kertas multi-lapis (25 kg / 50 kg).",
        "capability": "18-22 Metrik Ton per kontainer (FCL). Spesifikasi kadar air kustom.",
        "shippingInfo": "Kapal kargo laut langsung, rute kargo curah ke toko roti dan distributor komersial.",
        "features": [
          {
            "title": "Biji Rami (Flax Seeds)",
            "desc": "Biji rami (Linum usitatissimum) adalah biji minyak premium yang bernilai tinggi karena kandungan Omega-3 (ALA), serat pangan, protein, dan mineral penting."
          },
          {
            "title": "Biji Wijen (Sesame Seeds)",
            "desc": "Biji wijen (Sesamum indicum) adalah biji padat nutrisi yang terkenal karena kandungan minyak tinggi, lemak sehat, kalsium, dan zat besi."
          },
          {
            "title": "Biji Chia (Chia Seeds)",
            "desc": "Biji chia (Salvia hispanica) adalah superfood bernutrisi tinggi yang kaya akan asam lemak Omega-3, serat pangan, dan protein nabati."
          },
          {
            "title": "Biji Labu (Pumpkin Seeds)",
            "desc": "Biji labu (Pepitas) adalah biji konsumsi kaya nutrisi yang sarat protein, lemak sehat, magnesium, seng, zat besi, dan antioksidan."
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "Meja Sayuran Dehidrasi",
        "title": "Katalog Sayuran Dehidrasi Premium",
        "description": "Sayuran dehidrasi kualitas premium yang diperoleh dari pemasok India terpercaya, diproses secara hati-hati untuk menjaga rasa, warna, dan aroma alami. Sangat cocok untuk produsen makanan, industri HoReCa, pedagang grosir, dan distributor internasional.",
        "highlights": [
          "100% Pengadaan asal India premium",
          "Menjaga rasa, warna & aroma alami",
          "Bentuk serpihan, butiran, bubuk, irisan & dadu",
          "Kualitas ekspor food-grade sesuai spesifikasi pembeli"
        ],
        "benefits": [
          "Masa simpan panjang dan penyimpanan praktis",
          "Ideal untuk pengolahan makanan & HoReCa",
          "Perlindungan kelembapan dengan kemasan pelapis dalam",
          "Kemasan label privat & kemasan curah kustom"
        ],
        "packaging": "Kantong poli/kertas food-grade 5 kg, 10 kg, 20 kg, 25 kg & 50 kg, kotak HDPE & karton bergelombang.",
        "capability": "10-12 Metrik Ton per FCL. Potongan, bentuk kustom & kemasan label privat.",
        "shippingInfo": "Kontainer kering standar atau rute reefer ke dapur bumbu industri.",
        "features": [
          {
            "title": "Bawang Bombay & Bawang Putih Dehidrasi",
            "desc": "Tersedia dalam bentuk serpihan, cincang, rajang, butiran & bubuk untuk pengolahan makanan, sup & campuran bumbu."
          },
          {
            "title": "Jahe & Tomat Dehidrasi",
            "desc": "Irisan bersih & bubuk untuk campuran rempah, minuman, kuah kaldu, panggangan & makanan siap santap."
          },
          {
            "title": "Wortel & Bit Merah Dehidrasi",
            "desc": "Kaya warna & nutrisi alami untuk sup, smoothie, makanan bayi, pewarna alami & minuman kesehatan."
          },
          {
            "title": "Bayam & Kubis Dehidrasi",
            "desc": "Sayuran hijau & potongan kubis tahan simpan untuk mi instan, pasta, chutney & layanan katering."
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "Meja Buah Dehidrasi",
        "title": "Buah Dehidrasi Kering Alami",
        "description": "Irisan premium dan potongan panjang buah dehidrasi yang disiapkan dari perkebunan organik pilihan yang dipanen dengan tangan. Menjaga gula fruktosa alami, tekstur kenyal lezat, dan vitamin vital tanpa bahan pengawet kimia.",
        "highlights": [
          "Tanpa tambahan gula tebu atau pemanis sintetis",
          "Bebas sulfit, tanpa zat pewarna kimia",
          "Bentuk irisan fleksibel dan kadar air yang dapat disesuaikan",
          "Perkebunan bersertifikat bebas pestisida"
        ],
        "benefits": [
          "Rasa manis alami dan sensasi gigitan kenyal yang nikmat",
          "Stabilitas simpan luar biasa di tempat penyimpanan kering",
          "Ideal untuk camilan sehat dan bahan panggangan",
          "Residu rendah dan pemrosesan berlabel bersih"
        ],
        "packaging": "Kantong laminasi BOPP dengan penyerap oksigen bagian dalam dan kardus master karton.",
        "capability": "6-8 Metrik Ton per FCL. Ukuran potongan yang dapat disesuaikan.",
        "shippingInfo": "Kontainer kering dengan kelembapan rendah dan angkutan udara bersuhu stabil.",
        "features": [
          {
            "title": "Irisan Aprikot",
            "desc": "Irisan aprikot lembut dan manis alami yang diawetkan dengan rasa buah pekat dan warna cerah."
          },
          {
            "title": "Potongan Buah Ara",
            "desc": "Potongan buah ara kering alami yang kenyal dengan serat larut tinggi dan rasa manis karamel."
          },
          {
            "title": "Strip Mangga",
            "desc": "Potongan memanjang mangga kering yang mengunci aroma tropis dan warna keemasan cerah."
          },
          {
            "title": "Keripik Pepaya",
            "desc": "Irisan pepaya dehidrasi yang bernilai tinggi karena tekstur premium dan kekayaan mikronutriennya."
          }
        ]
      }
    }
  },
  "myBookings": {
    "badge": "Buku Besar Sakral",
    "title": "Pemesanan Saya",
    "description":
      "Lacak sesi terapi getaran tinggi terjadwal Anda serta unduh atau bagikan tanda terima residensi premium Anda.",
    "paid": "Dibayar",
    "viewSlip": "Lihat Bukti",
    "noResidencies": "Tidak Ada Residensi yang Dijadwalkan",
    "noSessions":
      "Anda belum menjadwalkan sesi terapi apa pun. Mari selaraskan medan energi dan frekuensi bio Anda hari ini.",
    "scheduleSession": "Jadwalkan Sesi",
    "downloadReceipt": "Unduh Tanda Terima PDF",
    "shareReceipt": "Bagikan Tanda Terima",
    "bookingReference": "Bukti Referensi Pemesanan",
    "status": "Status: Akun Terverifikasi Lunas",
    "bookingId": "ID Pemesanan",
    "therapyType": "Jenis Terapi",
    "date": "Tanggal",
    "arrivalTime": "Waktu Kedatangan",
    "duration": "Durasi",
    "customerEmail": "Email Pelanggan",
    "transactionId": "ID Transaksi",
    "amountPaid": "Jumlah yang Dibayar",
    "generating": "Membuat dokumen...",
    "downloadPdf": "Unduh Tanda Terima (PDF)",
    "close": "Tutup",
    "receiptDownloaded": "Tanda terima berhasil diunduh.",
    "receiptDownloadFailed": "Gagal membuat tanda terima PDF.",
    "receiptShared": "Tanda terima berhasil dibagikan.",
    "receiptShareFailed": "Gagal membagikan tanda terima.",
    "receiptGenerateFailed": "Gagal membuat tanda terima.",
    "receiptShareFailedFallback": "Gagal membagikan tanda terima.",
    "bachFlowerTherapy": "TERAPI BUNGA BACH"
  },
  "booking": {
    "clinic": "KLINIK KEBUGARAN DHARAAVEDA",
    "sanctuary": "Suaka Getaran Biofield",
    "desc": "Temukan sesi kebugaran personal yang dirancang untuk mendukung relaksasi, keseimbangan emosional, dan kesehatan holistik Anda. Jelajahi terapi kami dan ajukan reservasi untuk terhubung dengan terapis kami.",

    "confidential": "Privasi Anda",
    "confidentialDesc": "Detail pemesanan Anda akan ditangani dengan kerahasiaan penuh.",
    "private": "Sesi Personal",
    "privateDesc": "Jelajahi terapi kesehatan yang tersedia dan pilih sesi yang paling sesuai dengan preferensi Anda.",
    "aligning": "Memuat...",
    "scheduler": "Pemesanan Sesi Kebugaran",
    "title": "Jadwalkan Terapi Anda",
    "formDesc": "Pilih terapi pilihan Anda, tanggal, dan waktu, lalu masukkan detail kontak Anda untuk mengirimkan reservasi.",
    "successTitle": "Permintaan Pemesanan Diterima",
    "successDesc": "Terima kasih, {name}. Permintaan reservasi Anda untuk {service} telah berhasil diterima.",
    "slipTitle": "Ringkasan Pemesanan Sesi",
    "date": "Tanggal Sesi",
    "hour": "Durasi Sesi",
    "note": "Tim kami akan menghubungi Anda melalui telepon atau email jika diperlukan detail lebih lanjut.",
    "anotherBtn": "Jadwalkan Sesi Lainnya",
    "labelName": "Nama Lengkap Anda *",
    "labelEmail": "Alamat Email Kontak *",
    "labelPhone": "Nomor Telepon Langsung *",
    "labelService": "Layanan Penyelarasan Terapi *",
    "labelDate": "Tanggal Sesi Konsultasi *",
    "labelTime": "Waktu Kedatangan Pilihan *",
    "labelNotes": "Gejala Energi, Pemicu Stres, atau Preferensi Khusus",
    "placeholderName": "Masukkan nama lengkap Anda",
    "placeholderEmail": "Masukkan alamat email Anda",
    "placeholderPhone": "Masukkan nomor telepon",
    "placeholderNotes": "Ceritakan gejala relevan, preferensi, atau permintaan khusus Anda (opsional)",
    "errorFields": "Harap isi semua kolom wajib yang bertanda bintang (*).",
    "submitting": "Mengirimkan permintaan pemesanan Anda...",
    "submit": "Lanjutkan ke Pemesanan",
    "loadingModalities": "Memuat daftar terapi yang tersedia...",
    "pickSlot": "Pilih slot waktu...",
    "slot1": "08:00 - Sesi Pagi",
    "slot2": "11:00 - Sesi Menjelang Siang",
    "slot3": "14:30 - Sesi Siang",
    "slot4": "17:30 - Sesi Sore / Senja",

    "stepTherapy": "Terapi",
    "stepDate": "Tanggal",
    "stepTime": "Waktu",
    "stepDetails": "Detail",
    "stepPayment": "Pembayaran",

    "selectTherapy": "Pilih Terapi Suaka Anda",
    "emotionalEnergy": "Peningkatan Emosional & Energi",
    "connectTherapist": "Untuk menelusuri penawaran terkini dan sesi kebugaran yang disesuaikan, silakan terhubung langsung dengan terapis kami.",
    "session": "Sesi",
    "choose": "Pilih",

    "selectDate": "Pilih Tanggal Sesi",
    "back": "Kembali",
    "selectTimeSlot": "Pilih Slot Waktu yang Tersedia",
    "selectedDate": "Tanggal Terpilih",
    "change": "Ubah",
    "loadingSlots": "Memeriksa ketersediaan slot...",
    "booked": "Dipesan",
    "selected": "Dipilih",
    "available": "Tersedia",

    "enterDetails": "Masukkan Detail Kontak",
    "fullName": "Nama Lengkap Anda *",
    "emailAddress": "Alamat Email *",
    "mobileNumber": "Nomor Handphone Langsung *",
    "namePlaceholder": "cth. Heinrich Muller",
    "otpPlaceholder": "Masukkan 6 digit kode OTP",
    "sendOtp": "Kirim OTP",
    "sendingOtp": "Mengirim OTP...",
    "verifyOtp": "Verifikasi OTP",
    "verifyingOtp": "Memverifikasi...",
    "resendOtp": "Kirim Ulang OTP",
    "emailVerified": "Email berhasil diverifikasi",
    "notesLabel": "Gejala, Catatan, atau Permintaan Khusus (Opsional)",
    "notesPlaceholder": "Sebutkan preferensi atau kekhawatiran khusus Anda...",
    "continueSummary": "Lanjutkan ke Ringkasan",

    "healingSubtitle":
      "Ruang penyembuhan luhur di mana terapi alami memulihkan keseimbangan dari dalam.",

    "sunriseDewIntake": "Sesi Embun Pagi (Sunrise Dew)",
    "solarZenithSync": "Sinkronisasi Puncak Surya (Solar Zenith)",
    "afternoonStarlight": "Sinar Siang (Afternoon Starlight)",
    "wayanadSunsetCalm": "Ketenangan Senja Wayanad",
    "dateNoLongerAvailable":
      "Tanggal ini tidak lagi tersedia. Silakan pilih hari ini atau tanggal di masa mendatang."
  },
  "contact": {
    "accessLines": "SALURAN AKSES LANGSUNG",
    "council": "Hubungi Dewan DharaAveda",
    "desc": "Baik dalam mengatur armada kapal kargo untuk ekspor rempah curah maupun merencanakan terapi klinis holistik, perwakilan kami memberikan layanan korporat berstandar elit.",
    "exportDesk": "MEJA LOGISTIK EKSPOR",
    "cargoAffairs": "Urusan Komoditas & Kargo Laut",
    "sanctuaryAdmissions": "PENERIMAAN VILLA SUAKA",
    "healingReserves": "Reservasi Terapi Holistik",
    "responseRate": "Waktu respons rata-rata broker kontrak komoditas adalah 24 jam kerja.",
    "transmissionSealed": "Pengiriman Pesan Terkirim",
    "transmissionDesc": "Pesan Anda, {name}, telah berhasil diproses. Penasihat dewan dari divisi terkait akan segera menghubungi Anda.",
    "sendAnother": "Kirim Pesan Lainnya",
    "labelName": "Nama Lengkap Anda *",
    "labelEmail": "Alamat Email *",
    "labelPhone": "Nomor Telepon Kontak Langsung",
    "labelMessage": "Pertanyaan / Kebutuhan Anda *",
    "placeholderName": "cth. Heinrich Müller",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+91 9175462485",
    "placeholderMessage": "Jelaskan kebutuhan kargo rempah curah Anda, minat terapi klinis, atau pertanyaan penjadwalan...",
    "submit": "Kirim Permintaan",
    "transmitting": "Mengirimkan Pesan...",
    "errorFields": "Harap lengkapi semua kolom wajib.",
    "addressLine1": "B 501 Springwood, Near HP Petrol Pump, Mharunji, Pune – 411057, Maharashtra, India",
    "addressLine2": "B 501 Springwood, Near HP Petrol Pump, Mharunji, Pune – 411057, Maharashtra, India",
    "otpSend": "Kirim OTP",
    "otpSending": "Mengirim",
    "otpVerified": "Terverifikasi",
    "otpHeading": "Verifikasi alamat email Anda",
    "otpSentMessage": "Kode verifikasi 6 digit telah dikirimkan ke",
    "otpPlaceholder": "Masukkan 6 digit kode OTP",
    "otpVerify": "Verifikasi OTP",
    "otpVerifying": "Memverifikasi",
    "otpResend": "Kirim Ulang OTP",
    "otpRequired": "Harap verifikasi alamat email Anda dengan OTP sebelum mengirimkan pertanyaan.",
    "phonePlaceholder": "Masukkan nomor telepon"
  },
  "testimonialTopics": {
    "backToWellness": "Kembali ke Kebugaran",
    "sectionLabel": "Kisah Pasien",
    "pageTitle": "Jelajahi Pengalaman Pasien",
    "pageDescription":
      "Pilih topik untuk melihat testimoni dan pengalaman pasien yang terkait dengan bidang tersebut.",
    "scrollHint": "← Geser atau gulir untuk menjelajahi semua topik →",

    "topics": Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_ID[topic] || topic])
    ),
  },
  "testimonials": {
    "back": "Kembali",
    "sectionLabel": "Testimoni",
    "pageTitle": "Testimoni Pasien",
    "pageDescription":
      "Dengarkan langsung dari orang-orang yang telah merasakan manfaat terapi kebugaran kami.",
    "storiesLabel": "Kisah Pasien",
    "storiesTitle": "Pengalaman Pasien Nyata",
    "filterLabel": "Filter Berdasarkan Topik",
    "loading": "Memuat testimoni...",
    "empty": "Belum ada testimoni yang tersedia.",
    "emptyTopic": "Tidak ada kisah pasien yang ditemukan untuk topik ini."
  },
  "product": {
    "extendedCatalogue": "KATALOG LENGKAP",
    "premiumItems": "Komoditas Unggulan",
    "viewProducts": "Lihat Produk",
    "titleCatalogue": "Katalog Produk",
    "modalCloseTitle": "Tutup Katalog",
    "aboutProduct": "Tentang Produk",
    "applications": "Aplikasi & Kegunaan",
    "keyFeatures": "Fitur Utama",
    "shelfLifeStorage": "Masa Simpan & Penyimpanan",
    "storage": "Penyimpanan",
    "availableCurcuminGrades": "Kadar Kurkumin yang Tersedia",
    "qualityTesting": "Kualitas & Uji Laboratorium",
    "benefitsHighCurcumin": "Keunggulan Kunyit Berkadar Kurkumin Tinggi",
    "gradeApplications": "Tingkatan Mutu & Aplikasi",
    "benefits": "Manfaat Utama",
    "metadataOrigin": "ASAL",
    "metadataPurity": "KEMURNIAN",
    "metadataGrade": "TINGKAT MUTU",
    "metadataPackaging": "KEMASAN",
    "availableCargo": "Ketersediaan Lot Kargo",
    "minOrder": "Pesanan Minimum",
    "pricingModel": "Model Penentuan Harga",
    "sendInquiry": "Kirim Permintaan / Penawaran",
    "close": "Tutup",
    "apedaCompliant": "Standar Ekspor Kargo Sesuai APEDA",
    "inquiryBadge": "PERMINTAAN PERDAGANGAN INT",
    "inquiryRequestQuote": "Minta Penawaran Harga",
    "inquiryDirectAccess": "Akses langsung ke Meja Ekspor Pertanian kami untuk",
    "inquirySuccessTitle": "Permintaan Penawaran Tercatat",
    "inquirySuccessDesc": "Tiket meja perdagangan Anda telah dibuat. Spesialis kargo kami akan meninjau spesifikasi Anda dalam 24 jam kerja standar.",
    "inquiryCloseWindow": "Tutup Jendela",
    "inquiryLabelName": "Nama Lengkap *",
    "inquiryLabelEmail": "Email Perusahaan *",
    "inquiryLabelCompany": "Perusahaan / Organisasi",
    "inquiryLabelQuantity": "Target Kuantitas (cth. Ton) *",
    "inquiryPlaceholderName": "cth. Elena Rostova",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "cth. Hanseatic Spices GmbH",
    "inquiryPlaceholderQuantity": "cth. 5 Metrik Ton",
    "inquiryMessageLabel": "Tujuan Pelabuhan Khusus / Permintaan Pengemasan",
    "inquiryPlaceholderMessage": "Sebutkan permintaan kemasan vakum khusus, pelabuhan tujuan pilihan (cth. Rotterdam, Hamburg), dan sertifikat fitosanitari...",
    "inquiryLoggingSpecs": "Mencatat Spesifikasi Kargo...",
    "inquirySubmit": "Kirimkan Permintaan",
    "inquiryErrorFields": "Harap lengkapi semua kolom wajib.",
    "more": "Selengkapnya",
    "less": "Lebih Sedikit",
    "availableForms": "BENTUK YANG TERSEDIA",
    "spicesIntroduction": "Di Dharaaveda Global Exim, kami memadukan pengadaan teliti dengan pemrosesan terkontrol untuk menghasilkan kualitas yang konsisten di setiap pengiriman. Produk kami diproses di bawah standar kebersihan dan kontrol mutu ketat, dilengkapi pengujian dan dokumentasi lengkap guna memenuhi regulasi keamanan pangan dan ekspor yang berlaku.\n\nDari rempah utuh dan bahan aromatik hingga bubuk kuliner giling halus, fokus kami adalah menjaga cita rasa alami, aroma, warna, dan nilai nutrisi di seluruh rantai pemrosesan, pengemasan, dan transit.",
    "sendingOtp": "Mengirimkan...",
    "verified": "Terverifikasi ✓",
    "sendOtp": "Kirim OTP",
    "orderType": "JENIS PESANAN",
    "sampleOrder": "Pesanan Sampel",
    "actualOrder": "Pesanan Komersial",
    "targetQuantity": "TARGET KUANTITAS (KG)",
    "minimumQuantityPlaceholder": "Minimum 1 kg",
    "phonePlaceholder": "Masukkan nomor telepon",
    "emailVerificationOtp": "OTP Verifikasi Email",
    "otpPlaceholder": "Masukkan 6 digit kode OTP",
    "verifyingOtp": "Memverifikasi...",
    "verifyOtp": "Verifikasi OTP",
    "emailVerified": "Email berhasil diverifikasi"
  },
  "wellness": {
    "floatingCTAText": "Pesan Sesi",
    "heroBadge": "",
    "heroTitle": "TEMUKAN KESEIMBANGAN BATIN ANDA",
    "heroSubtitle": "Dukungan lembut untuk pikiran, emosi, dan raga",
    "heroDesc": "Temukan pendekatan personal menuju kesejahteraan emosional melalui Terapi Bunga Bach dan Terapi Rakkhenho.\n\nTerapi Bunga Bach menawarkan cara yang lembut untuk merefleksikan pola emosional seperti stres, kecemasan, rasa takut, perasaan kewalahan, atau kurang percaya diri. Terapi Rakkhenho memberikan pengalaman kebugaran menenangkan yang ditujukan untuk mendorong relaksasi dan keseimbangan batin.\n\nBerhenti sejenak. Tarik napas dalam. Terhubung kembali dengan diri Anda.",
    "heroExploreBtn": "Jelajahi Terapi Kami",

    "modalitiesBadge": "KEBUGARAN PERSONAL",
    "modalitiesTitle": "Layanan Kebugaran Kami",
    "modalitiesDesc": "Jelajahi layanan kebugaran kami yang tersedia dan diskusikan preferensi Anda dengan tim kami untuk menemukan sesi yang paling sesuai dengan kebutuhan Anda.",
    "modalityNoServices": "Layanan kebugaran akan muncul di sini saat tersedia.",
    "modalityTimelineTitle": "Hal yang Diharapkan Selama Sesi",
    "modalityRequestBtn": "Ajukan Permintaan Sesi",
    "modalityResidence": "SESI RESIDENSI TERAPI",
    "bookingConsultation": "Pesan Konsultasi",
    "scheduleHealingSession": "Jadwalkan Sesi Terapi",
    "requestAppointment": "Minta Janji Temu",
    "viewAllTestimonials": "Lihat Semua Testimoni",
    "customizedSessionNote": "Untuk menelusuri penawaran terkini dan sesi kebugaran yang disesuaikan, silakan terhubung langsung dengan terapis kami.",

    "testimonialsBadge": "ULASAN KLIEN",
    "testimonialsTitle": "Pengalaman yang Dibagikan oleh Pengunjung Kami",
    "testimonialsNoData": "Testimoni klien akan ditampilkan di sini saat tersedia.",
    "ratingTitle": "Tingkat Kepuasan Klien",
    "ratingSub": "Berdasarkan {count} testimoni klien.",
    "writeReview": "Tulis Ulasan",

    "reviewsBadge": "ULASAN PENGUNJUNG",
    "reviewsTitle": "Ulasan & Masukan",
    "reviewsDesc": "Jelajahi masukan yang dibagikan oleh klien di media sosial dan saluran ulasan lainnya.",
    "reviewsEmpty": "Belum ada tangkapan layar ulasan media sosial yang diunggah.",
    "reviewsExpand": "Perbesar Gambar",
    "badgeWhatsapp": "Ulasan WhatsApp",
    "badgeInstagram": "Ulasan Instagram",

    "aboutBadge": "PENDIRI & PRAKTISI KEBUGARAN",
    "aboutPhilosophyTitle": "Pendekatan Kami Menuju Kesejahteraan",
    "aboutDefaultRole": "Pendiri & Praktisi Kebugaran",
    "aboutDefaultText": "Vikranti adalah praktisi kebugaran berpengalaman dengan pengetahuan mendalam dalam praktik kesehatan tradisional, Reiki, dan Terapi Bunga Bach.",
    "aboutDefaultPhilosophy": "Pendekatan kami berfokus pada menciptakan ruang sakral untuk relaksasi mendalam, refleksi diri, dan pemulihan kesejahteraan holistik.",

    "faqBadge": "PERTANYAAN UMUM (FAQ)",
    "faqTitle": "FAQ Kebugaran",
    "faqDesc": "Temukan jawaban atas pertanyaan umum seputar layanan kebugaran kami, format sesi, dan prosedur pemesanan.",
    "faqItems": [
      {
        "question": "Bagaimana cara memilih antara Terapi Rakkhenho dan Terapi Bunga Bach?",
        "answer": "Selama konsultasi awal, sampaikan tujuan Anda dan jenis dukungan yang Anda cari. Tim kami akan menjelaskan layanan yang tersedia dan membantu Anda memutuskan opsi mana yang paling sesuai dengan preferensi Anda."
      },
      {
        "question": "Apakah sesi tersedia secara langsung (tatap muka) atau daring (online)?",
        "answer": "Ketersediaan tergantung pada jenis layanan. Silakan hubungi tim kami untuk mengonfirmasi apakah sesi pilihan Anda dapat diatur secara tatap muka atau daring."
      },
      {
        "question": "Dapatkah sesi kebugaran ini diikuti bersamaan dengan perawatan medis konvensional?",
        "answer": "Layanan kebugaran kami ditujukan untuk melengkapi kesejahteraan pribadi, bukan menggantikan nasihat medis, diagnosis, atau pengobatan dokter. Silakan berkonsultasi dengan profesional medis berkualifikasi mengenai masalah kesehatan Anda."
      }
    ],

    "locationBadge": "LOKASI KAMI",
    "locationTitle": "Lokasi Suaka Kebugaran Kami",
    "locationDesc": "Suaka kebugaran kami terletak di perbukitan Wayanad, Kerala. Hubungi tim kami untuk detail lokasi terkini, petunjuk arah, dan informasi jadwal sesi.",
    "locationBanner": "Wayanad, Kerala, India",

    "visitorEcho": "Ulasan Pengunjung",
    "shareReview": "Bagikan Pengalaman Anda",
    "feedbackGuideline": "Bagikan masukan Anda untuk membantu kami terus menyempurnakan layanan. Ulasan akan diverifikasi sebelum dipublikasikan.",
    "labelResonanceRating": "Penilaian Anda *",
    "labelSilhouette": "Pilih Foto Profil (Opsional)",
    "placeholderReview": "Ceritakan pengalaman Anda...",
    "btnSubmitReview": "Kirim Ulasan",
    "btnDiscard": "Batal",
    "reviewSuccessTitle": "Ulasan Berhasil Diterima",
    "reviewSuccessDesc": "Terima kasih telah berbagi pengalaman Anda. Ulasan Anda telah diterima dan akan ditampilkan di situs web setelah melalui proses verifikasi dan persetujuan.",
    "btnPerfect": "Selesai",
    "reviewTransmitting": "Mengirimkan...",
    "reviewNameLabel": "Nama Lengkap *",
    "reviewCityLabel": "Kota / Negara (Opsional)",
    "reviewAvatarLabel": "Atau masukkan URL foto kustom...",
    "reviewTitleDefault": "Pengunjung Suaka",
    "reviewErrorName": "Nama Lengkap wajib diisi",
    "reviewErrorContent": "Pesan ulasan wajib diisi",
    "reviewErrorRating": "Penilaian harus antara 1 sampai 5 bintang",
    "serviceBookBtn": "Pesan Konsultasi",
    "serviceScheduleBtn": "Jadwalkan Sesi Terapi",
    "serviceRequestBtn": "Minta Janji Temu",
    "viewAllTestimonials": "Lihat Semua Testimoni",

    "closeScheduler": "Tutup Penjadwal",
    "bookingLoading": "Memuat antarmuka pemesanan suaka...",

    "footerCtaEyebrow": "Mulailah perjalanan penyelarasan Anda",
    "footerCtaTitle": "Siap Memulihkan Ritme Getaran Sejati Anda?",
    "footerCtaDesc": "Baik mencari dukungan emosional bunga Bach atau penyelarasan mendalam Usui Reiki, praktisi ahli kami hadir untuk membimbing Anda kembali ke titik resonansi. Tempat sangat terbatas di suaka taman hutan kami.",
    "footerCtaButton": "Jadwalkan Sesi Terapi",

    "reviewModalEyebrow": "Gema Suaka Pengunjung",
    "reviewModalTitle": "Bagikan Ulasan Suaka Anda",
    "reviewModalDesc": "Masukan Anda membimbing perjalanan komunitas kami dan akan ditinjau oleh moderator suaka kami.",

    "reviewCityPlaceholder": "cth. Stockholm, Swedia",
    "reviewMessagePlaceholder": "Pesan Ulasan*",
    "reviewPhotoPlaceholder": "Atau masukkan URL foto khusus...",
    "reviewRatingSuffix": "Bintang",

    "ratingTitle": "Penilaian Kepuasan Terpadu",

    "ratingSubtitle": "Berdasarkan {count} testimoni resonansi spiritual terverifikasi.",
    "writeReview": "Tulis Ulasan",

    "aboutFounderName": "Dr. Vikranti",
    "aboutFounderRole": "Pendiri & Alkemis Resonansi",
    "aboutFounderDescription": "Vikranti adalah praktisi spiritual dengan garis keturunan keluarga yang mendalam dalam penyembuhan medan bio dan tanaman adaptogenik. Menimba ilmu dari guru-guru tradisional di Ghat Barat serta tersertifikasi dalam Usui Shiki Ryoho Reiki dan terapi bunga Edward Bach klasik, beliau bertindak sebagai pemandu utama program pemulihan energi DharaAveda.",
    "aboutPhilosophyQuote": "Penyembuhan sakral adalah ruang hening di antara tindakan. Kami tidak menyuntikkan kebugaran dari luar; kami mengupas lapisan kebisingan kognitif, kelebihan sensorik, dan residu biologis sehingga daya hidup hakiki Anda dapat mengalir tanpa hambatan.",

    "scrollLeftLabel": "Gulir ke kiri",
    "scrollRightLabel": "Gulir ke kanan",

    "expandedReviewImageLabel": "Layar Testimoni yang Diperluas",
    "closeImagePreviewLabel": "Tutup pratinjau gambar",
    "reviewMessageLabel": "Pesan Ulasan *"
  },
  "seo": {
    "homeTitle": "Pemasok Rempah-Rempah, Bubuk Dehidrasi, Produk Panchgavya & Gomay India | Dharaaveda",
    "homeDesc": "Dharaaveda Global Exim memasok rempah-rempah India kualitas ekspor, bubuk buah dehidrasi, produk kelor, pupuk kompos Panchgavya, arca Gomay, diya, havan samagri, dan dhoop untuk pembeli B2B global di UEA, AS, Inggris, Singapura & Malaysia.",
    "exportTitle": "Pemasok & Eksportir Bubuk Buah Dehidrasi India | Halus, Spray-Dried & Freeze-Dried | Dharaaveda",
    "exportDesc": "Dharaaveda Global Exim memasok bubuk buah dehidrasi, bubuk halus, bahan buah spray-dried dan freeze-dried, bubuk daun kelor, rempah-rempah, produk Panchgavya & Gomay untuk industri makanan, minuman, dan B2B global.",
    "exportKeywords": "pemasok bubuk buah dehidrasi India, eksportir bubuk buah India, bubuk buah curah, bubuk buah halus, bubuk buah spray dried, bubuk buah freeze dried, pemasok produk kelor India, eksportir kelor India, pemasok produk Panchgavya UEA, eksportir produk Gomay AS, pemasok Havan Samagri India AS, Cow Dung Diyas, Gomay Havan Cups, Pemasok Dhoop Alami India, pemasok rempah India, eksportir rempah India, pemasok rempah curah",
    "wellnessTitle": "Suaka & Terapi Pemulihan Kuantum | DharaAveda",
    "wellnessDesc": "Rasakan pengalaman Usui Reiki, konsultasi bunga Bach, dan terapi suara 432Hz di suaka Wayanad kami di Kerala.",
    "bookingTitle": "Jadwalkan Sesi Penyelarasan Anda | DharaAveda",
    "bookingDesc": "Pesan sesi konsultasi rahasia Anda untuk penyelarasan Reiki, konsultasi bunga Bach, atau penyembuhan suara mendalam.",
    "contactTitle": "Hubungi Meja Ekspor & Perdagangan | Dharaaveda Global Exim",
    "contactDesc": "Hubungi Dharaaveda Global Exim untuk pesanan ekspor curah, pengemasan khusus, dan distribusi internasional di UEA, AS, Inggris, Singapura & Malaysia."
  },
  "products": {
    "categories": {
      "spices": {
        "title": "Rempah-Rempah & Bumbu Masak",
        "desc": "Rempah Utuh • Bubuk Rempah • Serpihan (Flakes) • Butiran (Granules) • Racikan Masala • Bumbu Kustom • Pasokan Curah & Ekspor. Bahan aromatik berstandar Weda, rempah pedas, dan bubuk kuliner kompleks yang digiling dengan standar keamanan mikrobiologis absolut."
      },
      "veg_powders": {
        "title": "Bubuk Sayuran Dehidrasi",
        "desc": "Kebaikan Alami, Diawetkan Secara Ahli\n\nDharaaveda Global Exim menawarkan rangkaian premium Bubuk Sayuran Dehidrasi yang diproduksi dari sayuran segar ladang pilihan menggunakan teknologi dehidrasi mutakhir. Produk kami mempertahankan warna, aroma, rasa, dan nilai nutrisi alaminya, menjadikannya ideal untuk berbagai pengolahan makanan dan aplikasi industri."
      },
      "fruit_powders": {
        "title": "Bubuk Buah Dehidrasi",
        "desc": "Pemasok & Eksportir Bubuk Buah Dehidrasi India | Halus, Spray-Dried & Freeze-Dried\n\nDharaaveda Global Exim memasok bubuk buah dehidrasi, bubuk halus, bahan buah spray-dried dan freeze-dried, serta campuran smoothie untuk industri makanan, minuman, dan nutrasetikal global."
      },
      "moringa": {
        "title": "Produk Daun Kelor (Moringa)",
        "desc": "Pemasok & Eksportir Produk Kelor India\n\nDharaaveda Global Exim memasok bubuk daun kelor kualitas ekspor, serpihan, teh, biji, bubuk biji, dan minyak biji kelor untuk pembeli B2B global di sektor makanan, minuman, nutrasetikal, suplemen makanan, dan perawatan pribadi."
      },
      "seeds": {
        "title": "Kategori Biji-Bijian",
        "desc": "Dharaaveda Global Exim menawarkan biji-bijian kualitas ekspor premium yang diperoleh langsung dari perkebunan tepercaya di seluruh India. Setiap lot dibersihkan secara teliti, digolongkan, dan dikemas dengan standar kebersihan yang ketat untuk menjamin kemurnian tinggi, kesegaran, dan kepatuhan terhadap regulasi ekspor internasional serta APEDA."
      },
      "dehydrated_veg": {
        "title": "Sayuran Dehidrasi",
        "desc": "Sayuran dehidrasi bermutu premium yang dipasok dari petani dan produsen tepercaya di India, diproses secara cermat untuk mempertahankan rasa, warna, dan aroma alaminya. Cocok untuk produsen makanan, horeka, pedagang grosir, dan distributor internasional."
      },
      "dehydrated_fruits": {
        "title": "Buah Dehidrasi",
        "desc": "Dharaaveda Global Exim menawarkan buah dehidrasi pilihan yang diproses secara teliti untuk menjaga cita rasa khas, aroma, warna, dan kepraktisannya, dengan masa simpan yang diperpanjang untuk aplikasi makanan dan minuman."
      },
      "panchgavya": {
        "title": "Produk Panchgavya & Gomay",
        "desc": "Pemasok & Eksportir Produk Tradisional Panchgavya & Gomay India | UEA • AS • Inggris • Singapura • Malaysia\n\nDharaaveda Global Exim adalah produsen dan eksportir terkemuka produk autentik Panchgavya & Gomay termasuk Pupuk Kotoran Sapi, Bio-Enzim, Pupuk Organik, Kompos Panchgavya, Arca Gomay, Diya Gomay, Kayu Havan Gomay, Havan Samagri, Panchgavya Havan Samagri, Cangkir Havan Gomay, Dhoop Alami, Dhoop Panchgavya, Dhoop Sambrani Gomay, Dupa Batang Kotoran Sapi, Agarbatti, dan Cangkir Sambrani. Kemasan kustom, pesanan curah, dan pengiriman kualitas ekspor untuk pembeli dan distributor global."
      }
    },
    "items": {
      /* ==================== 1. SPICES & SEASONINGS ==================== */
      "s-turmeric": {
        "name": "Bubuk Kunyit (Turmeric Powder)",
        "desc": "Dharaaveda Global Exim menawarkan Bubuk Kunyit India mutu premium dari bahan baku terpilih dengan berbagai pilihan kadar kurkumin, sangat sesuai untuk makanan, nutrasetikal, kesehatan, dan aplikasi bahan pangan yang sepenuhnya organik.",
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India (Diperoleh dari daerah perkebunan kunyit unggulan)",
          "availableForms": ["Bubuk Halus", "Rimpang Kunyit Utuh (Fingers)", "Rimpang Kunyit Poles", "Butiran Kunyit", "Ukuran Mesh Kustom"],
          "packaging": "Karung food-grade 25 kg & 50 kg • Kantong PP dengan pelapis dalam • Kantong kertas Kraft • Pengiriman Curah & Private Label",
          "purity": "100% Organik & Telah Diuji Lab dengan COA (Kurkumin, Pestisida, Logam Berat, Aflatoksin, Mikrobiologi, Kadar Air)",
          "grade": "Standar (Kurkumin 3,5%+) • Premium Kadar Kurkumin Tinggi (Kurkumin 7%+)",
          "minOrder": "100 Kilogram"
        },
        "details": {
          "about": "Bubuk Kunyit kami diproduksi dari rimpang kunyit berkualitas tinggi dan diproses secara higienis untuk menjaga warna alami, aroma harum, dan khasiat khas kunyit.",
          "availableCurcuminGrades": "• Tingkat Standar: Kurkumin 3,5%+\n• Tingkat Premium Tinggi Kurkumin: Kurkumin 7%+\n(Spesifikasi kurkumin pasti dapat diverifikasi melalui uji laboratorium per batch/COA)",
          "qualityTesting": "Untuk kebutuhan orientasi ekspor, produk dapat diuji untuk:\n• Kadar Kurkumin\n• Residu Pestisida\n• Logam Berat\n• Aflatoksin\n• Parameter Mikrobiologi\n• Kadar Air\n• Parameter mutu lainnya sesuai regulasi negara importir/pembeli\nBatch teruji laboratorium dengan COA dan dokumentasi kepatuhan dapat disediakan sesuai spesifikasi.",
          "benefitsHighCurcumin": "Kunyit secara alami mengandung kurkuminoid, dengan kurkumin sebagai senyawa bioaktif kuncinya. Kunyit berkadar kurkumin tinggi memberikan konsentrasi senyawa bermanfaat yang jauh lebih kuat.",
          "gradeApplications": "• Bubuk Kunyit Standar (Kurkumin 3,5%+): Produk makanan, bumbu rempah, saus, makanan ringan\n• Bubuk Kunyit Tinggi Kurkumin Premium (Kurkumin 7%+): Makanan fungsional dan formulasi nutrasetikal"
        }
      },
      "s-redchilli": {
        "name": "Bubuk Cabai Merah (Red Chilli Powder)",
        "desc": "Bubuk cabai merah Guntur Sannam yang menghadirkan warna merah menyala alami dan tingkat kepedasan yang dapat disesuaikan untuk kebutuhan dapur internasional.",
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Wilayah Guntur, India",
          "availableForms": ["Bubuk Halus", "Gilingan Sedang", "Gilingan Kasar", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Bebas Aflatoksin & Negatif Pewarna Sudan Dye",
          "grade": "Pilihan Merah Terang Kashmiri",
          "minOrder": "500 Kilogram"
        }
      },
      "s-coriander": {
        "name": "Bubuk Ketumbar (Coriander Powder)",
        "desc": "Bubuk Ketumbar kami diproduksi dari biji ketumbar pilihan bermutu tinggi, menghasilkan aroma harum yang kaya, rasa autentik, dan kualitas yang konsisten. Diproses secara higienis, ideal untuk produsen makanan, peracik bumbu, dan pembeli global.",
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Rajasthan & Madhya Pradesh, India",
          "availableForms": ["Bubuk Halus", "Bubuk Kasar", "Biji Ketumbar Utuh"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Tingkat Ekspor • Dibersihkan Mesin",
          "minOrder": "500 Kilogram"
        }
      },
      "s-cumin": {
        "name": "Bubuk Jintan (Cumin Powder)",
        "desc": "Bubuk Jintan kami digiling halus dari biji jintan pilihan bermutu premium, menghasilkan aroma tanah yang kaya, rasa hangat yang khas, dan kesegaran alami. Diproses secara higienis untuk menjaga keaslian rasa dan mutunya, banyak digunakan dalam racikan rempah, bumbu masak, dan ekspor global.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Racikan Rempah\n• Bumbu Masak\n• Makanan Siap Santap\n• Saus & Kuah\n• Makanan Ringan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Gujarat & Rajasthan, India",
          "availableForms": ["Bubuk Halus", "Gilingan Sedang", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Tingkat Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "s-blackpepper": {
        "name": "Lada Hitam (Black Pepper)",
        "desc": "Lada Hitam kami diperoleh dari buah lada pilihan bermutu premium yang terkenal dengan aromanya yang tajam, kepedasan khas piperin yang kuat, dan rasa yang mendalam. Diproses higienis dan terjamin mutunya untuk kuliner, formulasi farmasi, dan pasar ekspor internasional.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Racikan Rempah\n• Bumbu Masak & Marinasi\n• Farmasi\n• Nutrasetikal"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Kerala & Karnataka, India",
          "availableForms": ["Lada Hitam Utuh", "Lada Hitam Pecah", "Bubuk Lada Hitam", "Gilingan Kasar"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom",
          "purity": "Teruji Laboratorium NABL • Kadar Air Sesuai Spesifikasi Pembeli",
          "grade": "Tingkat Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "s-cardamom": {
        "name": "Kapulaga Hijau (Cardamom)",
        "desc": "Kapulaga premium kami diperoleh secara cermat dari perkebunan rempah terkemuka India, menawarkan aroma harum yang kuat, rasa khas yang eksotis, dan warna hijau alami yang cerah. Ideal untuk kuliner, roti, kembang gula, minuman, farmasi, dan ekspor.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Racikan Rempah\n• Roti & Pastry\n• Kembang Gula\n• Minuman\n• Farmasi\n• Ayurveda"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Idukki, Kerala, India",
          "availableForms": ["Kapulaga Hijau Utuh", "Biji Kapulaga", "Bubuk Kapulaga"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Kapulaga Hijau Bold Pilihan",
          "minOrder": "200 Kilogram"
        }
      },
      "s-cloves": {
        "name": "Cengkih (Cloves)",
        "desc": "Cengkih premium kami dipilih secara cermat karena aromanya yang kaya, rasanya yang hangat menggigit, dan kandungan minyak esensial alaminya yang tinggi. Diproses secara higienis untuk kebutuhan kuliner, farmasi, dan ekspor.",
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Kerala & Tamil Nadu, India",
          "availableForms": ["Bubuk Cengkih", "Kuntum Cengkih Utuh & Pecahan"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Cengkih Utuh Pilihan Sortir Tangan",
          "minOrder": "200 Kilogram"
        }
      },
      "s-cinnamon": {
        "name": "Kayu Manis (Cinnamon)",
        "desc": "Kayu manis premium kami diperoleh dari perkebunan pilihan, menawarkan aroma manis alami, rasa hangat yang lembut, dan kualitas unggul. Sangat cocok untuk produk bakery, minuman, farmasi, dan pasar ekspor internasional.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Roti & Pastry\n• Kembang Gula\n• Minuman\n• Racikan Rempah\n• Farmasi\n• Ayurveda"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Kerala & Tamil Nadu, India",
          "availableForms": ["Batang Utuh (Quills)", "Pecahan Batang", "Bubuk Kayu Manis", "Keripik Kayu Manis"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Batang Kayu Manis Halus Tingkat Alba",
          "minOrder": "500 Kilogram"
        }
      },
      "s-nutmeg": {
        "name": "Pala (Nutmeg)",
        "desc": "Biji pala premium kami diperoleh dari wilayah perkebunan rempah terpilih, menawarkan aroma wangi yang kaya, cita rasa hangat yang dalam, dan kesegaran alami. Diproses secara higienis untuk kuliner, roti, kembang gula, dan nutrasetikal.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Roti & Pastry\n• Kembang Gula\n• Minuman\n• Racikan Rempah\n• Farmasi\n• Ayurveda"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Kerala, India",
          "availableForms": ["Biji Pala Utuh", "Bubuk Pala", "Pala Pecah"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Biji Pala Utuh Tingkat Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "s-staranise": {
        "name": "Bunga Lawang / Pekak (Star Anise)",
        "desc": "Bunga Lawang adalah rempah aromatik premium dengan bentuk bintang yang khas dan rasa manis mirip adas manis (licorice). Sangat ideal untuk aplikasi kuliner, teh herbal, minuman, farmasi, dan ekstraksi minyak atsiri.",
        "details": {
          "applications": "• Kuliner\n• Racikan Rempah\n• Produk Herbal\n• Minuman\n• Farmasi"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Arunachal Pradesh & India Timur Laut",
          "availableForms": ["Utuh", "Pecah", "Bubuk"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Bunga Lawang Utuh Tingkat Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "s-fennel": {
        "name": "Biji Adas (Fennel Seeds)",
        "desc": "Biji adas premium kami diperoleh dari wilayah perkebunan terbaik India, menawarkan aroma manis alami, rasa menyegarkan, dan warna hijau cerah. Diproses higienis untuk aplikasi kuliner, kembang gula, minuman, farmasi, dan kesehatan.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Racikan Rempah\n• Roti & Kue\n• Kembang Gula\n• Minuman\n• Produk Herbal\n• Ayurveda"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Rajasthan & Gujarat, India",
          "availableForms": ["Biji Adas Utuh", "Bubuk Adas", "Adas Tumbuk"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Biji Adas Hijau Tingkat Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "s-mustard": {
        "name": "Biji Sesawi / Moster (Mustard Seeds)",
        "desc": "Biji sesawi premium kami diperoleh dari daerah penghasil utama di India, menawarkan aroma yang kaya, rasa pedas tajam alami, dan mutu unggulan. Diproses secara higienis dan terjamin mutunya.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Racikan Rempah\n• Acar & Asinan\n• Bumbu & Saus\n• Ekstraksi Minyak\n• Penyedap Rasa"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Rajasthan & Uttar Pradesh, India",
          "availableForms": ["Biji Sesawi Utuh", "Bubuk Moster", "Sesawi Tumbuk"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Biji Sesawi Utuh Tingkat Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "s-bayleaves": {
        "name": "Daun Salam India / Tejpatta (Bay Leaves)",
        "desc": "Daun Salam India premium kami dipilih dari wilayah perkebunan terpilih, menawarkan aroma harum yang khas, cita rasa tanah yang lembut, dan kesegaran alami. Sangat cocok untuk masakan, racikan bumbu, pengolahan makanan, dan pasar ekspor global.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Racikan Rempah\n• Sup & Kaldu\n• Kari\n• Hidangan Nasi / Biryani\n• Penyedap Rasa\n• Produk Herbal"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Uttarakhand & Himachal Pradesh, India",
          "availableForms": ["Daun Salam Utuh", "Daun Salam Remuk", "Bubuk Daun Salam"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah Kustom",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Tingkat Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "s-garammasala": {
        "name": "Garam Masala",
        "desc": "Garam Masala premium kami diracik secara ahli menggunakan rempah-rempah utuh pilihan untuk menghasilkan aroma yang harum pekat, rasa yang seimbang, dan cita rasa autentik. Sangat cocok untuk dapur rumah, katering, restoran, dan industri makanan.",
        "details": {
          "applications": "• Memasak Sehari-hari\n• Kari & Gulai\n• Kuah Kaldu\n• Marinasi Daging & Unggas\n• Makanan Ringan\n• Makanan Siap Santap\n• Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Racikan Kasar", "Racikan Rempah Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Racikan Rempah Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "s-mixedspice": {
        "name": "Racikan Bumbu Rempah Campur (Mixed Spice Blends)",
        "desc": "Racikan Rempah Campur premium kami diramu secara profesional menggunakan rempah-rempah terpilih untuk memberikan aroma yang konsisten, rasa autentik, dan kualitas istimewa untuk industri makanan, restoran, dan pasar ekspor ritel.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Campuran Siap Masak\n• Bumbu Tabur\n• Marinasi\n• Camilan\n• Saus\n• Restoran & Katering"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Racikan Kasar", "Racikan Rempah Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah, Ritel & Private Label Kustom",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Racikan Rempah Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "s-kalamasala": {
        "name": "Kala Masala",
        "desc": "Dharaaveda Kala Masala adalah racikan rempah tradisional autentik khas Maharashtra yang disiapkan dari rempah utuh pilihan. Disortir, digolongkan, diproses higienis, dan disangrai serta dicampur dengan proporsi tepat untuk menghasilkan warna gelap yang pekat, aroma sangrai yang khas, dan rasa gurih pedas seimbang tanpa bahan pengisi atau pemalsuan apa pun.",
        "details": {
          "applications": "• Kari dan kuah khas Maharashtra\n• Masakan sayuran\n• Misal, usal & zunka\n• Vada pav & hidangan jajanan jalanan\n• Nasi dan pulao\n• Dal dan kacang-kacangan\n• Dapur hotel & restoran\n• Produk makanan siap masak\n• Manufaktur bumbu dan rempah olahan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – Maharashtra (Diperoleh dari sentra rempah terkemuka)",
          "availableForms": ["Bubuk Halus", "Gilingan Sedang", "Ukuran Mesh Kustom"],
          "packaging": "Kemasan Ritel & Curah: 20 g • 50 g • 100 g • 200 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg",
          "purity": "Racikan Rempah Murni Autentik • Tanpa Pengisi atau Pemalsuan",
          "grade": "Food Grade Premium • Kualitas Ekspor • Tingkat Komersial/Industri",
          "minOrder": "200 Kilogram"
        }
      },

      /* ==================== 2. DEHYDRATED VEGETABLE POWDERS ==================== */
      "vp-beetroot": {
        "name": "Bubuk Bit (Beetroot Powder)",
        "desc": "Bubuk Bit premium kami dibuat dari buah bit merah pilihan, menawarkan warna merah tua alami yang pekat, rasa yang kaya, dan kualitas unggul. Diproses secara higienis untuk menjaga kebaikan alaminya, sangat ideal untuk pengolahan makanan, minuman, bakery, nutrasetikal, dan pewarna makanan alami.",
        "details": {
          "applications": "• Makanan Kesehatan\n• Minuman Sehat\n• Smoothie & Jus\n• Roti & Pastry\n• Pengolahan Makanan\n• Nutrasetikal\n• Pewarna Makanan Alami"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-tomatopowder": {
        "name": "Bubuk Tomat (Tomato Powder)",
        "desc": "Bubuk Tomat mutu premium yang terbuat dari tomat matang pohon pilihan yang didehidrasi dan diolah secara halus untuk mempertahankan warna merah alami, cita rasa gurih umami, aroma segar, dan nilai gizinya. Sangat cocok untuk industri manufaktur makanan.",
        "details": {
          "applications": "• Sup & Kaldu\n• Saus & Pasta Tomat\n• Saus Tomat / Ketchup\n• Bumbu Tabur\n• Makanan Ringan\n• Makanan Instan\n• Kuah Masakan\n• Makanan Siap Santap\n• Produk Bakery\n• Formulasi Nutrasetikal\n• Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom"],
          "packaging": "1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan kustom",
          "purity": "100% Bubuk Tomat Murni – Tanpa pewarna buatan, perisa, atau pengawet.",
          "grade": "Food Grade / Kualitas Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-potato": {
        "name": "Bubuk Kentang (Potato Powder)",
        "desc": "Bubuk Kentang premium kami diproduksi dari kentang pilihan, menawarkan tekstur yang lembut, rasa alami yang gurih, dan konsistensi yang sangat baik. Diproses higienis untuk sup, saus, makanan ringan, produk roti, dan industri pengolahan makanan ekspor.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Sup & Saus Kental\n• Makanan Ringan & Keripik\n• Roti & Pastry\n• Campuran Instan\n• Makanan Siap Saji"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-garlic": {
        "name": "Bubuk Bawang Putih (Garlic Powder)",
        "desc": "Bubuk Bawang Putih premium kami dibuat dari siung bawang putih pilihan, menghasilkan aroma yang kuat semerbak, rasa pedas gurih autentik, dan konsistensi sempurna. Sangat cocok untuk bumbu tabur, racikan rempah, saus, makanan ringan, dan manufaktur makanan.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Bumbu Tabur & Seasoning\n• Racikan Rempah\n• Saus & Marinasi\n• Makanan Ringan\n• Makanan Siap Saji\n• Roti Bawang"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Bubuk Kasar", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-ginger": {
        "name": "Bubuk Jahe (Ginger Powder)",
        "desc": "Bubuk Jahe premium kami dibuat dari rimpang jahe segar pilihan, menawarkan aroma hangat yang kaya, rasa pedas segar alami, dan kualitas terjaga. Sangat ideal untuk pengolahan makanan, minuman herbal, roti kue, nutrasetikal, dan Ayurveda.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Minuman & Teh Herbal\n• Roti & Biskuit Jahe\n• Racikan Rempah\n• Bumbu Masak\n• Nutrasetikal\n• Ayurveda"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Bubuk Kasar", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-onion": {
        "name": "Bubuk Bawang Bombay (Onion Powder)",
        "desc": "Bubuk Bawang Bombay premium kami dibuat dari bawang bombay segar pilihan, menawarkan aroma gurih manis alami, rasa autentik, dan kemudahan aplikasi. Diproses higienis untuk bumbu tabur, racikan rempah, sup, saus, dan camilan industri.",
        "details": {
          "applications": "• Pengolahan Makanan\n• Bumbu Tabur\n• Racikan Rempah\n• Sup & Kuah\n• Saus & Celupan\n• Makanan Ringan\n• Hidangan Siap Santap"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Bubuk Kasar", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-spinach": {
        "name": "Bubuk Bayam (Spinach Powder)",
        "desc": "Bubuk Bayam kami diproduksi dari daun bayam segar pilihan yang didehidrasi secara perlahan dan digiling halus untuk menjaga warna hijau cerah alaminya, nutrisi kaya zat besi, serat pangan, dan aroma dedaunan segar. Sangat populer di industri makanan sehat, nutrasetikal, dan bakery.",
        "details": {
          "applications": "• Nutrasetikal & Suplemen Kesehatan\n• Smoothie & Minuman Fungsional\n• Sup & Saus Hijau\n• Produk Roti & Pastry\n• Pasta, Mi & Makanan Siap Santap\n• Bumbu Masak & Campuran Rempah\n• Campuran Makanan Instan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-carrot": {
        "name": "Bubuk Wortel (Carrot Powder)",
        "desc": "Bubuk Wortel kami diproduksi dari wortel segar pilihan yang diproses secara higienis, didehidrasi perlahan, dan digiling halus untuk mempertahankan warna oranye alami, rasa manis khas, dan kandungan beta-karotennya yang tinggi. Digunakan secara luas dalam makanan, minuman, nutrasetikal, dan makanan bayi.",
        "details": {
          "applications": "• Suplemen Kesehatan & Nutrasetikal\n• Sup & Saus\n• Produk Roti & Kue\n• Campuran Makanan Instan\n• Formulasi Makanan Bayi\n• Smoothie & Minuman Sehat\n• Pasta, Mi & Camilan\n• Bumbu & Makanan Siap Santap"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-cabbage": {
        "name": "Bubuk Kubis (Cabbage Powder)",
        "desc": "Bubuk Kubis kami dibuat dari kubis segar pilihan yang diproses secara higienis, didehidrasi lembut, dan digiling halus untuk menjaga rasa segar, warna alami, dan nilai nutrisinya. Banyak digunakan dalam bumbu masak, sup, hidangan siap santap, dan formulasi makanan sehat.",
        "details": {
          "applications": "• Sup & Saus\n• Racikan Bumbu & Rempah\n• Campuran Makanan Instan\n• Makanan Siap Masak & Siap Santap\n• Produk Roti & Pastry Gurih\n• Makanan Ringan\n• Formulasi Nutrasetikal & Makanan Sehat\n• Pasta, Mi & Makanan Praktis"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom (berdasarkan permintaan)"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-moringa": {
        "name": "Bubuk Buah Kelor (Drumstick Pods Powder)",
        "desc": "Bubuk Buah Kelor kami dibuat dari polong kelor muda segar (drumsticks) yang diproses higienis, didehidrasi perlahan, dan digiling halus untuk mempertahankan cita rasa khas, warna, dan nilai nutrisinya yang sangat tinggi. Banyak diaplikasikan dalam sup, nutrasetikal, dan makanan kesehatan.",
        "details": {
          "applications": "• Sup & Saus\n• Racikan Bumbu & Rempah\n• Campuran Makanan Instan\n• Makanan Siap Santap\n• Produk Bakery\n• Camilan Gurih\n• Formulasi Makanan Fungsional"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom (berdasarkan permintaan)"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-greenchilli": {
        "name": "Bubuk Cabai Hijau (Green Chilli Powder)",
        "desc": "Bubuk Cabai Hijau kami dibuat dari cabai hijau segar pilihan yang diproses higienis, didehidrasi suhu rendah, dan digiling halus untuk menjaga rasa pedas segar yang menyengat, warna hijau cerah alami, dan aroma khasnya. Ideal untuk bumbu tabur camilan dan industri makanan cepat saji.",
        "details": {
          "applications": "• Sup & Saus\n• Racikan Bumbu & Seasoning\n• Campuran Makanan Instan\n• Makanan Siap Masak & Siap Santap\n• Produk Roti & Camilan Gurih\n• Manufaktur Makanan Ringan\n• Makanan Beku & Praktis"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom (berdasarkan permintaan)"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-corianderleaf": {
        "name": "Bubuk Daun Ketumbar (Coriander Leaf Powder)",
        "desc": "Bubuk Daun Ketumbar kami diproduksi dari daun ketumbar (cilantro) segar pilihan yang didehidrasi secara lembut dan digiling halus untuk mempertahankan warna hijau alami, aroma herba segar yang semerbak, dan nilai nutrisinya. Sangat serbaguna untuk sup, saus, hidangan siap santap, dan bumbu marinasi.",
        "details": {
          "applications": "• Sup & Saus\n• Racikan Bumbu & Rempah\n• Campuran Makanan Instan\n• Makanan Siap Santap\n• Camilan & Kudapan Gurih\n• Marinasi & Saus Dressing\n• Industri Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom (berdasarkan permintaan)"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-mintpowder": {
        "name": "Bubuk Daun Mint (Mint Powder)",
        "desc": "Dharaaveda Mint Powder dibuat dari daun mint pilihan yang dikeringkan secara alami dan diproses higienis untuk menjaga aroma semerbak segar, rasa sejuk yang khas, dan khasiat alaminya. Sangat cocok untuk bumbu makanan, minuman segar, teh herbal, dan nutrasetikal.",
        "details": {
          "applications": "• Bumbu Makanan\n• Racikan Rempah\n• Minuman Segar\n• Teh Herbal\n• Chutney\n• Saus & Dressing\n• Camilan\n• Produk Roti & Kue\n• Formulasi Nutrasetikal & Kebugaran"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Gilingan Sedang", "Ukuran Mesh Kustom"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 10 kg • 20 kg • 25 kg • Kemasan kustom",
          "purity": "100% Bubuk Mint Murni – Tanpa Pewarna Buatan, Perisa, atau Pengawet Tambahan.",
          "grade": "Food Grade / Kualitas Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      /* ==================== 3. DEHYDRATED FRUIT POWDERS ==================== */
      "fp-banana": {
        "name": "Bubuk Pisang (Banana Powder)",
        "desc": "Bubuk Pisang kami diproduksi dari pisang matang pilihan yang diproses secara higienis, didehidrasi perlahan, dan digiling halus untuk menjaga rasa manis alami, aroma harum buah, dan nilai nutrisinya. Digunakan secara luas dalam industri makanan, minuman, bakery, nutrasetikal, dan nutrisi bayi.",
        "details": {
          "applications": "• Suplemen Kesehatan & Nutrasetikal\n• Makanan Bayi & Nutrisi Balita\n• Smoothie & Minuman Fungsional\n• Produk Roti, Kue & Biskuit\n• Produk Susu & Es Krim\n• Campuran Makanan Instan\n• Sereal Sarapan\n• Industri Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom (berdasarkan permintaan)"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "Kualitas Ekspor Premium • Diproses Secara Higienis",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-mango": {
        "name": "Bubuk Mangga (Mango Powder)",
        "desc": "Bubuk Mangga kami diproduksi dari mangga mutu premium pilihan yang diproses secara higienis, didehidrasi perlahan, dan digiling halus untuk mempertahankan rasa manis alaminya, aroma buah tropis yang memikat, warna kuning keemasan cerah, dan nilai gizinya.",
        "details": {
          "applications": "• Campuran Minuman & Smoothie\n• Produk Roti & Kembang Gula\n• Olahan Susu & Es Krim\n• Suplemen Kesehatan & Nutrasetikal\n• Campuran Makanan Instan\n• Hidangan Penutup & Makanan Siap Santap\n• Sereal Sarapan\n• Industri Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Perkebunan Ratnagiri & India Selatan",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom (berdasarkan permintaan)"],
          "packaging": "Kantong Foil Vakum Aluminium dalam Karton Master",
          "purity": "Spray-Dried dari 100% Bubur Buah Mangga Organik",
          "grade": "Tingkat Makanan & Minuman Grade A",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-pineapple": {
        "name": "Bubuk Nanas (Pineapple Powder)",
        "desc": "Bubuk Nanas kami diproduksi dari nanas matang pilihan yang diproses secara higienis dan dikeringkan semprot (spray-dried) untuk mempertahankan cita rasa tropis alami, aroma segar, warna keemasan, dan nutrisinya. Kaya akan Vitamin C dan enzim bromelain.",
        "details": {
          "applications": "• Campuran Minuman & Smoothie\n• Suplemen Kesehatan & Nutrasetikal\n• Produk Roti & Kembang Gula\n• Produk Susu & Es Krim\n• Campuran Makanan Instan\n• Hidangan Penutup Berbasis Buah\n• Sereal Sarapan\n• Industri Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "Kerala & India Timur Laut",
          "availableForms": ["Bubuk Halus Spray-Dried", "Bubuk Freeze-Dried (Tersedia Berdasarkan Permintaan)", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg dengan Pelapis Poly Food-Grade • Kantong Vakum Aluminium Foil untuk Ekspor Curah • Kemasan Curah & Ritel Kustom Tersedia",
          "purity": "100% Bubuk Buah Nanas Murni • Tanpa Pewarna Buatan • Tanpa Pengawet • Tanpa Tambahan Gula",
          "grade": "Food & Beverage Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-papaya": {
        "name": "Bubuk Pepaya (Papaya Powder)",
        "desc": "Bubuk pepaya dehidrasi mutu premium yang dibuat dari buah pepaya matang pilihan. Buah diproses higienis dan digiling halus untuk menjaga warna oranye alami, rasa manis lembut, aroma harum, dan khasiat enzim alaminya.",
        "details": {
          "applications": "• Formulasi Makanan & Minuman\n• Smoothie, Milkshake & Minuman Sehat\n• Produk Roti & Kembang Gula\n• Hidangan Penutup & Campuran Instan\n• Saus, Dressing & Racikan Bumbu\n• Formulasi Nutrasetikal & Makanan Fungsional\n• Aplikasi Bahan Pangan Industri"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Partikel Kustom Berdasarkan Permintaan", "Kemasan Curah / Private Label Tersedia"],
          "packaging": "• Kantong ritel 100 g / 250 g / 500 g / 1 kg • Kemasan curah 5 kg / 10 kg / 20 kg / 25 kg • Kantong laminasi food-grade",
          "purity": "100% Bubuk Pepaya Murni • Tanpa Pewarna atau Pengawet Buatan",
          "grade": "Food Grade / Kualitas Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-guava": {
        "name": "Bubuk Jambu Biji (Guava Powder)",
        "desc": "Bubuk Jambu Biji kami diproduksi dari jambu biji matang pilihan yang diproses higienis dan dikeringkan semprot untuk menjaga cita rasa buah tropis, aroma harum semerbak, warna alami, dan nilai nutrisinya. Sangat kaya akan Vitamin C alami dan serat pangan.",
        "details": {
          "applications": "• Campuran Minuman & Smoothie\n• Suplemen Kesehatan & Nutrasetikal\n• Produk Roti & Kembang Gula\n• Produk Susu & Es Krim\n• Campuran Makanan Instan\n• Hidangan Penutup\n• Sereal Sarapan\n• Makanan Fungsional & Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India (Maharashtra & Andhra Pradesh)",
          "availableForms": ["Bubuk Halus Spray-Dried", "Bubuk Freeze-Dried (Berdasarkan Permintaan)", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg dengan Pelapis Poly Food-Grade • Kantong Vakum Aluminium Foil untuk Ekspor Curah • Kemasan Curah & Ritel Kustom",
          "purity": "100% Bubuk Buah Jambu Biji Murni • Tanpa Pewarna Buatan • Tanpa Pengawet • Tanpa Tambahan Gula",
          "grade": "Food & Beverage Grade Premium",
          "minOrder": "500 Kilogram"
        }
      },
      "fp-pomegranate": {
        "name": "Bubuk Delima (Pomegranate Powder)",
        "desc": "Bubuk Delima kami diproduksi dari buah delima matang pilihan yang diproses higienis dan dikeringkan secara semprot untuk menjaga warna merah rubi alaminya, rasa manis asam yang segar, dan nilai nutrisinya yang kaya antioksidan, polifenol, dan Vitamin C.",
        "details": {
          "applications": "• Campuran Minuman & Smoothie\n• Suplemen Kesehatan & Nutrasetikal\n• Produk Roti & Kembang Gula\n• Produk Olahan Susu & Es Krim\n• Campuran Makanan Instan\n• Makanan Penutup Berbasis Buah\n• Sereal Sarapan\n• Industri Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India (Maharashtra & Gujarat)",
          "availableForms": ["Bubuk Halus Spray-Dried", "Bubuk Freeze-Dried (Berdasarkan Permintaan)", "Ukuran Mesh Kustom"],
          "packaging": "Kantong Kertas Kraft Multi-lapis 25 kg dengan Pelapis Poly Food-Grade • Kemasan Vakum Aluminium Foil untuk Ekspor Curah • Kemasan Curah & Ritel Kustom",
          "purity": "100% Bubuk Buah Delima Murni • Tanpa Pewarna Buatan • Tanpa Pengawet • Tanpa Tambahan Gula",
          "grade": "Food & Beverage Grade Premium",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-amla": {
        "name": "Bubuk Amla (Amla / Indian Gooseberry Powder)",
        "desc": "Bubuk Amla dehidrasi mutu premium yang terbuat dari buah amla segar pilihan. Buah diproses secara higienis dan digiling halus untuk mempertahankan warna alaminya, rasa asam kelat khas amla, aroma, dan konsentrasi Vitamin C alaminya yang sangat tinggi.",
        "details": {
          "applications": "• Minuman Kesehatan & Kebugaran\n• Smoothie & Campuran Minuman Fungsional\n• Formulasi Herbal & Ayurveda\n• Produk Nutrasetikal\n• Suplemen Makanan\n• Produk Nutrisi Pangan\n• Teh Herbal & Campuran Instan\n• Formulasi Kosmetik & Perawatan Diri"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Amla Halus", "Ukuran Partikel Kustom Tersedia", "Pasokan Curah & Private Label Tersedia"],
          "packaging": "Kantong ritel 100 g / 250 g / 500 g / 1 kg • Kemasan curah 5 kg / 10 kg / 20 kg / 25 kg • Kantong laminasi food-grade • Kantong kertas Kraft dengan pelapis dalam",
          "purity": "100% Bubuk Amla Murni — Bebas pewarna buatan, perisa, dan pengawet",
          "grade": "Food Grade / Kualitas Ekspor (Spesifikasi kustom tersedia)",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-strawberry": {
        "name": "Bubuk Stroberi (Strawberry Powder)",
        "desc": "Bubuk Stroberi dehidrasi mutu premium yang terbuat dari buah stroberi segar pilihan. Buah diproses higienis dan digiling halus untuk mempertahankan cita rasa stroberi yang khas, aroma harum semerbak, warna merah alami, dan kesegaran rasanya.",
        "details": {
          "applications": "• Smoothie, Milkshake & Minuman Kesehatan\n• Campuran Minuman Instan\n• Produk Roti & Kembang Gula\n• Kue, Biskuit & Makanan Penutup\n• Es Krim, Yoghurt & Produk Susu\n• Olahan Cokelat & Dessert\n• Sereal, Granola & Produk Nutrisi\n• Saus, Isian Buah & Topping\n• Formulasi Nutrasetikal & Makanan Fungsional"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India (Perkebunan Mahabaleshwar)",
          "availableForms": ["Bubuk Stroberi Halus", "Ukuran Partikel Kustom Tersedia", "Pasokan Curah & Private Label Tersedia"],
          "packaging": "Kantong ritel 100 g / 250 g / 500 g / 1 kg • Kemasan curah 5 kg / 10 kg / 20 kg / 25 kg • Kantong laminasi food-grade • Kantong kertas Kraft dengan pelapis dalam",
          "purity": "100% Bubuk Stroberi Murni — Bebas pewarna buatan, perisa, dan pengawet",
          "grade": "Food Grade / Kualitas Ekspor (Spesifikasi kustom tersedia)",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-apple": {
        "name": "Bubuk Apel (Apple Powder)",
        "desc": "Bubuk Apel dehidrasi mutu premium yang dibuat dari apel segar pilihan. Apel diproses secara higienis dan digiling halus untuk menjaga rasa manis buah alaminya, aroma harum buah apel yang khas, dan nutrisi seratnya.",
        "details": {
          "applications": "• Smoothie, Milkshake & Minuman Sehat\n• Produk Roti & Kembang Gula\n• Makanan Penutup, Es Krim & Yoghurt\n• Campuran Minuman Instan\n• Sereal, Granola & Produk Nutrisi\n• Formulasi Nutrasetikal & Makanan Fungsional\n• Penyedap Pangan & Campuran Bahan • Saus, Isian & Olahan Buah"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India (Himachal Pradesh & Kashmir)",
          "availableForms": ["Bubuk Apel Halus", "Ukuran Partikel Kustom Tersedia", "Pasokan Curah & Private Label Tersedia"],
          "packaging": "Kantong ritel 100 g / 250 g / 500 g / 1 kg • Kemasan curah 5 kg / 10 kg / 20 kg / 25 kg • Kantong laminasi food-grade • Kantong kertas Kraft dengan pelapis dalam",
          "purity": "100% Bubuk Buah Apel Murni",
          "grade": "Food Grade / Kualitas Ekspor (Spesifikasi kustom tersedia sesuai kebutuhan pembeli)",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-orange": {
        "name": "Bubuk Jeruk (Orange Powder)",
        "desc": "Bubuk Jeruk dehidrasi mutu premium yang terbuat dari jeruk segar pilihan. Buah diproses higienis dan digiling halus untuk mempertahankan rasa jeruk sitrus alami, aroma segar yang semerbak, dan rasa manis asam khas jeruk.",
        "details": {
          "applications": "• Smoothie, Milkshake & Minuman Sehat\n• Produk Roti & Kembang Gula\n• Campuran Minuman Instan\n• Kue, Biskuit & Dessert\n• Es Krim, Yoghurt & Produk Susu\n• Saus, Dressing & Olahan Buah\n• Racikan Perisa & Bumbu Masak\n• Formulasi Nutrasetikal & Makanan Fungsional"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India (Perkebunan Jeruk Nagpur)",
          "availableForms": ["Bubuk Jeruk Halus", "Ukuran Partikel Kustom Tersedia", "Pasokan Curah & Private Label Tersedia"],
          "packaging": "Kantong ritel 100 g / 250 g / 500 g / 1 kg • Kemasan curah 5 kg / 10 kg / 20 kg / 25 kg • Kantong laminasi food-grade • Kantong kertas Kraft dengan pelapis dalam",
          "purity": "100% Bubuk Jeruk — Bebas pewarna buatan, perisa, dan pengawet",
          "grade": "Food Grade / Kualitas Ekspor (Spesifikasi kustom tersedia)",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-lemon": {
        "name": "Bubuk Lemon (Lemon Powder)",
        "desc": "Bubuk Lemon dehidrasi mutu premium yang terbuat dari buah lemon segar pilihan. Buah diproses higienis dan digiling halus untuk mempertahankan cita rasa sitrus yang kuat, aroma segar tajam, dan rasa asam alaminya.",
        "details": {
          "applications": "• Minuman Instan, Jus & Campuran Minuman\n• Minuman Lemonade & Kebugaran\n• Makanan Penutup, Es Krim & Yoghurt\n• Saus, Dressing & Marinasi\n• Racikan Bumbu & Penyedap Rasa\n• Camilan & Olahan Makanan Gurih\n• Produk Roti & Kembang Gula"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Lemon Halus", "Ukuran Partikel Kustom Tersedia", "Pasokan Curah & Private Label Tersedia"],
          "packaging": "Kantong ritel 100 g / 250 g / 500 g / 1 kg • Kemasan curah 5 kg / 10 kg / 20 kg / 25 kg • Kantong laminasi food-grade • Kantong kertas Kraft dengan pelapis dalam",
          "purity": "100% Bubuk Lemon Murni — Bebas pewarna buatan, perisa, dan pengawet",
          "grade": "Food Grade / Kualitas Ekspor (Spesifikasi kustom tersedia)",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-dragonfruit": {
        "name": "Bubuk Buah Naga (Dragon Fruit Powder)",
        "desc": "Bubuk Buah Naga adalah bubuk buah alami premium yang diproduksi dari buah naga matang pilihan. Diproses menggunakan teknologi dehidrasi yang tepat untuk menjaga warna merah keunguan alami yang memukau, rasa lembut, dan profil nutrisinya yang kaya antioksidan.",
        "details": {
          "applications": "• Smoothie\n• Minuman Segar\n• Minuman Kesehatan\n• Produk Roti & Pastry\n• Makanan Penutup\n• Es Krim\n• Kembang Gula\n• Formulasi Nutrasetikal\n• Pewarna & Perisa Makanan Alami"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Bubuk Freeze-Dried"],
          "packaging": "Kemasan food-grade 1 kg • 5 kg • 10 kg • 25 kg • Pilihan kemasan kustom tersedia untuk pesanan curah dan ekspor.",
          "purity": "100% Bubuk Buah Naga Murni – Tanpa Pewarna, Perisa, atau Pengawet Buatan.",
          "grade": "Food Grade / Kualitas Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-jackfruit": {
        "name": "Bubuk Nangka (Jackfruit Powder)",
        "desc": "Bubuk Nangka mutu premium yang terbuat dari buah nangka matang alami pilihan. Buah dibersihkan, diproses, dan dikeringkan secara halus untuk mempertahankan aroma khas nangka yang manis semerbak, warna kuning alami, dan nutrisinya.",
        "details": {
          "applications": "• Produk Roti & Kembang Gula\n• Smoothie, Milkshake & Minuman\n• Makanan Penutup, Es Krim & Puding\n• Campuran Nutrisi & Kesehatan\n• Olahan Makanan Instan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari perkebunan nangka pilihan dan diproses dalam kondisi higienis.",
          "availableForms": ["Bubuk Halus", "Bubuk Freeze-Dried"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg • Kemasan curah kustom • Dikemas dalam kemasan tahan lembap food-grade untuk pengangkutan domestik dan ekspor.",
          "purity": "100% Bubuk Nangka Murni • Tanpa pewarna buatan • Tanpa bahan pengawet • Tanpa perisa tambahan.",
          "grade": "Food Grade • Kualitas Ekspor • Bubuk Halus • Cocok untuk B2B dan industri makanan.",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-chikoo": {
        "name": "Bubuk Sawo (Chikoo / Sapota Powder)",
        "desc": "Bubuk Sawo (Chikoo / Sapota) mutu premium yang dibuat dari buah sawo matang alami pilihan. Buah dibersihkan, diproses, dan didehidrasi di bawah kondisi terkontrol untuk mempertahankan rasa manis karamel alaminya, aroma harum khas, dan khasiat nutrisinya.",
        "details": {
          "applications": "• Smoothie\n• Milkshake\n• Minuman Segar\n• Makanan Penutup\n• Es Krim\n• Produk Roti & Kue\n• Kembang Gula\n• Campuran Nutrisi\n• Olahan Makanan Instan\n• Perisa Alami"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India — diperoleh dari sentra penghasil sawo pilihan dan diproses secara higienis.",
          "availableForms": ["Bubuk Halus", "Bubuk Freeze-Dried"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 25 kg • Kemasan curah kustom.",
          "purity": "100% Bubuk Sawo Murni • Bebas pewarna dan perisa buatan.",
          "grade": "Food Grade • Kualitas Premium • Mutu Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-coconut": {
        "name": "Bubuk Kelapa (Coconut Powder)",
        "desc": "Bubuk Kelapa mutu premium yang dibuat dari kelapa tua pilihan bermutu tinggi. Kelapa diproses higienis dan digiling halus untuk mempertahankan cita rasa gurih alami, aroma kelapa yang kaya, tekstur lembut, dan kandungan nutrisi alaminya.",
        "details": {
          "applications": "• Produk Roti & Bakery\n• Kembang Gula\n• Manisan & Permen\n• Makanan Penutup\n• Olahan Cokelat\n• Makanan Ringan\n• Kari & Gulai Gurih\n• Saus Kental & Kuah\n• Minuman Berbasis Kelapa\n• Campuran Instan & Olahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari perkebunan kelapa terpilih dengan praktik pertanian dan pengolahan yang andal.",
          "availableForms": ["Bubuk Halus", "Ukuran partikel kustom sesuai kebutuhan pembeli"],
          "packaging": "Karung PP food-grade 25 kg dengan pelapis dalam • Kemasan kustom • Kemasan private-label • Pengemasan curah dapat disesuaikan",
          "purity": "100% Kelapa Murni • Tanpa pewarna buatan • Tanpa pengawet • Diproses secara higienis.",
          "grade": "Food Grade • Kualitas Ekspor • Bubuk Halus • Ukuran partikel kustom tersedia.",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-fig": {
        "name": "Bubuk Buah Ara / Tin (Fig Powder)",
        "desc": "Bubuk Buah Ara (Tin) mutu premium yang dibuat dari buah ara kering alami pilihan. Menawarkan rasa manis alami yang lembut, nilai gizi tinggi kaya serat, dan cita rasa khas buah ara dalam bentuk bubuk yang sangat praktis digunakan.",
        "details": {
          "applications": "• Smoothie\n• Milkshake\n• Produk Roti & Kue\n• Kembang Gula\n• Makanan Penutup\n• Minuman Kesehatan\n• Campuran Nutrisi\n• Formulasi Makanan Bayi\n• Produk Kebugaran & Wellness"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari daerah pertanian terpilih dan diproses dalam kondisi higienis.",
          "availableForms": ["Bubuk Halus", "Bubuk Freeze-Dried"],
          "packaging": "• Karung PP/HDPE food-grade 25 kg dengan pelapis dalam untuk pasokan curah • Pilihan kemasan kustom tersedia sesuai kebutuhan pembeli.",
          "purity": "• 100% Bubuk Buah Ara Murni • Tanpa Tambahan Gula • Tanpa Pewarna Buatan • Tanpa Perisa Buatan • Tanpa Pengawet",
          "grade": "Food Grade • Kualitas Ekspor • Diproses Secara Higienis • Cocok untuk Aplikasi Industri & Ritel",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-watermelon": {
        "name": "Bubuk Semangka (Watermelon Powder)",
        "desc": "Bubuk semangka 100% alami yang terbuat dari semangka matang pilihan dan diproses di bawah kondisi pengeringan terkontrol untuk menjaga cita rasa segar alaminya, warna merah muda, dan profil nutrisinya. Cocok untuk aplikasi makanan, minuman, kebugaran, dan kosmetik.",
        "details": {
          "applications": "• Smoothie\n• Minuman Segar\n• Campuran Minuman Instan\n• Hidangan Penutup\n• Produk Roti & Kue\n• Formulasi Nutrasetikal\n• Racikan Perisa Buah\n• Formulasi Kosmetik / Perawatan Kulit"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari perkebunan semangka berkualitas dan diproses secara higienis.",
          "availableForms": ["Bubuk Halus", "Bubuk Freeze-Dried"],
          "packaging": "Kemasan food-grade 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan kustom tersedia sesuai kebutuhan pembeli.",
          "purity": "100% bubuk semangka, bebas pewarna buatan, pengawet, dan aditif tambahan • Spesifikasi umum: kemurnian ≥99%, sesuai analisis per batch.",
          "grade": "Food Grade • Kualitas Ekspor • Diproses Secara Higienis • Cocok untuk Industri & Ritel",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 4. MORINGA PRODUCTS ==================== */
      "m-leaf-powder": {
        "name": "Bubuk Daun Kelor (Moringa Leaf Powder)",
        "desc": "Bubuk halus berkualitas yang diproduksi dari daun kelor segar pilihan. Sangat sesuai untuk aplikasi pangan, kebugaran, nutrasetikal, dan formulasi herbal.",
        "details": {
          "applications": "• Smoothie & Minuman Kesehatan\n• Minuman Bernutrisi\n• Produk Makanan Sehat & Suplemen\n• Formulasi Makanan Fungsional\n• Sup, Saus & Bumbu Tabur\n• Produk Nutrasetikal\n• Formulasi Herbal Alami"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Ukuran Mesh Kustom", "Bubuk Curah"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg & 25 kg",
          "purity": "100% Bubuk Daun Kelor Murni",
          "grade": "Food Grade / Kualitas Ekspor",
          "minOrder": "200 Kilogram"
        }
      },
      "m-leaf-flakes": {
        "name": "Serpihan Daun Kelor (Moringa Leaf Flakes)",
        "desc": "Daun kelor kering pilihan yang diproses menjadi serpihan (flakes) dengan tetap mempertahankan warna hijau alami dan aroma dedaunan khasnya.",
        "details": {
          "applications": "• Teh Herbal\n• Sup & Kaldu\n• Bumbu Masak & Taburan\n• Olahan Makanan Sehat\n• Produk Nutrisi\n• Produk Nutrasetikal\n• Campuran Bahan Baku"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Serpihan Kering", "Ukuran Potongan Kustom"],
          "packaging": "100 g – 25 kg",
          "purity": "100% Kelor Murni",
          "grade": "Food Grade / Kualitas Ekspor",
          "minOrder": "200 Kilogram"
        }
      },
      "m-tea": {
        "name": "Teh Herbal Daun Kelor (Moringa Tea)",
        "desc": "Daun kelor kering pilihan mutu premium yang disiapkan dan dipotong khusus untuk diseduh sebagai teh herbal alami kaya antioksidan.",
        "details": {
          "applications": "• Campuran Teh Herbal\n• Minuman Kebugaran\n• Kantong Teh (Teabags)\n• Teh Daun Seduh Lepas (Loose-Leaf)\n• Formulasi Minuman Fungsional"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Daun Lepas", "Potong & Ayak (Cut & Sifted)", "Tingkat Kantong Teh (Tea-Bag Grade)"],
          "packaging": "Kantong ritel, kantong teh celup & kemasan curah",
          "purity": "100% Kelor Murni",
          "grade": "Food Grade / Kualitas Ekspor",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seed-powder": {
        "name": "Bubuk Biji Kelor (Moringa Seed Powder / Drumstick Seed Powder)",
        "desc": "Bubuk biji kelor giling halus yang sesuai untuk aplikasi pangan pilihan, nutrasetikal, dan kegunaan industri sesuai spesifikasi pembeli.",
        "details": {
          "applications": "• Formulasi Nutrasetikal\n• Aplikasi Makanan Fungsional\n• Penelitian & Bahan Baku Farmasi\n• Formulasi Herbal Pilihan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk Halus", "Spesifikasi Kustom"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% Kelor Murni",
          "grade": "Tingkat Makanan / Industri sesuai aplikasi",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seeds": {
        "name": "Biji Kelor (Moringa Seeds)",
        "desc": "Biji kelor pilihan yang dibersihkan dan disortir secara cermat dari India untuk pangan, pertanian, penanaman, pemrosesan minyak, dan aplikasi industri lainnya.",
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Biji Utuh", "Biji Bersih & Tersortir"],
          "packaging": "1 kg, 5 kg, 10 kg, 25 kg & kemasan curah kustom",
          "purity": "100% Kelor Murni",
          "grade": "Tingkat Ekspor",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seed-oil": {
        "name": "Minyak Biji Kelor (Moringa Seed Oil / Ben Oil)",
        "desc": "Minyak murni bermutu tinggi yang diekstraksi dari biji kelor, sangat cocok untuk kosmetik, perawatan kulit dan rambut, kebugaran, dan aplikasi industri tergantung spesifikasi.",
        "details": {
          "applications": "• Kosmetik & Kecantikan\n• Formulasi Perawatan Kulit\n• Produk Perawatan Rambut\n• Produk Perawatan Pribadi\n• Formulasi Minyak Alami"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Minyak Tersaring", "Tingkat Olahan / Halus Sesuai Spesifikasi"],
          "packaging": "100 ml, 250 ml, 500 ml, 1 L, 5 L & kemasan drum curah",
          "purity": "100% Kelor Murni",
          "grade": "Tingkat Kosmetik / Industri",
          "minOrder": "200 Kilogram"
        }
      },
      "m-leaf-extract": {
        "name": "Ekstrak Daun Kelor (Moringa Leaf Extract)",
        "desc": "Ekstrak pekat daun kelor yang distandarisasi untuk digunakan sebagai bahan aktif unggulan dalam formulasi nutrasetikal, herbal, dan makanan fungsional.",
        "details": {
          "applications": "• Nutrasetikal\n• Suplemen Makanan\n• Makanan Fungsional\n• Formulasi Herbal\n• Formulasi Minuman Berkhasiat"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Ekstrak Bubuk", "Spesifikasi Ekstrak Kustom"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% Kelor Murni",
          "grade": "Tingkat Makanan / Nutrasetikal sesuai spesifikasi",
          "minOrder": "200 Kilogram"
        }
      },
      "m-capsules": {
        "name": "Kapsul / Tablet Kelor (Moringa Capsules / Tablets)",
        "desc": "Produk suplemen makanan berbasis daun kelor murni yang diproduksi sesuai standar regulasi dan spesifikasi internasional.",
        "details": {
          "applications": "• Suplemen Makanan\n• Produk Kebugaran\n• Merek Nutrasetikal Private Label"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Kapsul", "Tablet"],
          "packaging": "Botol, toples, karton master",
          "purity": "100% Kelor Murni",
          "grade": "Tingkat Suplemen Makanan",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 5. SEEDS CATEGORY ==================== */
      "sd-flax": {
        "name": "Biji Rami / Flax Seeds (Alsi)",
        "desc": "Biji Rami (Linum usitatissimum), umumnya dikenal sebagai Alsi, adalah biji minyak premium yang dihargai karena profil nutrisinya yang sangat tinggi. Kaya akan asam lemak Omega-3 (ALA), serat pangan, protein, dan mineral penting, biji rami banyak digunakan dalam industri makanan, nutrasetikal, pakan ternak, dan ekstraksi minyak. Biji rami kami dibersihkan, digolongkan, dan dikemas higienis untuk memenuhi standar mutu ekspor domestik dan internasional.",
        "details": {
          "applications": "• Roti & Kembang Gula\n• Sereal Sarapan & Granola\n• Makanan Kesehatan & Suplemen Nutrisi\n• Smoothie & Minuman Fungsional\n• Ekstraksi Minyak Cold-Pressed\n• Pakan Hewan & Unggas\n• Industri Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Biji Rami Utuh", "Biji Rami Cokelat", "Biji Rami Emas", "Bubuk Biji Rami", "Minyak Biji Rami Cold-Pressed"],
          "packaging": "Karung PP 25 kg • Karung PP 50 kg • Kantong Laminasi HDPE • Kantong Kertas Food-Grade • Jumbo Bag (500–1000 kg) • Kemasan Private Label & Ekspor Kustom",
          "purity": "• 99% – 99,99% • Kadar Air: Maksimal 8% (atau sesuai kebutuhan pembeli)",
          "grade": "Dibersihkan Mesin • Sortex Cleaned • Kualitas Ekspor",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-pumpkin": {
        "name": "Biji Labu Kuning / Pumpkin Seeds (Pepitas)",
        "desc": "Biji Labu Kuning (Pepitas) adalah biji konsumsi padat nutrisi yang diperoleh dari labu berkualitas premium. Kaya akan protein nabati, lemak sehat, serat pangan, magnesium, seng, zat besi, dan antioksidan, biji ini banyak digunakan dalam industri makanan, nutrasetikal, roti, dan camilan sehat.",
        "details": {
          "applications": "• Camilan Sehat\n• Roti & Kembang Gula\n• Sereal Sarapan & Granola\n• Trail Mix & Energy Bar\n• Suplemen Nutrasetikal\n• Salad & Hiasan Makanan\n• Ekstraksi Minyak\n• Industri Pengolahan Makanan",
          "keyFeatures": "• Kaya Protein & Lemak Sehat\n• Sumber Luar Biasa Magnesium & Seng\n• Kemurnian Tinggi dan Ukuran Seragam\n• Diproses Secara Higienis\n• Standar Kualitas Ekspor\n• Pasokan Curah dengan Kemasan Kustom"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Biji Labu Utuh", "Biji Labu Kupas (Kernels)", "Biji Labu Mentah", "Biji Labu Panggang"],
          "packaging": "Kantong Food-Grade 10 kg • Karung PP 25 kg • Karung PP 50 kg • Kantong Laminasi HDPE • Jumbo Bag (500–1000 kg) • Kemasan Ritel & Private Label Kustom",
          "purity": "• 99% – 99,99% • Kadar Air: Maksimal 8%",
          "grade": "Dibersihkan Mesin • Sortex Cleaned • Kualitas Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-sesame": {
        "name": "Biji Wijen (Sesame Seeds)",
        "desc": "Biji Wijen (Sesamum indicum) adalah salah satu biji minyak tertua dan paling berharga di dunia, terkenal dengan profil nutrisinya yang kaya dan kandungan minyaknya yang luar biasa. Berlimpah protein, lemak tak jenuh sehat, kalsium, zat besi, magnesium, antioksidan, dan serat pangan, biji wijen digunakan secara luas dalam bakery, kembang gula, tahini, ekstraksi minyak, dan industri nutrasetikal.",
        "details": {
          "applications": "• Roti & Kembang Gula\n• Produksi Tahini & Pasta Wijen\n• Ekstraksi Minyak Goreng Sehat\n• Camilan & Energy Bar\n• Sereal Sarapan & Granola\n• Racikan Rempah & Hiasan Makanan\n• Makanan Kesehatan & Nutrasetikal\n• Industri Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Biji Wijen Putih Alami", "Biji Wijen Putih Kupas (Hulled)", "Biji Wijen Hitam", "Biji Wijen Cokelat", "Biji Wijen Panggang", "Minyak Biji Wijen"],
          "packaging": "Kantong Food-Grade 10 kg • Karung PP 25 kg • Karung PP 50 kg • Kantong Laminasi HDPE • Kantong Kertas Kraft • Jumbo Bag (500–1000 kg) • Kemasan Ritel & Private Label Kustom",
          "purity": "• 99% – 99,99% • Kadar Air: Maksimal 8% • Benda Asing (Admixture): Maksimal 1%",
          "grade": "Dibersihkan Mesin • Sortex Cleaned • Kualitas Ekspor",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-sunflower": {
        "name": "Biji Bunga Matahari (Sunflower Seeds)",
        "desc": "Biji Bunga Matahari (Helianthus annuus) adalah biji konsumsi premium yang dikenal dengan nilai nutrisinya yang sangat baik dan rasa gurih kacang yang lezat. Kaya akan protein, lemak tak jenuh sehat, vitamin E, serat pangan, magnesium, selenium, dan antioksidan, biji ini banyak digunakan dalam industri roti, camilan sehat, dan ekstraksi minyak.",
        "details": {
          "applications": "• Camilan Sehat\n• Roti & Kembang Gula\n• Sereal Sarapan & Granola\n• Trail Mix & Energy Bar\n• Salad & Hiasan Makanan\n• Ekstraksi Minyak Pangan\n• Makanan Sehat & Nutrasetikal\n• Industri Pengolahan Makanan\n• Pakan Hewan & Burung Peliharaan",
          "keyFeatures": "• Kaya Vitamin E & Lemak Sehat\n• Tinggi Protein Nabati & Serat Pangan\n• Ukuran Biji Seragam & Kualitas Premium\n• Diproses Secara Higienis\n• Standar Kualitas Ekspor\n• Pasokan Curah dengan Kemasan Kustom"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Biji Bunga Matahari Utuh (Dengan Kulit)", "Inti Biji Bunga Matahari Kupas", "Biji Mentah", "Biji Panggang", "Biji Asin", "Minyak Biji Bunga Matahari"],
          "packaging": "Kantong Food-Grade 10 kg • Karung PP 25 kg • Karung PP 50 kg • Kantong Laminasi HDPE • Kantong Kertas Kraft • Jumbo Bag (500–1000 kg) • Kemasan Ritel & Private Label Kustom",
          "purity": "• 99% – 99,99% • Kadar Air: Maksimal 8% • Admixture: Maksimal 1%",
          "grade": "Dibersihkan Mesin • Sortex Cleaned • Kualitas Ekspor",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-chia": {
        "name": "Biji Chia (Chia Seeds)",
        "desc": "Biji Chia (Salvia hispanica) adalah superfood padat nutrisi premium yang terkenal dengan manfaat kesehatannya yang luar biasa. Kaya secara alami akan asam lemak Omega-3, serat pangan larut, protein nabati, kalsium, magnesium, fosfor, dan antioksidan tinggi, biji chia banyak digunakan dalam minuman, roti, nutrasetikal, dan makanan sehat.",
        "details": {
          "applications": "• Makanan Sehat & Superfood\n• Smoothie & Minuman Fungsional\n• Roti & Kembang Gula\n• Sereal Sarapan & Granola\n• Energy Bar & Trail Mix\n• Puding & Makanan Penutup\n• Suplemen Nutrasetikal\n• Industri Pengolahan Makanan",
          "keyFeatures": "• Berlimpah Asam Lemak Omega-3\n• Sumber Serat Pangan & Protein Nabati Luar Biasa\n• Tinggi Kalsium, Magnesium & Antioksidan\n• Bebas Gluten Alami\n• Diproses Secara Higienis\n• Standar Kualitas Ekspor\n• Pasokan Curah dengan Kemasan Kustom"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Biji Chia Hitam Utuh", "Biji Chia Putih Utuh", "Biji Chia Organik", "Bubuk Biji Chia", "Minyak Biji Chia"],
          "packaging": "Kantong Food-Grade 10 kg • Karung PP 25 kg • Karung PP 50 kg • Kantong Laminasi HDPE • Kantong Kertas Kraft • Jumbo Bag (500–1000 kg) • Kemasan Ritel & Private Label Kustom",
          "purity": "• 99% – 99,99% • Kadar Air: Maksimal 8% • Admixture: Maksimal 1%",
          "grade": "Dibersihkan Mesin • Sortex Cleaned • Kualitas Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-watermelon": {
        "name": "Biji Semangka (Watermelon Seeds / Magaz)",
        "desc": "Biji Semangka (Citrullus lanatus) adalah biji konsumsi bernutrisi tinggi yang dihargai karena kandungan protein nabati, lemak sehat, mineral esensial, dan antioksidannya yang melimpah. Digunakan secara luas dalam industri roti, kembang gula, camilan sehat, dan manisan tradisional.",
        "details": {
          "applications": "• Camilan Sehat\n• Roti & Kembang Gula\n• Trail Mix & Energy Bar\n• Sereal Sarapan & Granola\n• Salad & Hiasan Makanan\n• Manisan Tradisional & Dessert\n• Suplemen Nutrasetikal\n• Industri Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Biji Semangka Utuh (Dengan Kulit)", "Inti Biji Semangka Kupas (Magaz)", "Biji Mentah", "Biji Panggang", "Biji Asin", "Minyak Biji Semangka"],
          "packaging": "Kantong Food-Grade 10 kg • Karung PP 25 kg • Karung PP 50 kg • Kantong Laminasi HDPE • Kantong Kertas Kraft • Jumbo Bag (500–1000 kg) • Kemasan Ritel & Private Label Kustom",
          "purity": "• 99% – 99,99% • Kadar Air: Maksimal 8% • Admixture: Maksimal 1%",
          "grade": "Dibersihkan Mesin • Sortex Cleaned • Kualitas Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-basil": {
        "name": "Biji Selasih / Basil Seeds (Sabja)",
        "desc": "Biji Selasih (Ocimum basilicum), umumnya dikenal sebagai Biji Sabja atau Sweet Basil Seeds, sangat dihargai karena efeknya yang menyejukkan tubuh dan profil nutrisinya yang mengesankan. Kaya serat pangan, protein nabati, antioksidan, kalsium, dan zat besi, biji selasih banyak digunakan dalam minuman dingin, hidangan penutup, makanan kesehatan, dan nutrasetikal.",
        "details": {
          "applications": "• Minuman Kesehatan & Fungsional\n• Falooda & Makanan Penutup Tradisional\n• Smoothie & Minuman Detoks\n• Topping Es Krim & Yoghurt\n• Roti & Kembang Gula\n• Suplemen Nutrasetikal\n• Produk Pengontrol Berat Badan\n• Industri Pengolahan Makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Biji Selasih Utuh (Sabja Seeds)", "Biji Selasih Manis Hitam", "Dibersihkan Mesin", "Sortex Cleaned", "Biji Selasih Organik", "Bubuk Biji Selasih"],
          "packaging": "Kantong Food-Grade 10 kg • Karung PP 25 kg • Karung PP 50 kg • Kantong Laminasi HDPE • Kantong Kertas Kraft • Jumbo Bag (500–1000 kg) • Kemasan Ritel & Private Label Kustom",
          "purity": "• 99% – 99,99% • Kadar Air: Maksimal 8% • Admixture: Maksimal 1%",
          "grade": "Dibersihkan Mesin • Sortex Cleaned • Kualitas Ekspor",
          "minOrder": "100 Kilogram"
        }
      },
      /* ==================== 6. DEHYDRATED VEGETABLES ==================== */
      "dv-onion": {
        "name": "Bawang Bombay Dehidrasi (Dehydrated Onion)",
        "desc": "Bawang bombay dehidrasi mutu premium yang diolah dari bawang bombay segar pilihan. Proses dehidrasi mempertahankan rasa gurih manis dan aroma alami bawang bombay sekaligus memberikan masa simpan yang lebih lama dan kemudahan penyimpanan.",
        "details": {
          "applications": "• Digunakan secara luas dalam pengolahan makanan, makanan instan, sup, saus, kuah kaldu, campuran bumbu, makanan ringan, hidangan siap santap, horeka, dan manufaktur makanan industri."
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari daerah penghasil bawang bombay pilihan",
          "availableForms": ["Serpihan Bawang Bombay Kering (Flakes)", "Bawang Bombay Cincang (Chopped)", "Bawang Bombay Rajang (Minced)", "Butiran Bawang Bombay (Granules)", "Bubuk Bawang Bombay"],
          "packaging": "Kemasan food-grade 5 kg, 10 kg, 20 kg dan 25 kg atau kemasan curah kustom dengan pelapis dalam untuk perlindungan kelembapan",
          "purity": "100% Bawang Bombay Murni • Mempertahankan aroma & rasa alami",
          "grade": "Food-grade, Kualitas Ekspor • Potongan & spesifikasi kustom tersedia",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-garlic": {
        "name": "Bawang Putih Dehidrasi (Dehydrated Garlic)",
        "desc": "Bawang Putih Dehidrasi diproduksi dari siung bawang putih segar pilihan yang dibersihkan, diiris, dikeringkan, dan diproses dalam kondisi higienis. Menjaga aroma khas yang kuat, rasa pedas tajam, dan khasiat nutrisi bawang putih segar dengan masa simpan yang panjang.",
        "details": {
          "applications": "• Industri Pengolahan Makanan\n• Racikan Bumbu & Seasoning\n• Makanan Siap Santap & Siap Masak\n• Sup & Saus\n• Camilan & Kudapan Gurih\n• Mi Instan & Pasta\n• Produk Olahan Daging & Unggas\n• Acar & Marinasi\n• Layanan Restoran & Katering"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India (Diperoleh dari Gujarat, Madhya Pradesh, dan Rajasthan)",
          "availableForms": ["Serpihan Bawang Putih (Flakes)", "Bawang Putih Rajang (Minced)", "Butiran Bawang Putih (Granules)", "Bubuk Bawang Putih", "Bawang Putih Cincang (Chopped)", "Bawang Putih Kibbled"],
          "packaging": "Kantong Poly Food Grade 10 kg • Kotak Karton Bergelombang 20 kg • Karung HDPE 25 kg • Kantong Kertas 25 kg dengan Pelapis Dalam • Kemasan Private Label & Curah Tersedia",
          "purity": "100% Bawang Putih Murni • Diproses Secara Higienis",
          "grade": "Kualitas Ekspor Premium • Tingkat A • Mutu Standar • Spesifikasi Kustom Tersedia",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-ginger": {
        "name": "Jahe Dehidrasi (Dehydrated Ginger)",
        "desc": "Jahe dehidrasi mutu premium yang disiapkan dari rimpang jahe segar pilihan. Diproses dan dikeringkan secara higienis untuk menjaga aroma hangat semerbak, rasa pedas khas, warna, dan khasiat fungsionalnya. Sangat cocok untuk produsen makanan, peracik bumbu, dan pasar ekspor.",
        "details": {
          "applications": "• Racikan bumbu rempah dan manufaktur masala\n• Teh jahe dan minuman instan\n• Sup, saus & kuah kaldu\n• Produk roti, kue & biskuit\n• Makanan siap santap dan siap masak\n• Bumbu tabur dan makanan ringan\n• Formulasi herbal dan kebugaran\n• Pengolahan makanan & aplikasi industri"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India — diperoleh dari sentra penghasil jahe pilihan dan diproses dalam kondisi higienis",
          "availableForms": ["Bubuk Jahe", "Serpihan Jahe (Flakes)", "Butiran Jahe (Granules)", "Irisan Jahe (Slices)", "Jahe Cincang/Potong"],
          "packaging": "1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Kemasan private label kustom tersedia",
          "purity": "Warna, aroma & rasa seragam • Produk dehidrasi kadar air rendah",
          "grade": "Kualitas Ekspor Premium • Food Grade • Uji laboratorium dan dokumen ekspor tersedia berdasarkan permintaan",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-tomato": {
        "name": "Tomat Dehidrasi (Dehydrated Tomato)",
        "desc": "Tomat mutu premium yang dipilih secara cermat, dicuci, diiris, dan didehidrasi dalam kondisi terkontrol untuk menjaga warna merah alaminya, rasa gurih asam umami, aroma, dan nilai nutrisinya.",
        "details": {
          "applications": "• Digunakan dalam sup, saus, kuah kaldu, makanan instan, topping pizza, pasta, bumbu tabur, makanan siap santap, camilan, racikan rempah, dan pengolahan makanan industri.",
          "shelfLifeStorage": "• Masa Simpan: Biasanya 12–18 bulan jika disimpan di tempat sejuk, kering dalam kemasan tertutup rapat.\n• Penyimpanan: Simpan di tempat sejuk dan kering, jauh dari sinar matahari langsung dan kelembapan."
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Serpihan Tomat (Flakes)", "Irisan Tomat (Slices)", "Butiran Tomat (Granules)", "Bubuk Tomat", "Potongan Tomat (Chunks)"],
          "packaging": "Kantong atau karton food-grade 10 kg / 20 kg / 25 kg dengan pelapis dalam • Kemasan kustom tersedia",
          "purity": "100% Tomat Murni • Mempertahankan warna alami, rasa, aroma & nutrisi",
          "grade": "Food Grade / Kualitas Ekspor (Spesifikasi kustom tersedia sesuai kebutuhan pembeli)",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-carrot": {
        "name": "Wortel Dehidrasi (Dehydrated Carrot)",
        "desc": "Wortel Dehidrasi dibuat dari wortel segar pilihan yang dicuci, disortir, dipotong, dan didehidrasi perlahan untuk mengurangi kadar air sekaligus mempertahankan warna oranye alaminya, rasa manis khas, dan nilai nutrisinya. Memberikan kemudahan penyimpanan, masa simpan lama, dan mutu konsisten.",
        "details": {
          "applications": "• Sup, saus & kuah kaldu\n• Makanan siap santap dan makanan instan\n• Bumbu tabur & campuran rempah\n• Mi, pasta & hidangan instan\n• Makanan ringan & kudapan gurih\n• Produk roti & kue gurih\n• Makanan bayi dan campuran nutrisi\n• Layanan boga dan pengolahan makanan industri"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Serpihan Wortel (Flakes)", "Butiran Wortel (Granules)", "Bubuk Wortel", "Irisan Wortel (Slices)", "Potongan Dadu Wortel (Dices)"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, kemasan curah 20–25 kg • Kemasan ekspor kustom tersedia",
          "purity": "Didehidrasi Lembut • Menjaga Warna & Rasa Alami",
          "grade": "Food Grade Premium • Food Grade Standar • Tingkat Industri • Spesifikasi kustom tersedia",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-beetroot": {
        "name": "Bit Dehidrasi (Dehydrated Beetroot)",
        "desc": "Bit Dehidrasi dibuat dari buah bit segar pilihan yang dibersihkan, diiris, dan didehidrasi dalam kondisi terkontrol untuk mengurangi kadar air sekaligus mempertahankan warna merah tua alaminya, rasa manis tanah yang khas, aroma, dan khasiat nutrisinya. Menjadi alternatif praktis pengganti bit segar.",
        "details": {
          "applications": "• Manufaktur makanan & minuman\n• Sup, saus & kuah kaldu\n• Produk roti, kue & kembang gula\n• Smoothie, jus & minuman kesehatan\n• Bumbu masak dan racikan rempah\n• Pewarna makanan alami\n• Olahan makanan instan\n• Camilan dan produk siap santap\n• Formulasi nutrasetikal dan makanan fungsional"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India — diperoleh dari daerah penghasil bit pilihan dan diproses dalam kondisi higienis terkontrol",
          "availableForms": ["Serpihan Bit (Flakes)", "Bubuk Bit", "Butiran Bit (Granules)", "Irisan Bit (Slices)", "Potongan Dadu Bit (Dices)"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Kemasan ekspor curah: Pelapis dalam food-grade dengan karung luar PP/HDPE",
          "purity": "Pemrosesan Higienis Terkontrol • Mempertahankan Warna & Aroma Alami",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Premium tersedia berdasarkan permintaan • Spesifikasi kustom tersedia",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-spinach": {
        "name": "Bayam Dehidrasi (Dehydrated Spinach)",
        "desc": "Bayam Dehidrasi adalah bayam segar yang dicuci, disortir, diproses, dan didehidrasi secara cermat untuk menghilangkan kadar air dengan tetap mempertahankan warna hijau khas alaminya, rasa segar daun, aroma, dan nilai gizinya yang kaya zat besi dan klorofil.",
        "details": {
          "applications": "• Serpihan Bayam (Spinach Flakes)\n• Butiran Bayam (Spinach Granules)\n• Bubuk Bayam (Spinach Powder)\n• Bayam Cincang (Spinach Chopped)\n• Bayam Tumbuk (Spinach Crushed)",
          "storage": "• Simpan di tempat sejuk dan kering, jauh dari sinar matahari langsung dan kelembapan."
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India — diperoleh dari perkebunan bayam terpilih dan diproses dalam kondisi higienis terkontrol",
          "availableForms": ["Serpihan Bayam (Flakes)", "Butiran Bayam (Granules)", "Bubuk Bayam", "Bayam Cincang (Chopped)", "Bayam Tumbuk (Crushed)"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Kemasan curah kustom sesuai kebutuhan pembeli",
          "purity": "Warna Hijau Khas & Rasa Alami Terjaga Sempurna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial • Spesifikasi kustom tersedia",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-cabbage": {
        "name": "Kubis Dehidrasi (Dehydrated Cabbage)",
        "desc": "Kubis Dehidrasi dibuat dari kubis segar berkualitas yang dibersihkan, dipotong, dan didehidrasi secara higienis untuk menghilangkan kadar air dengan tetap mempertahankan rasa manis segar, warna alami, dan khasiat nutrisinya. Menawarkan masa simpan lebih lama dan penggunaan praktis tanpa pendingin.",
        "details": {
          "applications": "• Sup instan & campuran sup\n• Mi, pasta & hidangan siap santap\n• Acar dan chutney\n• Bumbu tabur & racikan rempah\n• Penyedap camilan\n• Saus, kuah kaldu & campuran kari\n• Produk makanan instan\n• Produk roti & olahan gurih\n• Layanan boga dan pengolahan makanan industri"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari daerah pertanian kubis pilihan dan diproses dalam kondisi higienis terkontrol",
          "availableForms": ["Serpihan (Flakes)", "Butiran (Granules)", "Bubuk", "Irisan (Slices)", "Potongan Dadu (Dices)"],
          "packaging": "5 kg, 10 kg, 20 kg, 25 kg, 50 kg • Kemasan kustom tersedia berdasarkan permintaan",
          "purity": "Dibersihkan, Dipotong & Didehidrasi • Mempertahankan Rasa & Warna Alami",
          "grade": "Food Grade • Kualitas Ekspor • Mutu Premium • Tingkat Industri / Curah • Spesifikasi kustom tersedia",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 7. DEHYDRATED FRUITS ==================== */
      "df-banana": {
        "name": "Irisan Pisang Kering (Banana Slices)",
        "desc": "Pisang Dehidrasi disiapkan dari pisang matang pilihan dan didehidrasi secara lembut untuk mengurangi kadar air dengan tetap mempertahankan rasa manis alami pisang, aroma harum, warna cerah, dan profil nutrisinya. Praktis, tahan lama, dan cocok untuk industri makanan.",
        "details": {
          "applications": "• Sereal sarapan\n• Granola\n• Trail mix\n• Produk bakery & roti\n• Kembang gula\n• Camilan sehat\n• Smoothie\n• Makanan penutup\n• Makanan bayi\n• Aplikasi pengolahan makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari perkebunan pisang pilihan.",
          "availableForms": ["Irisan (Slices)", "Keripik (Chips)", "Potongan Dadu (Dices)", "Potongan Kecil (Pieces)", "Serpihan (Flakes)", "Bubuk"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-mango": {
        "name": "Irisan Mangga Kering (Mango Slices)",
        "desc": "Mangga Dehidrasi disiapkan dari mangga matang pilihan dan didehidrasi untuk menghasilkan bahan pangan kering yang praktis dan tahan lama, dengan tetap mempertahankan cita rasa mangga tropis yang manis harum, aroma khas, dan warna kuning keemasan.",
        "details": {
          "applications": "• Camilan sehat\n• Trail mix\n• Sereal\n• Produk roti & kue\n• Kembang gula\n• Makanan penutup\n• Smoothie\n• Minuman\n• Olahan buah\n• Aplikasi pengolahan makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari daerah penghasil mangga unggulan.",
          "availableForms": ["Serpihan (Flakes)", "Potongan (Pieces)", "Bubuk", "Irisan (Slices)", "Potongan Dadu (Dices)", "Potongan Tebal (Chunks)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-pineapple": {
        "name": "Irisan Nanas Kering (Pineapple Slices)",
        "desc": "Nanas Dehidrasi dibuat dari nanas matang pilihan yang diproses di bawah kondisi dehidrasi terkontrol untuk menghasilkan bahan buah praktis dengan cita rasa tropis asam manis yang menyegarkan dan aroma alami.",
        "details": {
          "applications": "• Produk roti & kue\n• Kembang gula\n• Sereal sarapan\n• Granola\n• Trail mix\n• Makanan penutup\n• Camilan buah\n• Minuman segar\n• Campuran buah kering\n• Produk olahan yoghurt\n• Manufaktur makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari perkebunan nanas pilihan.",
          "availableForms": ["Serpihan (Flakes)", "Potongan Tebal (Chunks)", "Bubuk", "Irisan (Slices)", "Potongan Dadu (Dices)", "Potongan Kecil (Pieces)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-apple": {
        "name": "Irisan Apel Kering (Apple Slices)",
        "desc": "Apel Dehidrasi diproduksi dari apel segar pilihan yang dibersihkan, diiris, dan didehidrasi secara hati-hati untuk menghasilkan bahan buah kering yang praktis, renyah kenyal, dan tahan lama dengan rasa dan aroma apel yang khas.",
        "details": {
          "applications": "• Sereal\n• Granola\n• Produk roti & kue\n• Kembang gula\n• Campuran camilan\n• Campuran teh buah\n• Makanan penutup\n• Campuran buah\n• Saus & selai apel\n• Aplikasi pengolahan makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari sentra perkebunan apel terpilih.",
          "availableForms": ["Serpihan (Flakes)", "Potongan Tebal (Chunks)", "Bubuk", "Irisan (Slices)", "Potongan Dadu (Dices)", "Potongan Kecil (Pieces)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-papaya": {
        "name": "Irisan Pepaya Kering (Papaya Slices)",
        "desc": "Pepaya Dehidrasi diproduksi dari buah pepaya pilihan yang didehidrasi secara lembut untuk mengurangi kadar air sekaligus menghasilkan bahan buah kering yang manis, kenyal, dan tahan lama.",
        "details": {
          "applications": "• Produk roti & kue\n• Kembang gula\n• Campuran buah kering\n• Sereal sarapan\n• Granola\n• Trail mix\n• Makanan penutup\n• Camilan sehat\n• Minuman\n• Manufaktur makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari perkebunan pepaya pilihan.",
          "availableForms": ["Serpihan (Flakes)", "Potongan Tebal (Chunks)", "Bubuk", "Irisan (Slices)", "Potongan Dadu (Dices)", "Potongan Kecil (Pieces)", "Kubus (Cubes)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-strawberry": {
        "name": "Irisan Stroberi Kering (Strawberry Slices)",
        "desc": "Stroberi Dehidrasi disiapkan dari buah stroberi segar pilihan yang didehidrasi secara cermat untuk menghasilkan bahan buah bernilai tinggi dengan cita rasa manis asam khas stroberi, aroma harum memikat, dan warna merah cerah alami.",
        "details": {
          "applications": "• Sereal\n• Granola\n• Produk roti & kue\n• Kembang gula\n• Olahan cokelat\n• Makanan penutup\n• Yoghurt\n• Es krim\n• Smoothie\n• Campuran camilan\n• Aplikasi minuman"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari sentra penghasil stroberi pilihan.",
          "availableForms": ["Serpihan (Flakes)", "Belahan Utuh (Halves)", "Bubuk", "Irisan (Slices)", "Potongan Dadu (Dices)", "Potongan Kecil (Pieces)", "Tumbuk (Crushed)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-guava": {
        "name": "Irisan Jambu Biji Kering (Guava Slices)",
        "desc": "Jambu Biji Dehidrasi disiapkan dari jambu biji pilihan dan didehidrasi secara higienis untuk menghasilkan bahan buah kering yang praktis, kenyal, dan tahan lama dengan rasa buah tropis dan aroma semerbak yang khas.",
        "details": {
          "applications": "• Camilan buah\n• Campuran buah kering\n• Sereal\n• Granola\n• Produk roti & kue\n• Kembang gula\n• Minuman segar\n• Makanan penutup\n• Smoothie\n• Aplikasi pengolahan makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari perkebunan jambu biji pilihan.",
          "availableForms": ["Serpihan (Flakes)", "Potongan Tebal (Chunks)", "Bubuk", "Irisan (Slices)", "Potongan Dadu (Dices)", "Potongan Kecil (Pieces)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Orange": {
        "name": "Irisan Jeruk Kering (Orange Slices)",
        "desc": "Jeruk Dehidrasi diproduksi dari jeruk segar pilihan dan diproses secara higienis untuk menyediakan bahan sitrus kering yang tahan lama dengan rasa jeruk yang segar dan aroma sitrus alami.",
        "details": {
          "applications": "• Campuran teh buah & herbal\n• Minuman segar\n• Produk roti & pastry\n• Kembang gula\n• Makanan penutup\n• Sereal sarapan\n• Campuran camilan\n• Hiasan garnish koktail / makanan\n• Saus & dressing\n• Bumbu penyedap\n• Aplikasi pengolahan makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari perkebunan jeruk unggulan.",
          "availableForms": ["Serpihan (Flakes)", "Roda Bundar (Wheels)", "Bubuk", "Irisan (Slices)", "Parutan Kulit (Zest)", "Potongan (Pieces)", "Kulit Jeruk (Peel)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Lemon": {
        "name": "Irisan Lemon Kering (Lemon Slices)",
        "desc": "Lemon Dehidrasi disiapkan dari buah lemon segar pilihan dan didehidrasi secara hati-hati untuk menghasilkan bahan sitrus kering yang praktis dengan rasa asam sitrun yang segar dan aroma lemon tajam alami.",
        "details": {
          "applications": "• Campuran teh dan seduhan herbal\n• Minuman segar & infused water\n• Produk roti & kue\n• Kembang gula\n• Bumbu penyedap\n• Saus & dressing\n• Marinasi daging / ikan\n• Makanan penutup\n• Garnish minuman\n• Manufaktur makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari sentra penghasil lemon pilihan.",
          "availableForms": ["Irisan (Slices)", "Roda Bundar (Wheels)", "Potongan (Pieces)", "Parutan Kulit (Zest)", "Kulit Lemon (Peel)", "Serpihan (Flakes)", "Bubuk"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Watermelon": {
        "name": "Irisan Semangka Kering (Watermelon Slices)",
        "desc": "Semangka Dehidrasi diproduksi dari semangka segar pilihan yang diproses melalui pengeringan terkontrol untuk menghasilkan bahan buah kering praktis yang cocok untuk berbagai aplikasi kuliner.",
        "details": {
          "applications": "• Camilan buah sehat\n• Trail mix\n• Sereal sarapan\n• Granola\n• Kembang gula\n• Produk roti & pastry\n• Makanan penutup\n• Minuman segar\n• Campuran buah\n• Aplikasi pengolahan makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari daerah perkebunan semangka pilihan.",
          "availableForms": ["Irisan (Slices)", "Potongan Dadu (Dices)", "Kubus (Cubes)", "Potongan Kecil (Pieces)", "Serpihan (Flakes)", "Bubuk"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Jackfruit": {
        "name": "Irisan Nangka Kering (Jackfruit Slices)",
        "desc": "Nangka Dehidrasi dibuat dari buah nangka matang alami pilihan dan dikeringkan secara cermat untuk menghasilkan bahan buah tahan lama dengan cita rasa tropis khas yang manis legit dan beraroma harum.",
        "details": {
          "applications": "• Camilan buah\n• Trail mix\n• Sereal sarapan\n• Granola\n• Produk bakery\n• Kembang gula\n• Makanan penutup\n• Campuran buah kering\n• Minuman\n• Manufaktur makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari daerah penghasil nangka unggulan.",
          "availableForms": ["Irisan (Slices)", "Potongan Tebal (Chunks)", "Potongan Kecil (Pieces)", "Potongan Dadu (Dices)", "Serpihan (Flakes)", "Tumbuk (Crushed)", "Bubuk"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Amla": {
        "name": "Irisan Amla Kering (Amla Slices)",
        "desc": "Amla Dehidrasi (Indian Gooseberry) disiapkan dari buah amla pilihan dan dikeringkan secara cermat untuk menghasilkan bahan makanan kering yang kaya Vitamin C alami dengan cita rasa asam kelat yang khas.",
        "details": {
          "applications": "• Produk herbal alami\n• Formulasi makanan fungsional\n• Camilan sehat\n• Kembang gula herbal\n• Minuman kesehatan\n• Campuran teh herbal\n• Olahan makanan diet\n• Campuran buah sehat\n• Aplikasi pengolahan makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari perkebunan amla pilihan.",
          "availableForms": ["Irisan (Slices)", "Potongan (Pieces)", "Potongan Dadu (Dices)", "Serpihan (Flakes)", "Tumbuk (Crushed)", "Bubuk"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Coconut": {
        "name": "Kelapa Dehidrasi (Dehydrated Coconut)",
        "desc": "Kelapa Dehidrasi disiapkan dari kelapa tua pilihan dan diproses di bawah kondisi terkontrol untuk mengurangi kadar air sekaligus mempertahankan rasa gurih alami dan aroma kelapa yang harum pekat.",
        "details": {
          "applications": "• Roti & Bakery\n• Kembang gula\n• Olahan cokelat\n• Sereal sarapan\n• Granola\n• Makanan penutup\n• Kari & masakan gurih\n• Produk camilan\n• Makanan berbasis kelapa\n• Manufaktur makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari perkebunan kelapa terpilih.",
          "availableForms": ["Kelapa Parut Kering (Desiccated)", "Serpihan (Flakes)", "Keripik (Chips)", "Parutan Kasar (Shreds)", "Irisan (Slices)", "Potongan Dadu (Dices)", "Bubuk"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Kiwi": {
        "name": "Irisan Kiwi Kering (Kiwi Slices)",
        "desc": "Kiwi Dehidrasi diproduksi dari buah kiwi segar pilihan yang didehidrasi secara cermat untuk menghasilkan bahan buah kering yang manis asam segar, kenyal, dan berpenampilan menarik dengan warna hijau alaminya.",
        "details": {
          "applications": "• Sereal\n• Granola\n• Trail mix\n• Produk roti & kue\n• Kembang gula\n• Makanan penutup\n• Yoghurt\n• Es krim\n• Smoothie\n• Camilan buah\n• Aplikasi pengolahan makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari sentra pertanian kiwi terpilih.",
          "availableForms": ["Irisan (Slices)", "Potongan Dadu (Dices)", "Potongan Kecil (Pieces)", "Potongan Tebal (Chunks)", "Serpihan (Flakes)", "Tumbuk (Crushed)", "Bubuk"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Pomegranate": {
        "name": "Biji Delima Kering (Pomegranate Arils)",
        "desc": "Biji Delima Dehidrasi (Arils) dibuat dari buah delima segar pilihan yang diproses secara hati-hati untuk menyediakan bahan buah kering kaya antioksidan dengan rasa asam manis segar dan warna merah alami.",
        "details": {
          "applications": "• Sereal sarapan\n• Granola\n• Trail mix\n• Produk roti & kue\n• Kembang gula\n• Makanan penutup\n• Minuman segar\n• Campuran teh buah\n• Produk camilan\n• Olahan buah\n• Manufaktur makanan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India – diperoleh dari daerah perkebunan delima pilihan.",
          "availableForms": ["Biji Utuh Berselaput (Arils)", "Biji Kering", "Potongan (Pieces)", "Serpihan (Flakes)", "Tumbuk (Crushed)", "Bubuk"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Kemasan curah kustom",
          "purity": "Tanpa Tambahan Gula, Sulfit, atau Pewarna",
          "grade": "Food Grade • Kualitas Ekspor • Tingkat Industri/Komersial",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 8. PANCHGAVYA & GOMAY PRODUCTS ==================== */
      "pg-ganesh": {
        "name": "Arca Gomay Ganesha (Gomay Ganesh)",
        "desc": "Gomay Ganesha adalah arca Ganesha buatan tangan tradisional yang dibuat menggunakan kotoran sapi suci (Gomay) dan bahan-bahan alami ramah lingkungan. Menggabungkan seni kerajinan tradisional India dengan perayaan festival yang ramah alam.",
        "details": {
          "applications": "• Festival Ganesh Chaturthi\n• Puja dan ibadah di rumah\n• Dekorasi kantor dan tempat kerja\n• Perayaan hari besar\n• Hadiah spiritual suci\n• Perayaan ramah lingkungan",
          "benefits": "• Mendukung perayaan festival yang ramah lingkungan\n• Terbuat dari bahan-bahan alami murni\n• Produk kerajinan tangan tradisional bernilai seni tinggi\n• Sangat cocok untuk hadiah dan sarana devosi ibadah\n• Dirancang sebagai alternatif arca dekoratif ramah alam"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Tinggi 2 Inci", "Tinggi 3 Inci", "Tinggi 7 Inci", "Ukuran dan desain kustom"],
          "packaging": "Kemasan pelindung satuan • Kotak hadiah • Kemasan curah • Kemasan ekspor kustom",
          "purity": "Alami • Ramah Lingkungan • Buatan Tangan",
          "grade": "Kualitas Tradisional",
          "minOrder": "100 Unit"
        }
      },
      "pg-shreeyantra": {
        "name": "Gomay Shree Yantra",
        "desc": "Gomay Shree Yantra adalah produk dekorasi spiritual sakral yang dibuat secara tradisional menggunakan Gomay dan bahan alami, terinspirasi oleh tradisi budaya dan spiritual suci India.",
        "details": {
          "applications": "• Ruang puja dan altar sembahyang\n• Dekorasi rumah bernuansa tenang\n• Kantor & ruang kerja\n• Kuil dan tempat ibadah\n• Ruang meditasi dan yoga\n• Hadiah spiritual sakral",
          "benefits": "• Dekorasi spiritual tradisional penuh berkah\n• Kerajinan bahan alami yang disucikan\n• Ideal untuk ruang puja dan meditasi\n• Opsi hadiah budaya yang indah dan bermakna\n• Pilihan dekoratif ramah lingkungan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Ukuran standar", "Format pajangan dinding", "Format pajangan meja", "Ukuran dan desain kustom"],
          "packaging": "Kemasan pelindung satuan • Kotak hadiah • Kemasan curah • Kemasan ekspor kustom",
          "purity": "Alami • Ramah Lingkungan • Buatan Tangan",
          "grade": "Kualitas Tradisional",
          "minOrder": "100 Unit"
        }
      },
      "pg-shubhlabh": {
        "name": "Gomay Shubh Labh",
        "desc": "Gomay Shubh Labh adalah hiasan dekoratif tradisional yang melambangkan simbol keberuntungan dan kemakmuran dalam tradisi budaya India. Dibuat dengan tangan menggunakan Gomay dan bahan-bahan alami.",
        "details": {
          "applications": "• Dekorasi pintu masuk rumah\n• Ruang puja dan sembahyang\n• Pintu toko dan tempat usaha\n• Kantor\n• Dekorasi festival Diwali\n• Hadiah hari raya",
          "benefits": "• Dekorasi pembawa keberuntungan tradisional\n• Cocok untuk momen festival dan perayaan\n• Kerajinan tangan bahan alami murni\n• Sangat cocok untuk bingkisan dan cenderamata\n• Pilihan dekorasi ramah lingkungan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Set Shubh Labh", "Gantungan dinding", "Dekorasi kusen pintu", "Pajangan meja", "Desain kustom"],
          "packaging": "Kemasan satuan • Kemasan hadiah • Paket set • Kemasan curah • Kemasan kustom",
          "purity": "Alami • Ramah Lingkungan • Buatan Tangan",
          "grade": "Kualitas Tradisional",
          "minOrder": "100 Set"
        }
      },
      "pg-mobilestand": {
        "name": "Gomay Mobile Stand (Dudukan HP Ramah Lingkungan)",
        "desc": "Gomay Mobile Stand adalah produk fungsional ramah lingkungan yang dibuat dengan keahlian tangan menggunakan bahan Gomay dan material alami. Memadukan kerajinan tradisional dengan fungsi praktis sehari-hari.",
        "details": {
          "applications": "• Dudukan ponsel pintar (smartphone)\n• Penggunaan di rumah\n• Meja kantor\n• Dekorasi meja kerja\n• Meja belajar\n• Hadiah korporat / pribadi",
          "benefits": "• Produk fungsional yang kokoh untuk penggunaan sehari-hari\n• Kerajinan bahan alami yang aman bagi lingkungan\n• Desain tradisional yang unik dan elegan\n• Menambah kehangatan estetika di rumah dan meja kantor\n• Opsi hadiah berkonsep eco-friendly"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Dudukan HP standar", "Desain horizontal", "Desain vertikal", "Bentuk dan ukiran kustom"],
          "packaging": "Kemasan pelindung satuan • Kotak hadiah • Kemasan curah • Kemasan ekspor kustom",
          "purity": "Alami • Ramah Lingkungan • Buatan Tangan",
          "grade": "Kualitas Kerajinan Tradisional",
          "minOrder": "100 Unit"
        }
      },
      "pg-antiradiation": {
        "name": "Gomay Anti-Radiation Chip",
        "desc": "Gomay Anti-Radiation Chip adalah aksesori berbahan dasar Gomay yang dirancang untuk ditempatkan di dekat perangkat elektronik. Diposisikan sebagai produk gaya hidup tradisional yang ramah lingkungan.",
        "details": {
          "applications": "• Ponsel pintar\n• Laptop & Komputer\n• Meja kerja elektronik\n• Dekorasi rumah dan kantor\n• Hadiah",
          "benefits": "• Berukuran ringkas dan mudah ditempatkan\n• Produk tradisional berbasis Gomay alami\n• Cocok sebagai aksesori gaya hidup sehat\n• Konsep produk ramah lingkungan dan alami\n• Sangat cocok untuk hadiah"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bulat", "Persegi", "Bentuk dekoratif", "Desain kustom"],
          "packaging": "Kantong satuan • Kotak individu • Kemasan hadiah • Kemasan curah • Kemasan ekspor kustom",
          "purity": "Alami • Ramah Lingkungan • Buatan Tangan",
          "grade": "Kualitas Tradisional",
          "minOrder": "500 Unit"
        }
      },
      "pg-dhoop": {
        "name": "Dupa Dhoop Panchgavya (Panchgavya Dhoop)",
        "desc": "Panchgavya Dhoop adalah produk dupa aromatik tradisional yang disiapkan menggunakan bahan dasar Panchgavya dan resin alami pilihan. Terinspirasi oleh tradisi sakral India dalam menggunakan wewangian alami selama puja dan kegiatan spiritual.",
        "details": {
          "applications": "• Upacara Puja\n• Meditasi & Yoga\n• Ruang doa dan peribadatan\n• Kuil dan tempat suci\n• Pewangi ruangan alami\n• Upacara spiritual\n• Ritual tradisional Weda",
          "benefits": "• Pengalaman aroma tradisional yang menenangkan dan menyucikan suasana\n• Sangat ideal untuk ruang puja dan tempat spiritual\n• Praktis dan mudah digunakan\n• Produk murni alami berakar pada tradisi luhur\n• Cocok untuk hadiah dan momen perayaan festival"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Stik Dhoop", "Kerucut Dhoop (Cones)", "Cangkir Dhoop (Cups)", "Tablet Dhoop", "Bentuk kustom"],
          "packaging": "10 pcs • 20 pcs • 50 pcs • 100 pcs • 250 g • 500 g • Kemasan curah • Kemasan ekspor kustom",
          "purity": "Alami • Ramah Lingkungan",
          "grade": "Kualitas Ritual Suci",
          "minOrder": "200 Kotak"
        }
      },
      "pg-diya": {
        "name": "Lampu Diya Panchgavya (Panchgavya Diya)",
        "desc": "Panchgavya Diya adalah pelita minyak tradisional yang dibuat dengan keahlian tangan menggunakan bahan alami berbasis Panchgavya. Sangat cocok untuk perayaan festival, puja, upacara keagamaan, dan dekorasi bernuansa sakral.",
        "details": {
          "applications": "• Festival Diwali\n• Ibadah Puja\n• Upacara keagamaan\n• Kuil dan tempat suci\n• Dekorasi rumah\n• Hadiah festival",
          "benefits": "• Cocok untuk perayaan dan ritual tradisional\n• Kerajinan tangan berbahan dasar alami murni\n• Opsi festival yang ramah lingkungan dan dapat terurai secara hayati\n• Sangat indah untuk hadiah hari raya\n• Dekorasi tradisional yang anggun dan berkesan suci"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Diya Satuan", "Set Diya", "Diya Dekoratif", "Set Hadiah Festival", "Desain kustom"],
          "packaging": "Kemasan satuan • Set 2/4/6/12 • Kotak hadiah • Kemasan curah • Kemasan festival kustom",
          "purity": "Alami • Ramah Lingkungan • Buatan Tangan",
          "grade": "Kualitas Tradisional",
          "minOrder": "500 Unit"
        }
      },
      "pg-havansamagri": {
        "name": "Panchgavya Havan Samagri",
        "desc": "Panchgavya Havan Samagri adalah racikan rempah ritual suci tradisional yang disiapkan dari bahan Panchgavya, herba terpilih, dan resin alami untuk ritual Havan, Yajna, dan berbagai upacara sakral Weda.",
        "details": {
          "applications": "• Havan\n• Yajna\n• Puja dan api suci\n• Upacara keagamaan\n• Peribadatan di kuil\n• Ritual Weda tradisional",
          "benefits": "• Racikan ritual tradisional autentik\n• Dibuat dari herba dan resin alami pilihan yang disucikan\n• Diformulasikan khusus untuk persembahan api suci\n• Menyucikan udara dan menyebarkan aroma harum menenangkan"
        },
        "pricing": "Hubungi Meja Perdagangan",
        "spec": {
          "origin": "India",
          "availableForms": ["Bubuk", "Butiran", "Campuran Herba", "Racikan Tradisional Havan", "Formulasi Kustom"],
          "packaging": "500 g • 1 kg • 5 kg • Kemasan curah 25 kg",
          "purity": "Alami • Racikan Ritual Murni",
          "grade": "Kualitas Ritual • Kualitas Ekspor",
          "minOrder": "200 Kilogram"
        }
      }
    }
  }
};
