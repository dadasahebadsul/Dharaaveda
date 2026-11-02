import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// Woordenboek voor thema-vertalingen (Topic Translations Mapping in Dutch)
const TOPIC_TRANSLATIONS_NL: Record<string, string> = {
  "All": "Alle",
  "Addiction": "Verslaving & Afhankelijkheid",
  "ADHD": "ADHD",
  "Aggression": "Agressie & Woede",
  "Agitation": "Agitatie & Rusteloosheid",
  "Alertness": "Alertheid & Helderheid",
  "Allergies": "Allergieën",
  "Anger": "Woede & Boosheid",
  "Ankle Ache": "Enkelpijn",
  "Anxiety": "Angst & Onrust",
  "Anxity": "Angsttoestanden",
  "Arguing": "Ruzie & Conflicten",
  "Attention": "Aandacht & Concentratie",
  "Autism": "Autisme-begeleiding",
  "Back pain": "Rugpijn",
  "Balance": "Balans & Harmonie",
  "Behavioral patterns": "Gedragspatronen",
  "Bitterness": "Verbittering",
  "Bloating": "Opgeblazen gevoel",
  "Blood pressure": "Bloeddruk",
  "Blood sugar": "Bloedsuiker",
  "Body aches": "Lichaamspijnen",
  "Body itching": "Lichaamsjeuk",
  "Breathing difficulty": "Ademhalingsmoeilijkheden",
  "Calm": "Rust",
  "Calmness": "Kalmte",
  "Cold": "Verkoudheid",
  "Concentration": "Concentratie",
  "Confidence": "Zelfvertrouwen",
  "Confusion": "Verwarring",
  "Consultation": "Consultatie",
  "Control": "Zelfbeheersing",
  "Course": "Therapieverloop",
  "Covid": "Covid-herstel",
  "CP": "Cerebrale Parese (CP)",
  "Crying": "Huilerigheid",
  "Dementia": "Dementie",
  "Depression": "Depressie",
  "Detachment": "Loslaten & Onthechting",
  "Diabetes": "Diabetes",
  "Disinterested": "Desinteresse & Onverschilligheid",
  "Disrespect": "Gebrek aan respect",
  "Emergency": "Noodsituatie & Crisisopvang",
  "Emoions": "Emoties",
  "Emotion": "Emotie",
  "Emotional connection": "Emotionele verbinding",
  "Emotional Imbalance": "Emotionele disbalans",
  "Emotions": "Gevoelens",
  "Enthusiastic": "Enthousiasme",
  "Epilepsy": "Epilepsie",
  "Exhaustion": "Uitputting & Oververmoeidheid",
  "Extra marital affair": "Relatieproblemen",
  "Extreme stress": "Extreme stress",
  "Facial patches": "Vlekken in het gezicht",
  "Fear": "Vrees",
  "Fears": "Angsten",
  "Fever": "Koorts",
  "Food poisoning": "Voedselvergiftiging",
  "Grateful": "Dankbaarheid",
  "Guilt": "Schuldgevoel",
  "Hair loss": "Haaruitval",
  "Hairfall": "Haarverlies",
  "Happiness": "Geluk & Levensvreugde",
  "Headache": "Hoofdpijn",
  "Hyper": "Hyperactiviteit",
  "Illusion": "Illusies & Waanbeelden",
  "Impatient": "Ongeduld",
  "Improve cource": "Verbetering gedurende het traject",
  "Insomnia": "Slapeloosheid (Insomnia)",
  "Interactive": "Interactief",
  "Kidney stone": "Nierstenen",
  "Knee arthritis": "Knie-artrose",
  "Knee operation": "Knieoperatie",
  "Lack of motivation": "Gebrek aan motivatie",
  "Loss of cartilage": "Kraakbeenverlies",
  "Low BP": "Lage bloeddruk",
  "Low confidence": "Laag zelfbeeld",
  "Maigrain": "Migraine",
  "Medicine": "Geneeskunde & Medicatie",
  "Menopause": "Overgang & Menopauze",
  "Mental issues": "Mentale problemen",
  "Migraine": "Migraine",
  "Mouth burning sensation": "Brandend mondgevoel",
  "Mouth swollen": "Gezwollen mond",
  "Negativity": "Negativiteit",
  "Not Stepping": "Handelingsverlegenheid / Blokkades",
  "OCD": "OCD (Dwangstoornis)",
  "Overtired": "Oververmoeid",
  "Pain": "Pijn",
  "Panic attacks": "Paniekaanvallen",
  "Past trauma": "Verleden trauma",
  "Patience": "Geduld",
  "Physical issues": "Lichamelijke klachten",
  "Positive": "Positiviteit",
  "Quick response": "Snel resultaat",
  "Regret": "Spijt & Berouw",
  "Relationship issues": "Relatieproblemen",
  "Relationship probelms": "Partnerschapsproblemen",
  "Remedies": "Natuurlijke remedies",
  "Remedy": "Remedie & Remedie-essence",
  "Remedy result": "Resultaat van de behandeling",
  "Rescue": "Eerste hulp / Rescue",
  "Rescue remedy": "Rescue Remedy (Noodremedie)",
  "Rude": "Brutaliteit & Scherpheid",
  "Running nose": "Loopneus",
  "Sadness": "Verdriet & Somberheid",
  "Screen addiction": "Schermverslaving",
  "Self doubt": "Zelftwijfel",
  "Severe grief": "Diepe rouw & Smart",
  "Shame": "Schaamte",
  "Shock": "Shock & Verlamming",
  "Shouting": "Schreeuwen & Driftbuien",
  "Sleep": "Slaap",
  "Sleep disorder": "Slaapstoornis",
  "Sleep issue": "Slaapprobleem",
  "Sleep issues": "Slaapproblemen",
  "Sneezing": "Niezen",
  "Stomach pain": "Buikpijn / Maagpijn",
  "Stress": "Stress & Spanning",
  "Studies": "Studie- & Examendruk",
  "Stuttering": "Stotteren",
  "Sulking": "Mokken & Nukkig zijn",
  "Surgery": "Operatie & Herstel",
  "Swelling, tiredness": "Zwelling & Vermoeidheid",
  "Teeth removal": "Tand- of kiesextractie",
  "Throat congestion": "Slijmvorming in de keel",
  "Throat pain": "Keelpijn",
  "Thyroid": "Schildklier",
  "Trauma": "Trauma",
  "Travel anxiety": "Reisangst",
  "Trembling": "Trillen / Beven",
  "Urinary incontinence": "Urine-incontinentie",
  "Vomiting": "Braken",
  "Weakness": "Zwakte & Futloosheid",
  "Weight loss": "Gewichtsverlies",
  "Worry": "Zorgen & Piekeren"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "Home",
    "export": "Export",
    "therapy": "Therapie",
    "contact": "Contact",
    "myBookings": "Mijn Boekingen",
    "admin": "Beheerder",
    "console": "Console",
    "language": "Taal",
    "selectLanguage": "Selecteer Heilige Taal",
    "subTitle": "Landbouw & Aura-kliniek",
    "searchPlaceholder": "Zoek taal...",
    "toggleMenu": "Navigatiemenu in-/uitschakelen",
    "adminTitle": "Beheerderscontrolepaneel"
  },
  "footer": {
    "desc": "Een exclusief, hoogfrequent ecosysteem dat een hoogwaardige agrarische toeleveringsketen en wereldwijde specerijendistributie combineert met geavanceerde kwantumklank- en florale biofrequentie-wellnessklinieken.",
    "agriTitle": "Landbouwdivisie",
    "wellnessTitle": "Wellnessdivisie",
    "corpTitle": "Bedrijfsdesk",
    "agriLink1": "Exclusieve Specerijen & Culinaire Kostbaarheden",
    "agriLink2": "Gezuiverde Himalaja Shilajit-hars",
    "agriLink3": "Zuivere Biologische Aromatherapie-extracten",
    "agriLink4": "Op Maat Gemaakte Fytosanitaire Certificering",
    "agriStatus": "● 100% Traceerbaar Gecontroleerd",
    "wellnessLink1": "Bachbloesemtherapie",
    "wellnessLink2": "Rekkhanoho-therapie",
    "wellnessLink3": "432Hz Kwarts-polyfonische Stemmingen",
    "wellnessLink4": "Privé Residentiesessie Plannen",
    "corpOffice": "Kantoor Internationale Handel:",
    "corpSanctuary": "Wellness-toevluchtsoord:",
    "rights": "Alle rechten voorbehouden. Geregistreerde Handelsentiteit.",
    "myBookings": "Mijn Boekingen",
    "badgeApeda": "APEDA GECERTIFICEERD",
    "badgeFssai": "FSSAI STANDAARD EXPORT",
    "badgeUsda": "USDA ORGANIC Conform"
  },
  "home": {
    "heroTitle": "De Samenkomst van Mondiale Handel & Holistische Genezing",
    "heroSubtitle": "Dharaaveda harmoniseert eersteklas agrarische toeleveringsketens met herstellende energetische therapieën.",
    "ctaExports": "Ontdek Export",
    "ctaTherapies": "Ontdek Therapieën",
    "aboutTitle": "De Rijkdom van de Aarde Verbinden met Individueel Herstel",
    "aboutSubtitle": "ONZE TWEE-PIJLER FILOSOFIE",
    "aboutDesc1": "Dharaaveda Global Exim is toegewijd aan het leveren van hoogwaardige Indiase landbouwproducten aan internationale markten, terwijl we tegelijkertijd holistisch welzijn stimuleren dat geworteld is in de natuur. Wij zijn gespecialiseerd in ethisch gewonnen specerijen, gedroogde groenten, fruit- en groentepoeders, kruiden, gierst, rijst, voedselingrediënten en producten met toegevoegde waarde die voldoen aan internationale kwaliteitsnormen.",
    "aboutDesc2": "Naast onze wereldwijde exportactiviteiten biedt onze divisie voor holistisch welzijn natuurlijke genezende therapieën die fysiek, emotioneel en mentaal welzijn ondersteunen. Via Bachbloesemtherapie, klankheling, meditatie, energieheling, mindfulness en andere holistische wellnesspraktijken helpen we individuen hun balans te herstellen en gezonder te leven. Samen creëert onze toewijding aan kwaliteit, duurzaamheid en welzijn waarde voor gemeenschappen wereldwijd.",
    "showcaseTitle": "Ontdek Onze Divisies",
    "showcaseSubtitle": "Selecteer een sector om onze gespecialiseerde ruimtes te betreden",

    "exportCardTitle": "Exportdivisie",
    "exportCardSubtitle": "Mondiale Zakelijke Handel",
    "exportCardBadge": "MONDIALE TOELEVERINGSKETEN",
    "exportCardDesc": "Dharaaveda Global Exim is een betrouwbare wereldwijde inkooppartner voor hoogwaardige Indiase landbouw-, voedings-, wellness- en Panchgavya-producten. Wij werken samen met gecertificeerde boeren, producenten en coöperaties om hele specerijen, specerijenmelanges, gedroogde groenten, exotische verse groenten, kruiden, fruit- en groentepoeders, gierst, rijst, voedselingrediënten, eetbare snacks, veredelde voedingsproducten en authentieke Panchgavya-producten aan internationale markten te leveren. Elke zending wordt verantwoord ingekocht, op kwaliteit gecontroleerd via NABL-geaccrediteerde laboratoriumtests waar van toepassing, en voldoet aan internationale normen voor voedselveiligheid en exportcompliance, wat zorgt voor betrouwbaarheid, traceerbaarheid en uitmuntendheid in de gehele toeleveringsketen.",

    "exportCardHighlight1": "APEDA-geregistreerde Exporteur",
    "exportCardHighlight2": "FSSAI-gelicentieerde Exporteur",
    "exportCardHighlight3": "IEC & GST Compliant",
    "exportCardHighlight4": "NABL Laboratorium-geteste Producten",
    "exportCardHighlight5": "Ondersteuning bij Exportdocumentatie",
    "exportCardHighlight6": "Aangepaste Private Label & OEM Verpakking",
    "exportCardHighlight7": "Zee-, Lucht- en Multimodale Logistiek",
    "exportCardHighlight8": "Mondiale Kwaliteitsborging",
    "exportCardHighlight9": "Duurzame & Ethische Inkoop",
    "exportCardHighlight10": "Bulk- en Retailverpakkingsoplossingen",

    "exportHighlight1": "APEDA & SGS Gecertificeerd",
    "exportHighlight2": "Rechtstreekse inkoop bij de boer",
    "exportHighlight3": "Wereldwijde zee- en luchtvrachtroutes",
    "exportHighlight4": "Aangepaste bulkverpakking",

    "exportCardBtn": "Bekijk Exportdiensten",
    "therapyCardTitle": "Therapiedivisie",

    "therapyCardSubtitle": "Herstellend & Holistisch Welzijn",

    "therapyCardBadge": "BIOVELD AFSTEMMING",

    "therapyCardDesc":
      "Vind uw innerlijke balans, emotionele lichtheid en een dieper gevoel van welzijn terug via een verfijnde, gepersonaliseerde benadering van holistische wellness.",

    "therapyCardDesc2":
      "Onze wellness-sessies brengen traditionele wijsheid en hedendaagse gezondheidspraktijken doordacht samen, waardoor een rustige en veilige ruimte ontstaat voor ontspanning, zelfinzicht, emotionele helderheid, aandachtige reflectie en persoonlijke vernieuwing.",

    "therapySectionTitle": "Onze Therapieën",

    "therapyHighlight1": "Bachbloesemtherapie",

    "therapyHighlight1Desc":
      "Gepersonaliseerde bloesemessence-consulten ontworpen om emotioneel evenwicht, zelfbewustzijn en innerlijk welzijn te ondersteunen, afgestemd op individuele behoeften.",

    "therapyHighlight2": "Sessies voor Emotioneel Welzijn",

    "therapyHighlight2Desc":
      "Persoonlijke en ondersteunende sessies die ruimte bieden voor emotionele reflectie, dieper zelfinzicht, ontspanning en innerlijke harmonie.",

    "therapyHighlight3": "Rekkhanho Wellness-therapie",

    "therapyHighlight3Desc":
      "Een traditionele wellness-praktijk gericht op ontspanning, aandachtige lichaamsbewustwording en het cultiveren van evenwicht en vitaliteit.",

    "therapyCardBtn": "Ontdek Wellnessdiensten",
    "whyTitle": "Waarom Kiezen voor Dharaaveda",
    "whySubtitle": "Compromisloze normen in logistiek en welzijn",
    "whyTrustTitle": "Absoluut Vertrouwen",
    "whyTrustDesc": "Volledige transparantie, strikte fytosanitaire naleving en gecertificeerde geheimhoudingsprotocollen.",
    "whyQualityTitle": "Vedische Kwaliteit",
    "whyQualityDesc": "Rechtstreekse traceerbaarheid van veld tot haven en op maat samengestelde biofrequente remedies.",
    "whyExpertiseTitle": "Bewezen Expertise",
    "whyExpertiseDesc": "Generaties aan agrarisch erfgoed gecombineerd met gecertificeerde energetische therapeuten.",
    "whyReachTitle": "Wereldwijd Bereik",
    "whyReachDesc": "Betrouwbare vrachtvaartlijnen die leveren aan toonaangevende importeurs in meer dan 34 landen.",
    "whyHolisticTitle": "Holistisch Welzijn",
    "whyHolisticDesc": "Diepe cellulaire heling in ongerepte, natuurlijke bergreservaten.",
    "highlightsTitle": "Uitgelichte Hoogtepunten",
    "highlightsSubtitle": "Belangrijke focusgebieden van onze activiteiten",
    "exportHighlightTitle": "Focus Exportdivisie",
    "therapyHighlightTitle": "Focus Therapiedivisie",
    "highlightsExport1": "Landbouwproducten",
    "highlightsExport1Desc": "Met de hand geoogste Cavendish-bananen, Alphonso-mango's en biologische suikerrietextracten.",
    "highlightsExport2": "Exclusieve Specerijen",
    "highlightsExport2Desc": "Salem kurkuma, volle kardemom, Guntur-pepers en Malabar zwarte peper.",
    "highlightsExport3": "Gedroogde Producten",
    "highlightsExport3Desc": "Lagetemperatuur uienvlokken, sproeigedroogde tomaat en rodebietenpoeders.",
    "highlightsExport4": "Mondiale Logistiek",
    "highlightsExport4Desc": "Aangepaste vacuüm-barrièreverzegeling, SGS-certificeringen en douaneafhandeling in havens.",
    "highlightsTherapy1": "Bachbloesemtherapie",
    "highlightsTherapy1Desc": "Op maat gemaakte vloeibare remedies geselecteerd voor cognitieve stress en neurale ontspanning.",
    "highlightsTherapy2": "Rekkhanoho",
    "highlightsTherapy2Desc": "Niet-invasieve bioveld-chakrabalancering en herstel van het chromatische energieveld.",
    "highlightsTherapy3": "Emotioneel Welzijn",
    "highlightsTherapy3Desc": "Herstelprotocollen voor het zenuwstelsel, ontworpen om chronische vermoeidheid op te lossen.",
    "highlightsTherapy4": "Energieheling",
    "highlightsTherapy4Desc": "432Hz polyfone kwartsklankschaal-afstemmingen in elektromagnetisch afgeschermde ruimtes.",
    "statsTitle": "Onze Operationele Aanwezigheid",
    "statsSubtitle": "Meting van onze mondiale impact en klinisch succes",
    "statCountries": "Bediende Landen",
    "statProducts": "Productcategorieën",
    "statSessions": "Therapiesessies",
    "statSatisfaction": "Klanttevredenheid",
    "testimonialsTitle": "Stemmen van Resonantie",
    "testimonialsSubtitle": "Feedback van onze handelspartners en gasten van het toevluchtsoord",
    "ctaTitle": "Begin Uw Reis",
    "ctaSubtitle": "Verbind met onze gespecialiseerde divisies",
    "ctaExportBoxTitle": "Op zoek naar Exportoplossingen?",
    "ctaExportBoxDesc": "Neem contact op met onze Commodity Arbitrage-desk voor bulkcontainercontracten, aangepaste verpakkingen of logistieke naleving.",
    "ctaExportBoxBtn": "Spreek met de Exportdesk",
    "ctaTherapyBoxTitle": "Op zoek naar Holistische Genezing?",
    "ctaTherapyBoxDesc": "Plan een privéconsult of reserveer een villaverblijf in ons bergtoevluchtsoord in Wayanad voor bioveldafstemming.",
    "ctaTherapyBoxBtn": "Boek Intake Toevluchtsoord"
  },
  "export": {
    "division": "Divisie Internationale Handel",
    "heroTitle": "UITMUNTENDHEID IN DE WERELDWIJDE TOELEVERINGSKETEN",
    "heroDesc": "Dharaaveda Global Exim is gespecialiseerd in het exporteren van hoogwaardige landbouwproducten, voedingsingrediënten en natuurlijke wellnessproducten naar klanten wereldwijd. Ons geïntegreerde netwerk van inkoop, kwaliteitsborging en logistiek garandeert betrouwbare leveringen, volledige traceerbaarheid en naleving van internationale handels- en voedselveiligheidsvoorschriften.",
    "apedaAuth": "Ethische Inkoop",
    "sgsPurity": "Wereldwijde Logistiek",
    "cargoTransit": "MONDIALE VRACHTTRANSIT",
    "cargoDesc": "Zee- & Luchtvracht Kartering",
    "secure": "VEILIG",
    "catalogue": "DYNAMISCHE CATALOGUS",
    "selectGoods": "Selecteer Landbouwgoederen",
    "searchPlaceholder": "Zoek categorieën of producten...",
    "noMatch": "Geen categorieën of producten komen overeen met uw zoekopdracht.",
    "adjustSearch": "Probeer de zoekopdracht aan te passen.",
    "freightNetworks": "Mondiale Vrachtnetwerken",
    "operationsTitle": "Handelsoperaties Gebouwd op Integriteit",
    "sgsTitle": "Volledige SGS-Verificatie",
    "sgsDesc": "Elke partij ondergaat gaschromatografie en zuiverheidstests. Fytosanitaire naleving garandeert probleemloze douaneafhandeling in havens.",
    "isoTitle": "Wederzijdse ISO-Standaard",
    "isoDesc": "Werkend onder strikte internationale hygiënerichtlijnen. Vacuümdichte verpakkingen blokkeren UV-licht, waardoor de versheid tijdens transport behouden blijft.",
    "originTitle": "Directe Oorsprong Wayanad",
    "originDesc": "Onze specerijenplantage omzeilt onnodige tussenhandelaren, wat zorgt voor een maximale en eerlijke vergoeding rechtstreeks aan lokale Vedische kleinschalige boeren.",
    "fastTrack": "SNELLOKET OFFERTE",
    "speakArbitrage": "Spreek met onze Commodity Arbitrage-desk",
    "arbitrageDesc": "Heeft u specifieke vochtgehaltes, grote volumes of zeecontainercontracten nodig? Neem rechtstreeks contact op voor prioriteitsbehandeling.",
    "cargoTimelines": "Typische Vrachtlevertijden",
    "sgsClearance": "SGS-analyse vrijgave:",
    "sgsDays": "4-5 Werkdagen",
    "packagingPrep": "Aangepaste verpakkingsvoorbereiding:",
    "packagingDays": "5-7 Werkdagen",
    "portOfLoad": "FOB laadhaven:",
    "portName": "Nhava Sheva, Mumbai",
    "secureTransit": "VEILIGE TRANSIT",
    "readyStatus": "100% GEREED",
    "qualityHighlights": "Exportkwaliteit Hoogtepunten",
    "keyBenefits": "Belangrijkste Voordelen",
    "shippingPacking": "Wereldwijde Verzending & Verpakking",
    "packageLabel": "Verpakking:",
    "capabilityLabel": "Capaciteit:",
    "showcaseCategories": {
      "spices": {
        "badge": "Divisie Specerijen & Smaakmakers",
        "title": "Exclusieve Specerijen & Authentieke Smaakmakers",
        "description": "Aromaten van Vedische kwaliteit, hete pepers en complexe culinaire poeders gemalen volgens de strengste microbiologische veiligheidsnormen. Directe inkoop bij de boerderij garandeert robuuste oliegehaltes en intense smaakprofielen.",
        "highlights": [
          "Curcumin Gold kurkuma selectie (>5%)",
          "Op piperine gecontroleerde Tellicherry zwarte peper",
          "Soedan-kleurstof vrije Guntur pepers",
          "Cryogeen hygiënisch malen bij lage temperatuur"
        ],
        "benefits": [
          "Hoog behoud van vluchtige essentiële oliën",
          "Uitstekende aroma- en smaakstabiliteit",
          "100% biologische, additievenvrije verwerking",
          "Aflatoxine-veilige wereldwijde compliance"
        ],
        "packaging": "25kg meerlagige Kraftzakken met poly liners, vacuüm verpakte opties.",
        "capability": "Geconsolideerde gemengde LCL containerzendingen of tot 20 ton per FCL.",
        "shippingInfo": "FOB Nhava Sheva (Mumbai) of Mundra Haven. Prioritaire luchtvrachtroutes.",
        "features": [
          {
            "title": "Curcumin Gold",
            "desc": "Gouden kurkumapoeder met actieve curcuminegehaltes van meer dan 5% voor voedings- en klinische toepassingen."
          },
          {
            "title": "Malabar Peper",
            "desc": "Extra grote zwarte peperbessen geroemd om diepe piperinescherpte en complexe bosaroma's."
          },
          {
            "title": "Cryogeen Gemalen Peper",
            "desc": "Guntur Sannam peperpoeder gemalen onder cryogene controle om warmte-geïnduceerd olieverlies te voorkomen."
          },
          {
            "title": "Citrusachtige Koriander",
            "desc": "Eersteklas Malwa-zaden gemalen tot fijne maaswijdte, boordevol citrus-warme vluchtige fracties."
          }
        ]
      },
      "veg_powders": {
        "badge": "Groentepoeders Desk",
        "title": "Zuivere Gedroogde Groentepoeders",
        "description": "De Goedheid van de Natuur, Vakkundig Bewaard\n\nDharaaveda Global Exim biedt een premium assortiment gedroogde groentepoeders vervaardigd uit zorgvuldig geselecteerde dagverse groenten met behulp van geavanceerde dehydratatietechnologie. Onze producten behouden hun natuurlijke kleur, aroma, smaak en voedingswaarde, waardoor ze ideaal zijn voor een breed scala aan voedselverwerkende en industriële toepassingen.\n\nVerwerkt onder strikte hygiënische omstandigheden en conform internationale kwaliteitsnormen, genieten onze groentepoeders het vertrouwen van voedselproducenten, nutraceutische bedrijven, smaakmakersproducenten en exporteurs wereldwijd. Wij zetten ons in voor een constante kwaliteit, betrouwbare levering en verpakkingsoplossingen op maat om te voldoen aan de uiteenlopende eisen van wereldwijde klanten.",
        "highlights": [
          "100% Natuurlijk & Premium Kwaliteit",
          "Hygiënisch Verwerkt",
          "Geen Kunstmatige Kleurstoffen of Conserveermiddelen",
          "Constante Kwaliteit voor Exportmarkten",
          "Bulk- & Retailverpakkingsopties",
          "Maatspecificaties Beschikbaar op Aanvraag"
        ],
        "benefits": [
          "Directe waterreconstitutieverhoudingen",
          "Intense concentratie van biologische smaken",
          "Behoudt natuurlijke vitaminen en vezels",
          "Uitstekend behoud van natuurlijke pigmenten"
        ],
        "packaging": "Faservaten met dubbele polyethyleen binnenzakken (20 kg / 25 kg).",
        "capability": "12-15 ton per FCL. Maatwerk kruiden/groentemelange formuleringen.",
        "shippingInfo": "Zeetransport via temperatuurgecontroleerde reefercontainers naar wereldwijde havens.",
        "features": [
          {
            "title": "Sproeigedroogde Tomaat",
            "desc": "Oplosbaar rood tomatenpulppoeder rijk aan lycopeen, voor directe hartige umami-diepte."
          },
          {
            "title": "Betalaïne Rode Biet",
            "desc": "Fijngemalen bietenpoeder dat zorgt voor intense natuurlijke karmijnrode kleuren en nitraatrijkdom."
          },
          {
            "title": "Chlorofyl Spinazie",
            "desc": "Heldergroen oplosbaar spinaziepoeder dat natuurlijk ijzer en chlorofyl vasthoudt."
          },
          {
            "title": "Allicine Knoflook",
            "desc": "Scherp knoflookpoeder gemalen van uitgelezen tenen, voor snelle verspreiding en volle smaak."
          }
        ]
      },
      "fruit_powders": {
        "badge": "Fruitpoeders Desk",
        "title": "Boomgaard Fruitpoeders & Oplosbare Extracten",
        "description": "Premium Fruitpoeders voor de Wereldwijde Voedingsindustrie\n\nDharaaveda Global Exim biedt een hoogwaardig assortiment gedehydrateerde fruitpoeders, geproduceerd uit zorgvuldig geselecteerd kwaliteitsfruit met behulp van geavanceerde droogtechnologie. Onze fruitpoeders behouden de natuurlijke smaak, het aroma, de kleur en de voedingswaarde van vers fruit, waardoor ze een ideaal ingrediënt zijn voor voeding, dranken, nutraceutica en zoetwaren.\n\nVervaardigd onder strenge hygiënische omstandigheden en conform internationale kwaliteitsnormen, vertrouwen drankfabrikanten, supplementenmerken en importeurs wereldwijd op onze producten.",
        "highlights": [
          "100% Natuurlijk & Premium Kwaliteit",
          "Hygiënisch Verwerkt",
          "Geen Kunstmatige Kleur-, Smaak- of Conserveermiddelen",
          "Rijke Natuurlijke Smaak & Aroma",
          "Producten van Exportkwaliteit",
          "Bulk- & Retailverpakkingsopties",
          "Maatspecificaties Beschikbaar op Aanvraag"
        ],
        "benefits": [
          "Puur fruitaroma en zoete frisheid",
          "Hoog vitamine C- en bioactief behoud",
          "Perfect mengbaar voor zuivel en bakkerij",
          "Clean-label conforme ingrediënten"
        ],
        "packaging": "Aluminiumfolie vacuüm verzegelde zakken in golfkartonnen omdozen.",
        "capability": "8-10 ton per FCL. Ondersteuning voor private label verpakking.",
        "shippingInfo": "Express luchtvracht of temperatuurbewaakt zeecontainertransport.",
        "features": [
          {
            "title": "Cavendish Banaan",
            "desc": "Groen en rijp bananenpoeder rijk aan resistent zetmeel, ideaal voor glutenvrije mengsels."
          },
          {
            "title": "Kesar Mango",
            "desc": "Gouden fruitbestanddelen met het zoete aroma van met de hand geoogste Indiase mango's."
          },
          {
            "title": "Ascorbine Amla",
            "desc": "Biologisch gewonnen kruisbessenpoeder met sterk geconcentreerde natuurlijke vitamine C."
          },
          {
            "title": "Antioxidant Granaatappel",
            "desc": "Sproeigedroogd granaatappelsappoeder met rijke polyfenolen en een schitterende roze tint."
          }
        ]
      },
      "moringa": {
        "badge": "Moringa Superfood Desk",
        "title": "Premium Biologische Moringa Producten",
        "description": "Biologisch geteelde Moringa oleifera bladeren, poeders, theeën en extracten van pesticidevrije, hoogproductieve plantages in India. Verwerkt onder schaduwdroogprotocollen om essentiële aminozuren te beschermen.",
        "highlights": [
          "USDA & APEDA Biologisch gecertificeerde teelt",
          "Strikte schaduwdroging van bladeren",
          "Gestandaardiseerd op fytochemicaliën en flavonoïden",
          "99,9% zuiver bladmateriaal, gegarandeerd zandvrij"
        ],
        "benefits": [
          "Volledig plantaardig eiwit met 9 aminozuren",
          "Uitzonderlijk hoge gehalten aan ijzer, calcium en vitaminen",
          "Zeer stabiele houdbaarheid onder vacuümverzegeling",
          "Ideaal voor supplementen en cosmetica"
        ],
        "packaging": "Vacuüm-barrièrezakken met silicagel-inzetstukken, verpakt in versterkte dozen.",
        "capability": "5-8 ton per partij. Aanpasbare bladgroottes en groothandelsverpakkingen.",
        "shippingInfo": "Verzegelde droge containers, prioritaire luchtvrachtexpeditie naar wereldwijde wellness-distributeurs.",
        "features": [
          {
            "title": "Biologisch Bladpoeder",
            "desc": "Fijngemalen moringabladpoeder met een diepe smaragdgroene kleur en frisse grassige smaak."
          },
          {
            "title": "Schone Gedroogde Bladeren",
            "desc": "Hele schaduwgedroogde bladeren, mechanisch gesorteerd om takjes, steeltjes en stof te verwijderen."
          },
          {
            "title": "Kruidige Moringathee",
            "desc": "Gelijkmatig gesneden bladeren geoptimaliseerd voor theezakjes, voor een verkwikkende kruideninfusie."
          },
          {
            "title": "Gestandaardiseerd Extract",
            "desc": "Geconcentreerd moringabladextract gestandaardiseerd op bioflavonoïden voor klinische formuleringen."
          }
        ]
      },
      "seeds": {
        "badge": "Oliezaden Desk",
        "title": "Eersteklas Gesorteerde Olie- & Voedingszaden",
        "description": "Dharaaveda Global Exim levert eersteklas zaden van exportkwaliteit, rechtstreeks afkomstig van betrouwbare landbouwbedrijven in heel India. Elke partij wordt zorgvuldig gereinigd, gesorteerd en verpakt onder strenge hygiënenormen, wat garant staat voor hoge zuiverheid, versheid en naleving van internationale export- en APEDA-kwaliteitseisen.",
        "highlights": [
          "Exportkwaliteit",
          "Hoge Zuiverheid",
          "Hygiënisch Verwerkt",
          "APEDA Conform",
          "Bulk Levering Beschikbaar"
        ],
        "benefits": [
          "Hoge natuurlijke olie-extractieverhoudingen",
          "Uiterst schone zaden zonder onzuiverheden",
          "Uniforme zaadafmetingen en kleurprofielen",
          "Verpakt om atmosferisch vocht buiten te sluiten"
        ],
        "packaging": "Geweven polypropyleen zakken of meerlagige papieren zakken (25 kg / 50 kg).",
        "capability": "18-22 ton per container (FCL). Aangepaste vochtspecificaties.",
        "shippingInfo": "Directe zeescheepvaart, bulkvrachtroutes naar industriële bakkerijen en distributeurs.",
        "features": [
          {
            "title": "Lijnzaad",
            "desc": "Lijnzaad (Linum usitatissimum) is een hoogwaardig zaad rijk aan Omega-3 (ALA), voedingsvezels, eiwitten en essentiële mineralen."
          },
          {
            "title": "Sesamzaad",
            "desc": "Sesamzaad (Sesamum indicum) staat bekend om het hoge oliegehalte, gezonde vetten, calcium en ijzer."
          },
          {
            "title": "Chiazaad",
            "desc": "Chiazaad (Salvia hispanica) is een voedingsrijke superfood boordevol Omega-3 vetzuren, voedingsvezels en plantaardige eiwitten."
          },
          {
            "title": "Pompoenpitten",
            "desc": "Pompoenpitten (Pepitas) zijn voedingsrijke eetbare zaden vol eiwitten, gezonde vetten, magnesium, zink, ijzer en antioxidanten."
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "Gedroogde Groenten Desk",
        "title": "Catalogus Eersteklas Gedroogde Groenten",
        "description": "Gedroogde groenten van topkwaliteit, afkomstig van vertrouwde Indiase leveranciers en zorgvuldig verwerkt om natuurlijke smaak, kleur en aroma te behouden. Geschikt voor voedselproducenten, HoReCa, groothandelaren en internationale distributeurs.",
        "highlights": [
          "100% Indiase herkomst van topkwaliteit",
          "Behoudt natuurlijke smaak, kleur & aroma",
          "Vlokken, korrels, poeder, gesneden & blokjesvormen",
          "Voedselveilig, exportkwaliteit volgens koperseisen"
        ],
        "benefits": [
          "Lange houdbaarheid en handige opslag",
          "Ideaal voor voedselverwerking & HoReCa",
          "Vochtwerende binnenzakverpakking",
          "Aangepaste private label & bulkverpakking"
        ],
        "packaging": "5 kg, 10 kg, 20 kg, 25 kg & 50 kg poly/papieren zakken, HDPE & golfkartonnen dozen.",
        "capability": "10-12 ton per FCL. Aangepaste snijdiktes, vormen & private label.",
        "shippingInfo": "Standaard droge containers of reefer-routes naar industriële keukens.",
        "features": [
          {
            "title": "Gedroogde Ui & Knoflook",
            "desc": "Verkrijgbaar in vlokken, gehakt, fijngesneden, granulaat & poeder voor soepen, sauzen en kruidenmengsels."
          },
          {
            "title": "Gedroogde Gember & Tomaat",
            "desc": "Schoon gesneden & gepoederd voor specerijenmixen, dranken, sauzen, bakkerij & kant-en-klaarmaaltijden."
          },
          {
            "title": "Gedroogde Wortel & Rode Biet",
            "desc": "Natuurlijk rijk aan kleur & voedingsstoffen voor soepen, smoothies, babyvoeding en gezondheidsdrankjes."
          },
          {
            "title": "Gedroogde Spinazie & Kool",
            "desc": "Houdbare bladgroenten & koolsnijdels voor instantnoedels, pasta, chutneys en foodservice."
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "Gedroogd Fruit Desk",
        "title": "Zongedroogde Vruchten",
        "description": "Eersteklas schijfjes en repen gedroogd fruit bereid uit met de hand geoogste biologische boomgaarden. Behoudt natuurlijke fruitsuikers, malse texturen en vitale vitaminen zonder chemische conserveermiddelen.",
        "highlights": [
          "Geen toegevoegde rietsuikers of zoetstoffen",
          "Sulfietvrij, vrij van chemische kleurstoffen",
          "Flexibele snijvormen en instelbaar vochtgehalte",
          "Pesticidevrije gecertificeerde boomgaarden"
        ],
        "benefits": [
          "Natuurlijke zoetheid en aangename bite",
          "Uitstekende houdbaarheid bij droge opslag",
          "Ideaal voor tussendoortjes en bakwaren",
          "Lage residuen en clean-label verwerking"
        ],
        "packaging": "BOPP gelamineerde zakken met zuurstofabsorbeerders in omdozen.",
        "capability": "6-8 ton per FCL. Snijmaten op maat verkrijgbaar.",
        "shippingInfo": "Lage vochtigheid droge containers en temperatuurstabiele luchtvracht.",
        "features": [
          {
            "title": "Abrikozenpartjes",
            "desc": "Malse, van nature zoete abrikozenpartjes met geconcentreerde fruitsmaak en levendige kleur."
          },
          {
            "title": "Vijgenstukjes",
            "desc": "Taai-zachte zongedroogde vijgenstukjes met veel oplosbare vezels en karamelzoetheid."
          },
          {
            "title": "Mangorepen",
            "desc": "Lang gesneden gedroogde mangorepen die het tropische aroma en de goudgele kleur vasthouden."
          },
          {
            "title": "Papayachips",
            "desc": "Gedroogde papayaschijfjes gewaardeerd om de hoogwaardige textuur en micronutriënten."
          }
        ]
      }
    }
  },
  "myBookings": {
    "badge": "Heilig Register",
    "title": "Mijn Boekingen",
    "description":
      "Volg uw geplande hoogfrequente therapiesessies en download of deel uw exclusieve residentiebewijzen.",
    "paid": "Betaald",
    "viewSlip": "Bewijs Bekijken",
    "noResidencies": "Geen Residenties Gepland",
    "noSessions":
      "U heeft nog geen therapiesessies geboekt. Lijn uw energieveld uit en stem vandaag nog uw biofrequenties af.",
    "scheduleSession": "Sessie Plannen",
    "downloadReceipt": "PDF-ontvangstbewijs Downloaden",
    "shareReceipt": "Ontvangstbewijs Delen",
    "bookingReference": "Boekingsreferentiebewijs",
    "status": "Status: Bevestigde Betaalde Rekening",
    "bookingId": "Boekings-ID",
    "therapyType": "Therapiesoort",
    "date": "Datum",
    "arrivalTime": "Aankomsttijd",
    "duration": "Duur",
    "customerEmail": "E-mailadres Klant",
    "transactionId": "Transactie-ID",
    "amountPaid": "Betaald Bedrag",
    "generating": "Bezig met genereren...",
    "downloadPdf": "Ontvangstbewijs Downloaden (PDF)",
    "close": "Sluiten",
    "receiptDownloaded": "Ontvangstbewijs succesvol gedownload.",
    "receiptDownloadFailed": "Genereren van PDF-ontvangstbewijs mislukt.",
    "receiptShared": "Ontvangstbewijs succesvol gedeeld.",
    "receiptShareFailed": "Delen van ontvangstbewijs mislukt.",
    "receiptGenerateFailed": "Genereren van ontvangstbewijs mislukt.",
    "receiptShareFailedFallback": "Delen van ontvangstbewijs mislukt.",
    "bachFlowerTherapy": "BACHBLOESEMTHERAPIE"
  },
  "booking": {
    "clinic": "DHARAAVEDA WELLNESS",
    "sanctuary": "Vibrationeel Toevluchtsoord",
    "desc": "Ontdek gepersonaliseerde wellness-sessies ontworpen om ontspanning, emotioneel evenwicht en algemeen welzijn te bevorderen. Bekijk onze therapieën en dien een boekingsaanvraag in.",

    "confidential": "Uw Privacy",
    "confidentialDesc": "Uw boekingsgegevens worden met de grootste zorg en discretie behandeld.",
    "private": "Gepersonaliseerde Sessies",
    "privateDesc": "Verken beschikbare wellnesstherapieën en kies een sessie die aansluit bij uw wensen.",
    "aligning": "Bezig met laden...",
    "scheduler": "Wellness-sessie Boeken",
    "title": "Plan Uw Therapie",
    "formDesc": "Kies uw gewenste therapie, datum en tijd, en vul uw contactgegevens in om de boeking te voltooien.",
    "successTitle": "Boekingsaanvraag Ontvangen",
    "successDesc": "Dank u, {name}. Uw boekingsaanvraag voor {service} is succesvol ontvangen.",
    "slipTitle": "Overzicht Sessieboeking",
    "date": "Sessiedatum",
    "hour": "Sessieduur",
    "note": "Ons team neemt telefonisch of per e-mail contact met u op indien er aanvullende details nodig zijn.",
    "anotherBtn": "Nog een Sessie Boeken",
    "labelName": "Uw Volledige Naam *",
    "labelEmail": "E-mailadres Contactpersoon *",
    "labelPhone": "Direct Telefoonnummer *",
    "labelService": "Therapeutische Afstemming *",
    "labelDate": "Intake Residentiedatum *",
    "labelTime": "Gewenste Aankomsttijd *",
    "labelNotes": "Energetische symptomen, stressfactoren of dieetwensen",
    "placeholderName": "Vul uw volledige naam in",
    "placeholderEmail": "Vul uw e-mailadres in",
    "placeholderPhone": "Vul telefoonnummer in",
    "placeholderNotes": "Deel eventuele relevante symptomen, voorkeuren of speciale wensen (optioneel)",
    "errorFields": "Vul alstublieft alle met * gemarkeerde verplichte velden in.",
    "submitting": "Boekingsaanvraag wordt verzonden...",
    "submit": "Doorgaan naar Boeking",
    "loadingModalities": "Beschikbare therapieën laden...",
    "pickSlot": "Kies een tijdslot...",
    "slot1": "08:00 uur - Ochtendsessie",
    "slot2": "11:00 uur - Late Ochtendsessie",
    "slot3": "14:30 uur - Middagsessie",
    "slot4": "17:30 uur - Avondsessie",

    "stepTherapy": "Therapie",
    "stepDate": "Datum",
    "stepTime": "Tijd",
    "stepDetails": "Details",
    "stepPayment": "Betaling",

    "selectTherapy": "Selecteer Uw Toevluchtsoord-therapie",
    "emotionalEnergy": "Emotionele & Energetische Verheffing",
    "connectTherapist": "Neem contact op met onze therapeut om actuele aanbiedingen en sessies op maat te bespreken.",
    "session": "Sessie",
    "choose": "Kiezen",

    "selectDate": "Selecteer Sessiedatum",
    "back": "Terug",
    "selectTimeSlot": "Selecteer Beschikbaar Tijdslot",
    "selectedDate": "Geselecteerde Datum",
    "change": "Wijzigen",
    "loadingSlots": "Residentieslots controleren...",
    "booked": "Geboekt",
    "selected": "Geselecteerd",
    "available": "Beschikbaar",

    "enterDetails": "Gegevens Invoeren",
    "fullName": "Volledige Naam *",
    "emailAddress": "E-mailadres *",
    "mobileNumber": "Mobiel Nummer *",
    "namePlaceholder": "bijv. Jan de Vries",
    "otpPlaceholder": "Voer 6-cijferige OTP-code in",
    "sendOtp": "OTP Verzenden",
    "sendingOtp": "OTP wordt verzonden...",
    "verifyOtp": "OTP Verifiëren",
    "verifyingOtp": "Verifiëren...",
    "resendOtp": "OTP Opnieuw Verzenden",
    "emailVerified": "E-mail succesvol geverifieerd",
    "notesLabel": "Symptomen, opmerkingen of speciale wensen (Optioneel)",
    "notesPlaceholder": "Vermeld eventuele voorkeuren of specifieke zorgen...",
    "continueSummary": "Doorgaan naar Samenvatting",

    "healingSubtitle":
      "Een serene genezende ruimte waar natuurlijke therapieën innerlijke balans herstellen.",

    "sunriseDewIntake": "Ochtenddauw Intake",
    "solarZenithSync": "Zon-Zenith Synchronisatie",
    "afternoonStarlight": "Middag-Sterrenlicht",
    "wayanadSunsetCalm": "Wayanad Zonsondergang Rust",
    "dateNoLongerAvailable":
      "Deze datum is niet meer beschikbaar. Selecteer vandaag of een toekomstige datum."
  },
  "contact": {
    "accessLines": "DIRECTE CONTACTLIJNEN",
    "council": "Neem Contact op met de DharaAveda Raad",
    "desc": "Of het nu gaat om het regelen van vrachtschepen voor bulk specerijen of het plannen van individuele klinische zorg; onze vertegenwoordigers bieden eersteklas ondersteuning.",
    "exportDesk": "EXPORT LOGISTIEK DESK",
    "cargoAffairs": "Grondstoffen- & Zeevrachtzaken",
    "sanctuaryAdmissions": "TOEVLUCHTSOORD VILLA INTAKE",
    "healingReserves": "Holistische Genezingsreserveringen",
    "responseRate": "Gemiddelde responstijd van onze handelsmakelaars is 24 kantooruren.",
    "transmissionSealed": "Bericht Verzegeld",
    "transmissionDesc": "Uw bericht, {name}, is verwerkt. Een coördinator van de betreffende divisie neemt spoedig contact met u op.",
    "sendAnother": "Nog een Bericht Verzenden",
    "labelName": "Uw Volledige Naam *",
    "labelEmail": "E-mailadres *",
    "labelPhone": "Direct Telefoonnummer",
    "labelMessage": "Uw Vragen / Wensen *",
    "placeholderName": "bijv. Jan de Vries",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+91 9175462485",
    "placeholderMessage": "Beschrijf uw specerijenvrachtwensen, therapeutische doelen of boekingsvragen...",
    "submit": "Bericht Verzenden",
    "transmitting": "Bericht wordt verzonden...",
    "errorFields": "Vul alstublieft alle verplichte velden in.",
   "addressLine1": "B 501 Springwood, nabij het HP-tankstation, Mharunji, Pune – 411057, Maharashtra, India",
   "addressLine2": "B 501 Springwood, nabij het HP-tankstation, Mharunji, Pune – 411057, Maharashtra, India",
    "otpSend": "OTP Verzenden",
    "otpSending": "Bezig met verzenden",
    "otpVerified": "Geverifieerd",
    "otpHeading": "Verifieer uw e-mailadres",
    "otpSentMessage": "Een 6-cijferige verificatiecode is verzonden naar",
    "otpPlaceholder": "Voer 6-cijferige OTP in",
    "otpVerify": "OTP Verifiëren",
    "otpVerifying": "Verifiëren",
    "otpResend": "OTP Opnieuw Verzenden",
    "otpRequired": "Verifieer uw e-mailadres met OTP voordat u uw aanvraag verzendt.",
    "phonePlaceholder": "Vul telefoonnummer in"
  },
  "testimonialTopics": {
    "backToWellness": "Terug naar Wellness",
    "sectionLabel": "Cliëntervaringen",
    "pageTitle": "Ontdek Ervaringen van Bezoekers",
    "pageDescription":
      "Selecteer een thema om getuigenissen en ervaringen van cliënten op dat gebied te bekijken.",
    "scrollHint": "← Veeg of scrol om alle onderwerpen te ontdekken →",

    "topics": Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_NL[topic] || topic])
    )
  },
  "testimonials": {
    "back": "Terug",
    "sectionLabel": "Getuigenissen",
    "pageTitle": "Getuigenissen van Cliënten",
    "pageDescription":
      "Lees wat mensen zeggen over hun ervaringen met onze wellnesstherapieën.",
    "storiesLabel": "Cliëntverhalen",
    "storiesTitle": "Echte Cliëntervaringen",
    "filterLabel": "Filteren op Thema",
    "loading": "Getuigenissen laden...",
    "empty": "Geen getuigenissen beschikbaar.",
    "emptyTopic": "Geen verhalen gevonden voor dit thema."
  },
  "product": {
    "extendedCatalogue": "UITGEBREIDE CATALOGUS",
    "premiumItems": "Premium Artikelen",
    "viewProducts": "Producten bekijken",
    "titleCatalogue": "Catalogus",
    "modalCloseTitle": "Catalogus sluiten",
    "aboutProduct": "Over het product",
    "applications": "Toepassingen",
    "keyFeatures": "Belangrijkste kenmerken",
    "shelfLifeStorage": "Houdbaarheid & Opslag",
    "storage": "Opslag",
    "availableCurcuminGrades": "Beschikbare curcuminekwaliteiten",
    "qualityTesting": "Kwaliteits- & Laboratoriumtesten",
    "benefitsHighCurcumin": "Voordelen van hooggeconcentreerde kurkuma",
    "gradeApplications": "Kwaliteitsklasse & Toepassingen",
    "benefits": "Voordelen",
    "metadataOrigin": "HERKOMST",
    "metadataPurity": "ZUIVERHEID",
    "metadataGrade": "KWALITEITSKLASSE",
    "metadataPackaging": "VERPAKKING",
    "availableCargo": "Beschikbare vrachtpartijen",
    "minOrder": "Minimale bestelhoeveelheid",
    "pricingModel": "Prijsmodel",
    "sendInquiry": "Aanvraag / Offerte aanvragen",
    "close": "Sluiten",
    "apedaCompliant": "APEDA-conforme exportvrachtstandaard",
    "inquiryBadge": "INT. HANDELSAANVRAAG",
    "inquiryRequestQuote": "Offerte aanvragen",
    "inquiryDirectAccess": "Directe toegang tot onze landbouwexportdesk voor",
    "inquirySuccessTitle": "Offerteaanvraag geregistreerd",
    "inquirySuccessDesc": "Uw handelsticket is aangemaakt. Een vrachtspecialist zal uw specificaties binnen 24 werkuren beoordelen.",
    "inquiryCloseWindow": "Venster sluiten",
    "inquiryLabelName": "Volledige naam *",
    "inquiryLabelEmail": "Zakelijk e-mailadres *",
    "inquiryLabelCompany": "Bedrijf / Organisatie",
    "inquiryLabelQuantity": "Doelhoeveelheid (bijv. tonnen) *",
    "inquiryPlaceholderName": "bijv. Elena Rostova",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "bijv. Hanseatic Spices B.V.",
    "inquiryPlaceholderQuantity": "bijv. 5 ton",
    "inquiryMessageLabel": "Bestemmingshaven / Specifieke verpakkingseisen",
    "inquiryPlaceholderMessage": "Vermeld specifieke vacuümeisen, voorkeurshavens (bijv. Rotterdam, Antwerpen) en benodigde certificaten...",
    "inquiryLoggingSpecs": "Vrachtgegevens registreren...",
    "inquirySubmit": "Aanvraag verzenden",
    "inquiryErrorFields": "Vul alle verplichte velden in.",
    "more": "Meer",
    "less": "Minder",
    "availableForms": "BESCHIKBARE VORMEN",
    "spicesIntroduction": "Bij Dharaaveda Global Exim combineren we zorgvuldige inkoop met gecontroleerde verwerking om bij elke zending een constante kwaliteit te garanderen. Onze producten worden verwerkt onder de strengste hygiëne- en kwaliteitscontroles, met bijbehorende tests en documentatie om te voldoen aan de geldende voedselveiligheids- en exportnormen.\n\nVan hele specerijen en aromatische ingrediënten tot fijn gemalen culinaire poeders leggen we de hoogste prioriteit bij het behoud van natuurlijke smaak, aroma, kleur en nutritionele integriteit gedurende het gehele verwerkings-, verpakkings- en transportproces.",
    "sendingOtp": "Verzenden...",
    "verified": "Geverifieerd ✓",
    "sendOtp": "OTP verzenden",
    "orderType": "BESTELTYPE",
    "sampleOrder": "Monsterbestelling",
    "actualOrder": "Hoofdbestelling",
    "targetQuantity": "DOELHOEVEELHEID (KG)",
    "minimumQuantityPlaceholder": "Minimaal 1 kg",
    "phonePlaceholder": "Telefoonnummer invoeren",
    "emailVerificationOtp": "E-mailverificatie OTP",
    "otpPlaceholder": "Voer 6-cijferige OTP in",
    "verifyingOtp": "Verifiëren...",
    "verifyOtp": "OTP bevestigen",
    "emailVerified": "E-mailadres succesvol geverifieerd"
  },
  "wellness": {
    "floatingCTAText": "Sessie boeken",
    "heroBadge": "",
    "heroTitle": "VIND UW INNERLIJKE BALANS",
    "heroSubtitle": "Zachte ondersteuning voor lichaam, geest en ziel",
    "heroDesc": "Ontdek een persoonlijke benadering van emotioneel welzijn door middel van Bachbloesem-essenties en Rakkhenho-therapie.\n\nBachbloesemtherapie biedt een zachte manier om patronen van emotionele spanning zoals stress, zorgen, angsten, overprikkeling of gebrek aan zelfvertrouwen te verhelderen. Rakkhenho-therapie biedt een rustgevende wellnesservaring om diepe ontspanning en innerlijke harmonie te bevorderen.\n\nPauzeer. Haal diep adem. Kom weer in verbinding met uzelf.",
    "heroExploreBtn": "Ontdek onze therapieën",

    "modalitiesBadge": "PERSOONLIJK WELZIJN",
    "modalitiesTitle": "Onze Wellnessdiensten",
    "modalitiesDesc": "Verken ons beschikbare wellnessaanbod en bespreek uw wensen met ons team om een perfect passende sessie te vinden.",
    "modalityNoServices": "Wellnessdiensten worden hier weergegeven zodra ze beschikbaar zijn.",
    "modalityTimelineTitle": "Verloop van een sessie",
    "modalityRequestBtn": "Sessie aanvragen",
    "modalityResidence": "MODALITEITS-RESIDENTIE",
    "bookingConsultation": "Consultatie boeken",
    "scheduleHealingSession": "Healsessie inplannen",
    "requestAppointment": "Afspraak aanvragen",
    "viewAllTestimonials": "Alle getuigenissen bekijken",
    "customizedSessionNote": "Neem contact op met onze therapeuten voor actuele arrangementen en sessies op maat.",

    "testimonialsBadge": "KLANTENFEEDBACK",
    "testimonialsTitle": "Ervaringen van onze bezoekers",
    "testimonialsNoData": "Klantbeoordelingen verschijnen hier zodra ze beschikbaar zijn.",
    "ratingTitle": "Klanttevredenheidsscore",
    "ratingSub": "Gebaseerd op {count} klantbeoordelingen.",
    "writeReview": "Beoordeling schrijven",

    "reviewsBadge": "KLANTBEOORDELINGEN",
    "reviewsTitle": "Beoordelingen & Feedback",
    "reviewsDesc": "Ontdek reacties van cliënten op sociale media en beoordelingsplatforms.",
    "reviewsEmpty": "Er zijn nog geen beoordelingen geüpload.",
    "reviewsExpand": "Afbeelding vergroten",
    "badgeWhatsapp": "WhatsApp-beoordeling",
    "badgeInstagram": "Instagram-beoordeling",

    "aboutBadge": "OPRICHTSTER & WELLNESSTHERAPEUTE",
    "aboutPhilosophyTitle": "Onze weg naar holistisch welzijn",
    "aboutDefaultRole": "Oprichtster & Wellnesstherapeute",
    "aboutDefaultText": "Vikranti is een ervaren therapeute met diepgaande kennis van traditionele geneeswijzen, Reiki en Bachbloesemtherapie.",
    "aboutDefaultPhilosophy": "Onze benadering creëert een veilige ruimte voor ontspanning, zelfreflectie en persoonlijke vernieuwing.",

    "faqBadge": "VEELGESTELDE VRAGEN",
    "faqTitle": "Wellness Veelgestelde Vragen",
    "faqDesc": "Hier vindt u antwoorden op veelgestelde vragen over onze wellnessdiensten, formules en het boekingsproces.",
    "faqItems": [
      {
        "question": "Hoe kies ik tussen Rakkhenho- en Bachbloesemtherapie?",
        "answer": "Bespreek tijdens het intakegesprek uw persoonlijke doelen en behoeften. Ons team legt de mogelijkheden uit en helpt u bij het kiezen van de methode die het beste bij u past."
      },
      {
        "question": "Vinden de sessies op locatie of online plaats?",
        "answer": "De beschikbaarheid is afhankelijk van de gekozen behandelmethode. Neem contact op met ons team om te informeren of uw sessie op locatie of digitaal kan plaatsvinden."
      },
      {
        "question": "Kunnen wellnesssessies worden gecombineerd met reguliere medische zorg?",
        "answer": "Onze wellnessdiensten zijn bedoeld als een waardevolle aanvulling op uw persoonlijke welzijn en vervangen nooit medische diagnoses of behandelingen. Raadpleeg bij medische vragen altijd een bevoegd arts."
      }
    ],

    "locationBadge": "ONZE LOCATIE",
    "locationTitle": "Onze Wellnesslocatie",
    "locationDesc": "Ons toevluchtsoord bevindt zich in Wayanad, Kerala. Neem contact op met ons team voor locatiedetails, routebeschrijvingen en afspraken.",
    "locationBanner": "Wayanad, Kerala, India",

    "visitorEcho": "Bezoekersfeedback",
    "shareReview": "Deel uw ervaring",
    "feedbackGuideline": "Uw feedback helpt ons om onze diensten voortdurend te verbeteren. Beoordelingen worden vóór publicatie kort gecontroleerd.",
    "labelResonanceRating": "Uw waardering *",
    "labelSilhouette": "Profielfoto kiezen (Optioneel)",
    "placeholderReview": "Vertel ons over uw ervaring...",
    "btnSubmitReview": "Beoordeling verzenden",
    "btnDiscard": "Annuleren",
    "reviewSuccessTitle": "Beoordeling ontvangen",
    "reviewSuccessDesc": "Hartelijk dank voor uw ervaringsverslag. Na een korte beoordeling wordt deze op de website geplaatst.",
    "btnPerfect": "Klaar",
    "reviewTransmitting": "Verzenden...",
    "reviewNameLabel": "Volledige naam *",
    "reviewCityLabel": "Stad / Land (Optioneel)",
    "reviewAvatarLabel": "Of voer een URL van een eigen foto in...",
    "reviewTitleDefault": "Wellnessbezoeker",
    "reviewErrorName": "Volledige naam is verplicht",
    "reviewErrorContent": "Beoordelingstekst is verplicht",
    "reviewErrorRating": "Waardering moet tussen 1 en 5 sterren liggen",
    "serviceBookBtn": "Consultatie boeken",
    "serviceScheduleBtn": "Healsessie inplannen",
    "serviceRequestBtn": "Afspraak aanvragen",

    "closeScheduler": "Planner sluiten",
    "bookingLoading": "Boekingsassistent laden...",

    "footerCtaEyebrow": "Begin uw innerlijke herstel",
    "footerCtaTitle": "Klaar om uw natuurlijke levensritme te herontdekken?",
    "footerCtaDesc": "Of het nu gaat om emotionele versterking met Bachbloesems of diepe Reiki-harmonisatie – onze ervaren therapeuten begeleiden u terug naar uw eigen balans. Het aantal plaatsen in onze bostuinen is beperkt.",
    "footerCtaButton": "Healsessie inplannen",

    "reviewModalEyebrow": "Resonantie van het Toevluchtsoord",
    "reviewModalTitle": "Deel uw beoordeling",
    "reviewModalDesc": "Uw ervaringen verrijken onze gemeenschap en worden gecontroleerd door onze moderator.",

    "reviewCityPlaceholder": "bijv. Amsterdam, Nederland",
    "reviewMessagePlaceholder": "Uw beoordeling *",
    "reviewPhotoPlaceholder": "Of plak foto-URL...",
    "reviewRatingSuffix": "Sterren",

    "ratingSubtitle": "Gebaseerd op {count} geverifieerde klantervaringen.",

    "aboutFounderName": "Dr. Vikranti",
    "aboutFounderRole": "Oprichtster & Resonantie-Alchemiste",
    "aboutFounderDescription": "Vikranti is een spirituele therapeute met een lange familietraditie in bio-energetische healing en adaptogene botanie. Met haar kennis van meesters uit de West-Ghats en certificeringen in Usui Shiki Ryoho Reiki en klassieke Edward Bach-therapie leidt zij de regeneratieprogramma's van DharaAveda.",
    "aboutPhilosophyQuote": "Genezing ontstaat in de stilte tussen onze handelingen. Wij dringen geen welzijn op; wij nemen de sluiers weg van overprikkeling, stress en spanning, zodat uw natuurlijke levenskracht weer vrij kan stromen.",

    "scrollLeftLabel": "Naar links scrollen",
    "scrollRightLabel": "Naar rechts scrollen",

    "expandedReviewImageLabel": "Vergrote beoordelingsweergave",
    "closeImagePreviewLabel": "Fotovoorbeeld sluiten",
    "reviewMessageLabel": "Beoordelingstekst *"
  },
  "seo": {
    "homeTitle": "Leverancier van Specerijen, Gedehydrateerde Poeders, Panchgavya & Gomay Producten India | Dharaaveda",
    "homeDesc": "Dharaaveda Global Exim levert Indiase export-specerijen, gedehydrateerde fruitpoeders, moringa, panchgavya-compost, gomay-beelden, diyas, havan samagri en dhoop voor wereldwijde B2B-afnemers.",
    "exportTitle": "Leverancier & Exporteur van Gedehydrateerde Fruitpoeders India | Sproei- & Vriesdroog | Dharaaveda",
    "exportDesc": "Dharaaveda Global Exim levert gedehydrateerde fruitpoeders, sproei- en vriesgedroogde ingrediënten, moringabladpoeder, specerijen en panchgavya-producten voor de wereldwijde industrie.",
    "exportKeywords": "Fruitpoeder Leverancier India, Fruitpoeder Exporteur, Sproeigedroogd Fruitpoeder, Vriesgedroogd Fruitpoeder, Moringa Leverancier India, Moringa Exporteur, Panchgavya Producten, Gomay Producten, Havan Samagri, Specerijen Leverancier India, Indiase Specerijen Export",
    "wellnessTitle": "Regeneratief Kwantum-Toevluchtsoord & Therapieën | DharaAveda",
    "wellnessDesc": "Ervaar Usui Reiki, Bachbloesem-consulten en 432Hz klanktherapie in ons bergtoevluchtsoord in Wayanad, Kerala.",
    "bookingTitle": "Plan uw Sessie | DharaAveda",
    "bookingDesc": "Reserveer uw vertrouwelijke intake voor Reiki, Bachbloesem-advies of klankschalenhealing.",
    "contactTitle": "Export- & Handelsdesk Contacteren | Dharaaveda Global Exim",
    "contactDesc": "Neem contact op met Dharaaveda Global Exim voor bulkexportorders, verpakkingen op maat en internationale distributie."
  },
  "products": {
    "categories": {
      "spices": {
        "title": "Specerijen & Kruiden",
        "desc": "Hele specerijen • Specerijenpoeders • Vlokken • Granulaat • Masala-mengsels • Maatwerkkruiden • Groothandels- & exportlevering. Aroma's volgens vedische standaarden, aromatische specerijen en edele culinaire poeders, gemalen volgens de strengste microbiologische veiligheidsnormen."
      },
      "veg_powders": {
        "title": "Gedehydrateerde Groentepoeders",
        "desc": "De goedheid van de natuur, meesterlijk behouden\n\nDharaaveda Global Exim biedt een eersteklas assortiment gedehydrateerde groentepoeders, zorgvuldig bereid van dagverse groenten met behulp van geavanceerde droogtechnologie. Onze producten behouden kleur, aroma, smaak en voedingsstoffen – ideaal voor voedingsmiddelen en industriële toepassingen."
      },
      "fruit_powders": {
        "title": "Gedehydrateerde Fruitpoeders",
        "desc": "Leverancier & Exporteur van Fruitpoeders uit India | Fijne, sproei- & vriesgedroogde poeders\n\nDharaaveda Global Exim levert gedroogde fruitpoeders, fijne fruitbestanddelen en smoothiemixen voor de wereldwijde voedingsmiddelen-, dranken- en nutraceutische industrie."
      },
      "moringa": {
        "title": "Moringa-producten",
        "desc": "Leverancier & Exporteur van Moringa-producten uit India\n\nDharaaveda Global Exim levert moringabladpoeder, vlokken, thee, zaden en moringazaadolie van exportkwaliteit voor B2B-kopers over de hele wereld."
      },
      "seeds": {
        "title": "Zaden & Pitten",
        "desc": "Dharaaveda Global Exim levert hoogwaardige zaden van exportkwaliteit, rechtstreeks afkomstig van geverifieerde partnerbedrijven in India. Elke partij is gereinigd, gesorteerd en hygiënisch verpakt om zuiverheid en APEDA-conformiteit te waarborgen."
      },
      "dehydrated_veg": {
        "title": "Gedehydrateerde Groenten",
        "desc": "Hoogwaardige gedehydrateerde groenten van betrouwbare Indiase oorsprong, zorgvuldig verwerkt om aroma, smaak en kleur te behouden. Uitstekend geschikt voor voedselproducenten, foodservice en internationale handelaren."
      },
      "dehydrated_fruits": {
        "title": "Gedehydrateerd Fruit",
        "desc": "Dharaaveda Global Exim biedt geselecteerd gedroogd fruit dat zijn kenmerkende aroma en smaak behoudt bij een lange houdbaarheid voor voeding en dranken."
      },
      "panchgavya": {
        "title": "Panchgavya- & Gomay-producten",
        "desc": "Fabrikant & Exporteur van Panchgavya- en Gomay-producten uit India\n\nDharaaveda Global Exim is een toonaangevende fabrikant en exporteur van traditionele Panchgavya- en Gomay-producten zoals organische meststoffen, compost, Gomay Ganesh-beelden, diyas, havan-hout, havan samagri, dhoop en wierookkegels voor internationale afnemers."
      }
    },
    "items": {
      /* ==================== 1. GEWÜRZE & WÜRZMITTEL ==================== */
      "s-turmeric": {
        "name": "Kurkumapoeder",
        "desc": "Dharaaveda Global Exim levert Indiaas kurkumapoeder van de hoogste kwaliteit, met zorgvuldig geselecteerde grondstoffen en een kiesbaar curcuminegehalte voor voedingsmiddelen-, nutraceutische en wellnesstoepassingen, volledig biologisch.",
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India (uit toonaangevende kurkuma-teeltgebieden)",
          "availableForms": ["Fijn poeder", "Hele kurkumavingers", "Gepolijste kurkumavingers", "Kurkumagranulaat", "Maatwerk maalfijnheden"],
          "packaging": "25 kg & 50 kg voedselveilige zakken • PP-zakken met binnenzak • Kraftpapieren zakken • Private label & bulkvrachten",
          "purity": "100% biologisch & laboratoriumgetest met analysecertificaat (COA)",
          "grade": "Standaard (Curcumine 3,5%+) • Premium High-Curcumin (Curcumine 7%+)",
          "minOrder": "100 Kilogram"
        },
        "details": {
          "about": "Ons kurkumapoeder wordt zorgvuldig verwerkt uit geselecteerde kurkumawortels onder hygiënische omstandigheden om de heldere kleur, het karakteristieke aroma en de actieve bestanddelen optimaal te behouden.",
          "availableCurcuminGrades": "• Standaardkwaliteit: Curcumine 3,5%+\n• Premium High-Curcumin kwaliteit: Curcumine 7%+\n(De exacte specificatie wordt gecertificeerd via partijgebonden laboratoriumanalyses/COA)",
          "qualityTesting": "Voor exportvereisten kan het product worden getest op:\n• Curcuminegehalte\n• Bestrijdingsmiddelenresiduen\n• Zware metalen\n• Aflatoxinen\n• Microbiologische parameters\n• Vochtgehalte\nPartijgebonden analysecertificaten (COA) en conformiteitsdocumenten worden klantspecifiek verstrekt.",
          "benefitsHighCurcumin": "Kurkuma bevat van nature curcuminoïden, waarbij curcumine het belangrijkste bioactieve bestanddeel is. Hogere curcuminewaarden bieden een zeer geconcentreerde bron van deze waardevolle voedingsstoffen.",
          "gradeApplications": "• Standaard kurkumapoeder (Curcumine 3,5%+): Voedingsmiddelen, specerijenmelanges, sauzen, snacks\n• Premium High-Curcumin kurkumapoeder (Curcumine 7%+): Functionele voeding en farmaceutische formuleringen"
        }
      },
      "s-redchilli": {
        "name": "Rood Chilipoeder",
        "desc": "Guntur Sannam rood chilipoeder met een heldere natuurlijke kleur en flexibel kiesbare scherptegraden voor internationale afnemers.",
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Guntur-regio, India",
          "availableForms": ["Fijn poeder", "Middelgrote maling", "Grove maling", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke groot- en kleinverpakkingen",
          "purity": "Aflatoxine- & Sudanrood-vrij",
          "grade": "Kashmiri Bright Red Selectie",
          "minOrder": "500 Kilogram"
        }
      },
      "s-coriander": {
        "name": "Korianderpoeder",
        "desc": "Gemaakt van geselecteerde korianderzaden met een vol aroma, authentieke smaak en constante topkwaliteit. Ideaal voor voedselproducenten en verwerkers.",
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Rajasthan & Madhya Pradesh, India",
          "availableForms": ["Fijn poeder", "Grof poeder", "Hele korianderzaden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen leverbaar",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Exportkwaliteit • Machinaal gereinigd",
          "minOrder": "500 Kilogram"
        }
      },
      "s-cumin": {
        "name": "Komijnpoeder",
        "desc": "Fijngemalen uit geselecteerde komijnzaden met een aards-warm aroma en natuurlijke frisheid. Veelzijdig toepasbaar in kruidenmengsels en kant-en-klaarmaaltijden.",
        "details": {
          "applications": "• Voedselverwerking\n• Specerijenmelanges\n• Smaakmakers\n• Kant-en-klaargerechten\n• Sauzen\n• Snacks"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Gujarat & Rajasthan, India",
          "availableForms": ["Fijn poeder", "Middelgrote maling", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen leverbaar",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "s-blackpepper": {
        "name": "Zwarte Peper",
        "desc": "Geselecteerde peperkorrels met een intens aroma, markante scherpte en een hoog piperinegehalte. Uitstekend geschikt voor gastronomie, industrie en export.",
        "details": {
          "applications": "• Voedselverwerking\n• Specerijenmelanges\n• Smaakmakers\n• Marinades\n• Farmacie\n• Nutraceuticals"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Kerala & Karnataka, India",
          "availableForms": ["Hele peperkorrels", "Gecrushte peper", "Gemalen peper", "Grove maling"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "NABL-laboratoriumgetest • Vochtgehalte volgens koperspecificatie",
          "grade": "Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "s-cardamom": {
        "name": "Kardemom",
        "desc": "Eersteklas groene kardemom uit gerenommeerde teeltregio's in India met een betoverend aroma en levendige kleur. Geschikt voor bakkerijen, zoetwaren en warme dranken.",
        "details": {
          "applications": "• Voedselverwerking\n• Specerijenmelanges\n• Bakkerijproducten\n• Zoetwaren\n• Dranken\n• Farmacie\n• Ayurveda"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Idukki, Kerala, India",
          "availableForms": ["Hele groene kardemom", "Kardemomzaden", "Kardemompoeder"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen leverbaar",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Bold Green Kardemom",
          "minOrder": "200 Kilogram"
        }
      },
      "s-cloves": {
        "name": "Kruidnagel",
        "desc": "Geselecteerde aromatische kruidnagels met een hoog natuurlijk oliegehalte, intense kruidigheid en rijke smaak.",
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Kerala & Tamil Nadu, India",
          "availableForms": ["Kruidnagelpoeder", "Kruidnagelstukjes", "Hele kruidnagels"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen leverbaar",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Handgeselecteerde hele kruidnagels",
          "minOrder": "200 Kilogram"
        }
      },
      "s-cinnamon": {
        "name": "Kaneel",
        "desc": "Edele kaneel met een warm-zoet aroma en verfijnde smaak, zorgvuldig en hygiënisch verwerkt voor bakkerij, horeca en theeproductie.",
        "details": {
          "applications": "• Voedselverwerking\n• Bakkerijproducten\n• Zoetwaren\n• Dranken\n• Specerijenmelanges\n• Farmacie\n• Ayurveda"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Kerala & Tamil Nadu, India",
          "availableForms": ["Hele pijpjes", "Gebroken pijpjes", "Kaneelpoeder", "Kaneelsnippers"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Fijne Alba-pijpjes",
          "minOrder": "500 Kilogram"
        }
      },
      "s-nutmeg": {
        "name": "Nootmuskaat",
        "desc": "Geselecteerde nootmuskaatnoten met een nootachtig-warme geur en natuurlijke frisheid, ideaal voor fijne baksels, dranken en gerechten.",
        "details": {
          "applications": "• Voedselverwerking\n• Bakkerijproducten\n• Zoetwaren\n• Dranken\n• Specerijenmelanges\n• Farmacie\n• Ayurveda"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Kerala, India",
          "availableForms": ["Hele nootmuskaat", "Nootmuskaatpoeder", "Gebroken nootmuskaat"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Exportkwaliteit Hele Nootmuskaat",
          "minOrder": "100 Kilogram"
        }
      },
      "s-staranise": {
        "name": "Steranijs",
        "desc": "Aromatische steranijs met een onmiskenbare stervorm en dropachtig-zoet aroma, zorgvuldig gesorteerd en verwerkt.",
        "details": {
          "applications": "• Culinair\n• Specerijenmelanges\n• Kruidenproducten\n• Dranken\n• Farmacie"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Arunachal Pradesh & Noordoost-India",
          "availableForms": ["Heel", "Gebroken", "Poeder"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Exportkwaliteit Hele Steranijs",
          "minOrder": "100 Kilogram"
        }
      },
      "s-fennel": {
        "name": "Venkelzaad",
        "desc": "Zoet-aromatisch venkelzaad met een heldergroene kleur en frisse smaak, van oudsher gewaardeerd in de keuken en natuurgeneeskunde.",
        "details": {
          "applications": "• Voedselverwerking\n• Specerijenmelanges\n• Bakkerijproducten\n• Zoetwaren\n• Dranken\n• Kruidenproducten\n• Ayurveda"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Rajasthan & Gujarat, India",
          "availableForms": ["Hele venkelzaden", "Venkelpoeder", "Gecrushte venkel"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Exportkwaliteit Groene Venkelzaden",
          "minOrder": "100 Kilogram"
        }
      },
      "s-mustard": {
        "name": "Mosterdzaad",
        "desc": "Pittige mosterdzaden met een karakteristieke scherpte en hoog oliegehalte uit traditionele teeltgebieden in India.",
        "details": {
          "applications": "• Voedselverwerking\n• Specerijenmelanges\n• Ingelegd zuur\n• Smaakmakers\n• Olie-extractie\n• Marinades"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Rajasthan & Uttar Pradesh, India",
          "availableForms": ["Hele mosterdzaden", "Mosterdpoeder", "Gecrushte mosterd"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Exportkwaliteit Hele Mosterdzaden",
          "minOrder": "100 Kilogram"
        }
      },
      "s-bayleaves": {
        "name": "Laurierbladeren",
        "desc": "Aromatische Indiase laurierbladeren (Tejpatta) met verfijnde kruidige toetsen voor soepen, currys, rijstgerechten en bouillons.",
        "details": {
          "applications": "• Voedselverwerking\n• Specerijenmelanges\n• Soepen\n• Currys\n• Rijstgerechten\n• Smaakmakers\n• Kruidenproducten"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Uttarakhand & Himachal Pradesh, India",
          "availableForms": ["Hele bladeren", "Verkruimelde bladeren", "Laurierbladpoeder"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke bulkverpakking",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "s-garammasala": {
        "name": "Garam Masala",
        "desc": "Meesterlijk gecomponeerde kruidenmelange van geselecteerde hele specerijen met een evenwichtig warm aroma en traditionele diepgang.",
        "details": {
          "applications": "• Koken\n• Currys\n• Sauzen\n• Marinades\n• Snacks\n• Kant-en-klaarmaaltijden\n• Voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Grove melange", "Klantgerichte recepturen"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium Specerijenmelange",
          "minOrder": "100 Kilogram"
        }
      },
      "s-mixedspice": {
        "name": "Specerijenmelanges (Blends)",
        "desc": "Op maat geformuleerde specerijenmelanges van geselecteerde grondstoffen voor restaurantketens, voedingsmerken en groothandelaren wereldwijd.",
        "details": {
          "applications": "• Voedselverwerking\n• Kant-en-klare melanges\n• Smaakmakers\n• Marinades\n• Snacks\n• Sauzen\n• Horeca & Catering"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Grove melange", "Maatwerkrecepturen"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Bulk- en private labelverpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium Specerijenmelange",
          "minOrder": "100 Kilogram"
        }
      },
      "s-kalamasala": {
        "name": "Kala Masala",
        "desc": "Dharaaveda Kala Masala is een traditionele specerijenmelange uit Maharashtra van geroosterde hele specerijen met een donkere kleur, rijk aroma en milde kruidigheid zonder vulstoffen.",
        "details": {
          "applications": "• Maharashtrische currys en sauzen\n• Groentegerechten\n• Misal, Usal & Zunka\n• Streetfood-specialiteiten\n• Rijst & Pulao\n• Linzengerechten\n• Horecakeukens\n• Kant-en-klaarmaaltijden & voedingsindustrie"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India – Maharashtra",
          "availableForms": ["Fijn poeder", "Middelgrote maling", "Maatwerk maalfijnheden"],
          "packaging": "Klein- & bulkverpakkingen: 20 g • 50 g • 100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 25 kg",
          "purity": "Zuivere authentieke specerijenmelange • Zonder vulstoffen",
          "grade": "Premium voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "200 Kilogram"
        }
      },

      /* ==================== 2. GEDEHYDRATEERDE GROENTEPOEDERS ==================== */
      "vp-beetroot": {
        "name": "Rode Bietenpoeder",
        "desc": "Verkregen uit geselecteerde rode bieten met een diepe natuurlijke kleur en verfijnde smaak voor smoothies, bakkerijproducten, voeding en natuurlijke kleurstoffen.",
        "details": {
          "applications": "• Gezondheidsvoeding\n• Dranken\n• Smoothies\n• Bakkerijproducten\n• Voedselverwerking\n• Nutraceutica\n• Natuurlijke voedingskleurstoffen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-tomatopowder": {
        "name": "Tomatenpoeder",
        "desc": "Gemaakt van zongerijpte tomaten, zorgvuldig gedehydrateerd en uiterst fijn gemalen om versheid, aroma en het lycopeengehalte te behouden.",
        "details": {
          "applications": "• Soepen\n• Sauzen\n• Ketchup\n• Smaakmakers\n• Snacks\n• Instantgerechten\n• Kant-en-klaarmaaltijden\n• Bakkerijproducten\n• Nutraceutica"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden"],
          "packaging": "1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Klantspecifieke verpakkingen",
          "purity": "100% zuiver tomatenpoeder – Vrij van kunstmatige toevoegingen",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-potato": {
        "name": "Aardappelpoeder",
        "desc": "Glad, uitstekend oplosbaar aardappelpoeder met een natuurlijke smaak en betrouwbare bindkracht voor soepen, puree, deegwaren en snacks.",
        "details": {
          "applications": "• Voedselverwerking\n• Soepen\n• Sauzen\n• Snacks\n• Bakkerijproducten\n• Instant-mixen\n• Kant-en-klaargerechten"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-garlic": {
        "name": "Knoflookpoeder",
        "desc": "Geselecteerde knoflooktenen hygiënisch verwerkt tot fijn poeder met een intens aroma en snelle oplosbaarheid voor smaakmakers en sauzen.",
        "details": {
          "applications": "• Voedselverwerking\n• Smaakmakers\n• Specerijenmelanges\n• Sauzen\n• Snacks\n• Kant-en-klaarmaaltijden\n• Bakkerijproducten"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Grof poeder", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-ginger": {
        "name": "Gemberpoeder",
        "desc": "Aromatisch gemberpoeder van verse wortelstokken met een verwarmende pittigheid voor thee, bakkerijproducten, smaakmakers en holistische wellnessproducten.",
        "details": {
          "applications": "• Voedselverwerking\n• Dranken\n• Bakkerijproducten\n• Specerijenmelanges\n• Smaakmakers\n• Nutraceutica\n• Ayurveda"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Grof poeder", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-onion": {
        "name": "Uienpoeder",
        "desc": "Fijn uienpoeder met een volle, zoet-hartige smaak van zorgvuldig gesorteerde uien voor sauzen, soepen en snack-kruidingen.",
        "details": {
          "applications": "• Voedselverwerking\n• Smaakmakers\n• Specerijenmelanges\n• Soepen\n• Sauzen\n• Snacks\n• Kant-en-klaargerechten"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Grof poeder", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-spinach": {
        "name": "Spinaziepoeder",
        "desc": "Gemaakt van verse spinaziebladeren, zorgvuldig gedroogd voor het behoud van chlorofyl, ijzer en vezels voor pasta, deegwaren en dranken.",
        "details": {
          "applications": "• Nutraceutica & Voedingssupplementen\n• Smoothies & Functionele dranken\n• Soepen & Sauzen\n• Bakkerij- & Deegwaren\n• Noedels & Kant-en-klaarmaaltijden\n• Smaakmakers & Melanges"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-carrot": {
        "name": "Wortelpoeder",
        "desc": "Verse wortelen, zorgvuldig vermalen tot fijn poeder rijk aan bètacaroteen voor soepen, babyvoeding, smoothies en bakmixen.",
        "details": {
          "applications": "• Voedingssupplementen & Nutraceutica\n• Soepen & Sauzen\n• Bakkerij- & Zoetwaren\n• Instant-mixen\n• Babyvoedingsformuleringen\n• Smoothies & Vitaliteitsdranken\n• Pasta, Noedels & Snacks"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-cabbage": {
        "name": "Koolpoeder",
        "desc": "Fijn koolpoeder van verse witte kool voor instantsoepen, noedelmixen, smaakmakers en industriële kant-en-klaarmaaltijden.",
        "details": {
          "applications": "• Soepen & Sauzen\n• Smaakmakers & Specerijenmelanges\n• Instant-mixen\n• Kant-en-klaarmaaltijden\n• Bakkerijproducten & Hartige snacks\n• Noedels & Convenience-producten"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden op aanvraag"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-moringa": {
        "name": "Moringapeulenpoeder (Drumstick)",
        "desc": "Verkregen uit verse moringapeulen, zorgvuldig verwerkt met behoud van het voedingsprofiel voor functionele voeding en soepen.",
        "details": {
          "applications": "• Soepen & Sauzen\n• Smaakmakers & Specerijenmelanges\n• Instant-mixen\n• Kant-en-klaarmaaltijden\n• Bakkerijproducten & Hartige snacks\n• Functionele voedingsformuleringen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden op aanvraag"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-greenchilli": {
        "name": "Groen Chilipoeder",
        "desc": "Verse groene pepers gedroogd tot fijn poeder, met een levendige groene kleur en frisse scherpte voor marinades, snacks en sauzen.",
        "details": {
          "applications": "• Soepen & Sauzen\n• Smaakmakers & Specerijenmelanges\n• Instant-mixen\n• Kant-en-klaarmaaltijden\n• Hartige snacks\n• Diepvries- & Convenience-gerechten"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden op aanvraag"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-corianderleaf": {
        "name": "Korianderbladpoeder",
        "desc": "Zorgvuldig gedroogde korianderblaadjes verwerkt tot fijn poeder, met een frisse kruidengeur en natuurlijk groen voor sauzen en dips.",
        "details": {
          "applications": "• Soepen & Sauzen\n• Smaakmakers & Specerijenmelanges\n• Instant-mixen\n• Kant-en-klaarmaaltijden\n• Snacks & Zoutjes\n• Marinades & Dressings"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden op aanvraag"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-mintpowder": {
        "name": "Muntpoeder",
        "desc": "Gemaakt van gedroogde muntblaadjes met een verkwikkend aroma en frisse smaak voor dranken, thee, chutneys en smaakmakers.",
        "details": {
          "applications": "• Smaakmakers\n• Specerijenmelanges\n• Dranken\n• Kruidenthee\n• Chutneys\n• Sauzen\n• Snacks\n• Wellnessformuleringen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Middelgrote maling", "Maatwerk maalfijnheden"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 10 kg • 20 kg • 25 kg • Klantspecifieke verpakkingen",
          "purity": "100% zuiver muntpoeder – Zonder kunstmatige toevoegingen",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      /* ==================== 3. GEDEHYDRATEERDE FRUITPOEDERS ==================== */
      "fp-banana": {
        "name": "Bananenpoeder",
        "desc": "Gemaakt van zongerijpte bananen, zorgvuldig gedroogd voor het behoud van de natuurlijke zoetheid, het aroma en de voedingsstoffen voor bakkerijproducten, babyvoeding en smoothies.",
        "details": {
          "applications": "• Voedingssupplementen & Nutraceutica\n• Babyvoeding & Zuigelingenvoeding\n• Smoothies & Functionele dranken\n• Bakkerij- & Zoetwaren\n• Zuivelproducten & Consumptie-ijs\n• Instant-mixen\n• Ontbijtgranen\n• Voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden op aanvraag"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken • Klantspecifieke verpakkingen",
          "purity": "Premium exportkwaliteit • Hygiënisch verwerkt",
          "grade": "Premium voedingskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-mango": {
        "name": "Mangopoeder",
        "desc": "Verkregen uit eersteklas Indiase mango's, met een tropisch aroma, heldere goudgele kleur en rijk aan natuurlijke fruitsuikers.",
        "details": {
          "applications": "• Dranken & Smoothiemixen\n• Bakkerij- & Zoetwaren\n• Zuivelproducten & Consumptie-ijs\n• Voedingssupplementen\n• Instant-desserts\n• Ontbijtgranen\n• Voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Ratnagiri & Zuid-Indiase boomgaarden",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden op aanvraag"],
          "packaging": "Aluminium vacuümzakken in omdozen",
          "purity": "Sproeigedroogd uit 100% vruchtenmoes",
          "grade": "Voedings- & Drankenklasse A",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-pineapple": {
        "name": "Ananaspoeder",
        "desc": "Sproeigedroogd uit rijpe ananassen, rijk aan vitamine C en bromelaïne, met een verfrissend zoetzure tropische smaak voor dranken en vullingen.",
        "details": {
          "applications": "• Dranken & Smoothiemixen\n• Voedingssupplementen\n• Bakkerij- & Zoetwaren\n• Zuivelproducten & Consumptie-ijs\n• Instant-mixen\n• Fruitdesserts\n• Ontbijtgranen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "Kerala & Noordoost-India",
          "availableForms": ["Sproeigedroogd fijn poeder", "Vriesgedroogd poeder op aanvraag", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken met voedselveilige binnenzak • Aluminium vacuümzakken voor export",
          "purity": "100% zuiver fruitpoeder • Zonder kunstmatige kleurstoffen • Zonder toegevoegde suikers",
          "grade": "Premium voedings- & drankenkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-papaya": {
        "name": "Papajapoeder",
        "desc": "Uit volrijpe papaja's zorgvuldig verpulverd, rijk aan natuurlijke enzymen (papaïne) en vitaminen voor wellnessdranken en voedingsmiddelen.",
        "details": {
          "applications": "• Voedings- & drankenrecepturen\n• Smoothies, shakes & vitaliteitsdranken\n• Bakkerij- & zoetwaren\n• Desserts & instant-mixen\n• Sauzen & dressings\n• Nutraceutica & functionele voeding"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk deeltjesgroottes", "Bulk- & private labelverpakkingen"],
          "packaging": "100 g / 250 g / 500 g / 1 kg retailzakken • 5 kg / 10 kg / 25 kg bulkverpakkingen",
          "purity": "100% zuiver papajapoeder • Zonder conserveringsmiddelen",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-guava": {
        "name": "Guavepoeder",
        "desc": "Sproeigedroogd uit verse guaves, uitzonderlijk rijk aan vitamine C en voedingsvezels met een exotisch mild aroma.",
        "details": {
          "applications": "• Dranken & smoothiemixen\n• Voedingssupplementen & nutraceutica\n• Bakkerij- & zoetwaren\n• Zuivelproducten & consumptie-ijs\n• Instant-mixen\n• Fruitdesserts\n• Graanproducten & voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India (Maharashtra & Andhra Pradesh)",
          "availableForms": ["Sproeigedroogd fijn poeder", "Vriesgedroogd op aanvraag", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken met poly-liner • Aluminiumfolie vacuümzakken",
          "purity": "100% zuiver guavefruitpoeder • Zonder toegevoegde suikers",
          "grade": "Premium voedings- & drankenkwaliteit",
          "minOrder": "500 Kilogram"
        }
      },
      "fp-pomegranate": {
        "name": "Granaatappelpoeder",
        "desc": "Gewonnen uit puur granaatappelsap, helder robijnrood en rijk aan waardevolle polyfenolen, antioxidanten en vitamine C.",
        "details": {
          "applications": "• Dranken & smoothiemixen\n• Voedingssupplementen\n• Bakkerij- & zoetwaren\n• Zuivelproducten & consumptie-ijs\n• Instant-mixen\n• Fruitdesserts\n• Voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India (Maharashtra & Gujarat)",
          "availableForms": ["Sproeigedroogd fijn poeder", "Vriesgedroogd op aanvraag", "Maatwerk maalfijnheden"],
          "packaging": "25 kg meerlaagse kraftpapieren zakken met poly-liner • Aluminiumfolie vacuümzakken",
          "purity": "100% zuiver granaatappelpoeder • Zonder kunstmatige toevoegingen",
          "grade": "Premium voedings- & drankenkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-amla": {
        "name": "Amlapoeder (Indiase Kruisbes)",
        "desc": "Hoogwaardig poeder van verse amlavruchten, een van de rijkste natuurlijke vitamine C-bronnen ter wereld, van oudsher gewaardeerd in de Ayurveda.",
        "details": {
          "applications": "• Vitaliteitsdranken & wellnessdranken\n• Smoothies & functionele dranken\n• Ayurvedische & kruidenformuleringen\n• Nutraceutica\n• Voedingssupplementen\n• Kruidenthee\n• Cosmetica & haarverzorgingsproducten"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn amlapoeder", "Maatwerk maalfijnheden", "Bulkhoeveelheden & private label"],
          "packaging": "100 g tot 1 kg zakken • 5 kg tot 25 kg bulkverpakkingen • Kraftpapieren zakken met voedselveilige binnenzak",
          "purity": "100% amlapoeder – vrij van kleur- en bewaarmiddelen",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-strawberry": {
        "name": "Aardbeienpoeder",
        "desc": "Zorgvuldig gedehydrateerd aardbeienpoeder met een vol fruitaroma en prachtige natuurlijke rode kleur voor shakes, ijs, chocolade en desserts.",
        "details": {
          "applications": "• Smoothies, shakes & dranken\n• Instant-drankmixen\n• Bakkerij- & zoetwaren\n• Taart, koekjes & desserts\n• Consumptie-ijs & yoghurt\n• Chocolade & vullingen\n• Muesli & ontbijtgranen\n• Nutraceutica"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India (Mahabaleshwar-boomgaarden)",
          "availableForms": ["Fijn aardbeienpoeder", "Maatwerk maalfijnheden", "Bulk & private label"],
          "packaging": "100 g tot 1 kg zakken • 5 kg tot 25 kg bulkverpakkingen • Kraftpapieren zakken met binnenzak",
          "purity": "100% aardbeienpoeder – vrij van kunstmatige aroma's en kleurstoffen",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-apple": {
        "name": "Appelpoeder",
        "desc": "Gemaakt van knapperige appels met een verfijnde fruitige smaak en natuurlijke pectinestructuur voor bakkerijproducten, ontbijtgranen en sauzen.",
        "details": {
          "applications": "• Smoothies, shakes & vitaliteitsdranken\n• Bakkerij- & zoetwaren\n• Desserts, ijs & yoghurt\n• Instant-drankpoeders\n• Granen, granola & muesli\n• Functionele voeding\n• Fruitvullingen & sauzen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India (Himachal Pradesh & Kasjmir)",
          "availableForms": ["Fijn appelpoeder", "Maatwerk deeltjesgroottes", "Bulk & private label"],
          "packaging": "100 g tot 1 kg zakken • 5 kg tot 25 kg bulkverpakkingen • Kraftpapieren zakken met binnenzak",
          "purity": "100% zuiver appelfruitpoeder",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-orange": {
        "name": "Sinaasappelpoeder",
        "desc": "Fijn fruitpoeder van zonnige sinaasappels met een fruitig-frisse citrussmaak voor verfrissende dranken, marinades en zoetwaren.",
        "details": {
          "applications": "• Smoothies, shakes & vitaliteitsdranken\n• Bakkerij- & zoetwaren\n• Instant-drankmixen\n• Taart, koekjes & desserts\n• IJs, yoghurt & zuivelproducten\n• Sauzen & dressings\n• Specerijen- & aromamelanges"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India (Nagpur-plantages)",
          "availableForms": ["Fijn sinaasappelpoeder", "Maatwerk maalfijnheden", "Bulk & private label"],
          "packaging": "100 g tot 1 kg zakken • 5 kg tot 25 kg bulkverpakkingen • Kraftpapieren zakken met binnenzak",
          "purity": "100% sinaasappelpoeder – vrij van kleur- en conserveringsmiddelen",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-lemon": {
        "name": "Citroenpoeder",
        "desc": "Gewonnen uit verse citroenen met natuurlijke zuren en verse citroenolie voor dranken, limonades, baksels en marinades.",
        "details": {
          "applications": "• Instant-dranken, sappen & mixen\n• Limonades & wellnessdranken\n• Desserts, ijs & yoghurt\n• Sauzen, dressings & marinades\n• Smaakmakers & kruidenmelanges\n• Snacks & zoutjes\n• Bakkerij- & zoetwaren"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn citroenpoeder", "Maatwerk deeltjesgroottes", "Bulk & private label"],
          "packaging": "100 g tot 1 kg zakken • 5 kg tot 25 kg bulkverpakkingen • Kraftpapieren zakken met binnenzak",
          "purity": "100% zuiver citroenpoeder – zonder chemische toevoegingen",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-dragonfruit": {
        "name": "Drakenfruitpoeder",
        "desc": "Helder paarsrood drakenfruitpoeder, rijk aan antioxidanten en vezels voor opvallende smoothie bowls, desserts en dranken.",
        "details": {
          "applications": "• Smoothies\n• Dranken\n• Vitaliteitsdranken\n• Bakkerijproducten\n• Desserts\n• Consumptie-ijs\n• Zoetwaren\n• Natuurlijke kleuring"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Vriesgedroogd poeder"],
          "packaging": "1 kg • 5 kg • 10 kg • 25 kg voedselveilige verpakking • Exportverpakkingen",
          "purity": "100% zuiver drakenfruitpoeder – Zonder kunstmatige toevoegingen",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-jackfruit": {
        "name": "Jackfruitpoeder",
        "desc": "Gewonnen uit volrijpe jackfruit, met een exotisch fruitaroma en waardevolle vezels voor plantaardige desserts en puddings.",
        "details": {
          "applications": "• Bakkerij- & zoetwaren\n• Smoothies, shakes & dranken\n• Desserts, ijs & pudding\n• Vitaliteits- & voedingsstoffenmixen\n• Instant-bereidingen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India – zorgvuldig geselecteerd uit uitstekende teeltgebieden",
          "availableForms": ["Fijn poeder", "Vriesgedroogd poeder"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg • Vochtbestendige exportverpakking",
          "purity": "100% zuiver jackfruitpoeder • Zonder kunstmatige kleur- of smaakstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Voor B2B en industriële toepassingen",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-chikoo": {
        "name": "Chikoopoeder (Sapodilla)",
        "desc": "Natuurlijk zoet fruitpoeder van rijpe chikoo met een onmiskenbare karamel-fruitsmaak voor milkshakes, ijs en zoete lekkernijen.",
        "details": {
          "applications": "• Smoothies\n• Milkshakes\n• Dranken\n• Desserts\n• Consumptie-ijs\n• Bakkerijproducten\n• Zoetwaren\n• Voedingsstoffenmixen\n• Natuurlijke aromatisering"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Vriesgedroogd poeder"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 25 kg • Bulkverpakkingen",
          "purity": "100% zuiver chikoopoeder • vrij van kunstmatige aroma's",
          "grade": "Voedingskwaliteit • Premium kwaliteit • Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-coconut": {
        "name": "Kokosnootpoeder",
        "desc": "Gemaakt van rijp kokosvlees, met een romige smaak en verfijnde kokosgeur voor bakkerijen, currys, desserts en zoetigheden.",
        "details": {
          "applications": "• Bakkerijproducten\n• Zoetwaren\n• Bonbons & chocolade\n• Desserts\n• Snacks\n• Currys & sauzen\n• Kokosdranken\n• Instant-mixen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden volgens koperwens"],
          "packaging": "25 kg voedselveilige PP-zakken met binnenzak • Private label & bulkverpakkingen",
          "purity": "100% kokosnoot • Zonder conserveringsmiddelen • Hygiënisch verwerkt",
          "grade": "Voedingskwaliteit • Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-fig": {
        "name": "Vijgenpoeder",
        "desc": "Zorgvuldig gemalen uit gedroogde vijgen met een rijk vezelgehalte en milde karamelzoetheid voor repen, baksels en shakes.",
        "details": {
          "applications": "• Smoothies\n• Milkshakes\n• Bakkerijproducten\n• Zoetwaren\n• Desserts\n• Vitaliteitsdranken\n• Voedingsstoffenmixen\n• Babyvoedingsformuleringen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Vriesgedroogd poeder"],
          "packaging": "25 kg PP/HDPE-zakken met binnenzak • Klantspecifieke verpakkingen",
          "purity": "100% zuiver vijgenpoeder • Zonder toegevoegde suikers • Zonder bewaarmiddelen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Voor industrie & handel",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-watermelon": {
        "name": "Watermeloenpoeder",
        "desc": "100% natuurlijk watermeloenpoeder van rijpe vruchten, verfrissend fruitig en hydraterend voor dranken en cosmetica.",
        "details": {
          "applications": "• Smoothies\n• Dranken\n• Instant-drankmixen\n• Desserts\n• Bakkerijproducten\n• Nutraceutica\n• Cosmetica- & huidverzorgingsrecepturen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Vriesgedroogd poeder"],
          "packaging": "500 g tot 25 kg voedselveilige verpakkingen • Aangepaste opties",
          "purity": "100% watermeloenpoeder, vrij van kleur- en bewaarmiddelen (zuiverheid ≥99%)",
          "grade": "Voedingskwaliteit • Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 4. MORINGA-PRODUKTE ==================== */
      "m-leaf-powder": {
        "name": "Moringabladpoeder",
        "desc": "Fijn verwerkt bladpoeder van zorgvuldig geoogste moringabladeren. Rijk aan eiwitten, ijzer en vitaminen voor voedingssupplementen en smoothies.",
        "details": {
          "applications": "• Smoothies & vitaliteitsdranken\n• Voedingsdranken\n• Wellness- & supplementproducten\n• Functionele voeding\n• Soepen & sauzen\n• Plantaardige formuleringen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Maatwerk maalfijnheden", "Bulkhoeveelheden"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg & 25 kg",
          "purity": "100% zuiver moringabladpoeder",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "200 Kilogram"
        }
      },
      "m-leaf-flakes": {
        "name": "Moringabladvlokken",
        "desc": "Zorgvuldig gedroogde moringabladeren in vlokvorm, die hun diepgroene kleur en frisse aroma optimaal behouden.",
        "details": {
          "applications": "• Kruidenthee\n• Soepen\n• Smaakmakers\n• Voedselbereidingen\n• Voedingsstoffenmixen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Gedroogde vlokken", "Maatwerk snijgroottes"],
          "packaging": "100 g tot 25 kg",
          "purity": "100% zuivere moringa",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "200 Kilogram"
        }
      },
      "m-tea": {
        "name": "Moringathee",
        "desc": "Geselecteerde gedroogde moringabladeren, ideaal gesneden voor het bereiden van lichte, vitaliserende kruidenthee.",
        "details": {
          "applications": "• Kruidentheemixen\n• Wellnessdranken\n• Theezakjes\n• Losse thee\n• Functionele dranken"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Losse bladeren", "Fijne snede", "Theezakjeskwaliteit"],
          "packaging": "Consumentenverpakkingen, theezakjes & bulkverpakkingen",
          "purity": "100% zuivere moringa",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seed-powder": {
        "name": "Moringazaadpoeder",
        "desc": "Fijngemalen poeder van gereinigde moringazaden voor geselecteerde nutraceutische, cosmetische en industriële toepassingen.",
        "details": {
          "applications": "• Nutraceutische formuleringen\n• Functionele voeding\n• Onderzoek & speciale ingrediënten\n• Plantaardige formuleringen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Fijn poeder", "Klantspecifieke specificaties"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% zuivere moringa",
          "grade": "Voedings- / Industriële kwaliteit afhankelijk van toepassing",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seeds": {
        "name": "Moringazaden",
        "desc": "Geselecteerde, gereinigde moringazaden uit India voor landbouwkundige inzaai, oliewinning en verdere verwerking.",
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Hele zaden", "Gereinigde & gesorteerde zaden"],
          "packaging": "1 kg, 5 kg, 10 kg, 25 kg & bulkverpakkingen",
          "purity": "100% zuivere moringa",
          "grade": "Exportkwaliteit",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seed-oil": {
        "name": "Moringazaadolie (Behenolie)",
        "desc": "Koudgeperste, kostbare olie uit moringazaden, bijzonder gewaardeerd in cosmetica, huidverzorging en anti-aging formuleringen.",
        "details": {
          "applications": "• Cosmetica\n• Huidverzorgingsformuleringen\n• Haarverzorgingsproducten\n• Lichaamsverzorging\n• Natuurlijke oliemelanges"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Gefilterde olie", "Geraffineerde kwaliteiten volgens specificatie"],
          "packaging": "100 ml, 250 ml, 500 ml, 1 L, 5 L & vaten",
          "purity": "100% zuivere moringa-olie",
          "grade": "Cosmetische / Industriële kwaliteit",
          "minOrder": "200 Kilogram"
        }
      },
      "m-leaf-extract": {
        "name": "Moringabladextract",
        "desc": "Hooggeconcentreerd extract van moringabladeren met een gestandaardiseerd bioflavonoïdengehalte voor farmaceutische en voedingssupplementproducten.",
        "details": {
          "applications": "• Nutraceutica\n• Voedingssupplementen\n• Functionele voeding\n• Kruidenformuleringen\n• Dranken"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Poederextract", "Gestandaardiseerde extracten"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% zuivere moringa",
          "grade": "Voedings- / Nutraceutische kwaliteit",
          "minOrder": "200 Kilogram"
        }
      },
      "m-capsules": {
        "name": "Moringa Capsules / Tabletten",
        "desc": "Gebruiksklare voedingssupplementen op basis van moringa volgens strikte wettelijke normen voor private labels en distributeurs.",
        "details": {
          "applications": "• Voedingssupplementen\n• Wellnessproducten\n• Private label-merken"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Capsules", "Tabletten"],
          "packaging": "Potjes, glazen flacons, doordrukstrips, omdozen",
          "purity": "100% zuivere moringa",
          "grade": "Voedingssupplementkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 5. ZADEN & PITTEN ==================== */
      "sd-flax": {
        "name": "Lijnzaad",
        "desc": "Lijnzaad (Linum usitatissimum), rijk aan omega-3-vetzuren (ALA), voedingsvezels, eiwitten en mineralen. Ideaal voor bakkerijen, muesli en koudgeperste oliën.",
        "details": {
          "applications": "• Bakkerij & banket\n• Ontbijtgranen & granola\n• Gezondheidsvoeding & supplementen\n• Smoothies & functionele dranken\n• Koudgeperste oliewinning\n• Vee- & pluimveevoer\n• Voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Heel lijnzaad", "Bruin lijnzaad", "Gouden lijnzaad", "Lijnzaadmeel", "Koudgeperste lijnzaadolie"],
          "packaging": "25 kg PP-zakken • 50 kg PP-zakken • HDPE-zakken • Papieren zakken • Big Bags (500–1000 kg) • Exportverpakkingen",
          "purity": "• 99% – 99,99% • Vochtgehalte: Max. 8%",
          "grade": "Machinaal gereinigd • Sortex-gereinigd • Exportkwaliteit",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-pumpkin": {
        "name": "Pompoenpitten",
        "desc": "Voedzame eetbare pompoenpitten (pepitas) met een hoog gehalte aan zink, magnesium, gezonde vetten en plantaardige eiwitten.",
        "details": {
          "applications": "• Gezonde snacks\n• Bakkerij & banket\n• Ontbijtgranen & muesli\n• Repen & studentenhaver\n• Voedingssupplementen\n• Salade-toppings\n• Oliewinning\n• Voedselverwerking",
          "keyFeatures": "• Rijk aan eiwit & onverzadigde vetzuren\n• Uitstekende bron van zink & magnesium\n• Hoge zuiverheid en uniforme afmeting\n• Hygiënisch verwerkt\n• Internationale exportnormen\n• Bulkhoeveelheden met flexibele verpakking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Hele pompoenpitten", "Gepelde pitten", "Rauwe pompoenpitten", "Geroosterde pompoenpitten"],
          "packaging": "10 kg voedselveilige zakken • 25 kg PP-zakken • Big Bags (500–1000 kg) • Private label",
          "purity": "• 99% – 99,99% • Vochtgehalte: Max. 8%",
          "grade": "Machinaal gereinigd • Sortex-gereinigd • Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-sesame": {
        "name": "Sesamzaad",
        "desc": "Geselecteerde sesamzaden met een hoog oliegehalte, rijk aan calcium, ijzer en antioxidanten voor tahini, bakkerijen, halva en oliewinning.",
        "details": {
          "applications": "• Bakkerij & zoetwaren\n• Tahini & sesampasta\n• Consumptie-oliewinning\n• Snacks & energierepen\n• Ontbijtgranen & granola\n• Smaakmakers & toppings\n• Gezondheidsvoeding & nutraceutica"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Natuurlijk wit sesamzaad", "Gepeld wit sesamzaad", "Zwart sesamzaad", "Bruin sesamzaad", "Geroosterd sesamzaad", "Sesamolie"],
          "packaging": "10 kg zakken • 25 kg PP-zakken • 50 kg PP-zakken • Kraftpapieren zakken • Big Bags (500–1000 kg)",
          "purity": "• 99% – 99,99% • Vochtgehalte: Max. 8% • Onzuiverheden: Max. 1%",
          "grade": "Machinaal gereinigd • Sortex-gereinigd • Exportkwaliteit",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-sunflower": {
        "name": "Zonnebloempitten",
        "desc": "Eersteklas consumptie-zonnebloempitten met een mild-nootachtige smaak, rijk aan vitamine E, onverzadigde vetten en eiwitten voor bakkerijen en snacks.",
        "details": {
          "applications": "• Gezonde snacks\n• Bakkerij & banket\n• Ontbijtgranen & muesli\n• Studentenhaver & repen\n• Salades & toppings\n• Consumptie-oliewinning\n• Vogel- & dierenvoer",
          "keyFeatures": "• Rijk aan vitamine E & gezonde vetten\n• Hoog eiwit- en vezelgehalte\n• Uniforme korrelgrootte en kwaliteit\n• Hygiënisch verwerkt\n• Exportkwaliteit\n• Bulkhoeveelheden leverbaar"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Hele zonnebloempitten met schil", "Gepelde zonnebloempitten", "Rauw", "Geroosterd", "Gezouten", "Zonnebloemolie"],
          "packaging": "10 kg zakken • 25 kg PP-zakken • 50 kg zakken • Kraftpapieren zakken • Big Bags",
          "purity": "• 99% – 99,99% • Vochtgehalte: Max. 8% • Onzuiverheden: Max. 1%",
          "grade": "Machinaal gereinigd • Sortex-gereinigd • Exportkwaliteit",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-chia": {
        "name": "Chiazaden",
        "desc": "Chiazaden (Salvia hispanica) zijn krachtige voedingsbommen, rijk aan plantaardige omega-3-vetzuren, oplosbare vezels en eiwitten voor pudding, drankjes en muesli.",
        "details": {
          "applications": "• Gezondheidsvoeding & superfoods\n• Smoothies & functionele dranken\n• Bakkerij & banket\n• Ontbijtgranen & granola\n• Energierepen & snacks\n• Puddings & desserts\n• Voedingssupplementen",
          "keyFeatures": "• Rijk aan omega-3-vetzuren\n• Uitstekende bron van vezels & eiwitten\n• Hoog calcium- & magnesiumgehalte\n• Van nature glutenvrij\n• Hygiënisch verwerkt\n• Exportconform"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Zwarte chiazaden", "Witte chiazaden", "Biologische chiazaden", "Chiazaadpoeder", "Chia-olie"],
          "packaging": "10 kg zakken • 25 kg PP-zakken • HDPE-zakken • Kraftpapieren zakken • Big Bags",
          "purity": "• 99% – 99,99% • Vochtgehalte: Max. 8% • Onzuiverheden: Max. 1%",
          "grade": "Machinaal gereinigd • Sortex-gereinigd • Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-watermelon": {
        "name": "Watermeloenpitten",
        "desc": "Traditioneel gewaardeerde consumptie-meloenpitten (Magaz), gepeld of ongepeld, rijk aan magnesium en eiwitten voor Indiase zoetigheden en snacks.",
        "details": {
          "applications": "• Gezonde knabbelpitten\n• Bakkerij & banket\n• Studentenhaver & repen\n• Ontbijtgranen\n• Salade-toppings\n• Traditionele desserts & zoetwaren\n• Voedingssupplementen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Hele pitten met schil", "Gepelde meloenpitten (Magaz)", "Rauw", "Geroosterd", "Gezouten", "Meloenpitolie"],
          "packaging": "10 kg zakken • 25 kg PP-zakken • 50 kg zakken • Kraftpapieren zakken • Big Bags",
          "purity": "• 99% – 99,99% • Vochtgehalte: Max. 8% • Onzuiverheden: Max. 1%",
          "grade": "Machinaal gereinigd • Sortex-gereinigd • Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-basil": {
        "name": "Basilicumzaden (Sabja)",
        "desc": "Basilicumzaden (Sabja-zaden) met een sterk zwellend vermogen en verkoelende eigenschappen, rijk aan vezels en ijzer voor falooda, drankjes en desserts.",
        "details": {
          "applications": "• Verfrissings- & functionele dranken\n• Falooda & traditionele zoetigheden\n• Smoothies & detoxdrankjes\n• Toppings voor ijs & yoghurt\n• Bakkerij & banket\n• Voedingssupplementen\n• Gewichtsbeheersingsproducten"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Hele basilicumzaden (Sabja)", "Zwarte zoete basilicumzaden", "Machinaal gereinigd", "Sortex-gereinigd", "Biologische kwaliteit", "Basilicumzaadpoeder"],
          "packaging": "10 kg zakken • 25 kg PP-zakken • 50 kg zakken • Kraftpapieren zakken • Big Bags",
          "purity": "• 99% – 99,99% • Vochtgehalte: Max. 8% • Onzuiverheden: Max. 1%",
          "grade": "Machinaal gereinigd • Sortex-gereinigd • Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      /* ==================== 6. GEDEHYDRATEERDE GROENTEN ==================== */
      "dv-onion": {
        "name": "Gedehydrateerde Uien",
        "desc": "Verkregen uit verse, zorgvuldig geselecteerde uien. De dehydratie behoudt het natuurlijke aroma en maakt een lange houdbaarheid mogelijk zonder koeling.",
        "details": {
          "applications": "• Brede toepassing in kant-en-klaarmaaltijden, instantsoepen, sauzen, specerijenmelanges, snacks, grootkeukens en industriële voedselproductie."
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India – uit gerenommeerde uienteeltgebieden",
          "availableForms": ["Uienvlokken", "Gehakte uien", "Fijn gehakte uien (Minced)", "Uiengranulaat", "Uienpoeder"],
          "packaging": "5 kg, 10 kg, 20 kg en 25 kg voedselveilige zakken of dozen met vochtwerende binnenzak",
          "purity": "100% zuivere ui • Behoudt natuurlijk aroma & smaak",
          "grade": "Voedselveilige exportkwaliteit • Maatwerk snijmaten",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-garlic": {
        "name": "Gedehydrateerde Knoflook",
        "desc": "Gemaakt van gereinigde, gesneden en zorgvuldig gedroogde knoflooktenen. Behoudt de karakteristieke kruidigheid en versheid bij een lange bewaartermijn.",
        "details": {
          "applications": "• Voedselverwerking\n• Smaakmakers & specerijenmelanges\n• Kant-en-klaarmaaltijden & halffabricaten\n• Soepen & sauzen\n• Snacks & zoutjes\n• Instant-noedels & pasta\n• Vlees- & gevogeltebereidingen\n• Marinades & ingelegd zuur\n• Gastronomie & catering"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India (Gujarat, Madhya Pradesh & Rajasthan)",
          "availableForms": ["Knoflookvlokken", "Gehakte knoflook (Minced)", "Knoflookgranulaat", "Knoflookpoeder", "Gecrushte knoflook (Kibbled)"],
          "packaging": "10 kg polybags • 20 kg golfkartonnen dozen • 25 kg HDPE-/papieren zakken met binnenzak • Private label",
          "purity": "100% zuivere knoflook • Hygiënisch verwerkt",
          "grade": "Premium exportkwaliteit • Klasse A • Standaardspecificaties",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-ginger": {
        "name": "Gedehydrateerde Gember",
        "desc": "Zorgvuldig gedroogde gember met een verwarmende scherpte en vol aroma voor specerijenmelanges, bakkerijen, thee en kant-en-klaarmaaltijden.",
        "details": {
          "applications": "• Specerijenmelanges & masala's\n• Gemberthee & warme dranken\n• Soepen, sauzen & currys\n• Bakkerij- & zoetwaren\n• Kant-en-klaarmaaltijden & instantmenu's\n• Knabbelsnacks & smaakmakers\n• Kruiden- & wellnessrecepturen\n• Industriële voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India – zorgvuldig ingekocht en hygiënisch verwerkt",
          "availableForms": ["Gemberpoeder", "Gembervlokken", "Gembergranulaat", "Gemberschijfjes", "Gehakte gember"],
          "packaging": "1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Private label-verpakkingen",
          "purity": "Uniforme kleur & intense smaak • Laag vochtgehalte",
          "grade": "Premium exportkwaliteit • Voedingskwaliteit • Laboratoriumdocumentatie op aanvraag",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-tomato": {
        "name": "Gedehydrateerde Tomaten",
        "desc": "Zongerijpte tomaten, gewassen, gesneden en zorgvuldig gedroogd voor het behoud van de intense kleur, de umami-smaak en de voedingswaarde.",
        "details": {
          "applications": "• Soepen, sauzen, pizzatopings, pastagerechten, smaakmakers, kant-en-klaarmaaltijden, snacks en industriële voedselbereidingen.",
          "shelfLifeStorage": "• Houdbaarheid: Typisch 12–18 maanden bij koele, droge opslag in gesloten verpakking.\n• Opslag: Koel, droog en beschermd tegen direct zonlicht bewaren."
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Tomatenvlokken", "Tomatenschijfjes", "Tomatengranulaat", "Tomatenpoeder", "Tomatenbrokjes (Chunks)"],
          "packaging": "10 kg / 20 kg / 25 kg bulkzakken of dozen met binnenzak • Klantspecifieke verpakkingen",
          "purity": "100% zuivere tomaat • Behoudt natuurlijke kleur & volle smaak",
          "grade": "Voedingskwaliteit / Exportkwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-carrot": {
        "name": "Gedehydrateerde Wortelen",
        "desc": "Zorgvuldig gedroogde wortelen met een heldere natuurlijke kleur, milde zoetheid en een rijk bètacaroteengehalte voor soepen, instantnoedels en babyvoeding.",
        "details": {
          "applications": "• Soepen, sauzen & stoofschotels\n• Kant-en-klaarmaaltijden & instantgerechten\n• Smaakmakers & groentemixen\n• Noedels & pasta\n• Hartige snacks\n• Bakkerijproducten\n• Babyvoeding & voedingsstoffenmixen\n• Gastronomie & grootverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Wortelvlokken", "Wortelgranulaat", "Wortelpoeder", "Wortelschijfjes", "Wortelblokjes (Dices)"],
          "packaging": "100 g tot 25 kg bulkverpakkingen • Klantspecifieke exportverpakking",
          "purity": "Zorgvuldig gedehydrateerd • Behoudt natuurlijke kleur & smaak",
          "grade": "Premium voedingskwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-beetroot": {
        "name": "Gedehydrateerde Rode Bieten",
        "desc": "Gereinigde en zorgvuldig gedroogde rodebietenstukjes en -vlokken, ideaal als voedzame groente-ingrediënt of natuurlijke rode voedingskleurstof.",
        "details": {
          "applications": "• Voedings- & drankenproductie\n• Soepen, sauzen & puree\n• Bakkerij- & zoetwaren\n• Smoothies & vitaliteitsdranken\n• Smaakmakers & kleurmelanges\n• Natuurlijke voedselkleuring\n• Instant-bereidingen\n• Snacks & functionele voeding"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India – verwerkt onder gecontroleerde hygiënische omstandigheden",
          "availableForms": ["Rodebieten-vlokken", "Rodebietenpoeder", "Granulaat", "Schijfjes", "Blokjes"],
          "packaging": "100 g tot 25 kg • Grootverpakking voor export: Voedselveilige binnenzak met PP/HDPE-buitenzak",
          "purity": "Gecontroleerde hygiënische verwerking • Behoudt kleur & aroma",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Premium klassen op aanvraag",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-spinach": {
        "name": "Gedehydrateerde Spinazie",
        "desc": "Verse bladspinazie, zorgvuldig gewassen en gedroogd voor het behoud van de diepgroene kleur, de smaak en waardevolle voedingsstoffen.",
        "details": {
          "applications": "• Spinazievlokken\n• Spinaziegranulaat\n• Spinaziepoeder\n• Grof gehakte spinazie\n• Gecrushte spinazie",
          "storage": "• Koel en droog bewaren, beschermd tegen vocht en direct zonlicht."
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Spinazievlokken", "Spinaziegranulaat", "Spinaziepoeder", "Gehakte spinazie", "Gecrushte spinazie"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen volgens klantspecificatie",
          "purity": "Karakteristieke groene kleur & natuurlijk aroma behouden",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-cabbage": {
        "name": "Gedehydrateerde Kool",
        "desc": "Netjes gesneden en gedroogde witte kool voor instantsoepen, noedelgerechten, groentemixen en cateringbedrijven.",
        "details": {
          "applications": "• Instantsoepen & cup-a-soup\n• Noedels, pasta & kant-en-klaarmaaltijden\n• Chutneys & ingelegd zuur\n• Smaakmakers & groentemixen\n• Snackkruidingen\n• Sauzen & currybereidingen\n• Bakkerijen & hartige vullingen\n• Grootverbruik & voedingsindustrie"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Vlokken", "Granulaat", "Poeder", "Reepjes/Schijfjes", "Blokjes"],
          "packaging": "5 kg, 10 kg, 20 kg, 25 kg, 50 kg • Klantspecifieke verpakkingen",
          "purity": "Gereinigd, gesneden & gedroogd • Natuurlijke smaak behouden",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Groothandelskwaliteit",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 7. GEDEHYDRATEERD FRUIT ==================== */
      "df-banana": {
        "name": "Bananenschijfjes",
        "desc": "Gedroogde bananenschijfjes van volrijpe bananen, knapperig of mals, rijk aan natuurlijke zoetheid voor muesli, repen en snacks.",
        "details": {
          "applications": "• Ontbijtgranen\n• Granola & muesli\n• Studentenhaver & repen\n• Bakkerijproducten\n• Zoetwaren\n• Knabbersnacks\n• Smoothies\n• Desserts\n• Babyvoeding\n• Voedselindustrie"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Schijfjes", "Chips", "Blokjes", "Stukjes", "Vlokken", "Poeder"],
          "packaging": "100 g tot 25 kg • Klantspecifieke bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-mango": {
        "name": "Mangoreepjes",
        "desc": "Zongerijpte mango's in aromatische reepjes gesneden en zorgvuldig gedroogd, met een volle tropische smaak en een fijne beet.",
        "details": {
          "applications": "• Snacks\n• Studentenhaver\n• Granen\n• Bakkerijproducten\n• Zoetwaren\n• Desserts\n• Smoothies\n• Fruitbereidingen\n• Voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Vlokken", "Stukjes", "Poeder", "Reepjes/Schijfjes", "Blokjes", "Chunks"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-pineapple": {
        "name": "Ananasschijfjes",
        "desc": "Zoetzure gedroogde ananasstukken van rijpe tropische vruchten, aromatisch en sappig voor baksels, muesli en knabbels.",
        "details": {
          "applications": "• Bakkerijproducten\n• Zoetwaren\n• Granen & muesli\n• Granola & studentenhaver\n• Desserts & snacks\n• Dranken & fruitmelanges\n• Yoghurtproducten\n• Voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Vlokken", "Chunks", "Poeder", "Schijfjes", "Blokjes", "Stukjes"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-apple": {
        "name": "Appelschijfjes",
        "desc": "Gedroogde appelringen en -stukjes van knapperige vruchten, met een karakteristiek fruitaroma voor theemelanges, muesli en snacks.",
        "details": {
          "applications": "• Granen & granola\n• Bakkerijproducten\n• Zoetwaren\n• Snackmelanges\n• Theemelanges\n• Desserts\n• Fruitmengsels & sauzen\n• Voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Vlokken", "Chunks", "Poeder", "Schijfjes", "Blokjes", "Stukjes"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-papaya": {
        "name": "Papajaschijfjes",
        "desc": "Geselecteerde papajastukken zorgvuldig gedroogd, rijk aan vezels en natuurlijke fruitzoetheid voor repen, baksels en snacks.",
        "details": {
          "applications": "• Bakkerijproducten\n• Zoetwaren\n• Fruitmelanges\n• Granen & granola\n• Studentenhaver\n• Desserts & snacks\n• Dranken & voedselproductie"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Vlokken", "Chunks", "Poeder", "Schijfjes", "Blokjes", "Stukjes"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-strawberry": {
        "name": "Aardbeienschijfjes",
        "desc": "Vries- of luchtgedroogde aardbeienschijfjes met een intense rode kleur en fruitige smaak voor chocolade, granen en theesoorten.",
        "details": {
          "applications": "• Granen & granola\n• Bakkerijproducten\n• Bonbons & chocolade\n• Desserts & consumptie-ijs\n• Yoghurt & smoothies\n• Knabbelmixen\n• Dranktoepassingen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Vlokken", "Helften", "Poeder", "Schijfjes", "Blokjes", "Stukjes", "Gecrusht"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-guava": {
        "name": "Guaveschijfjes",
        "desc": "Tropische gedroogde guavestukken met een aangename fruitige smaak en natuurlijke voedingsdichtheid voor muesli, repen en gebak.",
        "details": {
          "applications": "• Snacks & zoutjes\n• Fruitmelanges\n• Granen & granola\n• Bakkerij- & zoetwaren\n• Dranken & desserts\n• Smoothies\n• Voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Vlokken", "Chunks", "Poeder", "Schijfjes", "Blokjes", "Stukjes"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Orange": {
        "name": "Sinaasappelschijfjes",
        "desc": "Gedroogde sinaasappelschijfjes en -wieltjes met een intense citrusgeur voor warme en koude dranken, decoratie, bakkerijen en glühweinkruiden.",
        "details": {
          "applications": "• Theemelanges\n• Dranken & cocktails\n• Bakkerijproducten\n• Zoetwaren\n• Desserts & granen\n• Snackmelanges\n• Garnering & decoratie\n• Sauzen & smaakmakers"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Vlokken", "Wieltjes (Wheels)", "Poeder", "Schijfjes", "Schil (Zest)", "Stukjes"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Lemon": {
        "name": "Citroenschijfjes",
        "desc": "Gedroogde citroenwieltjes en -schillen met frisse citruszuren en natuurlijk aroma voor thee, cocktails, marinades en fijn gebak.",
        "details": {
          "applications": "• Thee- & infusiemelanges\n• Dranken\n• Bakkerijproducten & desserts\n• Zoetwaren\n• Smaakmakers & sauzen\n• Marinades\n• Decoratie & garnering\n• Voedselbereiding"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Schijfjes", "Wieltjes", "Stukjes", "Zesten", "Schil", "Vlokken", "Poeder"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Watermelon": {
        "name": "Watermeloenschijfjes",
        "desc": "Zorgvuldig gedroogde meloenstukken met een zoet-fruitige smaak voor zomerse snackmixen, muesli en gebak.",
        "details": {
          "applications": "• Fruitsnacks\n• Studentenhaver\n• Granen & muesli\n• Granola\n• Zoetwaren & bakkerijproducten\n• Desserts\n• Dranken\n• Fruitmelanges"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Schijfjes", "Blokjes", "Stukjes", "Vlokken", "Poeder"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Jackfruit": {
        "name": "Jackfruitschijfjes",
        "desc": "Tropische gedroogde jackfruitstukken met een onmiskenbare smaak en aangename textuur voor exotische snacks en melanges.",
        "details": {
          "applications": "• Snacks\n• Studentenhaver\n• Granen & granola\n• Bakkerij- & zoetwaren\n• Desserts\n• Fruitmelanges\n• Dranken\n• Voedselverwerking"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Schijfjes", "Chunks", "Stukjes", "Blokjes", "Vlokken", "Poeder"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Amla": {
        "name": "Amlastukjes",
        "desc": "Gedroogde stukjes van de Indiase kruisbes, rijk aan natuurlijke vitamine C en tannines, van oudsher op veelzijdige wijze toegepast.",
        "details": {
          "applications": "• Plantaardige producten\n• Functionele voeding\n• Knabbelspecialiteiten\n• Zoetwaren\n• Dranken & theemelanges\n• Diëtische bereidingen\n• Fruitmelanges"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Schijfjes", "Stukjes", "Blokjes", "Vlokken", "Verkruimeld", "Poeder"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Coconut": {
        "name": "Gedehydrateerde Kokosnoot",
        "desc": "Geraspte kokos, vlokken en chips van verse rijpe kokosnoten, aromatisch nootachtig voor bakkerijen, chocolade, currys en desserts.",
        "details": {
          "applications": "• Bakkerij & banket\n• Chocolade & bonbons\n• Granen & muesli\n• Desserts & ijs\n• Currys & sauzen\n• Knabberartikelen\n• Voedselindustrie"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Kokosrasp", "Vlokken", "Chips", "Reepjes", "Schijfjes", "Blokjes", "Poeder"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Kiwi": {
        "name": "Kiwischijfjes",
        "desc": "Fris-zure kiwischijfjes met een heldergroene vruchtkleur voor muesli, desserts, chocolade en verfijnde fruitmengsels.",
        "details": {
          "applications": "• Granen & granola\n• Studentenhaver\n• Bakkerijproducten\n• Zoetwaren & chocolade\n• Desserts & consumptie-ijs\n• Yoghurt & smoothies\n• Snacks"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Schijfjes", "Blokjes", "Stukjes", "Chunks", "Vlokken", "Poeder"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Pomegranate": {
        "name": "Granaatappelpitjes (Arils)",
        "desc": "Zorgvuldig gedroogde granaatappelpitjes met een robijnrode kleur en zoet-zure fruittonen voor chocolade, muesli, salades en thee.",
        "details": {
          "applications": "• Granen & granola\n• Studentenhaver & repen\n• Bakkerijproducten & banket\n• Desserts & ijs\n• Dranken & theesoorten\n• Snackproducten\n• Voedselproductie"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Arils (pitjes)", "Zaden", "Stukjes", "Vlokken", "Gecrusht", "Poeder"],
          "packaging": "100 g tot 25 kg • Bulkverpakkingen",
          "purity": "Zonder toegevoegde suikers, zonder sulfieten, zonder kleurstoffen",
          "grade": "Voedingskwaliteit • Exportkwaliteit • Industriële kwaliteit",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 8. PANCHGAVYA- & GOMAY-PRODUKTE ==================== */
      "pg-ganesh": {
        "name": "Gomay Ganesh Idol",
        "desc": "Traditioneel handgemaakt Ganesh-beeld uit zuivere koemest (Gomay) en natuurlijke plantaardige bindmiddelen. Biologisch afbreekbaar en feestelijk vereerd.",
        "details": {
          "applications": "• Ganesh Chaturthi\n• Thuis-puja & gebed\n• Kantoor- & werkplekdecoratie\n• Feestelijke gelegenheden\n• Spirituele geschenken\n• Milieuvriendelijke vieringen",
          "benefits": "• Ondersteunt milieubewuste feesten\n• Vervaardigd uit natuurlijke grondstoffen\n• Traditioneel vakmanschap\n• Volledig biologisch afbreekbaar\n• Harmonisch alternatief voor gipsen beelden"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["2 inch", "3 inch", "7 inch", "Maatwerk afmetingen en ontwerpen"],
          "packaging": "Beschermende verpakking • Geschenkdozen • Bulkverpakking • Exportverpakking",
          "purity": "Natuurlijk • Milieuvriendelijk • Handgemaakt",
          "grade": "Traditioneel vakmanschap",
          "minOrder": "100 Stuks"
        }
      },
      "pg-shreeyantra": {
        "name": "Gomay Shree Yantra",
        "desc": "Heilig Shree Yantra-reliëf, kunstig vervaardigd uit Gomay en plantaardige natuurlijke materialen volgens aloude Indiase tempeltradities.",
        "details": {
          "applications": "• Puja-ruimtes\n• Woningdecoratie\n• Kantoren\n• Tempels\n• Meditatieruimtes\n• Spirituele geschenken",
          "benefits": "• Traditionele spirituele symboliek\n• Zuivere natuurlijke materialen\n• Ideaal voor meditatie en focus\n• Waardevol cultureel geschenk\n• Milieubewuste decoratie"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Standaardformaat", "Wandmontage-formaat", "Tafelstandaard", "Maatwerk ontwerpen"],
          "packaging": "Beschermende verpakking • Geschenkdoos • Exportverpakking",
          "purity": "Natuurlijk • Milieuvriendelijk • Handgemaakt",
          "grade": "Traditioneel vakmanschap",
          "minOrder": "100 Stuks"
        }
      },
      "pg-shubhlabh": {
        "name": "Gomay Shubh Labh",
        "desc": "Zegeningbrengende Shubh Labh-set voor entrees en feestdagen, met de hand vervaardigd uit natuurlijke Gomay.",
        "details": {
          "applications": "• Voordeurdecoratie\n• Puja-ruimtes\n• Winkels & boetieks\n• Kantoren\n• Diwali-feest\n• Geschenken"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Shubh Labh-set", "Wandhanger", "Deurmontage", "Tafelstandaard"],
          "packaging": "Individuele verpakking • Geschenksets • Bulkverpakkingen",
          "purity": "Natuurlijk • Milieuvriendelijk • Handgemaakt",
          "grade": "Traditioneel vakmanschap",
          "minOrder": "100 Sets"
        }
      },
      "pg-mobilestand": {
        "name": "Gomay Smartphonehouder",
        "desc": "Milieubewuste bureau-telefoonhouder, vervaardigd uit geperste Gomay en natuurharsen. Combineert traditionele materialen met modern gebruiksgemak.",
        "details": {
          "applications": "• Smartphone-houder\n• Thuiskantoor & bureau\n• Werkplek\n• Nachtkastje\n• Duurzaam geschenk"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Standaardhouder", "Horizontaal ontwerp", "Verticaal ontwerp", "Maatwerk vormen"],
          "packaging": "Beschermende verpakking • Geschenkverpakking • Bulkvracht",
          "purity": "Natuurlijk • Milieuvriendelijk • Handgemaakt",
          "grade": "Traditioneel vakmanschap",
          "minOrder": "100 Stuks"
        }
      },
      "pg-antiradiation": {
        "name": "Gomay Stralingsbeschermingssticker",
        "desc": "Compacte Gomay-plaat ter bevestiging op mobiele telefoons en elektronische apparaten, vervaardigd volgens traditionele ayurvedische principes.",
        "details": {
          "applications": "• Mobiele telefoons\n• Laptops\n• Routers & monitors\n• Kantoorwerkplekken\n• Lifestyle-accessoire"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Rond", "Vierkant", "Decoratieve vormen", "Maatwerk ontwerpen"],
          "packaging": "Individueel zakje • Geschenkdozen • Bulkverpakkingen",
          "purity": "Natuurlijk • Milieuvriendelijk • Handgemaakt",
          "grade": "Traditioneel vakmanschap",
          "minOrder": "500 Stuks"
        }
      },
      "pg-dhoop": {
        "name": "Panchgavya Dhoop Wierook",
        "desc": "Traditionele wierook van Panchgavya-kruidenmengsels, harsen en aromatische houtsoorten voor zuiverende geuren tijdens gebed en meditatie.",
        "details": {
          "applications": "• Puja\n• Meditatie\n• Gebedsruimtes\n• Tempels\n• Ruimtegeur & zuivering\n• Spirituele ceremonies\n• Rituelen"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Dhoop-stokjes", "Dhoop-kegels", "Dhoop-cups", "Tabletten", "Maatwerk vormen"],
          "packaging": "10 st. • 20 st. • 50 st. • 100 st. • 250 g • 500 g • Exportverpakking",
          "purity": "Natuurlijk • Milieuvriendelijk • Zonder houtskool",
          "grade": "Rituele kwaliteit",
          "minOrder": "200 Verpakkingen"
        }
      },
      "pg-diya": {
        "name": "Panchgavya Diya (Olielamp)",
        "desc": "Handgemaakte feestelijke olielampjes van Gomay en natuurlijke bindmiddelen. Na verbranding vergaan ze restloos tot natuurlijke as.",
        "details": {
          "applications": "• Diwali & lichtjesfeest\n• Puja & devotie\n• Religieuze ceremonies\n• Tempels\n• Sfeerverlichting\n• Feestelijke geschenken"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Enkele diya", "Diya-sets", "Decoratieve diya's", "Feestelijke geschenksets"],
          "packaging": "Individuele verpakking • Sets van 2/4/6/12 • Geschenkdozen • Bulkverpakking",
          "purity": "Natuurlijk • Milieuvriendelijk • Volledig composteerbaar",
          "grade": "Traditioneel vakmanschap",
          "minOrder": "500 Stuks"
        }
      },
      "pg-havansamagri": {
        "name": "Panchgavya Havan Samagri",
        "desc": "Authentieke offerkruidenmelange met heilige kruiden, Panchgavya-ingrediënten, ghee en geurige wortels voor vedische vuurceremonies.",
        "details": {
          "applications": "• Havan\n• Yagna\n• Puja\n• Religieuze ceremonies\n• Tempelceremonies\n• Traditionele rituelen",
          "benefits": "• Authentieke vedische receptuur\n• Geselecteerde zuivere natuurkruiden\n• Speciaal ontwikkeld voor heilige vuurceremonies"
        },
        "pricing": "Handelsdesk contacteren",
        "spec": {
          "origin": "India",
          "availableForms": ["Poeder", "Granulaat", "Kruidenmengsel", "Traditioneel mengsel", "Maatwerkrecepturen"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg bulkverpakkingen",
          "purity": "Natuurlijk • Zuiver ritueel mengsel",
          "grade": "Rituele kwaliteit • Exportkwaliteit",
          "minOrder": "200 Kilogram"
        }
      }
    }
  }
};
