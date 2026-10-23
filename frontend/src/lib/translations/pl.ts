import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// Słownik tłumaczeń tematów opinii (Topic Translations Mapping in Polish)
const TOPIC_TRANSLATIONS_PL: Record<string, string> = {
  "All": "Wszystkie",
  "Addiction": "Uzależnienia i nałogi",
  "ADHD": "ADHD",
  "Aggression": "Agresja i złość",
  "Agitation": "Pobudzenie i niepokój",
  "Alertness": "Czujność i skupienie",
  "Allergies": "Alergie",
  "Anger": "Gniew i złość",
  "Ankle Ache": "Ból kostki",
  "Anxiety": "Lęk i niepokój",
  "Anxity": "Zaburzenia lękowe",
  "Arguing": "Kłótnie i spory",
  "Attention": "Uwaga i koncentracja",
  "Autism": "Wsparcie w autyzmie",
  "Back pain": "Ból pleców",
  "Balance": "Równowaga i harmonia",
  "Behavioral patterns": "Wzorce zachowań",
  "Bitterness": "Gorycz i żal",
  "Bloating": "Wzdęcia",
  "Blood pressure": "Ciśnienie krwi",
  "Blood sugar": "Poziom cukru we krwi",
  "Body aches": "Bóle całego ciała",
  "Body itching": "Świąd ciała",
  "Breathing difficulty": "Duszności / Trudności w oddychaniu",
  "Calm": "Ukojenie",
  "Calmness": "Wewnętrzny spokój",
  "Cancer": "Wsparcie onkologiczne",
  "Career": "Kariera i ambicje",
  "Chest congestion": "Ucisk w klatce piersiowej",
  "Clarity": "Jasność umysłu",
  "Comfort": "Komfort i ukojenie",
  "Communication": "Komunikacja",
  "Concentration": "Koncentracja i skupienie",
  "Confidence": "Pewność siebie",
  "Confusion": "Zagubienie i dezorientacja",
  "Connection": "Więź i bliskość",
  "Constipation": "Zaparcia",
  "Courage": "Odwaga i hart ducha",
  "Cough": "Kaszel",
  "Depression": "Depresja i obniżony nastrój",
  "Determination": "Determinacja i wytrwałość",
  "Diabetes": "Cukrzyca i kontrola glikemii",
  "Digestion": "Trawienie",
  "Disc herniation": "Dyskopatia (Przepuklina krążka)",
  "Discipline": "Dyscyplina",
  "Dizziness": "Zawroty głowy",
  "Emotional balance": "Równowaga emocjonalna",
  "Emotional distress": "Cierpienie emocjonalne",
  "Emotional Eating": "Jedzenie emocjonalne",
  "Emotional healing": "Uzdrowienie emocjonalne",
  "Emotional stability": "Stabilność emocjonalna",
  "Emotional well-being": "Dobrostan emocjonalny",
  "Empathy": "Empatia i zrozumienie",
  "Energy": "Energia i witalność",
  "Energy booster": "Zastrzyk energii",
  "Energy level": "Poziom energii",
  "Eye problems": "Problemy ze wzrokiem",
  "Family bonding": "Więzi rodzinne",
  "Fatigue": "Przewlekłe zmęczenie",
  "Fear": "Strach i fobie",
  "Financial stress": "Stres finansowy",
  "Focus": "Skupienie",
  "Forgiveness": "Wybaczenie",
  "Frustration": "Frustracja",
  "Gas": "Gazy i wzdęcia",
  "Grief": "Żałoba i żal po stracie",
  "Guilt": "Poczucie winy",
  "Happiness": "Szczęście i radość",
  "Headache": "Ból głowy",
  "Healing": "Uzdrowienie i regeneracja",
  "Health": "Zdrowie",
  "Heart health": "Zdrowie serca",
  "Heavy head": "Uczucie ciężkości głowy",
  "Holistic health": "Zdrowie holistyczne",
  "Hope": "Nadzieja i optymizm",
  "Hyperactivity": "Nadpobudliwość",
  "Hypertension": "Nadciśnienie tętnicze",
  "Immunity": "Układ odpornościowy",
  "Inner peace": "Wewnętrzny spokój",
  "Inner strength": "Wewnętrzna siła",
  "Insecurity": "Brak poczucia bezpieczeństwa",
  "Insomnia": "Bezsenność i zaburzenia snu",
  "Intestinal health": "Zdrowie jelit",
  "Irritability": "Drażliwość i nerwowość",
  "Joint pain": "Bóle stawów",
  "Joy": "Radość życia",
  "Kidney health": "Zdrowie nerek",
  "Leadership": "Przywództwo",
  "Loneliness": "Samotność",
  "Love": "Miłość i akceptacja",
  "Memory": "Pamięć",
  "Menopause": "Menopauza i zmiany hormonalne",
  "Mental clarity": "Klarowność umysłu",
  "Migraine": "Migrena",
  "Mindfulness": "Uważność (Mindfulness)",
  "Mood swings": "Wahania nastroju",
  "Motivation": "Motywacja",
  "Muscle pain": "Bóle mięśni",
  "Nausea": "Nudności",
  "Neck pain": "Ból karku i szyi",
  "Nervousness": "Nerwowość i napięcie",
  "Optimism": "Optymizm",
  "Overthinking": "Gonitwa myśli (Overthinking)",
  "Pain relief": "Ulga w bólu",
  "Panic attacks": "Napady paniki",
  "Patience": "Cierpliwość",
  "Peace": "Spokój",
  "Physical health": "Zdrowie fizyczne",
  "Positivity": "Pozytywne nastawienie",
  "Pregnancy": "Wsparcie w ciąży",
  "Procrastination": "Prokrastynacja (Odkładanie na później)",
  "PTSD": "PTSD i trauma psychiczna",
  "Reconciliation": "Pojednanie i zgoda",
  "Relationships": "Relacje międzyludzkie",
  "Relaxation": "Głęboki relaks",
  "Resilience": "Odporność psychiczna",
  "Restlessness": "Niepokój ruchowy",
  "Sadness": "Smutek i przygnębienie",
  "Self-care": "Troska o siebie",
  "Self-confidence": "Pewność siebie",
  "Self-esteem": "Poczucie własnej wartości",
  "Self-love": "Miłość do samego siebie",
  "Skin allergies": "Alergie skórne",
  "Skin itching": "Świąd skóry",
  "Sleep": "Sen",
  "Sleep quality": "Jakość snu",
  "Spiritual growth": "Rozwój duchowy",
  "Stamina": "Wytrzymałość i kondycja",
  "Stress": "Stres",
  "Stress relief": "Redukcja stresu",
  "Success": "Sukces",
  "Tension": "Napięcie nerwowe",
  "Tiredness": "Zmęczenie",
  "Trauma": "Uleczenie traumy",
  "Trust": "Zaufanie",
  "Vitality": "Witalność życiowa",
  "Weight loss": "Redukcja wagi",
  "Worry": "Zamartwianie się"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "Strona główna",
    "export": "Eksport",
    "therapy": "Terapie",
    "contact": "Kontakt",
    "myBookings": "Moje rezerwacje",
    "admin": "Admin",
    "console": "Konsola",
    "language": "Język",
    "selectLanguage": "Wybierz język",
    "subTitle": "Rolnictwo & Klinika Aury",
    "searchPlaceholder": "Szukaj języka...",
    "toggleMenu": "Przełącz menu nawigacji",
    "adminTitle": "Panel Zarządzania Administratora"
  },
  "footer": {
    "desc": "Elitarny, wysokoenergetyczny ekosystem łączący korporacyjny łańcuch dostaw w rolnictwie i globalną dystrybucję przypraw z wysokiej klasy klinikami bioharmonizacji częstotliwością kwiatów i dźwiękiem kwantowym.",
    "agriTitle": "Dział Rolny",
    "wellnessTitle": "Dział Wellness",
    "corpTitle": "Biuro Korporacyjne",
    "agriLink1": "Elitarne Przyprawy & Kulinarne Skarby",
    "agriLink2": "Oczyszczona Żywica Shilajit z Himalajów",
    "agriLink3": "Czyste Organiczne Ekstrakty Aromaterapeutyczne",
    "agriLink4": "Indywidualna Certyfikacja Fitosanitarna",
    "agriStatus": "● 100% Identyfikowalność i Audyt",
    "wellnessLink1": "Terapia Kwiatowa Bacha",
    "wellnessLink2": "Terapia Rekkhanoho",
    "wellnessLink3": "Dostrojenia Polifoniczne Misami Kwarcowymi 432 Hz",
    "wellnessLink4": "Zarezerwuj Sesję Rezydencyjną",
    "corpOffice": "Biuro Handlu Globalnego:",
    "corpSanctuary": "Sanktuarium Wellness:",
    "rights": "Wszelkie prawa zastrzeżone. Zarejestrowany Podmiot Handlowy.",
    "myBookings": "Moje Rezerwacje",
    "badgeApeda": "CERTYFIKOWANY PRZEZ APEDA",
    "badgeFssai": "STANDARDY EKSPORTOWE FSSAI",
    "badgeUsda": "ZGODNOŚĆ Z NORMĄ USDA ORGANIC"
  },
  "home": {
    "heroTitle": "Miejsce spotkania globalnego handlu i holistycznego uzdrawiania",
    "heroSubtitle": "Dharaaveda harmonizuje światowej klasy rolniczy łańcuch dostaw z terapiami odnowy energetycznej o wysokiej częstotliwości.",
    "ctaExports": "Poznaj Eksport",
    "ctaTherapies": "Poznaj Terapie",
    "aboutTitle": "Łączymy obfitość ziemi z indywidualną odnową",
    "aboutSubtitle": "NASZA FILOZOFIA DWÓCH FILARÓW",
    "aboutDesc1": "Dharaaveda Global Exim z pasją dostarcza indyjskie produkty rolne najwyższej jakości na rynki międzynarodowe, jednocześnie pielęgnując holistyczne samopoczucie zakorzenione w naturze. Specjalizujemy się w etycznym pozyskiwaniu przypraw, dehydratyzowanych warzyw, proszków owocowych i warzywnych, ziół, prosa, ryżu, artykułów spożywczych i produktów o wartości dodanej, które spełniają rygorystyczne międzynarodowe standardy jakości.",
    "aboutDesc2": "Równolegle z naszymi globalnymi operacjami eksportowymi, nasz Dział Holistycznego Wellness oferuje naturalne terapie wspierające zdrowie fizyczne, emocjonalne i psychiczne. Poprzez Terapię Kwiatową Bacha, uzdrawianie dźwiękiem, medytację, uzdrawianie energią, uważność (mindfulness) i inne holistyczne praktyki wellness pomagamy przywrócić wewnętrzną równowagę i prowadzić bardziej zharmonizowane życie. Nasze zaangażowanie w jakość, zrównoważony rozwój i dobrostan tworzy trwałą wartość dla społeczności na całym świecie.",
    "showcaseTitle": "Poznaj Nasze Działy",
    "showcaseSubtitle": "Wybierz sektor, aby przejść do wyspecjalizowanej przestrzeni",

    "exportCardTitle": "Dział Eksportu",
    "exportCardSubtitle": "Globalny Handel Towarowy",
    "exportCardBadge": "GLOBALNY ŁAŃCUCH DOSTAW",
    "exportCardDesc": "Dharaaveda Global Exim to zaufany partner w globalnym zaopatrzeniu w indyjskie produkty rolne, spożywcze, prozdrowotne oraz autentyczne wyroby Panchgavya najwyższej jakości. Współpracujemy z certyfikowanymi rolnikami, producentami i spółdzielniami rolniczymi, dostarczając całe przyprawy, mieszanki przyprawowe, dehydratyzowane warzywa, egzotyczne świeże warzywa, zioła, proszki owocowo-warzywne, proso, ryż, przetworzone produkty spożywcze, pożywne przekąski, produkty o wartości dodanej oraz czyste produkty Panchgavya na rynki międzynarodowe. Każda partia jest pozyskiwana w sposób odpowiedzialny, poddawana rygorystycznej kontroli jakości w akredytowanych laboratoriach NABL w razie potrzeby i spełnia międzynarodowe przepisy dotyczące bezpieczeństwa żywności oraz normy eksportowe, gwarantując niezawodność, pełną identyfikowalność i doskonałość w globalnym łańcuchu dostaw.",

    "exportCardHighlight1": "Zarejestrowany Eksporter APEDA",
    "exportCardHighlight2": "Licencjonowany Eksporter FSSAI",
    "exportCardHighlight3": "Pełna Zgodność z IEC & GST",
    "exportCardHighlight4": "Produkty Badane w Laboratoriach NABL",
    "exportCardHighlight5": "Kompleksowa Obsługa Dokumentacji Eksportowej",
    "exportCardHighlight6": "Opakowania na Zamówienie (OEM & Private Label)",
    "exportCardHighlight7": "Logistyka Morska, Lotnicza i Multimodalna",
    "exportCardHighlight8": "Gwarancja Jakości według Światowych Standardów",
    "exportCardHighlight9": "Zrównoważone i Etyczne Zaopatrzenie",
    "exportCardHighlight10": "Opakowania Zbiorcze Przemysłowe i Detaliczne",

    "exportHighlight1": "Certyfikacja APEDA i SGS",
    "exportHighlight2": "Bezpośrednie Zaopatrzenie od Tradycyjnych Rolników",
    "exportHighlight3": "Międzynarodowe Szlaki Frachtu Morskiego i Lotniczego",
    "exportHighlight4": "Dedykowane Przemysłowe Opakowania Zbiorcze",

    "exportCardBtn": "Zobacz Usługi Eksportowe",
    "therapyCardTitle": "Dział Terapii",

    "therapyCardSubtitle": "Holistyczna Odnowa i Wellness",

    "therapyCardBadge": "HARMONIZACJA BIOPOLA",

    "therapyCardDesc":
      "Odkryj na nowo wewnętrzną równowagę, spokój emocjonalny i głębokie poczucie harmonii dzięki spersonalizowanym, indywidualnie dopasowanym podejściom holistycznym.",

    "therapyCardDesc2":
      "Nasze sesje wellness harmonijnie łączą starożytną mądrość ze współczesnymi praktykami zdrowotnymi, tworząc spokojną i bezpieczną przestrzeń do relaksu, samopoznania, klarowności emocjonalnej, uważnej refleksji i głębokiej regeneracji.",

    "therapySectionTitle": "Nasze Terapie",

    "therapyHighlight1": "Terapia Kwiatowa Bacha",

    "therapyHighlight1Desc":
      "Spersonalizowane konsultacje esencji kwiatowych opracowane z myślą o wspieraniu równowagi emocjonalnej, samoświadomości i wewnętrznego spokoju, dopasowane do unikalnych potrzeb każdego człowieka.",

    "therapyHighlight2": "Sesje Dobrostanu Emocjonalnego",

    "therapyHighlight2Desc":
      "Indywidualne, wspierające sesje oferujące bezpieczną przestrzeń do refleksji nad emocjami, głębszego zrozumienia siebie, wewnętrznego ukojenia i harmonii umysłu.",

    "therapyHighlight3": "Terapia Wellness Rekkhanho",

    "therapyHighlight3Desc":
      "Tradycyjna praktyka dobrostanu skupiająca się na głębokim relaksie, pełnej świadomości ciała oraz pielęgnowaniu równowagi i sił witalnych.",

    "therapyCardBtn": "Poznaj Usługi Wellness",
    "whyTitle": "Dlaczego Dharaaveda",
    "whySubtitle": "Bezkompromisowe standardy w globalnej logistyce i holistycznej odnowie zdrowia",
    "whyTrustTitle": "Absolutne Zaufanie",
    "whyTrustDesc": "Pełna przejrzystość, rygorystyczne normy fitosanitarne i certyfikowane protokoły poufności.",
    "whyQualityTitle": "Czysta Wedyjska Jakość",
    "whyQualityDesc": "Bezpośrednia identyfikowalność od pola do portu oraz precyzyjnie dostrojone formuły bioharmonizujące.",
    "whyExpertiseTitle": "Sprawdzone Doświadczenie",
    "whyExpertiseDesc": "Wielopokoleniowa tradycja rolnicza połączona z wiedzą międzynarodowo certyfikowanych terapeutów energetycznych.",
    "whyReachTitle": "Globalny Zasięg",
    "whyReachDesc": "Niezawodne szlaki transportowe obsługujące wiodących importerów w ponad 34 krajach.",
    "whyHolisticTitle": "Holistyczny Dobrostan",
    "whyHolisticDesc": "Głęboka regeneracja na poziomie komórkowym w dziewiczych, górskich sanktuariach przyrody.",
    "highlightsTitle": "Główne Atuty",
    "highlightsSubtitle": "Kluczowe obszary naszej działalności operacyjnej",
    "exportHighlightTitle": "Filar Działu Eksportu",
    "therapyHighlightTitle": "Filar Działu Terapii",
    "highlightsExport1": "Świeże Plony Ziemi",
    "highlightsExport1Desc": "Ręcznie selekcjonowane banany Cavendish, mango Alphonso i czysty organiczny ekstrakt z trzciny cukrowej.",
    "highlightsExport2": "Elitarne Przyprawy",
    "highlightsExport2Desc": "Kurkuma Salem, aromatyczny cały kardamon, ostra papryczka Guntur i czarny pieprz Malabar.",
    "highlightsExport3": "Wysokiej Jakości Susze",
    "highlightsExport3Desc": "Niskotemperaturowe płatki cebuli, suszony rozpyłowo proszek pomidorowy i proszek z buraka ćwikłowego.",
    "highlightsExport4": "Zintegrowana Globalna Logistyka",
    "highlightsExport4Desc": "Niestandardowe próżniowe bariery ochronne, inspekcje SGS i sprawna odprawa celna w portach docelowych.",
    "highlightsTherapy1": "Terapia Kwiatowa Bacha",
    "highlightsTherapy1Desc": "Spersonalizowane ciekłe remedia łagodzące stres poznawczy i wyciszające przeciążony układ nerwowy.",
    "highlightsTherapy2": "Rekkhanoho",
    "highlightsTherapy2Desc": "Bezinwazyjne dostrajanie czakr biopola i wibracyjna harmonizacja pełnego spektrum pola energetycznego.",
    "highlightsTherapy3": "Dobrostan Emocjonalny",
    "highlightsTherapy3Desc": "Protokoły regeneracji układu nerwowego stworzone z myślą o przezwyciężaniu chronicznego zmęczenia i wypalenia.",
    "highlightsTherapy4": "Uzdrawianie Energią",
    "highlightsTherapy4Desc": "Dostrajanie polifonicznymi misami z kryształu kwarcu 432 Hz w komorze ekranowanej elektromagnetycznie.",
    "statsTitle": "Nasza Obecność Operacyjna",
    "statsSubtitle": "Wskaźniki naszego globalnego zasięgu i sukcesów klinicznych",
    "statCountries": "Obsługiwanych Krajów",
    "statProducts": "Kategorii Produktów",
    "statSessions": "Przeprowadzonych Sesji Terapii",
    "statSatisfaction": "Wskaźnik Zadowolenia",
    "testimonialsTitle": "Głosy Rezonansu",
    "testimonialsSubtitle": "Opinie naszych globalnych partnerów handlowych i gości sanktuarium wellness",
    "ctaTitle": "Rozpocznij Swoją Podróż",
    "ctaSubtitle": "Skontaktuj się z naszymi wyspecjalizowanymi działami",
    "ctaExportBoxTitle": "Szukasz Rozwiązań Eksportowych?",
    "ctaExportBoxDesc": "Skontaktuj się z naszym biurem Arbitrażu Towarowego w sprawie kontraktów pełnokontenerowych, pakowania OEM lub logistyki.",
    "ctaExportBoxBtn": "Porozmawiaj z Działem Eksportu",
    "ctaTherapyBoxTitle": "Szukasz Holistycznego Ukojenia?",
    "ctaTherapyBoxDesc": "Zarezerwuj poufną konsultację lub pobyt w naszym sanktuarium w Wayanad w celu harmonizacji biopola.",
    "ctaTherapyBoxBtn": "Zarezerwuj Sesję w Sanktuarium"
  },
  "export": {
    "division": "Dział Handlu Międzynarodowego",
    "heroTitle": "DOSKONAŁOŚĆ GLOBALNEGO ŁAŃCUCHA DOSTAW",
    "heroDesc": "Dharaaveda Global Exim specjalizuje się w eksporcie najwyższej jakości produktów rolnych, przetworzonej żywności i naturalnych produktów prozdrowotnych do odbiorców na całym świecie. Nasza zintegrowana sieć zaopatrzenia, kontrola jakości i logistyka gwarantują niezawodne dostawy, pełną identyfikowalność oraz zgodność z międzynarodowymi przepisami handlowymi i normami bezpieczeństwa żywności.",
    "apedaAuth": "Etyczne Zaopatrzenie",
    "sgsPurity": "Globalna Logistyka",
    "cargoTransit": "GLOBALNY TRANZYT TOWAROWY",
    "cargoDesc": "Szlaki Frachtu Morskiego i Lotniczego",
    "secure": "BEZPIECZEŃSTWO",
    "catalogue": "DYNAMICZNY KATALOG",
    "selectGoods": "Wybierz Towary Rolne",
    "searchPlaceholder": "Szukaj kategorii lub produktu...",
    "noMatch": "Brak kategorii lub produktów odpowiadających podanym parametrom.",
    "adjustSearch": "Spróbuj zmienić słowa kluczowe wyszukiwania.",
    "freightNetworks": "Globalne Sieci Spedycyjne",
    "operationsTitle": "Operacje Handlowe Oparte na Uczciwości",
    "sgsTitle": "Pełna Weryfikacja SGS",
    "sgsDesc": "Każda partia towaru przechodzi chromatografię gazową i testy czystości analitycznej. Zgodność fitosanitarna gwarantuje bezproblemową odprawę w portach docelowych.",
    "isoTitle": "Międzynarodowe Standardy ISO",
    "isoDesc": "Działamy zgodnie z rygorystycznymi międzynarodowymi wytycznymi sanitarnymi. Opakowania próżniowe chronią przed promieniowaniem UV, zachowując pełną świeżość podczas tranzytu.",
    "originTitle": "Bezpośrednie Pochodzenie z Wayanad",
    "originDesc": "Nasze plantacje przypraw omijają pośredników, zapewniając uczciwe i godne wynagrodzenie bezpośrednio lokalnym rolnikom.",
    "fastTrack": "SZYBKA ŚCIEŻKA WYCENY",
    "speakArbitrage": "Porozmawiaj z Naszym Biurem Arbitrażu Towarowego",
    "arbitrageDesc": "Potrzebujesz niestandardowej wilgotności, dużego tonażu lub kontraktów na dostawy pełnokontenerowe? Skontaktuj się z nami bezpośrednio, aby uzyskać priorytetową obsługę handlową.",
    "cargoTimelines": "Szacowany Harmonogram Frachtu",
    "sgsClearance": "Czas analizy laboratoryjnej SGS:",
    "sgsDays": "4-5 Dni Roboczych",
    "packagingPrep": "Przygotowanie opakowań niestandardowych:",
    "packagingDays": "5-7 Dni Roboczych",
    "portOfLoad": "Port załadunku FOB:",
    "portName": "Nhava Sheva, Bombaj",
    "secureTransit": "BEZPIECZNY TRANZYT",
    "readyStatus": "100% GOTOWOŚCI",
    "qualityHighlights": "Wyróżniki Jakości Eksportowej",
    "keyBenefits": "Kluczowe Korzyści",
    "shippingPacking": "Globalna Wysyłka i Pakowanie",
    "packageLabel": "Opakowanie:",
    "capabilityLabel": "Zdolność Dostawcza:",
    "showcaseCategories": {
      "spices": {
        "badge": "Dział Przypraw i Dodatków Kulinarnych",
        "title": "Elitarne Przyprawy i Autentyczne Mieszanki",
        "description": "Surowce aromatyczne spełniające normy wedyjskie, pikantne papryczki chili i złożone proszki kulinarne mielone z zachowaniem bezwzględnego bezpieczeństwa mikrobiologicznego. Pozyskiwanie bezpośrednio od rolników gwarantuje wysoką zawartość olejków eterycznych i bogaty profil smakowy.",
        "highlights": [
          "Wyselekcjonowana kurkuma Curcumin Gold (>5%)",
          "Czarny pieprz Tellicherry badany na zawartość piperyny",
          "Chili Guntur wolne od barwników Sudan",
          "Higieniczne mielenie kriogeniczne w niskich temperaturach"
        ],
        "benefits": [
          "Wysoka retencja lotnych olejków eterycznych",
          "Stabilność aromatu i nieskazitelny smak",
          "100% czystości przetwórczej bez dodatków chemicznych",
          "Pełna zgodność z międzynarodowymi normami wolności od aflatoksyn"
        ],
        "packaging": "Wielowarstwowe worki Kraft 25 kg z wkładką polietylenową, dostępne również opcje próżniowe.",
        "capability": "Dostawy drobnicowe LCL lub do 20 ton metrycznych na pełny kontener FCL.",
        "shippingInfo": "FOB Nhava Sheva (Bombaj) lub Port Mundra. Priorytetowe korytarze frachtu lotniczego.",
        "features": [
          {
            "title": "Curcumin Gold",
            "desc": "Złocisty proszek z kurkumy o zawartości aktywnej kurkuminy powyżej 5%, idealny do zastosowań kulinarnych i nutraceutycznych."
          },
          {
            "title": "Pieprz Malabar",
            "desc": "Bardzo duże ziarna czarnego pieprzu, cenione za intensywną ostrość piperyny i naturalny drzewny aromat."
          },
          {
            "title": "Kriogenicznie Mielone Chili",
            "desc": "Chili Guntur Sannam mielone kriogenicznie, co zapobiega utracie olejków eterycznych pod wpływem ciepła."
          },
          {
            "title": "Cytrusowa Kolendra",
            "desc": "Najwyższej jakości nasiona kolendry Malwa drobno zmielone, zachowujące ciepłe, cytrusowe nuty zapachowe."
          }
        ]
      },
      "veg_powders": {
        "badge": "Dział Proszków Warzywnych",
        "title": "Czyste Odwodnione Proszki Warzywne",
        "description": "Doskonałość Natury Precyzyjnie Zachowana\n\nDharaaveda Global Exim dostarcza szeroką gamę najwyższej jakości suszonych proszków warzywnych, wytwarzanych ze starannie wyselekcjonowanych świeżych warzyw przy użyciu zaawansowanej technologii dehydratacji. Nasze produkty zachowują naturalny kolor, aromat, smak i wartości odżywcze, co czyni je idealnymi do przetwórstwa spożywczego i zastosowań przemysłowych.\n\nPrzetwarzane w rygorystycznych warunkach higienicznych i zgodnie z międzynarodowymi normami jakości, nasze proszki cieszą się zaufaniem producentów żywności, firm nutraceutycznych, producentów przypraw i importerów na całym świecie. Zapewniamy stałą jakość, pewność dostaw i spersonalizowane rozwiązania opakowaniowe.",
        "highlights": [
          "100% Naturalne & Jakość Premium",
          "Higienicznie Przetwarzane",
          "Bez Sztucznych Barwników i Konserwantów",
          "Stabilna Jakość na Rynki Eksportowe",
          "Opcje Opakowań Hurtowych i Detalicznych",
          "Dostępne Niestandardowe Specyfikacje na Zamówienie"
        ],
        "benefits": [
          "Błyskawiczna rekonstytucja w kontakcie z wodą",
          "Intensywny koncentrat naturalnego smaku",
          "Zachowanie witamin i naturalnego błonnika",
          "Perfekcyjna trwałość naturalnego koloru"
        ],
        "packaging": "Bębny fibrowe z podwójnym workiem polietylenowym (20 kg / 25 kg).",
        "capability": "12-15 ton metrycznych na FCL. Dedykowane receptury mieszanek warzywnych.",
        "shippingInfo": "Transport morski w kontenerach chłodniczych z kontrolowaną temperaturą do portów na całym świecie.",
        "features": [
          {
            "title": "Rozpyłowo Suszony Pomidor",
            "desc": "Rozpuszczalny proszek pomidorowy bogaty w likopen, zapewniający natychmiastowy, głęboki smak umami."
          },
          {
            "title": "Burak z Betalainą",
            "desc": "Drobno zmielony proszek z buraka o intensywnej rubinowej barwie, bogaty w naturalne azotany."
          },
          {
            "title": "Szpinak Chlorofilowy",
            "desc": "Rozpuszczalny w wodzie proszek ze szpinaku o żywej zieleni, zachowujący naturalne żelazo i chlorofil."
          },
          {
            "title": "Czosnek z Allicyną",
            "desc": "Wyrazisty, aromatyczny proszek czosnkowy ze starannie dobranych ząbków, gwarantujący natychmiastowe rozpuszczanie i głęboki aromat."
          }
        ]
      },
      "fruit_powders": {
        "badge": "Dział Proszków Owocowych",
        "title": "Proszki Owocowe i Rozpuszczalne Koncentraty",
        "description": "Najwyższej Jakości Proszki Owocowe dla Przemysłu Spożywczego\n\nDharaaveda Global Exim oferuje serię odwodnionych proszków owocowych klasy premium, wytwarzanych z doskonałych owoców przy użyciu nowoczesnych technologii suszenia. Zachowują one naturalny smak, aromat, barwę oraz bogactwo składników odżywczych świeżych owoców, stanowiąc niezastąpiony składnik deserów, napojów, nutraceutyków i wyrobów cukierniczych.\n\nProdukowane w sterylnych warunkach zgodnie z międzynarodowymi normami, nasze proszki owocowe są wybierane przez przetwórców żywności, producentów napojów, producentów suplementów diety i importerów na całym świecie.",
        "highlights": [
          "100% Naturalne & Jakość Premium",
          "Higienicznie Przetwarzane",
          "Bez Sztucznych Barwników, Aromatów i Konserwantów",
          "Bogaty Naturalny Smak i Aromat",
          "Produkty Jakości Eksportowej",
          "Opcje Opakowań Zbiorczych i Detalicznych",
          "Specyfikacje na Indywidualne Zamówienie"
        ],
        "benefits": [
          "Czysty aromat owocowy i orzeźwiająca kwasowość",
          "Wysoka zawartość witaminy C i związków bioaktywnych",
          "Doskonała rozpuszczalność w nabiale i wyrobach piekarniczych",
          "Zgodność z koncepcją czystej etykiety (Clean Label)"
        ],
        "packaging": "Zgrzewane próżniowo worki z folii aluminiowej w solidnych kartonach zbiorczych.",
        "capability": "8-10 ton metrycznych na FCL. Wsparcie w zakresie marek własnych (OEM).",
        "shippingInfo": "Ekspresowy fracht lotniczy lub transport kontenerowy z monitorowaniem temperatury.",
        "features": [
          {
            "title": "Banan Cavendish",
            "desc": "Proszek z zielonych i dojrzałych bananów bogaty w skrobię oporną, idealny do mieszanek bezglutenowych."
          },
          {
            "title": "Mango Kesar",
            "desc": "Złocisty ekstrakt owocowy oddający pełnię aromatu ręcznie zbieranego indyjskiego mango."
          },
          {
            "title": "Amla z Witaminą C",
            "desc": "Proszek z organicznych owoców amli o wyjątkowo wysokiej naturalnej zawartości witaminy C."
          },
          {
            "title": "Przeciwutleniający Granat",
            "desc": "Rozpyłowo suszony proszek z soku z granatu, bogaty w polifenole o pięknej różowej barwie."
          }
        ]
      },
      "moringa": {
        "badge": "Dział Superfood Moringa",
        "title": "Organiczne Produkty z Moringi Premium",
        "description": "Organicznie uprawiane liście moringi (Moringa oleifera), proszki, herbatki i ekstrakty pozyskiwane z wysokowydajnych, indyjskich plantacji wolnych od pestycydów. Przetwarzane zgodnie z procedurą suszenia w cieniu (shadow-drying), chroniącą wrażliwe aminokwasy egzogenne.",
        "highlights": [
          "Uprawy certyfikowane USDA Organic i APEDA",
          "Ściśle kontrolowane suszenie liści w cieniu",
          "Standaryzacja na zawartość fitochemikaliów i flawonoidów",
          "99,9% czystości liści, bez piasku i domieszek"
        ],
        "benefits": [
          "Kompletne białko roślinne zawierające 9 niezbędnych aminokwasów",
          "Wyjątkowa zawartość żelaza, wapnia i witamin",
          "Wysoka stabilność przechowalnicza w hermetycznym opakowaniu",
          "Doskonałe do suplementów diety i preparatów kosmetycznych"
        ],
        "packaging": "Hermetyczne worki barierowe z wkładkami pochłaniającymi wilgoć w kartonach wzmocnionych.",
        "capability": "5-8 ton metrycznych na partię. Frakcje cięcia liści na zamówienie i pakiety hurtowe.",
        "shippingInfo": "Hermetyczne suche kontenery, priorytetowa wysyłka lotnicza do dystrybutorów wellness na świecie.",
        "features": [
          {
            "title": "Organiczny Proszek z Liści",
            "desc": "Drobno zmielony proszek z liści moringi o głębokiej szmaragdowej barwie i świeżym ziołowym aromacie."
          },
          {
            "title": "Czyste Suszone Liście",
            "desc": "Suszone w cieniu całe liście sortowane maszynowo w celu usunięcia gałązek, łodyżek i kurzu."
          },
          {
            "title": "Ziołowa Herbata z Moringi",
            "desc": "Liście o jednolitej frakcji cięcia zoptymalizowane do torebek herbaty, dające odświeżający napar prozdrowotny."
          },
          {
            "title": "Ekstrakt Standaryzowany",
            "desc": "Skoncentrowany ekstrakt z liści moringi standaryzowany na sumę bioflawonoidów do formulacji laboratoryjnych."
          }
        ]
      },
      "seeds": {
        "badge": "Dział Nasion Oleistych i Spożywczych",
        "title": "Selekcjonowane Nasiona Spożywcze i Oleiste",
        "description": "Dharaaveda Global Exim dostarcza nasiona jakości eksportowej pochodzące bezpośrednio ze sprawdzonych gospodarstw rolnych w Indiach. Każda partia jest dokładnie czyszczona, sortowana i pakowana zgodnie z rygorystycznymi normami sanitarnymi, gwarantując najwyższą czystość, świeżość oraz pełną zgodność ze standardami APEDA i międzynarodowymi normami eksportowymi.",
        "highlights": [
          "Jakość Eksportowa",
          "Wysoka Czystość",
          "Higienicznie Przetwarzane",
          "Pełna Zgodność z APEDA",
          "Dostępność Dostaw Masowych"
        ],
        "benefits": [
          "Wysoki stopień ekstrakcji naturalnych olejów",
          "Nadzwyczajna czystość ziarna bez zanieczyszczeń mineralnych",
          "Jednolita kalibracja wielkości nasion i profil kolorystyczny",
          "Barierowe opakowania zabezpieczające przed wilgocią z powietrza"
        ],
        "packaging": "Worki polipropylenowe tkane lub worki papierowe wielowarstwowe (25 kg / 50 kg).",
        "capability": "18-22 ton metrycznych na kontener FCL. Niestandardowe parametry wilgotności na życzenie.",
        "shippingInfo": "Bezpośrednie statki drobnicowe i kontenerowe do piekarni przemysłowych i dystrybutorów.",
        "features": [
          {
            "title": "Siemię Lniane (Flax Seeds)",
            "desc": "Siemię lniane (Linum usitatissimum) to wysokiej jakości nasiona oleiste cenione za kwasy Omega-3 (ALA), błonnik, białko i minerały."
          },
          {
            "title": "Nasiona Sezamu (Sesame Seeds)",
            "desc": "Nasiona sezamu (Sesamum indicum) słyną z wysokiej zawartości oleju, zdrowych tłuszczów, wapnia i żelaza."
          },
          {
            "title": "Nasiona Chia (Chia Seeds)",
            "desc": "Nasiona chia (Salvia hispanica) to ceniony superfood obfitujący w kwasy tłuszczowe Omega-3, błonnik i białko roślinne."
          },
          {
            "title": "Pestki Dyni (Pumpkin Seeds)",
            "desc": "Pestki dyni (Pepitas) to pożywne nasiona bogate w białko, zdrowe tłuszcze, magnez, cynk, żelazo i antyoksydanty."
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "Dział Odwodnionych Warzyw",
        "title": "Katalog Odwodnionych Warzyw Premium",
        "description": "Suszone warzywa najwyższej jakości pozyskiwane od sprawdzonych indyjskich dostawców, starannie przetwarzane w celu zachowania naturalnego smaku, koloru i aromatu. Dedykowane dla przemysłu przetwórstwa spożywczego, sektora HoReCa, hurtowników i międzynarodowych importerów.",
        "highlights": [
          "100% Autentyczne indyjskie surowce najwyższej klasy",
          "Zachowanie naturalnego smaku, barwy i aromatu",
          "Płatki, grys, proszek, plasterki i kostka",
          "Jakość spożywcza eksportowa dopasowana do specyfikacji kupującego"
        ],
        "benefits": [
          "Długi okres przydatności i wygoda magazynowania",
          "Idealne do przetwórstwa spożywczego i HoReCa",
          "Ochrona przed wilgocią dzięki wkładkom barierowym",
          "Opakowania Private Label oraz dostawy luzem w workach przemysłowych"
        ],
        "packaging": "Worki foliowe/papierowe spożywcze 5 kg, 10 kg, 20 kg, 25 kg i 50 kg, skrzynki HDPE i kartony faliste.",
        "capability": "10-12 ton metrycznych na FCL. Cięcia niestandardowe i pakowanie marki własnej.",
        "shippingInfo": "Standardowe kontenery suche lub reefery do przemysłowych wytwórni żywności.",
        "features": [
          {
            "title": "Suszona Cebula i Czosnek",
            "desc": "Dostępne w płatkach, siekane, grys i proszek do przetwórstwa, zup i mieszanek przyprawowych."
          },
          {
            "title": "Suszony Imbir i Pomidor",
            "desc": "Czyste plastry i proszki do herbat, mieszanek korzennych, sosów, pieczywa i dań gotowych."
          },
          {
            "title": "Suszona Marchew i Burak",
            "desc": "Bogate w naturalne barwniki i składniki odżywcze do dań dla niemowląt, zup, smoothie i soków."
          },
          {
            "title": "Suszony Szpinak i Kapusta",
            "desc": "Trwałe warzywa liściaste i krajanka kapuściana do dań instant, makaronów, farszów i cateringu."
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "Dział Owoców Suszonych",
        "title": "Naturalnie Suszone Owoce Bez Dodatków",
        "description": "Najwyższej klasy plastry i paski suszonych owoców przygotowane ze starannie wyselekcjonowanych, ręcznie zbieranych upraw. Zachowują naturalną fruktozę, doskonałą mięsistą strukturę i cenne witaminy bez użycia chemicznych konserwantów.",
        "highlights": [
          "Bez dodatku cukru i sztucznych słodzików",
          "Bez siarczynów i syntetycznych barwników",
          "Różnorodne formy cięcia i regulowana wilgotność",
          "Pochodzenie z certyfikowanych upraw wolnych od pestycydów"
        ],
        "benefits": [
          "Głęboka naturalna słodycz i doskonała konsystencja",
          "Wyjątkowa stabilność przechowywania w suchych warunkach",
          "Doskonałe jako zdrowa przekąska i komponent wyrobów cukierniczych",
          "Niski poziom pozostałości i czysty profil produkcyjny (Clean Label)"
        ],
        "packaging": "Barierowe worki laminowane BOPP z pochłaniaczami tlenu w kartonach zbiorczych.",
        "capability": "6-8 ton metrycznych na FCL. Frakcje wielkości cięcia dopasowane do wymagań.",
        "shippingInfo": "Klimatyzowane kontenery suche o niskiej wilgotności oraz transport lotniczy.",
        "features": [
          {
            "title": "Plastry Moreli",
            "desc": "Miękkie, naturalnie słodkie suszone morele o intensywnym owocowym aromacie i pięknej barwie."
          },
          {
            "title": "Kawałki Fig",
            "desc": "Naturalnie suszone kawałki fig o wysokiej zawartości błonnika i głębokim karmelowym posmaku."
          },
          {
            "title": "Paski Mango",
            "desc": "Długie suszone paski mango zachowujące tropikalny bukiet i soczysty złoty odcień."
          },
          {
            "title": "Chipsy z Papai",
            "desc": "Kawałki suszonej papai cenione za wyjątkową chrupkość i bogactwo mikroelementów."
          }
        ]
      }
    }
  },
  "myBookings": {
    "badge": "Święty Rejestr",
    "title": "Moje Rezerwacje",
    "description":
      "Śledź zaplanowane sesje terapii wysokoenergetycznych oraz pobieraj lub udostępniaj potwierdzenia sesji rezydencyjnych.",
    "paid": "Opłacone",
    "viewSlip": "Zobacz Potwierdzenie",
    "noResidencies": "Brak Zaplanowanych Pobytów",
    "noSessions":
      "Nie masz jeszcze zaplanowanych sesji terapii. Zharmonizuj swoje biopole i częstotliwości życiowe już dziś.",
    "scheduleSession": "Zaplanuj Sesję",
    "downloadReceipt": "Pobierz Potwierdzenie PDF",
    "shareReceipt": "Udostępnij Potwierdzenie",
    "bookingReference": "Numer Referencyjny Rezerwacji",
    "status": "Status: Konto Zweryfikowane i Opłacone",
    "bookingId": "ID Rezerwacji",
    "therapyType": "Rodzaj Terapii",
    "date": "Data",
    "arrivalTime": "Godzina Przybycia",
    "duration": "Czas Trwania",
    "customerEmail": "Adres E-mail Klienta",
    "transactionId": "ID Transakcji",
    "amountPaid": "Kwota Opłacona",
    "generating": "Generowanie dokumentu...",
    "downloadPdf": "Pobierz Potwierdzenie (PDF)",
    "close": "Zamknij",
    "receiptDownloaded": "Potwierdzenie zostało pomyślnie pobrane.",
    "receiptDownloadFailed": "Nie udało się wygenerować pliku PDF z potwierdzeniem.",
    "receiptShared": "Potwierdzenie zostało pomyślnie udostępnione.",
    "receiptShareFailed": "Nie udało się udostępnić potwierdzenia.",
    "receiptGenerateFailed": "Nie udało się wygenerować potwierdzenia.",
    "receiptShareFailedFallback": "Nie udało się udostępnić potwierdzenia.",
    "bachFlowerTherapy": "TERAPIA KWIATOWA BACHA"
  },
  "booking": {
    "clinic": "KLINIKA WELLNESS DHARAAVEDA",
    "sanctuary": "Sanktuarium Wibracji Biopola",
    "desc": "Odkryj spersonalizowane sesje odnowy biologicznej zaprojektowane, aby wspierać Twój głęboki relaks, równowagę emocjonalną i holistyczne zdrowie. Zapoznaj się z naszymi terapiami i prześlij rezerwację, aby połączyć się z naszymi terapeutami.",

    "confidential": "Twoja Prywatność",
    "confidentialDesc": "Dane Twojej rezerwacji są traktowane z zachowaniem pełnej poufności.",
    "private": "Sesje Indywidualne",
    "privateDesc": "Zapoznaj się z dostępnymi terapiami i wybierz sesję najlepiej odpowiadającą Twoim preferencjom.",
    "aligning": "Ładowanie...",
    "scheduler": "Rezerwacja Sesji Wellness",
    "title": "Zaplanuj Swoją Terapię",
    "formDesc": "Wybierz rodzaj terapii, datę i godzinę, a następnie podaj dane kontaktowe, aby przesłać rezerwację.",
    "successTitle": "Zgłoszenie Rezerwacji Przyjęte",
    "successDesc": "Dziękujemy, {name}. Twoje zgłoszenie rezerwacji na usługę: {service} zostało pomyślnie przyjęte.",
    "slipTitle": "Podsumowanie Rezerwacji Sesji",
    "date": "Data Sesji",
    "hour": "Czas Trwania Sesji",
    "note": "Nasz zespół skontaktuje się z Tobą telefonicznie lub mailowo, jeśli będą potrzebne dodatkowe informacje.",
    "anotherBtn": "Zaplanuj Kolejną Sesję",
    "labelName": "Imię i Nazwisko *",
    "labelEmail": "Kontaktowy Adres E-mail *",
    "labelPhone": "Bezpośredni Numer Telefonu *",
    "labelService": "Wybrana Usługa Harmonizująca *",
    "labelDate": "Data Sesji Konsultacyjnej *",
    "labelTime": "Preferowana Godzina Przybycia *",
    "labelNotes": "Objawy Energetyczne, Źródła Stresu lub Szczególne Preferencje",
    "placeholderName": "Wprowadź swoje imię i nazwisko",
    "placeholderEmail": "Wprowadź swój adres e-mail",
    "placeholderPhone": "Wprowadź numer telefonu",
    "placeholderNotes": "Opisz istotne objawy, preferencje lub szczególne życzenia (opcjonalnie)",
    "errorFields": "Proszę wypełnić wszystkie wymagane pola oznaczone gwiazdką (*).",
    "submitting": "Przesyłanie zgłoszenia rezerwacji...",
    "submit": "Przejdź do Rezerwacji",
    "loadingModalities": "Ładowanie listy dostępnych terapii...",
    "pickSlot": "Wybierz przedział czasowy...",
    "slot1": "08:00 - Sesja Poranna",
    "slot2": "11:00 - Sesja Przedpołudniowa",
    "slot3": "14:30 - Sesja Popołudniowa",
    "slot4": "17:30 - Sesja Wieczorna / Zmierzch",

    "stepTherapy": "Terapia",
    "stepDate": "Data",
    "stepTime": "Godzina",
    "stepDetails": "Dane",
    "stepPayment": "Płatność",

    "selectTherapy": "Wybierz Terapię w Sanktuarium",
    "emotionalEnergy": "Harmonizacja Emocji i Energii",
    "connectTherapist": "Aby zapoznać się z aktualną ofertą i dopasowanymi sesjami wellness, zachęcamy do bezpośredniego kontaktu z naszym terapeutą.",
    "session": "Sesja",
    "choose": "Wybierz",

    "selectDate": "Wybierz Datę Sesji",
    "back": "Wstecz",
    "selectTimeSlot": "Wybierz Dostępny Przedział Czasowy",
    "selectedDate": "Wybrana Data",
    "change": "Zmień",
    "loadingSlots": "Sprawdzanie dostępności terminów...",
    "booked": "Zarezerwowane",
    "selected": "Wybrane",
    "available": "Dostępne",

    "enterDetails": "Wprowadź Dane Kontaktowe",
    "fullName": "Twoje Imię i Nazwisko *",
    "emailAddress": "Adres E-mail *",
    "mobileNumber": "Bezpośredni Numer Telefonu *",
    "namePlaceholder": "np. Jan Kowalski",
    "otpPlaceholder": "Wprowadź 6-cyfrowy kod OTP",
    "sendOtp": "Wyślij OTP",
    "sendingOtp": "Wysyłanie OTP...",
    "verifyOtp": "Zweryfikuj OTP",
    "verifyingOtp": "Weryfikacja...",
    "resendOtp": "Wyślij OTP Ponownie",
    "emailVerified": "Adres e-mail został pomyślnie zweryfikowany",
    "notesLabel": "Objawy, Uwagi lub Specjalne Życzenia (Opcjonalnie)",
    "notesPlaceholder": "Wskaż swoje indywidualne preferencje lub pytania...",
    "continueSummary": "Przejdź do Podsumowania",

    "healingSubtitle":
      "Wzniosła przestrzeń uzdrawiania, w której naturalne terapie przywracają wewnętrzną równowagę.",

    "sunriseDewIntake": "Poranna Sesja Kropli Rosy (Sunrise Dew)",
    "solarZenithSync": "Synchronizacja w Zenicie Słońca (Solar Zenith)",
    "afternoonStarlight": "Popołudniowy Blask Gwiazd (Afternoon Starlight)",
    "wayanadSunsetCalm": "Spokój Zachodu Słońca w Wayanad",
    "dateNoLongerAvailable":
      "Ta data nie jest już dostępna. Proszę wybrać dzień dzisiejszy lub datę w przyszłości."
  },
  "contact": {
    "accessLines": "BEZPOŚREDNIE LINIE KONTAKTOWE",
    "council": "Skontaktuj się z Zarządem DharaAveda",
    "desc": "Zarówno przy organizacji frachtu morskiego dla hurtowych dostaw przypraw, jak i przy planowaniu holistycznych terapii klinicznych, nasi specjaliści zapewniają obsługę korporacyjną najwyższej klasy.",
    "exportDesk": "BIURO LOGISTYKI EKSPORTOWEJ",
    "cargoAffairs": "Sprawy Towarowe i Fracht Morski",
    "sanctuaryAdmissions": "RECEPCJA WILLI SANKTUARIUM",
    "healingReserves": "Rezerwacje Terapii Holistycznych",
    "responseRate": "Średni czas odpowiedzi brokera kontraktów towarowych wynosi do 24 godzin roboczych.",
    "transmissionSealed": "Wiadomość Została Wysłana",
    "transmissionDesc": "Twoja wiadomość, {name}, została pomyślnie przekazana. Doradca zarządu z odpowiedniego działu skontaktuje się z Tobą wkrótce.",
    "sendAnother": "Wyślij Kolejną Wiadomość",
    "labelName": "Twoje Imię i Nazwisko *",
    "labelEmail": "Adres E-mail *",
    "labelPhone": "Bezpośredni Numer Telefonu",
    "labelMessage": "Twoje Zapytanie / Potrzeby *",
    "placeholderName": "np. Jan Kowalski",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+91 9175462485",
    "placeholderMessage": "Opisz swoje zapotrzebowanie na hurtowe dostawy przypraw, zainteresowanie terapiami klinicznymi lub pytania dotyczące terminów...",
    "submit": "Wyślij Zapytanie",
    "transmitting": "Wysyłanie Wiadomości...",
    "errorFields": "Proszę wypełnić wszystkie wymagane pola.",
    "addressLine1": "B 501 Springwood, Near HP Petrol Pump, Mharunji, Pune – 411057, Maharashtra, India",
    "addressLine2": "B 501 Springwood, Near HP Petrol Pump, Mharunji, Pune – 411057, Maharashtra, India",
    "otpSend": "Wyślij OTP",
    "otpSending": "Wysyłanie",
    "otpVerified": "Zweryfikowano",
    "otpHeading": "Zweryfikuj swój adres e-mail",
    "otpSentMessage": "6-cyfrowy kod weryfikacyjny został wysłany na adres",
    "otpPlaceholder": "Wprowadź 6-cyfrowy kod OTP",
    "otpVerify": "Zweryfikuj OTP",
    "otpVerifying": "Weryfikacja",
    "otpResend": "Wyślij OTP Ponownie",
    "otpRequired": "Prosimy o zweryfikowanie adresu e-mail kodem OTP przed przesłaniem zapytania.",
    "phonePlaceholder": "Wprowadź numer telefonu"
  },
  "testimonialTopics": {
    "backToWellness": "Powrót do Wellness",
    "sectionLabel": "Historie Pacjentów",
    "pageTitle": "Poznaj Doświadczenia Pacjentów",
    "pageDescription":
      "Wybierz temat, aby zobaczyć opinie i doświadczenia pacjentów powiązane z danym obszarem.",
    "scrollHint": "← Przesuń lub przewiń, aby przeglądać wszystkie tematy →",

    "topics": Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_PL[topic] || topic])
    ),
  },
  "testimonials": {
    "back": "Wstecz",
    "sectionLabel": "Opinie",
    "pageTitle": "Opinie Pacjentów",
    "pageDescription":
      "Poznaj bezpośrednie relacje osób, które doświadczyły korzyści płynących z naszych terapii prozdrowotnych.",
    "storiesLabel": "Historie Pacjentów",
    "storiesTitle": "Prawdziwe Doświadczenia Pacjentów",
    "filterLabel": "Filtruj Według Tematu",
    "loading": "Ładowanie opinii...",
    "empty": "Brak dostępnych opinii w tej chwili.",
    "emptyTopic": "Nie znaleziono historii pacjentów dla wybranego tematu."
  },
  "product": {
    "extendedCatalogue": "ROZSZERZONY KATALOG",
    "premiumItems": "Kluczowe Towary",
    "viewProducts": "Zobacz Produkty",
    "titleCatalogue": "Katalog Produktów",
    "modalCloseTitle": "Zamknij Katalog",
    "aboutProduct": "O Produkcie",
    "applications": "Zastosowania & Przeznaczenie",
    "keyFeatures": "Główne Cechy",
    "shelfLifeStorage": "Okres Przydatności & Przechowywanie",
    "storage": "Przechowywanie",
    "availableCurcuminGrades": "Dostępne Poziomy Kurkuminy",
    "qualityTesting": "Jakość & Testy Laboratoryjne",
    "benefitsHighCurcumin": "Zalety Kurkumy o Wysokiej Zawartości Kurkuminy",
    "gradeApplications": "Klasy Jakości & Zastosowania",
    "benefits": "Kluczowe Korzyści",
    "metadataOrigin": "POCHODZENIE",
    "metadataPurity": "CZYSTOŚĆ",
    "metadataGrade": "KLASA JAKOŚCI",
    "metadataPackaging": "OPAKOWANIE",
    "availableCargo": "Dostępność Partii Towarowych",
    "minOrder": "Minimalne Zamówienie",
    "pricingModel": "Model Wyceny",
    "sendInquiry": "Wyślij Zapytanie Ofertowe",
    "close": "Zamknij",
    "apedaCompliant": "Standard Eksportowy Zgodny z APEDA",
    "inquiryBadge": "MIĘDZYNARODOWE ZAPYTANIE HANDLOWE",
    "inquiryRequestQuote": "Poproś o Wycenę",
    "inquiryDirectAccess": "Bezpośredni kontakt z naszym Działem Eksportu Rolnego w sprawie",
    "inquirySuccessTitle": "Zapytanie Ofertowe Zarejestrowane",
    "inquirySuccessDesc": "Twoje zgłoszenie zostało utworzone. Nasz specjalista ds. frachtu przeanalizuje podaną specyfikację w ciągu standardowych 24 godzin roboczych.",
    "inquiryCloseWindow": "Zamknij Okno",
    "inquiryLabelName": "Imię i Nazwisko *",
    "inquiryLabelEmail": "Firmowy Adres E-mail *",
    "inquiryLabelCompany": "Firma / Organizacja",
    "inquiryLabelQuantity": "Wielkość Zamówienia (np. w tonach) *",
    "inquiryPlaceholderName": "np. Elena Rostova",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "np. Hanseatic Spices GmbH",
    "inquiryPlaceholderQuantity": "np. 5 Ton Metrycznych",
    "inquiryMessageLabel": "Docelowy Port Morski / Wymagania Dotyczące Pakowania",
    "inquiryPlaceholderMessage": "Wskaż preferencje dotyczące opakowań próżniowych, port docelowy (np. Rotterdam, Hamburg, Gdańsk) oraz certyfikaty fitosanitarne...",
    "inquiryLoggingSpecs": "Rejestrowanie Specyfikacji Towaru...",
    "inquirySubmit": "Prześlij Zapytanie Ofertowe",
    "inquiryErrorFields": "Proszę wypełnić wszystkie wymagane pola.",
    "more": "Więcej",
    "less": "Mniej",
    "availableForms": "DOSTĘPNE FORMY",
    "spicesIntroduction": "W Dharaaveda Global Exim łączymy drobiazgowe zaopatrzenie z kontrolowanym przetwórstwem, aby zapewnić niezmienną jakość w każdej dostawie. Nasze produkty są wytwarzane zgodnie z rygorystycznymi normami sanitarnymi i kontroli jakości, z pełną dokumentacją laboratoryjną spełniającą obowiązujące międzynarodowe przepisy bezpieczeństwa żywności.\n\nOd całych przypraw i ziół aromatycznych po drobno zmielone proszki kulinarne – naszym celem jest zachowanie naturalnego smaku, aromatu, koloru i wartości odżywczych w całym łańcuchu przetwarzania, pakowania i transportu.",
    "sendingOtp": "Wysyłanie...",
    "verified": "Zweryfikowano ✓",
    "sendOtp": "Wyślij OTP",
    "orderType": "RODZAJ ZAMÓWIENIA",
    "sampleOrder": "Zamówienie Próbek",
    "actualOrder": "Zamówienie Handlowe",
    "targetQuantity": "DOCELOWA ILOŚĆ (KG)",
    "minimumQuantityPlaceholder": "Minimum 1 kg",
    "phonePlaceholder": "Wprowadź numer telefonu",
    "emailVerificationOtp": "Kod Weryfikacyjny OTP E-mail",
    "otpPlaceholder": "Wprowadź 6-cyfrowy kod OTP",
    "verifyingOtp": "Weryfikacja...",
    "verifyOtp": "Zweryfikuj OTP",
    "emailVerified": "Adres e-mail został pomyślnie zweryfikowany"
  },
  "wellness": {
    "floatingCTAText": "Zarezerwuj Sesję",
    "heroBadge": "",
    "heroTitle": "ODKRYJ SWOJĄ WEWNĘTRZNĄ RÓWNOWAGĘ",
    "heroSubtitle": "Łagodne wsparcie dla umysłu, emocji i ciała",
    "heroDesc": "Odkryj spersonalizowane podejście do emocjonalnego dobrostanu dzięki Terapii Kwiatowej Bacha i Terapii Rakkhenho.\n\nTerapia Kwiatowa Bacha oferuje łagodny sposób na transformację wzorców emocjonalnych, takich jak stres, lęk, strach, poczucie przytłoczenia czy brak wiary w siebie. Terapia Rakkhenho zapewnia głęboko relaksujące doświadczenie ukierunkowane na wyciszenie i wewnętrzną harmonię.\n\nZatrzymaj się. Weź głęboki oddech. Połącz się ze sobą na nowo.",
    "heroExploreBtn": "Poznaj Nasze Terapie",

    "modalitiesBadge": "SPERSONALIZOWANY WELLNESS",
    "modalitiesTitle": "Nasze Usługi Wellness",
    "modalitiesDesc": "Zapoznaj się z dostępnymi usługami i porozmawiaj z naszym zespołem, aby dobrać sesję idealnie dopasowaną do Twoich potrzeb.",
    "modalityNoServices": "Dostępne usługi pojawią się tutaj wkrótce.",
    "modalityTimelineTitle": "Czego Możesz Się Spodziewać Podczas Sesji",
    "modalityRequestBtn": "Zgłoś Chęć Udziału w Sesji",
    "modalityResidence": "SESJE REZYDENCYJNE",
    "bookingConsultation": "Zarezerwuj Konsultację",
    "scheduleHealingSession": "Zaplanuj Sesję Terapii",
    "requestAppointment": "Poproś o Termin",
    "viewAllTestimonials": "Zobacz Wszystkie Opinie",
    "customizedSessionNote": "Aby zapoznać się z aktualną ofertą i dopasowanymi sesjami wellness, zachęcamy do bezpośredniego kontaktu z naszym terapeutą.",

    "testimonialsBadge": "OPINIE KLIENTÓW",
    "testimonialsTitle": "Doświadczenia Naszych Gości",
    "testimonialsNoData": "Opinie klientów pojawią się tutaj wkrótce.",
    "ratingTitle": "Wskaźnik Zadowolenia Klientów",
    "ratingSub": "Na podstawie {count} opinii klientów.",
    "writeReview": "Napisz Opinię",

    "reviewsBadge": "RECENZJE GOŚCI",
    "reviewsTitle": "Opinie i Wycinki z Mediów Społecznościowych",
    "reviewsDesc": "Zobacz autentyczne opinie udostępnione przez klientów w mediach społecznościowych i innych kanałach.",
    "reviewsEmpty": "Brak opublikowanych zrzutów ekranu opinii z mediów społecznościowych.",
    "reviewsExpand": "Powiększ Zdjęcie",
    "badgeWhatsapp": "Opinia z WhatsApp",
    "badgeInstagram": "Opinia z Instagrama",

    "aboutBadge": "ZAŁOŻYCIELKA & PRAKTYK WELLNESS",
    "aboutPhilosophyTitle": "Nasza Filozofia Dobrostanu",
    "aboutDefaultRole": "Założycielka & Praktyk Wellness",
    "aboutDefaultText": "Vikranti jest doświadczoną terapeutką holistyczną z głęboką wiedzą w zakresie tradycyjnych praktyk zdrowotnych, Reiki i Terapii Kwiatowej Bacha.",
    "aboutDefaultPhilosophy": "Nasze podejście koncentruje się na tworzeniu uświęconej przestrzeni sprzyjającej głębokiemu relaksowi, autorefleksji i przywracaniu harmonii.",

    "faqBadge": "NAJCZĘŚCIEJ ZADAWANE PYTANIA (FAQ)",
    "faqTitle": "FAQ Wellness",
    "faqDesc": "Znajdź odpowiedzi na najczęstsze pytania dotyczące naszych usług, formuły sesji oraz procedur rezerwacji.",
    "faqItems": [
      {
        "question": "Jak wybrać między Terapią Rakkhenho a Terapią Kwiatową Bacha?",
        "answer": "Podczas wstępnej konsultacji opowiedz o swoich celach i rodzaju wsparcia, którego poszukujesz. Nasz zespół wyjaśni specyfikę każdej terapii i pomoże dobrać opcję najlepiej odpowiadającą Twoim potrzebom."
      },
      {
        "question": "Czy sesje odbywają się stacjonarnie, czy online?",
        "answer": "Dostępność zależy od rodzaju wybranej terapii. Skontaktuj się z naszym zespołem, aby ustalić, czy interesująca Cię sesja może odbyć się w formie stacjonarnej czy zdalnej."
      },
      {
        "question": "Czy te sesje mogą uzupełniać konwencjonalne leczenie medyczne?",
        "answer": "Nasze usługi wellness mają na celu wspieranie osobistego dobrostanu i nie zastępują porad lekarskich, diagnozy ani leczenia medycznego. W przypadku problemów zdrowotnych zawsze należy skonsultować się z wykwalifikowanym lekarzem."
      }
    ],

    "locationBadge": "NASZA LOKALIZACJA",
    "locationTitle": "Sanktuarium Wellness w Wayanad",
    "locationDesc": "Nasze sanktuarium znajduje się pośród malowniczych wzgórz Wayanad w stanie Kerala. Skontaktuj się z nami, aby uzyskać szczegóły dojazdu i harmonogram sesji.",
    "locationBanner": "Wayanad, Kerala, Indie",

    "visitorEcho": "Głosy Gości",
    "shareReview": "Podziel Się Swoim Doświadczeniem",
    "feedbackGuideline": "Podziel się opinią, aby pomóc nam w doskonaleniu naszych usług. Opinie podlegają weryfikacji przed publikacją.",
    "labelResonanceRating": "Twoja Ocena *",
    "labelSilhouette": "Wybierz Awatar (Opcjonalnie)",
    "placeholderReview": "Opisz swoje wrażenia i doświadczenia...",
    "btnSubmitReview": "Prześlij Opinię",
    "btnDiscard": "Anuluj",
    "reviewSuccessTitle": "Opinia Przyjęta z Sukcesem",
    "reviewSuccessDesc": "Dziękujemy za podzielenie się swoim doświadczeniem. Twoja opinia została przesłana i pojawi się na stronie po weryfikacji i zatwierdzeniu.",
    "btnPerfect": "Gotowe",
    "reviewTransmitting": "Wysyłanie...",
    "reviewNameLabel": "Imię i Nazwisko *",
    "reviewCityLabel": "Miasto / Kraj (Opcjonalnie)",
    "reviewAvatarLabel": "Lub wklej link URL do zdjęcia...",
    "reviewTitleDefault": "Gość Sanktuarium",
    "reviewErrorName": "Imię i nazwisko jest wymagane",
    "reviewErrorContent": "Treść opinii jest wymagana",
    "reviewErrorRating": "Ocena musi zawierać się w przedziale od 1 do 5 gwiazdek",
    "serviceBookBtn": "Zarezerwuj Konsultację",
    "serviceScheduleBtn": "Zaplanuj Sesję Terapii",
    "serviceRequestBtn": "Poproś o Termin",
    "viewAllTestimonials": "Zobacz Wszystkie Opinie",

    "closeScheduler": "Zamknij Kalendarz",
    "bookingLoading": "Ładowanie panelu rezerwacji...",

    "footerCtaEyebrow": "Rozpocznij podróż ku wewnętrznej harmonii",
    "footerCtaTitle": "Czy jesteś gotów przywrócić swój pierwotny rytm wibracyjny?",
    "footerCtaDesc": "Niezależnie od tego, czy szukasz ukojenia emocjonalnego z kwiatami Bacha, czy głębokiego wyrównania energią Usui Reiki, nasi doświadczeni terapeuci pomogą Ci odnaleźć pełną harmonię. Liczba miejsc w naszym leśnym sanktuarium jest ściśle limitowana.",
    "footerCtaButton": "Zaplanuj Sesję Terapii",

    "reviewModalEyebrow": "Echa ze Świątyni Spokoju",
    "reviewModalTitle": "Podziel Się Swoją Opinią",
    "reviewModalDesc": "Twoje spostrzeżenia są cennym drogowskazem dla naszej społeczności i zostaną sprawdzone przez moderatorów.",

    "reviewCityPlaceholder": "np. Warszawa, Polska",
    "reviewMessagePlaceholder": "Treść Twojej Opinii*",
    "reviewPhotoPlaceholder": "Lub wklej URL do zdjęcia...",
    "reviewRatingSuffix": "Gwiazdek",

    "ratingTitle": "Zintegrowana Ocena Satysfakcji",

    "ratingSubtitle": "Na podstawie {count} zweryfikowanych opinii o rezonansie duchowym.",
    "writeReview": "Napisz Opinię",

    "aboutFounderName": "Dr Vikranti",
    "aboutFounderRole": "Założycielka & Mistrzyni Rezonansu",
    "aboutFounderDescription": "Vikranti wywodzi się z rodu o bogatych tradycjach pracy z biopolem i ziołami adaptogennymi. Ucząc się od mistrzów w Ghatach Zachodnich oraz posiadając certyfikaty Usui Shiki Ryoho Reiki i klasycznej terapii ekstraktami Edwarda Bacha, pełni rolę przewodniczki w programach odnowy energetycznej DharaAveda.",
    "aboutPhilosophyQuote": "Uzdrowienie to cicha przestrzeń pomiędzy działaniami. Nie narzucamy dobrostanu z zewnątrz; pomagamy opadnąć szumowi poznawczemu, przestymulowaniu i biologicznym napięciom, aby Twoja wrodzona siła życiowa mogła płynąć swobodnie.",

    "scrollLeftLabel": "Przewiń w lewo",
    "scrollRightLabel": "Przewiń w prawo",

    "expandedReviewImageLabel": "Powiększony Widok Opinii",
    "closeImagePreviewLabel": "Zamknij podgląd obrazu",
    "reviewMessageLabel": "Treść Opinii *"
  },
  "seo": {
    "homeTitle": "Indyjskie Przyprawy, Odwodnione Proszki, Produkty Panchgavya & Gomay | Dharaaveda",
    "homeDesc": "Dharaaveda Global Exim dostarcza eksportowej jakości indyjskie przyprawy, odwodnione proszki owocowe, produkty z moringi, nawóz kompostowy Panchgavya, rzeźby Gomay, diya, havan samagri i kadzidła dhoop dla odbiorców B2B w ZEA, USA, Wielkiej Brytanii, Singapurze i Malezji.",
    "exportTitle": "Dostawca i Eksporter Odwodnionych Proszków Owocowych z Indii | Mielone, Spray-Dried & Freeze-Dried | Dharaaveda",
    "exportDesc": "Dharaaveda Global Exim dostarcza odwodnione proszki owocowe, proszki suszone rozpyłowo i liofilizowane, proszek z liści moringi, przyprawy, produkty Panchgavya i Gomay dla przemysłu spożywczego, napojowego i rynków B2B.",
    "exportKeywords": "dostawca odwodnionych proszków owocowych Indie, eksporter proszków owocowych Indie, hurtowe proszki owocowe, proszek owocowy drobny, proszki spray dried, proszki liofilizowane freeze dried, dostawca moringi Indie, eksporter moringi, produkty Panchgavya ZEA, produkty Gomay USA, Havan Samagri Indie USA, lampki Cow Dung Diya, kubeczki Gomay Havan Cups, naturalny dhoop Indie, dostawca przypraw Indie, eksporter przypraw z Indii, hurtowe przyprawy",
    "wellnessTitle": "Sanktuarium & Terapie Odnowy Kwantowej | DharaAveda",
    "wellnessDesc": "Doświadcz uzdrawiania Usui Reiki, konsultacji kwiatowych dr. Bacha oraz terapii dźwiękiem 432 Hz w naszym sanktuarium w Wayanad w stanie Kerala.",
    "bookingTitle": "Zaplanuj Swoją Sesję Harmonizacji | DharaAveda",
    "bookingDesc": "Zarezerwuj poufną konsultację na sesję Reiki, esencje Bacha lub głęboką terapię dźwiękiem kwantowym.",
    "contactTitle": "Kontakt z Działem Eksportu & Handlu | Dharaaveda Global Exim",
    "contactDesc": "Skontaktuj się z Dharaaveda Global Exim w sprawie zamówień pełnokontenerowych, pakowania OEM i międzynarodowej dystrybucji w ZEA, USA, Wielkiej Brytanii, Singapurze i Malezji."
  },
  "products": {
    "categories": {
      "spices": {
        "title": "Przyprawy & Dodatki Kulinarne",
        "desc": "Przyprawy Całe • Przyprawy Mielone • Płatki • Granulaty • Mieszanki Masala • Przyprawy Recepturowe • Dostawy Masowe & Eksport. Aromaty wedyjskie, pikantne chili i złożone proszki kulinarne mielone z bezwzględną czystością mikrobiologiczną."
      },
      "veg_powders": {
        "title": "Odwodnione Proszki Warzywne",
        "desc": "Naturalne Bogactwo, Precyzyjnie Zachowane\n\nDharaaveda Global Exim oferuje serię suszonych proszków warzywnych wytwarzanych z wyselekcjonowanych świeżych warzyw przy użyciu zaawansowanych technik dehydratacji. Zachowują naturalny kolor, aromat, smak i wartości odżywcze, idealne do przemysłu spożywczego."
      },
      "fruit_powders": {
        "title": "Odwodnione Proszki Owocowe",
        "desc": "Dostawca i Eksporter Proszków Owocowych z Indii | Mielone, Spray-Dried & Freeze-Dried\n\nDharaaveda Global Exim dostarcza proszki owocowe, koncentraty rozpuszczalne, proszki suszone rozpyłowo i liofilizaty oraz bazy do smoothie dla globalnego przemysłu spożywczego, napojowego i nutraceutycznego."
      },
      "moringa": {
        "title": "Produkty z Moringi (Moringa Oleifera)",
        "desc": "Dostawca i Eksporter Produktów z Moringi z Indii\n\nDharaaveda Global Exim dostarcza certyfikowany proszek z liści moringi, płatki, herbatki ziołowe, nasiona, proszek z nasion oraz olej z nasion moringi dla rynków B2B w sektorach żywności, napojów, nutraceutyków i kosmetyków."
      },
      "seeds": {
        "title": "Nasiona Spożywcze & Oleiste",
        "desc": "Dharaaveda Global Exim oferuje nasiona jakości eksportowej pochodzące ze sprawdzonych gospodarstw w Indiach. Każda partia jest czyszczona maszynowo i Sortex, sortowana i pakowana zgodnie z normami higienicznymi, gwarantując czystość i zgodność z normami APEDA."
      },
      "dehydrated_veg": {
        "title": "Warzywa Odwodnione",
        "desc": "Suszone warzywa najwyższej jakości od renomowanych indyjskich producentów. Zachowują naturalny smak, kolor i zapach. Znakomite dla przetwórstwa, HoReCa, dystrybutorów i sieci handlowych."
      },
      "dehydrated_fruits": {
        "title": "Owoce Odwodnione",
        "desc": "Dharaaveda Global Exim oferuje wyselekcjonowane suszone owoce zachowujące swój unikalny profil smakowy, aromat i elastyczną konsystencję, o przedłużonym okresie przydatności do spożycia."
      },
      "panchgavya": {
        "title": "Produkty Panchgavya & Gomay",
        "desc": "Dostawca i Eksporter Tradycyjnych Produktów Panchgavya & Gomay z Indii | ZEA • USA • Wielka Brytania • Singapur • Malezja\n\nDharaaveda Global Exim to wiodący wytwórca i eksporter autentycznych wyrobów Panchgavya i Gomay, w tym nawozów z obornika krowiego, bio-enzymów, kompostu Panchgavya, rzeźb Gomay, lampek Diya, polan do Havanu, Havan Samagri, kadzideł Dhoop, Sambrani, trociczek Agarbatti. Opakowania na zamówienie i dostawy eksportowe dla klientów na całym świecie."
      }
    },
    "items": {
      /* ==================== 1. SPICES & SEASONINGS ==================== */
      "s-turmeric": {
        "name": "Proszek z Kurkumy (Turmeric Powder)",
        "desc": "Dharaaveda Global Exim oferuje proszek z indyjskiej kurkumy najwyższej jakości o różnych poziomach kurkuminy, idealny do zastosowań spożywczych, nutraceutycznych i farmaceutycznych.",
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie (Wyselekcjonowane regiony upraw kurkumy)",
          "availableForms": ["Drobny Proszek", "Całe Kłącza (Fingers)", "Kłącza Polerowane", "Grys Kurkumowy", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Atestowane worki spożywcze 25 kg & 50 kg • Worki PP z wkładką PE • Worki papierowe Kraft • Dostawy masowe & Private Label",
          "purity": "100% Organiczna & Certyfikat Analityczny COA (Kurkumina, Pestycydy, Metale Ciężkie, Aflatoksyny, Mikrobiologia, Wilgotność)",
          "grade": "Standardowa (Kurkumina 3,5%+) • Premium Wysokokurcuminowa (Kurkumina 7%+)",
          "minOrder": "100 Kilogramów"
        },
        "details": {
          "about": "Nasz proszek z kurkumy jest wytwarzany z wyselekcjonowanych kłączy i przetwarzany w warunkach higienicznych w celu zachowania naturalnej barwy, aromatu i właściwości prozdrowotnych.",
          "availableCurcuminGrades": "• Klasa Standardowa: Kurkumina 3,5%+\n• Klasa Premium Wysokokurcuminowa: Kurkumina 7%+\n(Dokładne parametry potwierdzone badaniem laboratoryjnym COA dla każdej partii)",
          "qualityTesting": "W przypadku dostaw eksportowych badane są m.in.:\n• Zawartość kurkuminy\n• Pozostałości pestycydów\n• Metale ciężkie\n• Aflatoksyny\n• Parametry mikrobiologiczne\n• Wilgotność\n• Inne parametry zgodnie z normami kraju importera\nCertyfikaty COA i dokumentacja zgodności dostarczane z każdą partią.",
          "benefitsHighCurcumin": "Kurkuma naturalnie zawiera kurkuminoidy, z kurkuminą jako głównym związkiem aktywnym. Odmiany o wysokiej zawartości kurkuminy zapewniają znacznie silniejsze działanie biologiczne.",
          "gradeApplications": "• Kurkuma Standardowa (3,5%+): Przetwórstwo spożywcze, mieszanki przypraw, sosy, przekąski\n• Kurkuma Premium (7%+): Żywność funkcjonalna, suplementy diety i nutraceutyki"
        }
      },
      "s-redchilli": {
        "name": "Proszek z Czerwonego Chili (Red Chilli Powder)",
        "desc": "Proszek z papryki chili Guntur Sannam o intensywnie czerwonym naturalnym zabarwieniu i regulowanej ostrości do zastosowań w kuchniach międzynarodowych.",
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Region Guntur, Indie",
          "availableForms": ["Drobny Proszek", "Średnie Mielenie", "Grube Mielenie", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki papierowe Kraft 25 kg • Opakowania hurtowe i detaliczne Private Label",
          "purity": "Wolne od aflatoksyn & Brak syntetycznych barwników Sudan",
          "grade": "Selekcja Kashmiri Jasnoczerwona",
          "minOrder": "500 Kilogramów"
        }
      },
      "s-coriander": {
        "name": "Proszek z Kolendry (Coriander Powder)",
        "desc": "Nasz proszek z kolendry jest wytwarzany z wyselekcjonowanych ziaren o głębokim aromacie, autentycznym smaku i stabilnej jakości. Przetwarzany higienicznie, doskonały dla przetwórców żywności, producentów mieszanek i importerów.",
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Radżastan & Madhya Pradesh, Indie",
          "availableForms": ["Drobny Proszek", "Gruby Proszek", "Całe Ziarna Kolendry"],
          "packaging": "Wielowarstwowe worki papierowe Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzana",
          "grade": "Klasa Eksportowa • Czyszczona Maszynowo",
          "minOrder": "500 Kilogramów"
        }
      },
      "s-cumin": {
        "name": "Proszek z Kminu Rzymskiego (Cumin Powder)",
        "desc": "Nasz kmin rzymski jest drobno mielony z ziaren kminu najwyższej jakości, uwalniając ciepły, ziemisty aromat i naturalną świeżość. Powszechnie stosowany w mieszankach przypraw i gastronomii na całym świecie.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Mieszanki Przypraw\n• Marynaty i Sosy\n• Dania Gotowe (RTE)\n• Zupy i Buliony\n• Przekąski"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Gudźarat & Radżastan, Indie",
          "availableForms": ["Drobny Proszek", "Średnie Mielenie", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Klasa Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "s-blackpepper": {
        "name": "Czarny Pieprz (Black Pepper)",
        "desc": "Nasz czarny pieprz pochodzi z najlepszych owoców pieprzowca, słynących z ostrego aromatu, wyrazistej piperynowej pikantności i głębokiego smaku. Do zastosowań kulinarnych, farmaceutycznych i eksportu.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Mieszanki Przypraw\n• Marynaty i Sosy\n• Farmaceutyka\n• Nutraceutyki"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Kerala & Karnataka, Indie",
          "availableForms": ["Całe Ziarna", "Pieprz Łamany", "Pieprz Mielony", "Grube Mielenie"],
          "packaging": "Worki papierowe Kraft 25 kg • Opakowania hurtowe i detaliczne",
          "purity": "Badany w Laboratoriach NABL • Wilgotność Zgodna ze Specyfikacją",
          "grade": "Klasa Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "s-cardamom": {
        "name": "Zielony Kardamon (Cardamom)",
        "desc": "Wyselekcjonowany z renomowanych plantacji kardamonu w Indiach, charakteryzuje się intensywnym zapachem, wyrazistym korzennym smakiem i naturalną zieloną barwą kapsułek. Zastosowanie w cukiernictwie, napojach, farmacji i eksporcie.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Mieszanki Przypraw\n• Piekarnictwo i Cukiernictwo\n• Napoje i Herbaty\n• Farmacja\n• Ajurweda"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Idukki, Kerala, Indie",
          "availableForms": ["Całe Zielone Kapsułki", "Nasiona Kardamonu", "Proszek z Kardamonu"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Wyselekcjonowany Duży Zielony Kardamon (Bold)",
          "minOrder": "200 Kilogramów"
        }
      },
      "s-cloves": {
        "name": "Goździki (Cloves)",
        "desc": "Goździki premium wybrane ze względu na intensywny korzenny zapach, rozgrzewający smak i wysoką naturalną zawartość eugenolu. Higienicznie przetwarzane dla gastronomii, farmacji i handlu międzynarodowego.",
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Kerala & Tamilnadu, Indie",
          "availableForms": ["Mielone Goździki", "Całe Pąki i Frakcje"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzane",
          "grade": "Ręcznie Sortowane Całe Goździki",
          "minOrder": "200 Kilogramów"
        }
      },
      "s-cinnamon": {
        "name": "Cynamon (Cinnamon)",
        "desc": "Cynamon premium z wyselekcjonowanych plantacji o naturalnie słodkawym aromacie, delikatnym korzennym smaku i najwyższej czystości. Doskonały do wyrobów piekarniczych, napojów, farmaceutyków i na rynki zagraniczne.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Wyroby Cukiernicze i Piekarnicze\n• Napoje\n• Mieszanki Przyprawowe\n• Farmacja\n• Ajurweda"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Kerala & Tamilnadu, Indie",
          "availableForms": ["Całe Laski (Quills)", "Kawałki Kory", "Mielony Cynamon", "Chipsy Cynamonowe"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania hurtowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Cienkie Laski Cynamonowe Klasy Alba",
          "minOrder": "500 Kilogramów"
        }
      },
      "s-nutmeg": {
        "name": "Gałka Muszkatołowa (Nutmeg)",
        "desc": "Nasiona gałki muszkatołowej pochodzące ze sprawdzonych upraw, odznaczające się głębokim, ciepłym korzennym aromatem i świeżością. Zastosowanie w kuchni, piekarnictwie, wyrobach czekoladowych i nutraceutykach.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Piekarnictwo & Cukiernictwo\n• Napoje\n• Mieszanki Przypraw\n• Farmaceutyka\n• Ajurweda"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Kerala, Indie",
          "availableForms": ["Całe Orzechy Gałki", "Mielona Gałka Muszkatołowa", "Gałka Łamana"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzana",
          "grade": "Całe Orzechy Klasy Eksportowej",
          "minOrder": "100 Kilogramów"
        }
      },
      "s-staranise": {
        "name": "Anyż Gwiazdkowaty (Star Anise)",
        "desc": "Anyż gwiazdkowaty to aromatyczna przyprawa o charakterystycznym kształcie gwiazdy i słodkawym, lukrecjowym smaku. Niezastąpiony w daniach kuchni azjatyckiej, herbatach ziołowych, farmacji i ekstrakcji olejków.",
        "details": {
          "applications": "• Gastronomia\n• Mieszanki Przypraw\n• Preparaty Ziołowe\n• Napoje\n• Farmacja"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Arunachal Pradesh & Północno-Wschodnie Indie",
          "availableForms": ["Całe Gwiazdki", "Łamane", "Proszek"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania hurtowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Całe Gwiazdki Klasy Eksportowej",
          "minOrder": "100 Kilogramów"
        }
      },
      "s-fennel": {
        "name": "Nasiona Kopru Włoskiego / Fenkułu (Fennel Seeds)",
        "desc": "Nasiona fenkułu z wiodących indyjskich upraw o słodkim aromacie, anyżkowym posmaku i żywej zielonej barwie. Higienicznie oczyszczone do zastosowań spożywczych, cukierniczych, naparów i suplementów.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Mieszanki Przypraw\n• Piekarnictwo & Cukiernictwo\n• Napoje & Napary\n• Produkty Ziołowe\n• Ajurweda"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Radżastan & Gudźarat, Indie",
          "availableForms": ["Całe Nasiona", "Proszek z Fenkułu", "Nasiona Kruszone"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzane",
          "grade": "Zielone Nasiona Klasy Eksportowej",
          "minOrder": "100 Kilogramów"
        }
      },
      "s-mustard": {
        "name": "Gorczyca (Mustard Seeds)",
        "desc": "Wyselekcjonowane ziarna gorczycy charakteryzujące się wyrazistym, ostrym smakiem i wysoką zawartością oleju. Higienicznie sortowane, gwarantujące najwyższą czystość biologiczną.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Mieszanki Przypraw\n• Marynaty i Przetwory\n• Musztardy i Sosy\n• Tłoczenie Oleju\n• Przyprawy Stołowe"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Radżastan & Uttar Pradesh, Indie",
          "availableForms": ["Całe Ziarna Gorczycy", "Mączka Gorczycowa", "Gorczyca Kruszona"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzana",
          "grade": "Całe Ziarna Klasy Eksportowej",
          "minOrder": "100 Kilogramów"
        }
      },
      "s-bayleaves": {
        "name": "Indyjski Liść Laurowy / Tejpatta (Bay Leaves)",
        "desc": "Liście laurowe Tejpatta z regionów podhimalajskich, oferujące głęboki korzenny aromat przypominający cynamon i goździki. Niezastąpione w daniach biryani, zupach, curry i wywarach.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Mieszanki Przypraw\n• Zupy i Buliony\n• Sosy Curry\n• Dania Ryżowe / Biryani\n• Aromatyzowanie Żywności\n• Produkty Ziołowe"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Uttarakhand & Himachal Pradesh, Indie",
          "availableForms": ["Całe Liście", "Liście Kruszone", "Mielone Liście"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe na zamówienie",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzane",
          "grade": "Klasa Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "s-garammasala": {
        "name": "Garam Masala",
        "desc": "Garam Masala to mistrzowska kompozycja całych, prażonych przypraw korzennych tworząca ciepły, bogaty bukiet aromatyczny. Doskonała dla gastronomii, cateringu i przemysłowej produkcji dań gotowych.",
        "details": {
          "applications": "• Codzienne Gotowanie\n• Dania Curry\n• Sosy i Buliony\n• Marynaty do Mięs i Drobiu\n• Przekąski\n• Dania Gotowe (RTE)\n• Przetwórstwo Spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Mieszanka Średnia", "Receptury Indywidualne"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzana",
          "grade": "Mieszanka Przypraw Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "s-mixedspice": {
        "name": "Mieszanki Przyprawowe (Mixed Spice Blends)",
        "desc": "Nasze uniwersalne mieszanki przyprawowe są komponowane ze starannie dobranych składników, gwarantując powtarzalny profil smakowy dla przetwórstwa spożywczego, restauracji i marek własnych.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Mieszanki Błyskawiczne\n• Panierki i Posypki\n• Marynaty\n• Przekąski\n• Sosy\n• Gastronomia & HoReCa"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Mieszanki Grube", "Kompozycje na Zamówienie"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe, detaliczne i Private Label",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzane",
          "grade": "Mieszanka Przypraw Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "s-kalamasala": {
        "name": "Kala Masala",
        "desc": "Dharaaveda Kala Masala to tradycyjna maharashtryjska mieszanka przypraw z całych, wolno prażonych ziół i nasion. Charakteryzuje się głębokim ciemnym kolorem, dymno-orzechowym aromatem i zrównoważonym pikantnym smakiem bez jakichkolwiek wypełniaczy czy domieszek.",
        "details": {
          "applications": "• Tradycyjne curry i sosy z Maharashtry\n• Dania warzywne\n• Misal, usal & zunka\n• Vada pav & street food\n• Potrawy z ryżu i pulao\n• Dania z roślin strączkowych (Dal)\n• Kuchnie hotelowe i restauracyjne\n• Gotowe mieszanki kulinarne\n• Przemysłowa produkcja przypraw"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – Maharashtra (Wiodące zagłębie przyprawowe)",
          "availableForms": ["Drobny Proszek", "Średnie Mielenie", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Opakowania detaliczne i hurtowe: 20 g • 50 g • 100 g • 200 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg",
          "purity": "Czysta Tradycyjna Receptura • 100% Bez Wypełniaczy",
          "grade": "Food Grade Premium • Jakość Eksportowa • Zastosowanie Przemysłowe",
          "minOrder": "200 Kilogramów"
        }
      },

      /* ==================== 2. DEHYDRATED VEGETABLE POWDERS ==================== */
      "vp-beetroot": {
        "name": "Proszek z Buraka (Beetroot Powder)",
        "desc": "Nasz proszek z czerwonego buraka powstaje z dorodnych warzyw, dając naturalną głęboką rubinową barwę, słodkawy smak i bogactwo składników odżywczych. Niezastąpiony w żywności funkcjonalnej, napojach, wypiekach, suplementach i jako naturalny barwnik.",
        "details": {
          "applications": "• Żywność Prozdrowotna\n• Napoje Funkcjonalne\n• Smoothie & Soki\n• Piekarnictwo & Cukiernictwo\n• Przetwórstwo Spożywcze\n• Nutraceutyki\n• Naturalny Czerwony Barwnik"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-tomatopowder": {
        "name": "Proszek Pomidorowy (Tomato Powder)",
        "desc": "Najwyższej jakości proszek pomidorowy z dojrzałych w słońcu pomidorów, suszony w celu zachowania czerwonej barwy, wyrazistego smaku umami i świeżego aromatu. Niezbędny surowiec dla przetwórstwa spożywczego.",
        "details": {
          "applications": "• Zupy & Buliony\n• Sosy i Pasty Pomidorowe\n• Ketchup & Dipy\n• Przyprawy i Posypki\n• Przekąski i Chipsy\n• Produkty Błyskawiczne\n• Dania Gotowe (RTE)\n• Wypieki i Piekarnictwo\n• Suplementy Diety\n• Przetwórstwo Spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh"],
          "packaging": "1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania na zamówienie",
          "purity": "100% Czysty Proszek Pomidorowy – Bez Sztucznych Barwników, Aromatów i Konserwantów.",
          "grade": "Food Grade / Jakość Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-potato": {
        "name": "Proszek Ziemniaczany (Potato Powder)",
        "desc": "Proszek ziemniaczany wytwarzany ze starannie dobranych ziemniaków o jednolitej, aksamitnej konsystencji i naturalnym smaku. Higienicznie przetwarzany do zup, sosów, przekąsek, pieczywa i produktów instant.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Zupy i Zagęszczacze Sosów\n• Przekąski i Chipsy\n• Piekarnictwo & Cukiernictwo\n• Mieszanki Błyskawiczne\n• Dania Gotowe"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-garlic": {
        "name": "Proszek Czosnkowy (Garlic Powder)",
        "desc": "Nasz proszek czosnkowy powstaje z wyselekcjonowanych ząbków czosnku, charakteryzując się intensywnym zapachem, pikantnym smakiem i idealną sypkością. Stosowany w posypkach, mieszankach przypraw, sosach i przekąskach.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Przyprawy i Posypki\n• Mieszanki Przyprawowe\n• Sosy i Marynaty\n• Słone Przekąski\n• Dania Gotowe\n• Pieczywo Czosnkowe"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Gruby Proszek", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-ginger": {
        "name": "Proszek Imbirowy (Ginger Powder)",
        "desc": "Proszek ze świeżych kłączy imbiru o ciepłym, pikantno-cytrusowym smaku i wyrazistym aromacie. Doskonały do napojów rozgrzewających, herbat, ciastek imbirowych, nutraceutyków i receptur ajurwedyjskich.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Napoje & Herbaty Ziołowe\n• Pierniki & Ciasteczka Imbirowe\n• Mieszanki Przypraw\n• Marynaty i Sosy\n• Nutraceutyki\n• Ajurweda"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Gruby Proszek", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-onion": {
        "name": "Proszek Cebulowy (Onion Powder)",
        "desc": "Wytwarzany z dojrzałych cebul o naturalnie słodkawym i wyrazistym smaku. Łatwy w dozowaniu, niezbędny w zupach, sosach, przekąskach i gotowych mieszankach przyprawowych.",
        "details": {
          "applications": "• Przetwórstwo Spożywcze\n• Przyprawy i Posypki\n• Mieszanki Przyprawowe\n• Zupy i Buliony\n• Sosy i Dipy\n• Słone Przekąski\n• Dania Gotowe"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Gruby Proszek", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-spinach": {
        "name": "Proszek ze Szpinaku (Spinach Powder)",
        "desc": "Proszek ze świeżych liści szpinaku, wolno suszony w celu zachowania żywej zieleni, naturalnego żelaza, błonnika i chlorofilu. Bardzo popularny w zdrowej żywności, makaronach i nutraceutykach.",
        "details": {
          "applications": "• Nutraceutyki & Suplementy Diety\n• Smoothie & Napoje Funkcjonalne\n• Zupy i Zielone Sosy\n• Pieczywo & Wyroby Piekarnicze\n• Makarony, Noodle & Dania Gotowe\n• Mieszanki Przyprawowe\n• Produkty Błyskawiczne"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-carrot": {
        "name": "Proszek z Marchwi (Carrot Powder)",
        "desc": "Proszek marchewkowy z dorodnych warzyw, delikatnie suszony, zachowujący pomarańczowy odcień, naturalną słodycz i wysoką zawartość beta-karotenu. Używany w żywności dla dzieci, napojach i wypiekach.",
        "details": {
          "applications": "• Suplementy Diety & Nutraceutyki\n• Zupy & Sosy\n• Wyroby Cukiernicze i Piekarnicze\n• Mieszanki Błyskawiczne\n• Odżywki dla Niemowląt\n• Smoothie & Napoje\n• Makarony & Przekąski\n• Dania Gotowe"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-cabbage": {
        "name": "Proszek z Kapusty (Cabbage Powder)",
        "desc": "Proszek z białej kapusty poddanej higienicznej dehydratacji, zachowujący charakterystyczny smak i składniki odżywcze. Zastosowanie w zupach instant, sosach i mieszankach warzywnych.",
        "details": {
          "applications": "• Zupy & Sosy\n• Mieszanki Przypraw i Buliony\n• Produkty Błyskawiczne\n• Dania Gotowe (RTE/RTC)\n• Wytrawne Wypieki Piekarnicze\n• Słone Przekąski\n• Żywność Funkcjonalna\n• Makarony i Noodle"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh (na życzenie)"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-moringa": {
        "name": "Proszek ze Strąków Moringi (Drumstick Pods Powder)",
        "desc": "Wytwarzany z młodych, soczystych strąków moringi (drumsticks). Wolno suszony i mielony, bogaty w mikroelementy i minerały. Stosowany w zupach i suplementach diety.",
        "details": {
          "applications": "• Zupy & Sosy\n• Mieszanki Przyprawowe\n• Produkty Błyskawiczne\n• Dania Gotowe\n• Wyroby Piekarnicze\n• Wytrawne Przekąski\n• Formuły Żywności Funkcjonalnej"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh (na życzenie)"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-greenchilli": {
        "name": "Proszek z Zielonego Chili (Green Chilli Powder)",
        "desc": "Proszek z zielonych papryczek chili suszonych w niskiej temperaturze w celu zachowania ostrego, świeżego smaku, żywej zieleni i wyrazistego aromatu. Idealny do posypek i dań gotowych.",
        "details": {
          "applications": "• Zupy & Sosy\n• Przyprawy i Posypki\n• Mieszanki Błyskawiczne\n• Dania Gotowe\n• Wytrawne Przekąski\n• Produkcja Chipsów i Snacków\n• Dania Mrożone"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh (na życzenie)"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-corianderleaf": {
        "name": "Proszek z Liści Kolendry (Coriander Leaf Powder)",
        "desc": "Proszek z liści świeżej kolendry (cilantro) suszony delikatnie w celu zatrzymania świeżego, ziołowego aromatu i zielonego koloru. Znakomity do sosów, zup i dań kuchni świata.",
        "details": {
          "applications": "• Zupy & Sosy\n• Mieszanki Przyprawowe\n• Żywność Błyskawiczna\n• Dania Gotowe\n• Wytrawne Przekąski\n• Marynaty i Dressingi\n• Przemysł Spożywczy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh (na życzenie)"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "vp-mintpowder": {
        "name": "Proszek z Liści Mięty (Mint Powder)",
        "desc": "Dharaaveda Mint Powder powstaje ze starannie suszonych liści mięty, dając orzeźwiający aromat, chłodzący posmak i właściwości prozdrowotne. Idealny do napojów, herbat, sosów chutney i nutraceutyków.",
        "details": {
          "applications": "• Przyprawy Spożywcze\n• Mieszanki Ziołowe\n• Napoje Orzeźwiające\n• Herbaty Ziołowe\n• Sosy Chutney\n• Dressing i Dipy\n• Przekąski\n• Cukiernictwo & Piekarnictwo\n• Formuły Nutraceutyczne"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Średnie Mielenie", "Niestandardowy Rozmiar Mesh"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 10 kg • 20 kg • 25 kg • Opakowania na zamówienie",
          "purity": "100% Czysty Proszek Miętowy – Bez Sztucznych Barwników, Aromatów i Konserwantów.",
          "grade": "Food Grade / Jakość Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      /* ==================== 3. DEHYDRATED FRUIT POWDERS ==================== */
      "fp-banana": {
        "name": "Proszek Bananowy (Banana Powder)",
        "desc": "Nasz proszek bananowy powstaje z dojrzałych bananów poddanych higienicznemu suszeniu i drobnemu mieleniu. Zachowuje naturalną słodycz, charakterystyczny aromat i wartość odżywczą. Znakomity w cukiernictwie, napojach, żywności dla niemowląt i nutraceutykach.",
        "details": {
          "applications": "• Suplementy Diety & Nutraceutyki\n• Żywność dla Niemowląt & Małych Dzieci\n• Smoothie & Napoje Funkcjonalne\n• Piekarnictwo, Ciasta & Ciastka\n• Nabiał, Jogurty & Lody\n• Mieszanki Błyskawiczne\n• Płatki Śniadaniowe & Musli\n• Przetwórstwo Spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh (na życzenie)"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg • Opakowania masowe i detaliczne",
          "purity": "Jakość Eksportowa Premium • Higienicznie Przetwarzany",
          "grade": "Food Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-mango": {
        "name": "Proszek z Mango (Mango Powder)",
        "desc": "Nasz proszek z mango wytwarzany jest z najlepszych dojrzałych owoców indyjskiego mango. Wolno suszony, zachowuje naturalną słodycz, urzekający tropikalny aromat, złocisty odcień i witaminy.",
        "details": {
          "applications": "• Napoje Owocowe & Smoothie\n• Cukiernictwo & Piekarnictwo\n• Lody & Desery Mleczne\n• Suplementy Diety & Nutraceutyki\n• Mieszanki Błyskawiczne\n• Dania Gotowe & Puddingi\n• Płatki Śniadaniowe\n• Przetwórstwo Spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Plantacje w Ratnagiri i Południowych Indiach",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh (na życzenie)"],
          "packaging": "Barierowe worki aluminiowe w kartonach zbiorczych",
          "purity": "Suszony rozpyłowo ze 100% organicznego puree z mango",
          "grade": "Klasa Spożywcza i Napojowa Grade A",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-pineapple": {
        "name": "Proszek Ananasowy (Pineapple Powder)",
        "desc": "Wytwarzany z soczystych, dojrzałych ananasów, suszony rozpyłowo w celu zachowania słodko-kwaśnego tropikalnego smaku, świeżego aromatu i złotej barwy. Bogaty w naturalną witaminę C i enzym bromelainę.",
        "details": {
          "applications": "• Napoje Owocowe & Smoothie\n• Suplementy Diety & Nutraceutyki\n• Piekarnictwo & Cukiernictwo\n• Nabiał & Lody\n• Mieszanki Błyskawiczne\n• Desery Owocowe\n• Płatki Śniadaniowe\n• Przemysł Spożywczy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Kerala & Północno-Wschodnie Indie",
          "availableForms": ["Drobny Proszek Spray-Dried", "Liofilizowany Freeze-Dried (na życzenie)", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg z wkładką PE • Hermetyczne worki aluminiowe dla eksportu • Opakowania na zamówienie",
          "purity": "100% Czysty Proszek Ananasowy • Bez Barwników • Bez Konserwantów • Bez Dodatku Cukru",
          "grade": "Food & Beverage Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-papaya": {
        "name": "Proszek z Papai (Papaya Powder)",
        "desc": "Odwodniony proszek z papai najwyższej jakości, wytwarzany z dojrzałych owoców. Zachowuje naturalną pomarańczową barwę, łagodną słodycz, przyjemny aromat i właściwości enzymatyczne papainy.",
        "details": {
          "applications": "• Formuły Spożywcze & Napoje\n• Smoothie, Shake'i Mleczne & Koktajle\n• Piekarnictwo & Cukiernictwo\n• Desery & Kremy Błyskawiczne\n• Sosy, Marynaty & Mieszanki Przypraw\n• Żywność Funkcjonalna & Nutraceutyki\n• Przemysłowe Składniki Spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowe Wielkości Cząstek", "Dostawy Masowe / Private Label"],
          "packaging": "• Opakowania detaliczne 100 g / 250 g / 500 g / 1 kg • Opakowania masowe 5 kg / 10 kg / 20 kg / 25 kg • Worki laminowane spożywcze",
          "purity": "100% Czysty Proszek z Papai • Bez Sztucznych Barwników i Konserwantów",
          "grade": "Food Grade / Jakość Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-guava": {
        "name": "Proszek z Guawy (Guava Powder)",
        "desc": "Proszek z guawy produkowany z dojrzałych owoców suszonych rozpyłowo. Zachowuje charakterystyczny tropikalny bukiet, urzekający zapach i wartości odżywcze. Wyjątkowo bogaty w naturalną witaminę C i błonnik.",
        "details": {
          "applications": "• Napoje Owocowe & Smoothie\n• Suplementy Diety & Nutraceutyki\n• Piekarnictwo & Cukiernictwo\n• Nabiał & Lody\n• Mieszanki Błyskawiczne\n• Desery Owocowe\n• Płatki Śniadaniowe\n• Żywność Funkcjonalna"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie (Maharashtra & Andhra Pradesh)",
          "availableForms": ["Drobny Proszek Spray-Dried", "Liofilizowany Freeze-Dried (na życzenie)", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg z wkładką PE • Hermetyczne worki aluminiowe • Opakowania masowe i detaliczne",
          "purity": "100% Czysty Proszek z Guawy • Bez Barwników • Bez Konserwantów • Bez Cukru",
          "grade": "Food & Beverage Grade Premium",
          "minOrder": "500 Kilogramów"
        }
      },
      "fp-pomegranate": {
        "name": "Proszek z Granatu (Pomegranate Powder)",
        "desc": "Wytwarzany z dojrzałych owoców granatu, suszony rozpyłowo w celu zachowania rubinowej barwy, orzeźwiającej słodko-cierpkiej nuty i bogactwa polifenoli, przeciwutleniaczy oraz witaminy C.",
        "details": {
          "applications": "• Napoje Owocowe & Smoothie\n• Suplementy Diety & Nutraceutyki\n• Piekarnictwo & Cukiernictwo\n• Przetwory Mleczne & Lody\n• Mieszanki Błyskawiczne\n• Desery na Bazie Owoców\n• Płatki Śniadaniowe\n• Przemysł Przetwórczy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie (Maharashtra & Gujarat)",
          "availableForms": ["Drobny Proszek Spray-Dried", "Liofilizowany Freeze-Dried (na życzenie)", "Niestandardowy Rozmiar Mesh"],
          "packaging": "Wielowarstwowe worki Kraft 25 kg z wkładką PE • Hermetyczne worki aluminiowe • Opakowania masowe i detaliczne",
          "purity": "100% Czysty Proszek z Granatu • Bez Barwników • Bez Konserwantów • Bez Dodatku Cukru",
          "grade": "Food & Beverage Grade Premium",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-amla": {
        "name": "Proszek z Amli (Amla / Indian Gooseberry Powder)",
        "desc": "Proszek z agrestu indyjskiego (Amla) najwyższej jakości. Starannie wysuszony i zmielony, zachowuje naturalną barwę, cierpki smak i rekordową zawartość stabilnej witaminy C i polifenoli.",
        "details": {
          "applications": "• Napoje Prozdrowotne & Funkcjonalne\n• Smoothie & Koktajle Odżywcze\n• Formuły Ziołowe & Receptury Ajurwedyjskie\n• Produkty Nutraceutyczne\n• Suplementy Diety\n• Wzbogacanie Żywności\n• Herbaty Ziołowe & Mieszanki\n• Kosmetyki & Pielęgnacja Ciała"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek z Amli", "Niestandardowe Wielkości Cząstek", "Dostawy Masowe i Private Label"],
          "packaging": "Opakowania detaliczne 100 g / 250 g / 500 g / 1 kg • Opakowania hurtowe 5 kg / 10 kg / 20 kg / 25 kg • Worki laminowane spożywcze • Worki Kraft z wkładką",
          "purity": "100% Czysty Proszek z Amli — Bez barwników, aromatów i konserwantów",
          "grade": "Food Grade / Jakość Eksportowa (Dostępne specyfikacje niestandardowe)",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-strawberry": {
        "name": "Proszek Truskawkowy (Strawberry Powder)",
        "desc": "Wytwarzany z dojrzałych truskawek, suszony i mielony w celu zachowania słodko-owocowego smaku, kuszącego zapachu i intensywnej czerwonej barwy. Doskonały do kremów, lodów i wyrobów piekarniczych.",
        "details": {
          "applications": "• Smoothie, Koktajle Mleczne & Napoje\n• Błyskawiczne Napoje Owocowe\n• Cukiernictwo & Piekarnictwo\n• Ciasta, Herbatniki & Desery\n• Lody, Jogurty & Nabiał\n• Czekolady & Polewy Owocowe\n• Płatki Śniadaniowe, Granola & Przekąski\n• Sosy, Nadzienia & Polewy\n• Nutraceutyki & Żywność Funkcjonalna"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie (Plantacje w Mahabaleshwar)",
          "availableForms": ["Drobny Proszek Truskawkowy", "Niestandardowe Wielkości Cząstek", "Dostawy Masowe & Private Label"],
          "packaging": "Opakowania detaliczne 100 g / 250 g / 500 g / 1 kg • Opakowania masowe 5 kg / 10 kg / 20 kg / 25 kg • Worki barierowe spożywcze",
          "purity": "100% Czysty Proszek Truskawkowy — Bez barwników, aromatów i konserwantów",
          "grade": "Food Grade / Jakość Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-apple": {
        "name": "Proszek Jabłkowy (Apple Powder)",
        "desc": "Wyprodukowany ze świeżych jabłek, drobno zmielony, zachowujący łagodną słodycz, naturalny zapach jabłek i cenny błonnik pokarmowy (pektyny).",
        "details": {
          "applications": "• Smoothie, Koktajle Mleczne & Napoje\n• Piekarnictwo & Cukiernictwo\n• Desery, Lody & Jogurty\n• Napoje Błyskawiczne\n• Płatki Śniadaniowe, Granola & Żywność Funkcjonalna\n• Nutraceutyki & Suplementy\n• Składniki Smakowe & Aromatyzujące • Sosy, Nadzienia & Musy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie (Himachal Pradesh & Kaszmir)",
          "availableForms": ["Drobny Proszek Jabłkowy", "Niestandardowe Wielkości Cząstek", "Dostawy Masowe & Private Label"],
          "packaging": "Opakowania detaliczne 100 g / 250 g / 500 g / 1 kg • Opakowania masowe 5 kg / 10 kg / 20 kg / 25 kg • Worki laminowane spożywcze",
          "purity": "100% Czysty Proszek z Owoców Jabłka",
          "grade": "Food Grade / Jakość Eksportowa (Specyfikacje dostosowane do potrzeb kupującego)",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-orange": {
        "name": "Proszek Pomarańczowy (Orange Powder)",
        "desc": "Odwodniony proszek ze świeżych pomarańczy. Zachowuje żywy cytrusowy aromat, słodko-kwaśny orzeźwiający smak i bogactwo witaminy C.",
        "details": {
          "applications": "• Smoothie, Koktajle Mleczne & Napoje\n• Cukiernictwo & Piekarnictwo\n• Błyskawiczne Napoje w Proszku\n• Ciasta, Ciastka & Desery\n• Lody, Jogurty & Nabiał\n• Sosy, Polewy & Glazury\n• Mieszanki Przyprawowe & Aromatyzujące\n• Nutraceutyki & Żywność Funkcjonalna"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie (Zagłębie Pomarańczowe w Nagpur)",
          "availableForms": ["Drobny Proszek Pomarańczowy", "Niestandardowe Wielkości Cząstek", "Dostawy Masowe & Private Label"],
          "packaging": "Opakowania detaliczne 100 g / 250 g / 500 g / 1 kg • Opakowania masowe 5 kg / 10 kg / 20 kg / 25 kg • Worki barierowe spożywcze",
          "purity": "100% Proszek Pomarańczowy — Bez barwników, aromatów i konserwantów",
          "grade": "Food Grade / Jakość Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-lemon": {
        "name": "Proszek Cytrynowy (Lemon Powder)",
        "desc": "Wytwarzany z soczystych cytryn, delikatnie suszony i mielony w celu zachowania orzeźwiającej kwasowości, intensywnego zapachu skórki cytrynowej i czystego smaku.",
        "details": {
          "applications": "• Błyskawiczne Napoje, Soki & Koncentraty\n• Lemoniady & Napoje Izotoniczne\n• Desery, Lody & Jogurty\n• Sosy, Marynaty & Dressingi\n• Mieszanki Przypraw & Panierki\n• Wytrawne Przekąski\n• Cukiernictwo & Piekarnictwo"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek Cytrynowy", "Niestandardowe Wielkości Cząstek", "Dostawy Masowe & Private Label"],
          "packaging": "Opakowania detaliczne 100 g / 250 g / 500 g / 1 kg • Opakowania masowe 5 kg / 10 kg / 20 kg / 25 kg • Worki laminowane spożywcze",
          "purity": "100% Czysty Proszek Cytrynowy — Bez barwników, aromatów i konserwantów",
          "grade": "Food Grade / Jakość Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-dragonfruit": {
        "name": "Proszek ze Smoczego Owocu / Pitai (Dragon Fruit Powder)",
        "desc": "Proszek z czerwonego smoczego owocu o oszałamiającym, naturalnym purpurowo-różowym zabarwieniu, łagodnym smaku i bogactwie antyoksydantów (betacyjanin). Niezastąpiony naturalny superfood i barwnik.",
        "details": {
          "applications": "• Smoothie & Koktajle\n• Napoje Orzeźwiające\n• Żywność Funkcjonalna\n• Piekarnictwo & Cukiernictwo\n• Desery & Puddingi\n• Lody & Sorbet\n• Cukiernictwo\n• Formuły Nutraceutyczne\n• Naturalny Barwnik Spożywczy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Proszek Liofilizowany Freeze-Dried"],
          "packaging": "Atestowane opakowania spożywcze 1 kg • 5 kg • 10 kg • 25 kg • Dostępne opcje niestandardowe dla eksportu",
          "purity": "100% Czysty Proszek ze Smoczego Owocu – Bez Barwników, Aromatów i Konserwantów",
          "grade": "Food Grade / Jakość Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-jackfruit": {
        "name": "Proszek z Chlebowca / Jackfruita (Jackfruit Powder)",
        "desc": "Wytwarzany z dojrzałego, aromatycznego miąższu jackfruita. Starannie suszony, zachowuje słodki tropikalny aromat, żółtą barwę i cenne składniki odżywcze.",
        "details": {
          "applications": "• Cukiernictwo & Piekarnictwo\n• Smoothie, Shake'i & Napoje\n• Desery, Lody & Pudingi\n• Mieszanki Odżywcze\n• Przetwórstwo Spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wyselekcjonowane plantacje chlebowca, higieniczny proces przetwórczy",
          "availableForms": ["Drobny Proszek", "Proszek Liofilizowany Freeze-Dried"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg • Opakowania masowe na zamówienie w barierowych workach chroniących przed wilgocią",
          "purity": "100% Czysty Proszek z Jackfruita • Bez barwników • Bez konserwantów • Bez dodatków",
          "grade": "Food Grade • Jakość Eksportowa • Drobny Proszek • Dedykowany dla sektora B2B i przetwórstwa",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-chikoo": {
        "name": "Proszek z Pigwicy / Sawo (Chikoo / Sapota Powder)",
        "desc": "Proszek z owoców sawo (sapodilla / chikoo) o naturalnie karmelowo-miodowym smaku, słodkim aromacie i bogactwie składników mineralnych. Bardzo wygodny w dozowaniu.",
        "details": {
          "applications": "• Smoothie\n• Shake'i Mleczne\n• Napoje Orzeźwiające\n• Desery & Kremy\n• Lody\n• Wyroby Cukiernicze i Piekarnicze\n• Cukiernictwo\n• Mieszanki Odżywcze\n• Żywność Błyskawiczna\n• Naturalny Aromat Karmelowo-Owocowy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie — wiodące plantacje sawo, higieniczny proces produkcji",
          "availableForms": ["Drobny Proszek", "Proszek Liofilizowany Freeze-Dried"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 25 kg • Opakowania na zamówienie",
          "purity": "100% Czysty Proszek z Sawo • Bez sztucznych barwników i aromatów",
          "grade": "Food Grade • Jakość Premium • Klasa Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-coconut": {
        "name": "Proszek Kokosowy (Coconut Powder)",
        "desc": "Proszek kokosowy z dojrzałych orzechów kokosowych o bogatym kremowym smaku, aksamitnej konsystencji i głębokim zapachu kokosa. Znakomity do deserów, cukiernictwa i potraw curry.",
        "details": {
          "applications": "• Piekarnictwo & Cukiernictwo\n• Wyroby Cukiernicze\n• Tradycyjne Słodycze & Praliny\n• Desery\n• Czekolada & Polewy\n• Przekąski\n• Pikantne Sosy Curry\n• Zagęszczanie Potraw i Zup\n• Napoje Kokosowe\n• Mieszanki Błyskawiczne"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – certyfikowane plantacje palm kokosowych",
          "availableForms": ["Drobny Proszek", "Niestandardowe frakcje cząstek na życzenie"],
          "packaging": "Atestowane worki PP 25 kg z wkładką polietylenową • Opakowania Private Label • Dostawy masowe",
          "purity": "100% Czysty Kokos • Bez sztucznych barwników • Bez konserwantów • Higienicznie przetwarzany",
          "grade": "Food Grade • Jakość Eksportowa • Drobne Mielenie",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-fig": {
        "name": "Proszek Figowy (Fig Powder)",
        "desc": "Wytwarzany ze starannie wyselekcjonowanych suszonych fig. Charakteryzuje się naturalną słodyczą, wysoką zawartością błonnika pokarmowego i charakterystycznym aromatem w wygodnej sproszkowanej postaci.",
        "details": {
          "applications": "• Smoothie\n• Shake'i Mleczne\n• Piekarnictwo & Ciastka\n• Cukiernictwo\n• Desery\n• Napoje Prozdrowotne\n• Mieszanki Odżywcze\n• Żywność dla Dzieci\n• Produkty Wellness"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – ekologiczne uprawy fig, higieniczny proces przetwórczy",
          "availableForms": ["Drobny Proszek", "Proszek Liofilizowany Freeze-Dried"],
          "packaging": "• Atestowane worki PP/HDPE 25 kg z wkładką ochronną dla dostaw masowych • Opakowania na zamówienie",
          "purity": "• 100% Czysty Proszek Figowy • Bez Dodatku Cukru • Bez Barwników • Bez Aromatów • Bez Konserwantów",
          "grade": "Food Grade • Jakość Eksportowa • Zastosowanie Przemysłowe i Detaliczne",
          "minOrder": "100 Kilogramów"
        }
      },
      "fp-watermelon": {
        "name": "Proszek Arbuzowy (Watermelon Powder)",
        "desc": "W 100% naturalny proszek z dojrzałych arbuzów, suszony w kontrolowanych warunkach dla zachowania orzeźwiającego aromatu, różowej barwy i składników odżywczych. Do żywności, napojów, wellness i kosmetyków.",
        "details": {
          "applications": "• Smoothie\n• Napoje Orzeźwiające\n• Błyskawiczne Napoje w Proszku\n• Desery & Galaretki\n• Piekarnictwo\n• Suplementy Diety\n• Kompozycje Aromatyczne\n• Pielęgnacja Skóry & Kosmetyki"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – selekcjonowane uprawy arbuzów, sterylne przetwarzanie",
          "availableForms": ["Drobny Proszek", "Proszek Liofilizowany Freeze-Dried"],
          "packaging": "Atestowane opakowania spożywcze 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania na zamówienie",
          "purity": "100% proszek arbuzowy, bez barwników i sztucznych dodatków • Czystość ≥99% potwierdzona analizą partii",
          "grade": "Food Grade • Jakość Eksportowa • Zastosowanie Przemysłowe i Gastronomiczne",
          "minOrder": "100 Kilogramów"
        }
      },

      /* ==================== 4. MORINGA PRODUCTS ==================== */
      "m-leaf-powder": {
        "name": "Proszek z Liści Moringi (Moringa Leaf Powder)",
        "desc": "Drobny proszek wysokiej jakości produkowany ze świeżo zebranych liści moringi. Idealny do żywności funkcjonalnej, suplementów, nutraceutyków i formulacji ziołowych.",
        "details": {
          "applications": "• Smoothie & Napoje Prozdrowotne\n• Koktajle Odżywcze\n• Suplementy Diety\n• Żywność Funkcjonalna\n• Zupy, Sosy & Posypki\n• Nutraceutyki\n• Receptury Ziołowe"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Niestandardowy Rozmiar Mesh", "Dostawy Masowe"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg & 25 kg",
          "purity": "100% Czysty Proszek z Liści Moringi",
          "grade": "Food Grade / Jakość Eksportowa",
          "minOrder": "200 Kilogramów"
        }
      },
      "m-leaf-flakes": {
        "name": "Płatki z Liści Moringi (Moringa Leaf Flakes)",
        "desc": "Wyselekcjonowane suszone liście moringi pocięte na płatki (flakes), zachowujące naturalny zielony kolor i świeży aromat ziół.",
        "details": {
          "applications": "• Herbaty Ziołowe\n• Zupy & Wywary\n• Przyprawy i Posypki\n• Żywność Ekologiczna\n• Suplementy Odżywcze\n• Nutraceutyki\n• Mieszanki Surowcowe"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Suszone Płatki", "Niestandardowe Frakcje Cięcia"],
          "packaging": "100 g – 25 kg",
          "purity": "100% Czysta Moringa",
          "grade": "Food Grade / Jakość Eksportowa",
          "minOrder": "200 Kilogramów"
        }
      },
      "m-tea": {
        "name": "Ziołowa Herbata z Moringi (Moringa Tea)",
        "desc": "Suszone liście moringi jakości premium, przygotowane i pocięte specjalnie do parzenia aromatycznych naparów ziołowych bogatych w antyoksydanty.",
        "details": {
          "applications": "• Mieszanki Herbat Ziołowych\n• Napoje Wellness\n• Saszetki Herbaty (Teabags)\n• Herbata Sypana Liściasta (Loose-Leaf)\n• Napary Funkcjonalne"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Liście Sypane", "Cięte i Przesiewane (Cut & Sifted)", "Frakcja do Torebek Ekspresowych (Tea-Bag Grade)"],
          "packaging": "Opakowania detaliczne, torebki ekspresowe & opakowania hurtowe",
          "purity": "100% Czysta Moringa",
          "grade": "Food Grade / Jakość Eksportowa",
          "minOrder": "200 Kilogramów"
        }
      },
      "m-seed-powder": {
        "name": "Proszek z Nasion Moringi (Moringa Seed Powder)",
        "desc": "Drobno zmielony proszek z nasion moringi przeznaczony do specjalistycznych zastosowań w żywności funkcjonalnej, nutraceutykach i przemyśle.",
        "details": {
          "applications": "• Formuły Nutraceutyczne\n• Żywność Funkcjonalna\n• Badania & Surowce Farmaceutyczne\n• Wyselekcjonowane Receptury Ziołowe"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Drobny Proszek", "Specyfikacje na Zamówienie"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% Czysta Moringa",
          "grade": "Klasa Spożywcza / Przemysłowa zależnie od zastosowania",
          "minOrder": "200 Kilogramów"
        }
      },
      "m-seeds": {
        "name": "Nasiona Moringi (Moringa Seeds)",
        "desc": "Wyselekcjonowane nasiona moringi, dokładnie oczyszczone i posortowane. Zastosowanie w rolnictwie, siewie, tłoczeniu oleju oraz przetwórstwie przemysłowym.",
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Całe Nasiona", "Nasiona Oczyszczone i Sortowane"],
          "packaging": "1 kg, 5 kg, 10 kg, 25 kg & opakowania masowe",
          "purity": "100% Czysta Moringa",
          "grade": "Klasa Eksportowa",
          "minOrder": "200 Kilogramów"
        }
      },
      "m-seed-oil": {
        "name": "Olej z Nasion Moringi (Moringa Seed Oil / Ben Oil)",
        "desc": "Czysty, tłoczony olej z nasion moringi o wyjątkowej stabilności oksydacyjnej. Ceniony w kosmetykach przeciwstarzeniowych, pielęgnacji skóry i włosów.",
        "details": {
          "applications": "• Kosmetyki & Uroda\n• Formuły Pielęgnacji Skóry\n• Pielęgnacja Włosów\n• Kosmetyka Osobista\n• Naturalne Mieszanki Olejowe"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Olej Filtrowany", "Klasa Rafinowana / Kosmetyczna"],
          "packaging": "100 ml, 250 ml, 500 ml, 1 L, 5 L & beczki przemysłowe",
          "purity": "100% Czysty Olej z Moringi",
          "grade": "Klasa Kosmetyczna / Przemysłowa",
          "minOrder": "200 Kilogramów"
        }
      },
      "m-leaf-extract": {
        "name": "Ekstrakt z Liści Moringi (Moringa Leaf Extract)",
        "desc": "Skoncentrowany ekstrakt z liści moringi standaryzowany na zawartość bioaktywnych związków do zastosowań w nutraceutykach, suplementach i żywności funkcjonalnej.",
        "details": {
          "applications": "• Nutraceutyki\n• Suplementy Diety\n• Żywność Funkcjonalna\n• Receptury Ziołowe\n• Napoje Prozdrowotne"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Ekstrakt w Proszku", "Specyfikacje Standaryzowane na Życzenie"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% Czysta Moringa",
          "grade": "Klasa Spożywcza / Nutraceutyczna",
          "minOrder": "200 Kilogramów"
        }
      },
      "m-capsules": {
        "name": "Kapsułki / Tabletki z Moringi (Moringa Capsules / Tablets)",
        "desc": "Suplementy diety na bazie czystych liści moringi produkowane zgodnie z międzynarodowymi normami farmaceutycznymi i regulacjami prawnymi.",
        "details": {
          "applications": "• Suplementy Diety\n• Produkty Wellness\n• Marki Własne Nutraceutyczne (Private Label)"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Kapsułki", "Tabletki"],
          "packaging": "Butelki, słoiczki, kartony zbiorcze",
          "purity": "100% Czysta Moringa",
          "grade": "Klasa Suplementów Diety",
          "minOrder": "100 Kilogramów"
        }
      },

      /* ==================== 5. SEEDS CATEGORY ==================== */
      "sd-flax": {
        "name": "Siemię Lniane / Flax Seeds (Alsi)",
        "desc": "Siemię lniane (Linum usitatissimum), znane powszechnie jako Alsi, to nasiona oleiste o wyjątkowych wartościach odżywczych. Bogate w kwasy Omega-3 (ALA), błonnik pokarmowy, białko i minerały. Stosowane w piekarstwie, nutraceutykach, tłoczeniu oleju na zimno i przemyśle spożywczym. Oczyszczone i pakowane zgodnie z normami eksportowymi.",
        "details": {
          "applications": "• Piekarnictwo & Cukiernictwo\n• Płatki Śniadaniowe & Granola\n• Zdrowa Żywność & Suplementy Diety\n• Smoothie & Napoje Funkcjonalne\n• Tłoczenie Oleju na Zimno (Cold-Pressed)\n• Pasze dla Zwierząt & Drobiu\n• Przemysł Spożywczy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Całe Nasiona Lnu", "Siemię Lniane Brązowe", "Siemię Lniane Złote", "Mielone Siemię Lniane", "Olej Lniany Tłoczony na Zimno"],
          "packaging": "Worki PP 25 kg • Worki PP 50 kg • Worki laminowane HDPE • Worki papierowe spożywcze • Big Bag (500–1000 kg) • Opakowania Private Label",
          "purity": "• 99% – 99,99% • Wilgotność: Maksymalnie 8%",
          "grade": "Czyszczone Maszynowo • Sortex Cleaned • Jakość Eksportowa",
          "minOrder": "500 Kilogramów"
        }
      },
      "sd-pumpkin": {
        "name": "Pestki Dyni / Pumpkin Seeds (Pepitas)",
        "desc": "Pestki dyni (Pepitas) to pożywne nasiona pozyskiwane z dyni najwyższej jakości. Obfitują w białko roślinne, zdrowe tłuszcze, magnez, cynk, żelazo i antyoksydanty. Zastosowanie w piekarnictwie, nutraceutykach, zdrowych przekąskach i sałatkach.",
        "details": {
          "applications": "• Zdrowe Przekąski\n• Piekarnictwo & Cukiernictwo\n• Płatki Śniadaniowe & Granola\n• Mieszanki Bakaliowe & Batony Energetyczne\n• Suplementy Nutraceutyczne\n• Sałatki & Posypki\n• Tłoczenie Oleju\n• Przemysł Spożywczy",
          "keyFeatures": "• Bogactwo Białka & Zdrowych Tłuszczów\n• Doskonałe Źródło Magnezu & Cynku\n• Wysoka Czystość i Jednolity Rozmiar\n• Higieniczny Proces Przetwórczy\n• Standardy Jakości Eksportowej\n• Dostawy Masowe w Opakowaniach na Zamówienie"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Pestki Dyni w Łupinie", "Pestki Dyni Łuskane (Kernels)", "Pestki Surowe", "Pestki Prażone"],
          "packaging": "Atestowane worki 10 kg • Worki PP 25 kg • Worki PP 50 kg • Worki laminowane HDPE • Big Bag (500–1000 kg) • Opakowania Private Label",
          "purity": "• 99% – 99,99% • Wilgotność: Maksymalnie 8%",
          "grade": "Czyszczone Maszynowo • Sortex Cleaned • Jakość Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "sd-sesame": {
        "name": "Nasiona Sezamu (Sesame Seeds)",
        "desc": "Sezam (Sesamum indicum) to jedna z najstarszych i najbardziej cenionych roślin oleistych świata. Zawiera dużo białka, zdrowych kwasów tłuszczowych, wapnia, żelaza i antyoksydantów. Wykorzystywany w piekarnictwie, produkcji chałwy, pasty tahini, oleju sezamowego i nutraceutykach.",
        "details": {
          "applications": "• Piekarnictwo & Cukiernictwo\n• Produkcja Pasty Tahini & Chałwy\n• Tłoczenie Zdrowego Oleju Jadalnego\n• Przekąski & Batony Energetyczne\n• Płatki Śniadaniowe & Musli\n• Posypki Kulinarno-Przyprawowe\n• Żywność Prozdrowotna & Nutraceutyki\n• Przemysł Przetwórstwa Spożywczego"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Biały Sezam Naturalny", "Biały Sezam Łuskany (Hulled)", "Czarny Sezam", "Brązowy Sezam", "Sezam Prażony", "Olej Sezamowy"],
          "packaging": "Worki 10 kg • Worki PP 25 kg • Worki PP 50 kg • Worki laminowane HDPE • Worki papierowe Kraft • Big Bag (500–1000 kg) • Opakowania Private Label",
          "purity": "• 99% – 99,99% • Wilgotność: Maksymalnie 8% • Domieszki: Maksymalnie 1%",
          "grade": "Czyszczone Maszynowo • Sortex Cleaned • Jakość Eksportowa",
          "minOrder": "500 Kilogramów"
        }
      },
      "sd-sunflower": {
        "name": "Pestki Słonecznika (Sunflower Seeds)",
        "desc": "Nasiona słonecznika (Helianthus annuus) to wyśmienita przekąska i cenny surowiec spożywczy o orzechowym smaku. Bogate w witaminę E, zdrowe tłuszcze nienasycone, magnez i selen. Szeroko stosowane w piekarnictwie, musli i tłoczeniu oleju.",
        "details": {
          "applications": "• Zdrowe Przekąski\n• Piekarnictwo & Cukiernictwo\n• Płatki Śniadaniowe & Granola\n• Mieszanki Bakaliowe & Batony Energetyczne\n• Sałatki & Posypki\n• Tłoczenie Oleju Słonecznikowego\n• Żywność Funkcjonalna\n• Przemysł Spożywczy\n• Karmy dla Ptaków i Zwierząt",
          "keyFeatures": "• Bogactwo Witaminy E & Zdrowych Tłuszczów\n• Wysoka Zawartość Białka Roślinnego & Błonnika\n• Jednolity Rozmiar Ziaren & Jakość Premium\n• Higienicznie Przetwarzane\n• Standardy Jakości Eksportowej\n• Dostawy Masowe w Opakowaniach Dedykowanych"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Nasiona Słonecznika w Łupinie", "Łuskane Ziarna Słonecznika", "Nasiona Surowe", "Nasiona Prażone", "Nasiona Solone", "Olej Słonecznikowy"],
          "packaging": "Worki 10 kg • Worki PP 25 kg • Worki PP 50 kg • Worki laminowane HDPE • Worki papierowe Kraft • Big Bag (500–1000 kg) • Opakowania Private Label",
          "purity": "• 99% – 99,99% • Wilgotność: Maksymalnie 8% • Domieszki: Maksymalnie 1%",
          "grade": "Czyszczone Maszynowo • Sortex Cleaned • Jakość Eksportowa",
          "minOrder": "500 Kilogramów"
        }
      },
      "sd-chia": {
        "name": "Nasiona Chia (Chia Seeds)",
        "desc": "Nasiona chia (Salvia hispanica) to ceniony superfood słynący z wyjątkowych właściwości odżywczych. Niezwykle bogate w kwasy Omega-3, rozpuszczalny błonnik, białko, wapń i antyoksydanty. Szeroko stosowane w napojach, puddingach, pieczywie i żywności prozdrowotnej.",
        "details": {
          "applications": "• Zdrowa Żywność & Superfoods\n• Smoothie & Napoje Funkcjonalne\n• Piekarnictwo & Cukiernictwo\n• Płatki Śniadaniowe & Granola\n• Batony Energetyczne & Przekąski\n• Puddingi & Desery Chia\n• Suplementy Nutraceutyczne\n• Przetwórstwo Spożywcze",
          "keyFeatures": "• Niezwykłe Bogactwo Kwasów Omega-3\n• Doskonałe Źródło Błonnika & Białka Roślinnego\n• Wysoka Zawartość Wapnia, Magnezu i Antyoksydantów\n• Naturalnie Bezglutenowe\n• Higieniczny Proces Przetwórczy\n• Standardy Jakości Eksportowej\n• Dostawy Hurtowe w Opakowaniach na Zamówienie"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Całe Czarne Nasiona Chia", "Całe Białe Nasiona Chia", "Organiczne Nasiona Chia", "Mielone Nasiona Chia", "Olej z Nasion Chia"],
          "packaging": "Worki 10 kg • Worki PP 25 kg • Worki PP 50 kg • Worki laminowane HDPE • Worki papierowe Kraft • Big Bag (500–1000 kg) • Opakowania Private Label",
          "purity": "• 99% – 99,99% • Wilgotność: Maksymalnie 8% • Domieszki: Maksymalnie 1%",
          "grade": "Czyszczone Maszynowo • Sortex Cleaned • Jakość Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "sd-watermelon": {
        "name": "Pestki Arbuza (Watermelon Seeds / Magaz)",
        "desc": "Pestki arbuza (Citrullus lanatus) to cenny surowiec spożywczy obfitujący w białko roślinne, nienasycone kwasy tłuszczowe, cynk, magnez i przeciwutleniacze. Wykorzystywane w piekarnictwie, wyrobach cukierniczych, tradycyjnych słodyczach indyjskich i zdrowych przekąskach.",
        "details": {
          "applications": "• Zdrowe Przekąski\n• Piekarnictwo & Cukiernictwo\n• Mieszanki Bakaliowe & Batony Energetyczne\n• Płatki Śniadaniowe & Granola\n• Sałatki & Posypki\n• Tradycyjne Słodycze & Desery\n• Suplementy Nutraceutyczne\n• Przemysł Spożywczy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Pestki Arbuza w Łupinie", "Łuskane Ziarna Arbuza (Magaz)", "Pestki Surowe", "Pestki Prażone", "Pestki Solone", "Olej z Pestek Arbuza"],
          "packaging": "Worki 10 kg • Worki PP 25 kg • Worki PP 50 kg • Worki laminowane HDPE • Worki papierowe Kraft • Big Bag (500–1000 kg) • Opakowania Private Label",
          "purity": "• 99% – 99,99% • Wilgotność: Maksymalnie 8% • Domieszki: Maksymalnie 1%",
          "grade": "Czyszczone Maszynowo • Sortex Cleaned • Jakość Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "sd-basil": {
        "name": "Nasiona Bazylii / Sabja (Basil Seeds / Sabja)",
        "desc": "Nasiona słodkiej bazylii (Ocimum basilicum), znane jako Sabja lub Biji Selasih, cenione są za silne właściwości chłodzące organizm oraz bogactwo błonnika pokarmowego, białka, wapnia i żelaza. Pęcznieją w wodzie tworząc żelową otoczkę. Niezbędne w napojach chłodzących, deserach Falooda, smoothie i nutraceutykach.",
        "details": {
          "applications": "• Napoje Funkcjonalne & Izotoniki\n• Desery Falooda & Tradycyjne Słodycze\n• Smoothie & Napoje Oczyszczające Detox\n• Dodatki do Lodów & Jogurtów\n• Piekarnictwo & Cukiernictwo\n• Suplementy Nutraceutyczne\n• Produkty Wspomagające Kontrolę Wagi\n• Przetwórstwo Spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Całe Nasiona Bazylii (Sabja)", "Czarne Nasiona Słodkiej Bazylii", "Czyszczone Maszynowo", "Sortex Cleaned", "Nasiona Organiczne", "Mielone Nasiona Bazylii"],
          "packaging": "Worki 10 kg • Worki PP 25 kg • Worki PP 50 kg • Worki laminowane HDPE • Worki papierowe Kraft • Big Bag (500–1000 kg) • Opakowania Private Label",
          "purity": "• 99% – 99,99% • Wilgotność: Maksymalnie 8% • Domieszki: Maksymalnie 1%",
          "grade": "Czyszczone Maszynowo • Sortex Cleaned • Jakość Eksportowa",
          "minOrder": "100 Kilogramów"
        }
      },
      /* ==================== 6. DEHYDRATED VEGETABLES ==================== */
      "dv-onion": {
        "name": "Suszona Cebula (Dehydrated Onion)",
        "desc": "Suszona cebula najwyższej jakości, przygotowywana z wyselekcjonowanych świeżych cebul. Proces dehydratacji pozwala zachować naturalny, słodkawy i wyrazisty smak oraz aromat cebuli, zapewniając długi okres przydatności i wygodę magazynowania.",
        "details": {
          "applications": "• Powszechnie stosowana w przetwórstwie spożywczym, produktach instant, zupach, sosach, bulionach, mieszankach przyprawowych, przekąskach, daniach gotowych, sektorze HoReCa i produkcji przemysłowej."
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wyselekcjonowane zagłębia upraw cebuli",
          "availableForms": ["Płatki Cebulowe (Flakes)", "Cebula Siekana (Chopped)", "Cebula Drobno Siekana (Minced)", "Grys Cebulowy (Granules)", "Proszek Cebulowy"],
          "packaging": "Atestowane opakowania spożywcze 5 kg, 10 kg, 20 kg i 25 kg lub worki zbiorcze z wkładką chroniącą przed wilgocią",
          "purity": "100% Czysta Cebula • Zachowany naturalny aromat & smak",
          "grade": "Food Grade, Jakość Eksportowa • Frakcje cięcia i specyfikacje na zamówienie",
          "minOrder": "100 Kilogramów"
        }
      },
      "dv-garlic": {
        "name": "Suszony Czosnek (Dehydrated Garlic)",
        "desc": "Suszony czosnek produkowany z wyselekcjonowanych świeżych ząbków czosnku, które są czyszczone, krojone, suszone i przetwarzane w warunkach higienicznych. Zachowuje ostry, wyrazisty zapach, pikantny smak i walory odżywcze świeżego czosnku przy długiej trwałości.",
        "details": {
          "applications": "• Przemysł Przetwórstwa Spożywczego\n• Mieszanki Przypraw & Seasoning\n• Dania Gotowe & Produkty do Samodzielnego Przyrządzenia\n• Zupy & Sosy\n• Przekąski & Wytrawne Chrupki\n• Zupki Błyskawiczne & Makarony\n• Przetwórstwo Mięsne & Drobiowe\n• Marynaty i Przetwory\n• Gastronomia & Catering"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie (Gudźarat, Madhya Pradesh i Radżastan)",
          "availableForms": ["Płatki Czosnkowe (Flakes)", "Czosnek Drobno Siekany (Minced)", "Grys Czosnkowy (Granules)", "Proszek Czosnkowy", "Czosnek Siekany (Chopped)", "Czosnek Śrutowany (Kibbled)"],
          "packaging": "Worki foliowe spożywcze 10 kg • Kartony z tektury falistej 20 kg • Worki HDPE 25 kg • Worki papierowe 25 kg z wkładką PE • Opakowania masowe i Private Label",
          "purity": "100% Czysty Czosnek • Higienicznie Przetwarzany",
          "grade": "Jakość Eksportowa Premium • Klasa A • Standard • Specyfikacje na Zamówienie",
          "minOrder": "100 Kilogramów"
        }
      },
      "dv-ginger": {
        "name": "Suszony Imbir (Dehydrated Ginger)",
        "desc": "Suszony imbir jakości premium wytwarzany z dojrzałych kłączy świeżego imbiru. Poddany kontrolowanemu suszeniu w celu zachowania ostrego, rozgrzewającego smaku, cytrusowo-korzennego aromatu i cennych właściwości funkcjonalnych.",
        "details": {
          "applications": "• Mieszanki przyprawowe i produkcja masali\n• Herbaty imbirowe i napoje instant\n• Zupy, sosy i wywary\n• Piekarnictwo, pierniki i herbatniki\n• Dania gotowe i zestawy obiadowe\n• Przyprawy stołowe i przekąski\n• Receptury ziołowe i wellness\n• Przemysł spożywczy i zastosowania przemysłowe"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie — wyselekcjonowane zagłębia upraw imbiru, higieniczne przetwarzanie",
          "availableForms": ["Proszek Imbirowy", "Płatki Imbirowe (Flakes)", "Grys Imbirowy (Granules)", "Plastry Imbiru (Slices)", "Kawałki Cięte"],
          "packaging": "1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Dostępne opakowania Private Label",
          "purity": "Jednolity kolor, aromat & smak • Niska wilgotność po dehydratacji",
          "grade": "Jakość Eksportowa Premium • Food Grade • Certyfikaty laboratoryjne i dokumentacja eksportowa na życzenie",
          "minOrder": "100 Kilogramów"
        }
      },
      "dv-tomato": {
        "name": "Suszone Pomidory (Dehydrated Tomato)",
        "desc": "Starannie wyselekcjonowane pomidory, myte, krojone i suszone w ściśle kontrolowanych warunkach dla zachowania naturalnej czerwieni, głębokiego smaku umami i likopenu.",
        "details": {
          "applications": "• Zupy, sosy, buliony, dania instant, dodatki do pizzy, makaronów, posypki przyprawowe, dania gotowe, przekąski, mieszanki przypraw i przemysłowe przetwórstwo spożywcze.",
          "shelfLifeStorage": "• Okres Przydatności: Standardowo 12–18 miesięcy w suchym, chłodnym miejscu w szczelnym opakowaniu.\n• Przechowywanie: Przechowywać w suchym i chłodnym miejscu, z dala od bezpośredniego światła słonecznego i wilgoci."
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Płatki Pomidorowe (Flakes)", "Plasterki Pomidora (Slices)", "Grys Pomidorowy (Granules)", "Proszek Pomidorowy", "Kawałki Pomidorów (Chunks)"],
          "packaging": "Atestowane worki lub kartony 10 kg / 20 kg / 25 kg z wkładką polietylenową • Opakowania na zamówienie",
          "purity": "100% Czysty Pomidor • Zachowany naturalny kolor, smak, aromat i składniki odżywcze",
          "grade": "Food Grade / Jakość Eksportowa (Specyfikacje niestandardowe na życzenie)",
          "minOrder": "100 Kilogramów"
        }
      },
      "dv-carrot": {
        "name": "Suszona Marchew (Dehydrated Carrot)",
        "desc": "Wytwarzana ze świeżej marchwi, myta, krojona i delikatnie suszona, aby zachować żywy pomarańczowy odcień, naturalną słodycz i beta-karoten. Oferuje długi termin przydatności i wygodę dozowania.",
        "details": {
          "applications": "• Zupy, sosy i buliony\n• Dania gotowe i żywność instant\n• Mieszanki przyprawowe i warzywne\n• Makarony, noodle i dania błyskawiczne\n• Słone przekąski i chrupki\n• Wytrawne wypieki piekarnicze\n• Żywność dla niemowląt i mieszanki odżywcze\n• Catering i przemysł przetwórstwa żywności"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Płatki Marchwiowe (Flakes)", "Grys z Marchwi (Granules)", "Proszek z Marchwi", "Plastry Marchwi (Slices)", "Kostka z Marchwi (Dices)"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, opakowania masowe 20–25 kg • Dostępne opakowania eksportowe na zamówienie",
          "purity": "Delikatnie Dehydratyzowana • Naturalny Kolor & Smak",
          "grade": "Food Grade Premium • Food Grade Standard • Klasa Przemysłowa • Dostępne specyfikacje niestandardowe",
          "minOrder": "100 Kilogramów"
        }
      },
      "dv-beetroot": {
        "name": "Suszony Burak (Dehydrated Beetroot)",
        "desc": "Wytwarzany z czerwonych buraków ćwikłowych suszonych w kontrolowanych warunkach, aby zredukować wilgoć z zachowaniem głębokiej rubinowej barwy, słodko-ziemistego smaku i właściwości prozdrowotnych.",
        "details": {
          "applications": "• Przemysł spożywczy i napojowy\n• Zupy, sosy i wywary\n• Wyroby piekarnicze i cukiernicze\n• Smoothie, soki i napoje prozdrowotne\n• Przyprawy i mieszanki warzywne\n• Naturalny barwnik spożywczy\n• Produkty instant\n• Przekąski i dania gotowe\n• Formuły nutraceutyczne i żywność funkcjonalna"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie — wyselekcjonowane uprawy buraka, higieniczne przetwarzanie",
          "availableForms": ["Płatki z Buraka (Flakes)", "Proszek z Buraka", "Grys z Buraka (Granules)", "Plastry z Buraka (Slices)", "Kostka z Buraka (Dices)"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Opakowania eksportowe z workiem wewnętrznym food-grade i workiem PP/HDPE",
          "purity": "Kontrolowany Proces Higieniczny • Zachowana Naturalna Barwa i Aromat",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Premium na życzenie • Specyfikacje dostosowane do wymagań",
          "minOrder": "100 Kilogramów"
        }
      },
      "dv-spinach": {
        "name": "Suszony Szpinak (Dehydrated Spinach)",
        "desc": "Starannie umyty, poselekcjonowany i wysuszony świeży szpinak. Zachowuje charakterystyczny zielony kolor, smak świeżych liści, aromat oraz cenne żelazo i chlorofil.",
        "details": {
          "applications": "• Płatki Szpinakowe (Spinach Flakes)\n• Grys Szpinakowy (Spinach Granules)\n• Proszek Szpinakowy (Spinach Powder)\n• Szpinak Siekany (Spinach Chopped)\n• Szpinak Kruszony (Spinach Crushed)",
          "storage": "• Przechowywać w suchym i chłodnym miejscu, z dala od bezpośredniego światła słonecznego i wilgoci."
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie — wyselekcjonowane plantacje szpinaku, kontrolowany proces higieniczny",
          "availableForms": ["Płatki Szpinakowe (Flakes)", "Grys Szpinakowy (Granules)", "Proszek Szpinakowy", "Szpinak Siekany (Chopped)", "Szpinak Kruszony (Crushed)"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Opakowania masowe według wymagań zamawiającego",
          "purity": "Naturalny Zielony Kolor i Pełnia Świeżego Smaku",
          "grade": "Food Grade • Jakość Eksportowa • Zastosowanie Przemysłowe/Handlowe • Specyfikacje na Zamówienie",
          "minOrder": "100 Kilogramów"
        }
      },
      "dv-cabbage": {
        "name": "Suszona Kapusta (Dehydrated Cabbage)",
        "desc": "Suszona kapusta biała wyprodukowana z dojrzałych główek kapusty poddanych higienicznej obróbce. Zachowuje naturalną chrupkość po rehydratacji, słodkawy smak i właściwości odżywcze bez konieczności chłodzenia.",
        "details": {
          "applications": "• Zupy błyskawiczne i mieszanki zupowe\n• Noodle, makarony i dania gotowe\n• Kwaszonki, pikle i chutney\n• Mieszanki przyprawowe i warzywne\n• Przyprawy do przekąsek\n• Sosy, buliony i bazy curry\n• Produkty spożywcze instant\n• Wytrawne wypieki i farsze\n• Przemysł spożywczy i gastronomia"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wyselekcjonowane regiony rolnicze, higieniczne suszenie",
          "availableForms": ["Płatki (Flakes)", "Grys (Granules)", "Proszek", "Plasterki (Slices)", "Kostka (Dices)"],
          "packaging": "5 kg, 10 kg, 20 kg, 25 kg, 50 kg • Dostępne opakowania niestandardowe",
          "purity": "Oczyszczona, Krojona & Suszona • Naturalny Smak i Barwa",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Premium • Dostawy Hurtowe i Przemysłowe • Specyfikacje na Zamówienie",
          "minOrder": "100 Kilogramów"
        }
      },

      /* ==================== 7. DEHYDRATED FRUITS ==================== */
      "df-banana": {
        "name": "Suszone Plastry Banana (Banana Slices)",
        "desc": "Przygotowane z dojrzałych bananów, łagodnie suszone dla zachowania naturalnej słodyczy, aromatu, jasnej barwy i wartości odżywczych. Wygodne w użyciu i trwałe.",
        "details": {
          "applications": "• Płatki śniadaniowe\n• Granola & musli\n• Mieszanki studenckie & trail mix\n• Piekarnictwo & cukiernictwo\n• Wyroby cukiernicze\n• Zdrowe przekąski\n• Smoothie\n• Desery\n• Żywność dla dzieci\n• Przetwórstwo spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wyselekcjonowane plantacje bananów.",
          "availableForms": ["Plastry (Slices)", "Chipsy (Chips)", "Kostka (Dices)", "Kawałki (Pieces)", "Płatki (Flakes)", "Proszek"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-mango": {
        "name": "Suszone Plastry Mango (Mango Slices)",
        "desc": "Wytwarzane z dojrzałych indyjskich owoców mango. Zachowują słodki, tropikalny smak, intensywny aromat i słoneczny złocisty kolor.",
        "details": {
          "applications": "• Zdrowe przekąski\n• Mieszanki studenckie\n• Płatki śniadaniowe\n• Cukiernictwo & ciasta\n• Słodycze & żelki\n• Desery\n• Smoothie\n• Napoje\n• Przetwory owocowe\n• Przetwórstwo spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wiodące plantacje mango.",
          "availableForms": ["Płatki (Flakes)", "Kawałki (Pieces)", "Proszek", "Plastry (Slices)", "Kostka (Dices)", "Grube Kawałki (Chunks)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-pineapple": {
        "name": "Suszone Plastry Ananasa (Pineapple Slices)",
        "desc": "Wyprodukowane z soczystych ananasów, suszone w kontrolowanych warunkach, zachowujące słodko-kwaśną tropikalną nutę i naturalny aromat.",
        "details": {
          "applications": "• Piekarnictwo & ciasta\n• Wyroby cukiernicze\n• Płatki śniadaniowe\n• Granola\n• Mieszanki bakaliowe\n• Desery\n• Przekąski owocowe\n• Napoje orzeźwiające\n• Mieszanki suszonych owoców\n• Wyroby jogurtowe\n• Przetwórstwo spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – plantacje ananasów.",
          "availableForms": ["Płatki (Flakes)", "Grube Kawałki (Chunks)", "Proszek", "Plastry (Slices)", "Kostka (Dices)", "Kawałki (Pieces)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-apple": {
        "name": "Suszone Plastry Jabłka (Apple Slices)",
        "desc": "Wytwarzane ze świeżych jabłek, krojone i suszone z zachowaniem chrupkości, naturalnego aromatu oraz witamin.",
        "details": {
          "applications": "• Płatki śniadaniowe\n• Granola\n• Ciasta & piekarnictwo\n• Cukiernictwo\n• Mieszanki przekąskowe\n• Mieszanki herbat owocowych\n• Desery\n• Mieszanki owocowe\n• Musy & nadzienia jabłkowe\n• Przetwórstwo żywności"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wyselekcjonowane sady jabłkowe.",
          "availableForms": ["Płatki (Flakes)", "Grube Kawałki (Chunks)", "Proszek", "Plastry (Slices)", "Kostka (Dices)", "Kawałki (Pieces)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-papaya": {
        "name": "Suszone Plastry Papai (Papaya Slices)",
        "desc": "Suszona papaja powstaje z dojrzałych owoców, dając słodkie, mięsiste i trwałe plastry owocowe.",
        "details": {
          "applications": "• Piekarnictwo & ciasta\n• Wyroby cukiernicze\n• Mieszanki suszonych owoców\n• Płatki śniadaniowe\n• Granola & musli\n• Trail mix\n• Desery\n• Zdrowe przekąski\n• Napoje\n• Produkcja żywności"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wyselekcjonowane uprawy papai.",
          "availableForms": ["Płatki (Flakes)", "Grube Kawałki (Chunks)", "Proszek", "Plastry (Slices)", "Kostka (Dices)", "Kawałki (Pieces)", "Sześciany (Cubes)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-strawberry": {
        "name": "Suszone Plastry Truskawki (Strawberry Slices)",
        "desc": "Suszone truskawki przygotowywane z aromatycznych owoców truskawki, zachowujące głęboki czerwony kolor, słodko-kwaśny smak i urzekający zapach.",
        "details": {
          "applications": "• Płatki śniadaniowe\n• Granola\n• Ciasta & wyroby piekarnicze\n• Cukiernictwo\n• Czekolady & praliny\n• Desery\n• Jogurty\n• Lody\n• Smoothie\n• Mieszanki przekąskowe\n• Zastosowania w napojach"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – plantacje truskawek.",
          "availableForms": ["Płatki (Flakes)", "Połówki (Halves)", "Proszek", "Plastry (Slices)", "Kostka (Dices)", "Kawałki (Pieces)", "Kruszone (Crushed)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-guava": {
        "name": "Suszone Plastry Guawy (Guava Slices)",
        "desc": "Przygotowane z wyselekcjonowanych owoców guawy, suszone higienicznie, dające mięsiste plastry o urzekającym zapachu i słodkim smaku.",
        "details": {
          "applications": "• Przekąski owocowe\n• Mieszanki suszonych owoców\n• Płatki śniadaniowe\n• Granola\n• Piekarnictwo & ciasta\n• Cukiernictwo\n• Napoje owocowe\n• Desery\n• Smoothie\n• Przetwórstwo żywności"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – plantacje guawy.",
          "availableForms": ["Płatki (Flakes)", "Grube Kawałki (Chunks)", "Proszek", "Plastry (Slices)", "Kostka (Dices)", "Kawałki (Pieces)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-Orange": {
        "name": "Suszone Plastry Pomarańczy (Orange Slices)",
        "desc": "Wytwarzane ze świeżych pomarańczy. Zachowują naturalny, rześki aromat cytrusowy i wyrazisty smak. Znakomite do herbat, koktajli i dekoracji.",
        "details": {
          "applications": "• Mieszanki herbat owocowych & ziołowych\n• Napoje orzeźwiające\n• Piekarnictwo & wyroby cukiernicze\n• Cukiernictwo\n• Desery\n• Płatki śniadaniowe\n• Mieszanki przekąskowe\n• Garnish do koktajli i potraw\n• Sosy i dressingi\n• Przyprawy\n• Przetwórstwo spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wiodące plantacje pomarańczy.",
          "availableForms": ["Płatki (Flakes)", "Plastry Całe Koła (Wheels)", "Proszek", "Plastry (Slices)", "Skórka Otarte Zest (Zest)", "Kawałki (Pieces)", "Skórka Pomarańczowa (Peel)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-Lemon": {
        "name": "Suszone Plastry Cytryny (Lemon Slices)",
        "desc": "Starannie suszone plastry cytryn, idealne jako dodatek do herbat, wód smakowych i dekoracji kulinarnych o intensywnym zapachu i kwaskowatym smaku.",
        "details": {
          "applications": "• Herbaty i napary ziołowe\n• Napoje orzeźwiające & woda smakowa\n• Piekarnictwo & ciasta\n• Cukiernictwo\n• Mieszanki przyprawowe\n• Sosy & dressingi\n• Marynaty do mięs i ryb\n• Desery\n• Dekoracja napojów (Garnish)\n• Przetwórstwo spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – plantacje cytryn.",
          "availableForms": ["Plastry (Slices)", "Plastry Koła (Wheels)", "Kawałki (Pieces)", "Skórka Otarte Zest (Zest)", "Skórka Cytrynowa (Peel)", "Płatki (Flakes)", "Proszek"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-Watermelon": {
        "name": "Suszone Plastry Arbuza (Watermelon Slices)",
        "desc": "Plastry arbuza poddane kontrolowanej dehydratacji, tworzące oryginalną przekąskę owocową o słodkim smaku i atrakcyjnym wyglądzie.",
        "details": {
          "applications": "• Zdrowe przekąski owocowe\n• Trail mix\n• Płatki śniadaniowe\n• Granola\n• Wyroby cukiernicze\n• Piekarnictwo & ciastka\n• Desery\n• Napoje owocowe\n• Mieszanki owocowe\n• Przemysł spożywczy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wyselekcjonowane uprawy arbuzów.",
          "availableForms": ["Plastry (Slices)", "Kostka (Dices)", "Sześciany (Cubes)", "Kawałki (Pieces)", "Płatki (Flakes)", "Proszek"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-Jackfruit": {
        "name": "Suszone Kawałki Jackfruita (Jackfruit Slices)",
        "desc": "Kawałki dojrzałego jackfruita suszone powoli, zachowujące tropikalny aromat, intensywną słodycz i charakterystyczną mięsistą strukturę.",
        "details": {
          "applications": "• Przekąski owocowe\n• Trail mix\n• Płatki śniadaniowe\n• Granola\n• Piekarnictwo\n• Wyroby cukiernicze\n• Desery\n• Mieszanki bakalii\n• Napoje\n• Przemysł spożywczy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wiodące plantacje chlebowca.",
          "availableForms": ["Plastry (Slices)", "Grube Kawałki (Chunks)", "Kawałki (Pieces)", "Kostka (Dices)", "Płatki (Flakes)", "Kruszone (Crushed)", "Proszek"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-Amla": {
        "name": "Suszone Plastry Amli (Amla Slices)",
        "desc": "Plastry owoców amli (agrestu indyjskiego), naturalnie bogate w witaminę C i polifenole, o cierpko-orzeźwiającym smaku. Ceniony składnik fitoterapii.",
        "details": {
          "applications": "• Produkty ziołowe\n• Żywność funkcjonalna\n• Zdrowe przekąski\n• Cukierki ziołowe\n• Napoje prozdrowotne\n• Herbaty ziołowe\n• Produkty dietetyczne\n• Mieszanki owocowe\n• Przetwórstwo spożywcze"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wyselekcjonowane sady amli.",
          "availableForms": ["Plastry (Slices)", "Kawałki (Pieces)", "Kostka (Dices)", "Płatki (Flakes)", "Kruszone (Crushed)", "Proszek"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-Coconut": {
        "name": "Suszony Kokos (Dehydrated Coconut)",
        "desc": "Suszony miąższ z dojrzałych orzechów kokosowych o bogatym smaku i urzekającym zapachu. Niezastąpiony w cukiernictwie i daniach orientalnych.",
        "details": {
          "applications": "• Piekarnictwo & ciasta\n• Wyroby cukiernicze\n• Czekolada & praliny\n• Płatki śniadaniowe\n• Granola\n• Desery\n• Curry & dania wytrawne\n• Przekąski\n• Wyroby kokosowe\n• Przemysł spożywczy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – certyfikowane plantacje kokosowe.",
          "availableForms": ["Wiórki Kokosowe (Desiccated)", "Płatki (Flakes)", "Chipsy (Chips)", "Wiórki Grube (Shreds)", "Plastry (Slices)", "Kostka (Dices)", "Proszek"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-Kiwi": {
        "name": "Suszone Plastry Kiwi (Kiwi Slices)",
        "desc": "Suszone plastry kiwi o żywej zielonej barwie, słodko-kwaśnym smaku i elastycznej konsystencji. Znakomite jako przekąska i do dekoracji ciast.",
        "details": {
          "applications": "• Sereal\n• Granola\n• Trail mix\n• Produkty roti & kue\n• Kembang gula\n• Makanan penutup\n• Yoghurt\n• Es krim\n• Smoothie\n• Camilan buah\n• Aplikasi pengolahan makanan"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – wyselekcjonowane sady kiwi.",
          "availableForms": ["Plastry (Slices)", "Kostka (Dices)", "Kawałki (Pieces)", "Grube Kawałki (Chunks)", "Płatki (Flakes)", "Kruszone (Crushed)", "Proszek"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },
      "df-Pomegranate": {
        "name": "Suszone Ziarna Granatu (Pomegranate Arils)",
        "desc": "Suszone ziarna granatu (arils) o rubinowym kolorze i wyrazistym słodko-cierpkim smaku. Obfitują w przeciwutleniacze. Doskonałe do musli, sałatek i czekolad.",
        "details": {
          "applications": "• Płatki śniadaniowe\n• Granola\n• Mieszanki bakaliowe\n• Piekarnictwo & ciasta\n• Wyroby cukiernicze\n• Desery\n• Napoje orzeźwiające\n• Mieszanki herbat owocowych\n• Przekąski\n• Przetwory owocowe\n• Przemysł spożywczy"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie – plantacje granatu.",
          "availableForms": ["Całe Ziarna (Arils)", "Nasiona Suszone", "Kawałki (Pieces)", "Płatki (Flakes)", "Kruszone (Crushed)", "Proszek"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Opakowania masowe na zamówienie",
          "purity": "Bez Dodatku Cukru, Siarczynów i Barwników",
          "grade": "Food Grade • Jakość Eksportowa • Klasa Przemysłowa / Handlowa",
          "minOrder": "100 Kilogramów"
        }
      },

      /* ==================== 8. PANCHGAVYA & GOMAY PRODUCTS ==================== */
      "pg-ganesh": {
        "name": "Rzeźba Gomay Ganesha (Gomay Ganesh)",
        "desc": "Gomay Ganesha to tradycyjna, ręcznie wykonana figurka Ganeshy z czystego krowiego nawozu (Gomay) i naturalnych spoiw roślinnych. Łączy indyjską sztukę sakralną z ekologicznym świętowaniem.",
        "details": {
          "applications": "• Festiwal Ganesh Chaturthi\n• Domowe pudże i modlitwy\n• Ołtarzyki biurowe i gabinety\n• Święta i uroczystości\n• Podarunki duchowe\n• Ekologiczne ceremonie",
          "benefits": "• Wspiera ekologiczne, bezodpadowe świętowanie\n• Wykonana w 100% z naturalnych surowców\n• Rękodzieło o wysokiej wartości artystycznej\n• Znakomita na święty dar i do devocjonalii\n• Całkowicie biodegradowalna alternatywa dla figur gipsowych"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Wysokość 2 Cale", "Wysokość 3 Cale", "Wysokość 7 Cali", "Wzory i wymiary na zamówienie"],
          "packaging": "Indywidualne opakowanie ochronne • Pudełko upominkowe • Opakowania zbiorcze • Eksportowe kartony ochronne",
          "purity": "Naturalne • Ekologiczne • Rękodzieło",
          "grade": "Jakość Tradycyjna",
          "minOrder": "100 Sztuk"
        }
      },
      "pg-shreeyantra": {
        "name": "Gomay Shree Yantra",
        "desc": "Gomay Shree Yantra to sakralny element dekoracji duchowej wykonany tradycyjnie z Gomay i naturalnych składników, inspirowany świętą geometrią i wedyjską tradycją Indii.",
        "details": {
          "applications": "• Pokoje do pudży i ołtarze\n• Harmonijna dekoracja domu\n• Gabinety & biura\n• Świątynie i miejsca modlitwy\n• Sale do medytacji i jogi\n• Uświęcone dary duchowe",
          "benefits": "• Tradycyjna dekoracja przynosząca harmonię i pomyślność\n• Uświęcone naturalne rękodzieło\n• Idealna do przestrzeni medytacji i modlitwy\n• Piękny i głęboki podarunek kulturowy\n• Wybór w pełni przyjazny dla środowiska"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Wymiar standardowy", "Format do powieszenia na ścianie", "Format stojący na biurko", "Wymiary i wzory na zamówienie"],
          "packaging": "Indywidualne opakowanie ochronne • Pudełko upominkowe • Opakowania masowe • Opakowania eksportowe",
          "purity": "Naturalne • Ekologiczne • Rękodzieło",
          "grade": "Jakość Tradycyjna",
          "minOrder": "100 Sztuk"
        }
      },
      "pg-shubhlabh": {
        "name": "Gomay Shubh Labh",
        "desc": "Gomay Shubh Labh to tradycyjna zawieszka ścienna symbolizująca pomyślność, obfitość i szczęście. Wykonywana ręcznie z uświęconego Gomay i naturalnych barwników.",
        "details": {
          "applications": "• Dekoracja drzwi wejściowych do domu\n• Ołtarze domowe i przestrzenie pudży\n• Wejścia do sklepów i lokali handlowych\n• Biura i gabinety\n• Dekoracje świąteczne na Diwali\n• Upominki świąteczne",
          "benefits": "• Tradycyjny symbol pomyślności i błogosławieństwa\n• Idealny na święta i ceremonie powitalne\n• Wykonany z czystych, naturalnych surowców\n• Doskonały jako upominek świąteczny\n• Ekologiczny wystrój domu"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Komplet Shubh Labh", "Zawieszki ścienne", "Dekoracja futryny drzwi", "Format na biurko", "Wzory niestandardowe"],
          "packaging": "Opakowanie jednostkowe • Pudełko prezentowe • Pakiety zestawów • Opakowania zbiorcze • Kartony eksportowe",
          "purity": "Naturalne • Ekologiczne • Rękodzieło",
          "grade": "Jakość Tradycyjna",
          "minOrder": "100 Zestawów"
        }
      },
      "pg-mobilestand": {
        "name": "Ekologiczna Podstawka pod Telefon Gomay (Gomay Mobile Stand)",
        "desc": "Gomay Mobile Stand to funkcjonalny, przyjazny środowisku gadżet wykonany ręcznie z Gomay i naturalnych spoiw. Łączy tradycyjne rzemiosło z praktycznym zastosowaniem biurowym.",
        "details": {
          "applications": "• Podstawka pod smartfon\n• Zastosowanie domowe\n• Biurko w pracy\n• Elegancka dekoracja biurowa\n• Stół do nauki\n• Prezenty korporacyjne i okolicznościowe",
          "benefits": "• Praktyczny, stabilny produkt do codziennego użytku\n• Ekologiczny surowiec bezpieczny dla natury\n• Unikalny i estetyczny design\n• Wprowadza naturalne ciepło do wnętrza\n• Wspaniały pomysł na prezent w duchu eko"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Standardowa podstawka", "Układ horyzontalny", "Układ wertykalny", "Kształty i grawerunki na zamówienie"],
          "packaging": "Jednostkowe opakowanie ochronne • Pudełko upominkowe • Opakowania masowe • Opakowania eksportowe",
          "purity": "Naturalne • Ekologiczne • Rękodzieło",
          "grade": "Tradycyjne Rzemiosło Artystyczne",
          "minOrder": "100 Sztuk"
        }
      },
      "pg-antiradiation": {
        "name": "Płytka Antyradiacyjna Gomay (Gomay Anti-Radiation Chip)",
        "desc": "Gomay Anti-Radiation Chip to dyskretny element ochronny wykonany z oczyszczonego Gomay, przeznaczony do umieszczenia w pobliżu urządzeń elektronicznych w duchu tradycyjnego stylu życia.",
        "details": {
          "applications": "• Smartfony i telefony komórkowe\n• Laptopy & komputery PC\n• Biurka ze sprzętem elektronicznym\n• Dekoracja domu i biura\n• Drobne podarunki",
          "benefits": "• Kompaktowy rozmiar i łatwość montażu\n• Tradycyjny produkt na bazie naturalnego Gomay\n• Ciekawy dodatek do zdrowego stylu życia\n• Naturalna koncepcja eko-ochrony\n• Świetny jako upominek"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Okrągła", "Kwadratowa", "Formy dekoracyjne", "Wzory niestandardowe"],
          "packaging": "Woreczek jednostkowy • Pudełko indywidualne • Opakowanie prezentowe • Opakowania zbiorcze • Eksport",
          "purity": "Naturalne • Ekologiczne • Rękodzieło",
          "grade": "Jakość Tradycyjna",
          "minOrder": "500 Sztuk"
        }
      },
      "pg-dhoop": {
        "name": "Kadzidła Dhoop Panchgavya (Panchgavya Dhoop)",
        "desc": "Panchgavya Dhoop to tradycyjne naturalne kadzidła dhoop wytwarzane z bazy Panchgavya i szlachetnych żywic leśnych. Inspirowane wedyjskimi rytuałami oczyszczania przestrzeni świętym dymem.",
        "details": {
          "applications": "• Ceremonie Pudży\n• Medytacja & Joga\n• Ołtarzyki domowe i kapliczki\n• Świątynie i aśramy\n• Naturalna aromaterapia wnętrz\n• Rytuały duchowe\n• Tradycyjne obrzędy wedyjskie",
          "benefits": "• Głęboki, uziemiający zapach oczyszczający atmosferę\n• Tworzy uświęconą aurę spokoju i skupienia\n• Łatwe i wygodne w rozpalaniu\n• Czysty, w 100% naturalny skład bez syntetycznych aromatów\n• Idealne do codziennej modlitwy i na święta"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Pałeczki Dhoop (Sticks)", "Stożki Dhoop (Cones)", "Kubeczki Dhoop (Cups)", "Tabliczki Dhoop", "Formy niestandardowe"],
          "packaging": "10 szt. • 20 szt. • 50 szt. • 100 szt. • 250 g • 500 g • Opakowania zbiorcze • Kartony eksportowe",
          "purity": "Naturalne • Ekologiczne",
          "grade": "Klasa Sakralno-Rytualna",
          "minOrder": "200 Pudełek"
        }
      },
      "pg-diya": {
        "name": "Lampki Diya Panchgavya (Panchgavya Diya)",
        "desc": "Panchgavya Diya to tradycyjne kaganki oliwne formowane ręcznie z uświęconej mieszanki Panchgavya. Podczas spalania ulegają powolnej, czystej utylizacji, oczyszczając powietrze.",
        "details": {
          "applications": "• Święto Diwali\n• Codzienne nabożeństwa Pudża\n• Ceremonie religijne i ognie ofiarne\n• Świątynie i miejsca kultu\n• Ozdoba ołtarzyków domowych\n• Upominki festiwalowe",
          "benefits": "• Wspaniałe do tradycyjnych świąt i obrzędów\n• W 100% naturalne rękodzieło\n• Ekologiczne, biodegradowalne rozwiązanie na święta\n• Przepiękny dar duchowy\n• Szlachetna tradycyjna estetyka"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Pojedyncza Diya", "Zestawy Diya", "Diya Ozdobna", "Świąteczny Zestaw Prezentowy", "Wzory na zamówienie"],
          "packaging": "Pojedyncze opakowanie • Zestawy 2/4/6/12 • Pudełko upominkowe • Opakowania zbiorcze • Opakowania świąteczne",
          "purity": "Naturalne • Ekologiczne • Rękodzieło",
          "grade": "Jakość Tradycyjna",
          "minOrder": "500 Sztuk"
        }
      },
      "pg-havansamagri": {
        "name": "Panchgavya Havan Samagri",
        "desc": "Panchgavya Havan Samagri to tradycyjna sakralna mieszanka do ofiar ogniowych przygotowana ze składników Panchgavya, wyselekcjonowanych ziół leczniczych i naturalnych żywic do rytuałów Havan, Jadźna i wedyjskich obrzędów ogniowych.",
        "details": {
          "applications": "• Rytuały Havan\n• Ceremonie Jadźna (Yajna)\n• Pudża i ogień ofiarny\n• Uroczystości religijne\n• Obrzędy świątynne\n• Tradycyjne rytuały wedyjskie",
          "benefits": "• Autentyczna tradycyjna kompozycja obrzędowa\n• Wykonana ze szlachetnych ziół i oczyszczonych żywic naturalnych\n• Opracowana specjalnie na ofiary do świętego ognia\n• Oczyszcza powietrze i roztacza kojący, podniosły zapach"
        },
        "pricing": "Skontaktuj się z Działem Handlowym",
        "spec": {
          "origin": "Indie",
          "availableForms": ["Proszek", "Grys", "Mieszanka Ziołowa", "Tradycyjna Kompozycja Havan", "Receptury Niestandardowe"],
          "packaging": "500 g • 1 kg • 5 kg • Worki zbiorcze 25 kg",
          "purity": "Naturalna • Czysta Mieszanka Rytualna",
          "grade": "Klasa Rytualna • Jakość Eksportowa",
          "minOrder": "200 Kilogramów"
        }
      }
    }
  }
};
