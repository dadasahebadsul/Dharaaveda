import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// Übersetzungswörterbuch für Themen (Topic Translations Mapping in German)
const TOPIC_TRANSLATIONS_DE: Record<string, string> = {
  "All": "Alle",
  "Addiction": "Sucht & Abhängigkeit",
  "ADHD": "ADHS",
  "Aggression": "Aggression",
  "Agitation": "Innere Unruhe",
  "Alertness": "Wachsamkeit & Klarheit",
  "Allergies": "Allergien",
  "Anger": "Wut & Zorn",
  "Ankle Ache": "Knöchelschmerzen",
  "Anxiety": "Angst & Unruhe",
  "Anxity": "Angstzustände",
  "Arguing": "Streitlust",
  "Attention": "Aufmerksamkeit",
  "Autism": "Autismus-Begleitung",
  "Back pain": "Rückenschmerzen",
  "Balance": "Gleichgewicht & Harmonie",
  "Behavioral patterns": "Verhaltensmuster",
  "Bitterness": "Verbitterung",
  "Bloating": "Blähungen",
  "Blood pressure": "Blutdruck",
  "Blood sugar": "Blutzucker",
  "Body aches": "Körperschmerzen",
  "Body itching": "Körperjucken",
  "Breathing difficulty": "Atembeschwerden",
  "Calm": "Ruhe",
  "Calmness": "Gelassenheit",
  "Cold": "Erkältung",
  "Concentration": "Konzentration",
  "Confidence": "Selbstvertrauen",
  "Confusion": "Verwirrung",
  "Consultation": "Beratung",
  "Control": "Selbstkontrolle",
  "Course": "Therapieverlauf",
  "Covid": "Covid-Genesung",
  "CP": "Zerebralparese (CP)",
  "Crying": "Weinerlichkeit",
  "Dementia": "Demenz",
  "Depression": "Depression",
  "Detachment": "Loslassen & Distanz",
  "Diabetes": "Diabetes",
  "Disinterested": "Interesselosigkeit",
  "Disrespect": "Respektlosigkeit",
  "Emergency": "Notfall & Akuthilfe",
  "Emoions": "Emotionen",
  "Emotion": "Emotion",
  "Emotional connection": "Emotionale Bindung",
  "Emotional Imbalance": "Emotionales Ungleichgewicht",
  "Emotions": "Gefühle",
  "Enthusiastic": "Begeisterung",
  "Epilepsy": "Epilepsie",
  "Exhaustion": "Erschöpfung",
  "Extra marital affair": "Beziehungskrise",
  "Extreme stress": "Extremer Stress",
  "Facial patches": "Hautflecken im Gesicht",
  "Fear": "Furcht",
  "Fears": "Ängste",
  "Fever": "Fieber",
  "Food poisoning": "Lebensmittelvergiftung",
  "Grateful": "Dankbarkeit",
  "Guilt": "Schuldgefühle",
  "Hair loss": "Haarausfall",
  "Hairfall": "Haarausfall",
  "Happiness": "Glück & Lebensfreude",
  "Headache": "Kopfschmerzen",
  "Hyper": "Hyperaktivität",
  "Illusion": "Täuschungen",
  "Impatient": "Ungeduld",
  "Improve cource": "Besserung im Verlauf",
  "Insomnia": "Schlaflosigkeit",
  "Interactive": "Interaktivität",
  "Kidney stone": "Nierensteine",
  "Knee arthritis": "Knie-Arthritis",
  "Knee operation": "Knie-Operation",
  "Lack of motivation": "Antriebslosigkeit",
  "Loss of cartilage": "Knorpelverlust",
  "Low BP": "Niedriger Blutdruck",
  "Low confidence": "Geringes Selbstwertgefühl",
  "Maigrain": "Migräne",
  "Medicine": "Medizin",
  "Menopause": "Wechseljahre",
  "Mental issues": "Mentale Belastungen",
  "Migraine": "Migräne",
  "Mouth burning sensation": "Brennen im Mund",
  "Mouth swollen": "Geschwollener Mund",
  "Negativity": "Negativität",
  "Not Stepping": "Handlungsblockade",
  "OCD": "Zwangsstörung (OCD)",
  "Overtired": "Übermüdung",
  "Pain": "Schmerzen",
  "Panic attacks": "Panikattacken",
  "Past trauma": "Vergangenes Trauma",
  "Patience": "Geduld",
  "Physical issues": "Körperliche Beschwerden",
  "Positive": "Positivität",
  "Quick response": "Schnelle Wirkung",
  "Regret": "Reue & Bedauern",
  "Relationship issues": "Beziehungsprobleme",
  "Relationship probelms": "Partnerschaftsprobleme",
  "Remedies": "Naturheilmittel",
  "Remedy": "Mittel & Essenz",
  "Remedy result": "Wirkungsergebnis",
  "Rescue": "Erste Hilfe",
  "Rescue remedy": "Rescue-Mittel (Notfalltropfen)",
  "Rude": "Gereiztheit & Schroffheit",
  "Running nose": "Laufende Nase",
  "Sadness": "Traurigkeit",
  "Screen addiction": "Bildschirmsucht",
  "Self doubt": "Selbstzweifel",
  "Severe grief": "Tiefe Trauer",
  "Shame": "Scham",
  "Shock": "Schock",
  "Shouting": "Wutausbrüche & Schreien",
  "Sleep": "Schlaf",
  "Sleep disorder": "Schlafstörungen",
  "Sleep issue": "Schlafprobleme",
  "Sleep issues": "Schlafschwierigkeiten",
  "Sneezing": "Niesen",
  "Stomach pain": "Magenschmerzen",
  "Stress": "Stressabbau",
  "Studies": "Lern- & Prüfungsstress",
  "Stuttering": "Stottern",
  "Sulking": "Schmollen & Trotz",
  "Surgery": "Operationsbegleitung",
  "Swelling, tiredness": "Schwellung & Müdigkeit",
  "Teeth removal": "Zahnextraktion",
  "Throat congestion": "Halsverschleimung",
  "Throat pain": "Halsschmerzen",
  "Thyroid": "Schilddrüse",
  "Trauma": "Trauma",
  "Travel anxiety": "Reiseangst",
  "Trembling": "Zittern",
  "Urinary incontinence": "Harninkontinenz",
  "Vomiting": "Erbrechen",
  "Weakness": "Schwächegefühl",
  "Weight loss": "Gewichtsreduktion",
  "Worry": "Sorgen & Grübeln"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "Startseite",
    "export": "Export",
    "therapy": "Therapie",
    "contact": "Kontakt",
    "myBookings": "Meine Buchungen",
    "admin": "Admin",
    "console": "Konsole",
    "language": "Sprache",
    "selectLanguage": "Heilige Sprache wählen",
    "subTitle": "Landwirtschaft & Aura-Klinik",
    "searchPlaceholder": "Sprache suchen...",
    "toggleMenu": "Navigationsbereich umschalten",
    "adminTitle": "Administrator-Kontrollbereich"
  },
  "footer": {
    "desc": "Ein erstklassiges, hochschwingendes Ökosystem, das unternehmerische Agrarlieferketten und weltweiten Gewürzvertrieb mit exquisiten Quantenklang- und Blüten-Biofrequenz-Kliniken verbindet.",
    "agriTitle": "Agrarabteilung",
    "wellnessTitle": "Wellness-Abteilung",
    "corpTitle": "Unternehmenszentrale",
    "agriLink1": "Elite-Gewürze & Kulinarische Kostbarkeiten",
    "agriLink2": "Gereinigtes Himalaya-Shilajit-Harz",
    "agriLink3": "Reine biologische Aromatherapie-Extrakte",
    "agriLink4": "Individuelle Pflanzenschutzzertifizierung",
    "agriStatus": "● 100% rückverfolgbar geprüft",
    "wellnessLink1": "Bachblütentherapie",
    "wellnessLink2": "Rekkhanoho-Therapie",
    "wellnessLink3": "432Hz Quarz-Polyphon-Einstimmungen",
    "wellnessLink4": "Private Residenz-Sitzung vereinbaren",
    "corpOffice": "Büro für Welthandel:",
    "corpSanctuary": "Wellness-Refugium:",
    "rights": "Alle Rechte vorbehalten. Registrierte Handelsgesellschaft.",
    "myBookings": "Meine Buchungen",
    "badgeApeda": "APEDA-ZERTIFIZIERT",
    "badgeFssai": "FSSAI-STANDARD-EXPORT",
    "badgeUsda": "USDA ORGANIC-konform"
  },
  "home": {
    "heroTitle": "Die Konvergenz von Welthandel & Ganzheitlicher Heilung",
    "heroSubtitle": "Dharaaveda harmonisiert erstklassige Agrarlieferketten mit regenerativen energetischen Therapien.",
    "ctaExports": "Exporte entdecken",
    "ctaTherapies": "Therapien entdecken",
    "aboutTitle": "Die Gaben der Erde & Individuelle Genesung verbinden",
    "aboutSubtitle": "UNSERE ZWEI-SÄULEN-PHILOSOPHIE",
    "aboutDesc1": "Dharaaveda Global Exim widmet sich der Lieferung erstklassiger indischer Agrarprodukte auf internationale Märkte und fördert gleichzeitig ganzheitliches Wohlbefinden, das in der Natur verwurzelt ist. Wir sind spezialisiert auf ethisch bezogene Gewürze, dehydriertes Gemüse, Frucht- und Gemüsepulver, Kräuter, Hirse, Reis, Lebensmittelzutaten und Mehrwertprodukte, die internationalen Qualitätsstandards entsprechen.",
    "aboutDesc2": "Neben unserem weltweiten Exportgeschäft bietet unsere Abteilung für ganzheitliches Wohlbefinden natürliche Heiltherapien an, die das körperliche, emotionale und geistige Wohlbefinden unterstützen. Durch Bachblütentherapie, Klangheilung, Meditation, Energieheilung, Achtsamkeit und andere ganzheitliche Wellness-Praktiken helfen wir Menschen, ihr Gleichgewicht wiederzufinden und ein gesünderes Leben zu führen. Gemeinsam schafft unser Engagement für Qualität, Nachhaltigkeit und Wellness Mehrwert für Gemeinschaften weltweit.",
    "showcaseTitle": "Entdecken Sie unsere Geschäftsbereiche",
    "showcaseSubtitle": "Wählen Sie einen Bereich, um unsere spezialisierten Räume zu betreten",

    "exportCardTitle": "Export-Abteilung",
    "exportCardSubtitle": "Globaler Unternehmenshandel",
    "exportCardBadge": "GLOBALE LIEFERKETTE",
    "exportCardDesc": "Dharaaveda Global Exim ist ein vertrauenswürdiger weltweiter Beschaffungspartner für erstklassige indische Agrar-, Lebensmittel-, Wellness- und Panchgavya-Produkte. Wir arbeiten mit zertifizierten Landwirten, Herstellern und Erzeugergemeinschaften zusammen, um ganze Gewürze, Gewürzmischungen, dehydriertes Gemüse, exotisches Frischgemüse, Kräuter, Frucht- und Gemüsepulver, Hirse, Reis, Lebensmittelzutaten, essbare Snacks, veredelte Lebensmittelprodukte und authentische Panchgavya-Produkte auf internationalen Märkten anzubieten. Jede Lieferung wird verantwortungsvoll beschafft, bei Bedarf durch NABL-akkreditierte Labore qualitätsgeprüft und erfüllt internationale Lebensmittelsicherheits- und Export-Compliance-Standards – für Zuverlässigkeit, Rückverfolgbarkeit und Spitzenleistung in der gesamten globalen Lieferkette.",

    "exportCardHighlight1": "APEDA-registrierter Exporteur",
    "exportCardHighlight2": "FSSAI-lizenzierter Exporteur",
    "exportCardHighlight3": "IEC- & GST-konform",
    "exportCardHighlight4": "NABL-laborgeprüfte Produkte",
    "exportCardHighlight5": "Unterstützung bei der Exportdokumentation",
    "exportCardHighlight6": "Individuelle Eigenmarken- & OEM-Verpackungen",
    "exportCardHighlight7": "See-, Luft- & multimodale Logistik",
    "exportCardHighlight8": "Globale Qualitätssicherung",
    "exportCardHighlight9": "Nachhaltige & ethische Beschaffung",
    "exportCardHighlight10": "Groß- & Einzelhandelsverpackungslösungen",

    "exportHighlight1": "APEDA- & SGS-zertifiziert",
    "exportHighlight2": "Direkte Beschaffung ab Erzeuger",
    "exportHighlight3": "Weltweite See- & Luftfrachtrouten",
    "exportHighlight4": "Individuelle Großgebindeverpackung",

    "exportCardBtn": "Export-Dienstleistungen ansehen",
    "therapyCardTitle": "Therapie-Abteilung",

    "therapyCardSubtitle": "Regeneratives & Ganzheitliches Wohlbefinden",

    "therapyCardBadge": "BIOFELD-EINSTIMMUNG",

    "therapyCardDesc":
      "Finden Sie durch einen feinfühligen, personalisierten Ansatz ganzheitlichen Wohlbefindens zu innerer Balance, emotionaler Leichtigkeit und einem tieferen Wohlgefühl zurück.",

    "therapyCardDesc2":
      "Unsere Wellness-Sitzungen verbinden überlieferte Weisheit harmonisch mit zeitgemäßen Gesundheitspraktiken und schaffen einen ruhigen, geschützten Raum für Entspannung, Selbstwahrnehmung, emotionale Klarheit, achtsame Reflexion und persönliche Regeneration.",

    "therapySectionTitle": "Unsere Therapien",

    "therapyHighlight1": "Bachblütentherapie",

    "therapyHighlight1Desc":
      "Individuelle Blütenessenzen-Beratungen zur Förderung des emotionalen Gleichgewichts, der Selbstwahrnehmung und des inneren Wohlbefindens, abgestimmt auf persönliche Bedürfnisse.",

    "therapyHighlight2": "Sitzungen für emotionales Wohlbefinden",

    "therapyHighlight2Desc":
      "Personalisierte und unterstützende Sitzungen, die Raum für emotionale Reflexion, tiefere Selbsterkenntnis, Entspannung und innere Harmonie schaffen.",

    "therapyHighlight3": "Rekkhanho-Wellness-Therapie",

    "therapyHighlight3Desc":
      "Eine traditionelle Wellness-Praxis, die auf tiefe Entspannung, achtsame Körperwahrnehmung und die Entfaltung von Ausgeglichenheit und Vitalität ausgerichtet ist.",

    "therapyCardBtn": "Wellness-Angebote entdecken",
    "whyTitle": "Warum Dharaaveda wählen",
    "whySubtitle": "Kompromisslose Maßstäbe in Logistik und Wohlbefinden",
    "whyTrustTitle": "Absolutes Vertrauen",
    "whyTrustDesc": "Vollständige Transparenz, lückenlose Pflanzenschutz-Compliance und zertifizierte Geheimhaltungsprotokolle.",
    "whyQualityTitle": "Vedische Qualität",
    "whyQualityDesc": "Direkte Rückverfolgbarkeit vom Feld bis zum Hafen und maßgeschneiderte Biofrequenz-Mittel.",
    "whyExpertiseTitle": "Bewährte Expertise",
    "whyExpertiseDesc": "Generationen landwirtschaftlicher Tradition vereint mit zertifizierten energetischen Therapeuten.",
    "whyReachTitle": "Weltweite Reichweite",
    "whyReachDesc": "Zuverlässige Frachtschifffahrtslinien beliefern führende Importeure in über 34 Ländern.",
    "whyHolisticTitle": "Ganzheitliche Wellness",
    "whyHolisticDesc": "Tiefe zelluläre Regeneration in reinen, natürlichen Bergrefugien.",
    "highlightsTitle": "Ausgewählte Höhepunkte",
    "highlightsSubtitle": "Schwerpunkte unserer Geschäftsbereiche",
    "exportHighlightTitle": "Fokus Export-Abteilung",
    "therapyHighlightTitle": "Fokus Therapie-Abteilung",
    "highlightsExport1": "Agrarprodukte",
    "highlightsExport1Desc": "Handgeerntete Cavendish-Bananen, Alphonso-Mangos und biologische Zuckerrohrextrakte.",
    "highlightsExport2": "Elite-Gewürze",
    "highlightsExport2Desc": "Salem-Kurkuma, kräftiger Kardamom, Guntur-Chilis und Malabar-Schwarzer-Pfeffer.",
    "highlightsExport3": "Dehydrierte Produkte",
    "highlightsExport3Desc": "Niedrigtemperatur-Zwiebelflocken, sprühgetrocknete Tomaten- und Rote-Bete-Pulver.",
    "highlightsExport4": "Globale Logistik",
    "highlightsExport4Desc": "Maßgeschneiderte Vakuumversiegelung, SGS-Zertifizierungen und Zollabwicklungen.",
    "highlightsTherapy1": "Bachblütentherapie",
    "highlightsTherapy1Desc": "Individuelle flüssige Essenzen, abgestimmt auf kognitiven Stress und neuronale Entlastung.",
    "highlightsTherapy2": "Rekkhanoho",
    "highlightsTherapy2Desc": "Sanfter Biofeld-Chakra-Ausgleich und chromatische Energiefeld-Harmonisierung.",
    "highlightsTherapy3": "Emotionales Wohlbefinden",
    "highlightsTherapy3Desc": "Regenerationsprotokolle für das Nervensystem zur Auflösung von Erschöpfungszuständen.",
    "highlightsTherapy4": "Energieheilung",
    "highlightsTherapy4Desc": "432Hz polyphone Quarz-Klangschalen-Einstimmungen in elektromagnetisch abgeschirmten Räumen.",
    "statsTitle": "Unsere operative Präsenz",
    "statsSubtitle": "Messung unserer globalen Wirkung und Heilerfolge",
    "statCountries": "Belieferte Länder",
    "statProducts": "Produktkategorien",
    "statSessions": "Therapiesitzungen",
    "statSatisfaction": "Kundenzufriedenheit",
    "testimonialsTitle": "Stimmen der Resonanz",
    "testimonialsSubtitle": "Rückmeldungen unserer Handelspartner und Refugiumsgäste",
    "ctaTitle": "Beginnen Sie Ihre Reise",
    "ctaSubtitle": "Verbinden Sie sich mit unseren spezialisierten Abteilungen",
    "ctaExportBoxTitle": "Suchen Sie nach Exportlösungen?",
    "ctaExportBoxDesc": "Kontaktieren Sie unsere Rohstoffhandelsabteilung für Großcontainerverträge, kundenspezifische Verpackungen oder Logistikabwicklungen.",
    "ctaExportBoxBtn": "Export-Abteilung kontaktieren",
    "ctaTherapyBoxTitle": "Suchen Sie ganzheitliche Heilung?",
    "ctaTherapyBoxDesc": "Vereinbaren Sie eine private Konsultation oder buchen Sie einen Villenaufenthalt in unserem Bergrefugium in Wayanad zur Biofeld-Einstimmung.",
    "ctaTherapyBoxBtn": "Refugium-Aufnahme anfragen"
  },
  "export": {
    "division": "Abteilung für internationalen Handel",
    "heroTitle": "EXZELLENZ IN DER GLOBALEN LIEFERKETTE",
    "heroDesc": "Dharaaveda Global Exim ist auf den Export erstklassiger Agrarprodukte, Lebensmittelzutaten und natürlicher Wellness-Produkte an Kunden weltweit spezialisiert. Unser integriertes Netzwerk aus Beschaffung, Qualitätssicherung und Logistik gewährleistet verlässliche Lieferungen, lückenlose Rückverfolgbarkeit und die Einhaltung internationaler Handels- und Lebensmittelsicherheitsvorschriften.",
    "apedaAuth": "Ethische Beschaffung",
    "sgsPurity": "Weltweite Logistik",
    "cargoTransit": "GLOBALER FRACHTTRANSIT",
    "cargoDesc": "See- & Luftfracht-Routenführung",
    "secure": "SICHER",
    "catalogue": "DYNAMISCHER KATALOG",
    "selectGoods": "Agrargüter auswählen",
    "searchPlaceholder": "Kategorien oder Produkte suchen...",
    "noMatch": "Keine Kategorien oder Produkte entsprechen Ihren Kriterien.",
    "adjustSearch": "Versuchen Sie, den Suchbegriff anzupassen.",
    "freightNetworks": "Globale Frachtnetzwerke",
    "operationsTitle": "Handelsoperationen auf Integrität gegründet",
    "sgsTitle": "Vollständige SGS-Verifizierung",
    "sgsDesc": "Jede Charge durchläuft Gaschromatographie und Reinheitsprüfungen. Pflanzenschutzkonformität garantiert reibungslose Zollabwicklungen in den Häfen.",
    "isoTitle": "Reziproker ISO-Standard",
    "isoDesc": "Arbeiten nach strengen internationalen Hygienerichtlinien. Vakuumdichte Verpackungen blockieren UV-Strahlung und bewahren die Frische während des Transports.",
    "originTitle": "Direkter Ursprung Wayanad",
    "originDesc": "Unsere Gewürzplantage umgeht unnötige Zwischenhändler und stellt faire Entlohnung direkt für lokale vedische Kleinbauern sicher.",
    "fastTrack": "EXPRESS-ANGEBOT",
    "speakArbitrage": "Sprechen Sie mit unserem Rohstoffhandels-Desk",
    "arbitrageDesc": "Benötigen Sie spezielle Feuchtigkeitswerte, große Tonnagen oder Seecontainer-Lieferverträge? Kontaktieren Sie uns direkt für prioritäre Betreuung.",
    "cargoTimelines": "Typische Frachtlaufzeiten",
    "sgsClearance": "SGS-Analysefreigabe:",
    "sgsDays": "4-5 Werktage",
    "packagingPrep": "Individuelle Verpackungsvorbereitung:",
    "packagingDays": "5-7 Werktage",
    "portOfLoad": "FOB-Verladehafen:",
    "portName": "Nhava Sheva, Mumbai",
    "secureTransit": "SICHERER TRANSIT",
    "readyStatus": "100% BEREIT",
    "qualityHighlights": "Export-Qualitätsmerkmale",
    "keyBenefits": "Hauptvorteile",
    "shippingPacking": "Globaler Versand & Verpackung",
    "packageLabel": "Verpackung:",
    "capabilityLabel": "Kapazität:",
    "showcaseCategories": {
      "spices": {
        "badge": "Abteilung Gewürze & Würzmittel",
        "title": "Elite-Gewürze & Authentische Würzmittel",
        "description": "Aromen nach vedischem Standard, scharfe Chilis und feine kulinarische Pulver, vermahlen nach strengsten mikrobiologischen Sicherheitsstandards. Direkte Farmbeschaffung garantiert hohe Gehalte an ätherischen Ölen und intensive Geschmacksprofile.",
        "highlights": [
          "Curcumin Gold Kurkuma-Auslese (>5%)",
          "Piperin-geprüfter Tellicherry-Schwarzer-Pfeffer",
          "Sudanfarbstoff-freie Guntur-Chilis",
          "Kryogene, hygienische Niedrigtemperaturvermahlung"
        ],
        "benefits": [
          "Hoher Erhalt flüchtiger ätherischer Öle",
          "Hervorragende Aroma- und Geschmacksstabilität",
          "100% biologische Verarbeitung ohne Zusatzstoffe",
          "Aflatoxin-sichere weltweite Konformität"
        ],
        "packaging": "25-kg-Mehrlagen-Kraftpapiersäcke mit Poly-Inlinern, vakuumverpackte Optionen.",
        "capability": "Konsolidierte gemischte LCL-Containersendungen oder bis zu 20 Tonnen pro FCL.",
        "shippingInfo": "FOB Nhava Sheva (Mumbai) oder Hafen Mundra. Prioritäre Luftfrachtrouten.",
        "features": [
          {
            "title": "Curcumin Gold",
            "desc": "Goldenes Kurkumapulver mit aktivem Curcumin-Gehalt von über 5% für Lebensmittel- und Wellnessanwendungen."
          },
          {
            "title": "Malabar-Pfeffer",
            "desc": "Besonders kräftige schwarze Pfefferkörner, geschätzt für intensive Piperin-Schärfe und komplexe Waldnoten."
          },
          {
            "title": "Kryo-vermahlener Chili",
            "desc": "Guntur Sannam Chilipulver, kryogen vermahlen, um hitzebedingten Verlust ätherischer Öle zu verhindern."
          },
          {
            "title": "Zitrus-Koriander",
            "desc": "Erstklassige Malwa-Samen fein vermahlen, reich an zitrus-warmen flüchtigen Aromen."
          }
        ]
      },
      "veg_powders": {
        "badge": "Gemüsepulver-Desk",
        "title": "Reine Dehydrierte Gemüsepulver",
        "description": "Die Güte der Natur, fachmännisch bewahrt\n\nDharaaveda Global Exim bietet ein erstklassiges Sortiment an dehydrierten Gemüsepulvern, hergestellt aus sorgfältig ausgewähltem, erntefrischem Gemüse unter Einsatz modernster Dehydrierungstechnologie. Unsere Produkte behalten ihre natürliche Farbe, ihr Aroma, ihren Geschmack und ihren Nährwert und eignen sich ideal für vielfältige Lebensmittelverarbeitungs- und Industrieanwendungen.\n\nUnter streng hygienischen Bedingungen und unter Einhaltung internationaler Qualitätsstandards verarbeitet, genießen unsere Gemüsepulver das Vertrauen von Lebensmittelherstellern, Nutrazeutika-Unternehmen, Würzmittelproduzenten und Exporteuren weltweit. Wir verpflichten uns zu gleichbleibender Qualität, verlässlicher Belieferung und maßgeschneiderten Verpackungslösungen für die vielfältigen Anforderungen globaler Kunden.",
        "highlights": [
          "100% natürlich & Spitzenqualität",
          "Hygienisch verarbeitet",
          "Ohne künstliche Farbstoffe oder Konservierungsmittel",
          "Gleichbleibende Qualität für Exportmärkte",
          "Groß- & Einzelhandelsverpackungsoptionen",
          "Kundenspezifische Spezifikationen auf Anfrage erhältlich"
        ],
        "benefits": [
          "Sofortige Wasser-Rekonstitutionsraten",
          "Intensive Konzentration natürlicher Aromen",
          "Erhält natürliche Vitamine und Ballaststoffe",
          "Hervorragende Erhaltung natürlicher Pigmente"
        ],
        "packaging": "Fiberfässer mit doppelten Polyethylen-Innenbeuteln (20 kg / 25 kg).",
        "capability": "12-15 Tonnen pro FCL. Kundenspezifische Gewürz-/Gemüsemischungen.",
        "shippingInfo": "Seetransport in temperaturgeführten Kühlcontainern zu weltweiten Häfen.",
        "features": [
          {
            "title": "Sprühgetrocknete Tomate",
            "desc": "Lösliches rotes Tomatenmarkpulver reich an Lycopin für sofortige herzhafte Umami-Tiefe."
          },
          {
            "title": "Betalain Rote Bete",
            "desc": "Fein gemahlenes Rote-Bete-Pulver für intensive natürliche Purpurfarben und Nitratreichtum."
          },
          {
            "title": "Chlorophyll Spinat",
            "desc": "Hellgrünes, lösliches Spinatpulver mit wertvollem pflanzlichem Eisen und Chlorophyll."
          },
          {
            "title": "Allicin Knoblauch",
            "desc": "Würzigscharfes Knoblauchpulver aus erlesenen Zehen für schnelle Verteilung und vollen Geschmack."
          }
        ]
      },
      "fruit_powders": {
        "badge": "Fruchtpulver-Desk",
        "title": "Fruchtpulver & lösliche Extrakte",
        "description": "Erstklassige Fruchtpulver für die globale Lebensmittelindustrie\n\nDharaaveda Global Exim bietet ein erstklassiges Sortiment an dehydrierten Fruchtpulvern, die aus sorgfältig ausgewählten, hochwertigen Früchten mit fortschrittlicher Trocknungstechnologie hergestellt werden. Unsere Fruchtpulver bewahren den natürlichen Geschmack, das Aroma, die Farbe und die Nährstoffgüte frischer Früchte und sind die ideale Zutat für Lebensmittel, Getränke, Nutrazeutika und Süßwaren.\n\nUnter strengsten Hygienebedingungen und nach internationalen Qualitätsnormen hergestellt, vertrauen Lebensmittelverarbeiter, Getränkehersteller, Nahrungsergänzungsmittelhersteller und globale Importeure auf unsere Produkte.",
        "highlights": [
          "100% natürlich & Premium-Qualität",
          "Hygienisch verarbeitet",
          "Ohne künstliche Farb-, Aroma- oder Konservierungsstoffe",
          "Reicher natürlicher Geschmack & Aroma",
          "Produkte in Exportqualität",
          "Groß- & Einzelhandelsverpackungsoptionen",
          "Individuelle Spezifikationen auf Anfrage"
        ],
        "benefits": [
          "Reines Fruchtaroma und feine Fruchtnote",
          "Hoher Erhalt von Vitamin C und bioaktiven Stoffen",
          "Perfekt mischbar für Milchprodukte und Backwaren",
          "Clean-Label-konforme Inhaltsstoffe"
        ],
        "packaging": "Aluminiumfolien-Vakuumbeutel in verstärkten Masterkartons.",
        "capability": "8-10 Tonnen pro FCL. Unterstützung für Private-Label-Verpackungen.",
        "shippingInfo": "Express-Luftfracht oder temperaturüberwachter Seecontainertransport.",
        "features": [
          {
            "title": "Cavendish-Banane",
            "desc": "Grünes und reifes Bananenpulver, reich an resistenter Stärke, ideal für glutenfreie Mischungen."
          },
          {
            "title": "Kesar-Mango",
            "desc": "Goldene Fruchtbestandteile mit dem süßen Aroma handgeernteter indischer Mangos."
          },
          {
            "title": "Ascorbin-Amla",
            "desc": "Biologisch bezogenes Stachelbeerpulver mit hochkonzentriertem natürlichem Vitamin C."
          },
          {
            "title": "Antioxidativer Granatapfel",
            "desc": "Sprühgetrocknetes Granatapfelsaftpulver mit reichhaltigen Polyphenolen und brillanter Tönung."
          }
        ]
      },
      "moringa": {
        "badge": "Moringa Superfood Desk",
        "title": "Erstklassige Bio-Moringa-Produkte",
        "description": "Biologisch angebaute Moringa oleifera Blätter, Pulver, Tees und Extrakte von pestizidfreien, ertragreichen Plantagen in Indien. Verarbeitet unter Schattentrocknungsprotokollen zum Schutz essenzieller Aminosäuren.",
        "highlights": [
          "USDA- & APEDA-Bio-zertifizierte Kulturen",
          "Strenge Schattentrocknung der Blätter",
          "Standardisiert auf Phytochemikalien und Flavonoide",
          "99,9% reines Blattmaterial, absolut sandfrei"
        ],
        "benefits": [
          "Vollständiges Pflanzenprotein mit 9 Aminosäuren",
          "Außergewöhnlich hohe Eisen-, Calcium- und Vitaminwerte",
          "Hochstabile Haltbarkeit bei Vakuumversiegelung",
          "Ideal für Nahrungsergänzungsmittel und Kosmetik"
        ],
        "packaging": "Vakuum-Barrierebeutel mit Kieselgel-Einsätzen in verstärkten Kartons.",
        "capability": "5-8 Tonnen pro Charge. Anpassbare Blattschnitte und Großhandelsgebinde.",
        "shippingInfo": "Versiegelte Trockencontainer, priorisierte Luftfracht an globale Wellness-Distributoren.",
        "features": [
          {
            "title": "Bio-Blattpulver",
            "desc": "Fein vermahlenes Moringa-Blattpulver mit sattem Smaragdgrün und grasig-frischem Geschmack."
          },
          {
            "title": "Reine getrocknete Blätter",
            "desc": "Ganze, schattengereifte Blätter, mechanisch von Zweigen, Stängeln und Staub befreit."
          },
          {
            "title": "Moringa-Kräutertee",
            "desc": "Gleichmäßig geschnittene Blätter für Teebeutel, die einen vitalisierenden Kräuteraufguss ergeben."
          },
          {
            "title": "Standardisierter Extrakt",
            "desc": "Konzentrierter Moringa-Blattextrakt mit standardisiertem Bioflavonoid-Gehalt für Formulierungen."
          }
        ]
      },
      "seeds": {
        "badge": "Ölsaaten-Desk",
        "title": "Ausgesuchte Speise- & Ölsaaten",
        "description": "Dharaaveda Global Exim liefert erstklassige Saaten in Exportqualität direkt von vertrauenswürdigen Anbaubetrieben aus ganz Indien. Jede Charge wird sorgfältig gereinigt, sortiert und unter strengen Hygieneauflagen verpackt, um hohe Reinheit, Frische und die Einhaltung internationaler Export- und APEDA-Anforderungen sicherzustellen.",
        "highlights": [
          "Exportqualität",
          "Hohe Reinheit",
          "Hygienisch verarbeitet",
          "APEDA-konform",
          "Großmengen lieferbar"
        ],
        "benefits": [
          "Hohe natürliche Ölausbeute",
          "Extrem saubere Saaten ohne Fremdstoffe",
          "Gleichmäßige Korngröße und Farbgebung",
          "Verpackt zum Schutz vor Luftfeuchtigkeit"
        ],
        "packaging": "Polypropylen-Gewebesäcke oder mehrlagige Papiersäcke (25 kg / 50 kg).",
        "capability": "18-22 Tonnen pro Container (FCL). Kundenspezifische Feuchtigkeitswerte.",
        "shippingInfo": "Direkte Linienfrachtschiffe, Massengutrouten zu gewerblichen Bäckereien und Großhändlern.",
        "features": [
          {
            "title": "Leinsamen",
            "desc": "Leinsamen (Linum usitatissimum) sind wertvolle Ölsaaten mit hohem Gehalt an Omega-3 (ALA), Ballaststoffen, Protein und Mineralien."
          },
          {
            "title": "Sesamsamen",
            "desc": "Sesamsamen (Sesamum indicum) sind nährstoffreiche Ölsaaten, geschätzt für ihren hohen Ölgehalt, gesunde Fette, Calcium und Eisen."
          },
          {
            "title": "Chiasamen",
            "desc": "Chiasamen (Salvia hispanica) sind nährstoffreiche Superfoods voller Omega-3-Fettsäuren, Ballaststoffe und pflanzlicher Proteine."
          },
          {
            "title": "Kürbiskerne",
            "desc": "Kürbiskerne (Pepitas) sind nährstoffreiche Kerne mit Protein, gesunden Fetten, Magnesium, Zink, Eisen und Antioxidantien."
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "Dehydriertes Gemüse Desk",
        "title": "Katalog Dehydriertes Gemüse",
        "description": "Hochwertiges dehydriertes Gemüse von geprüften indischen Lieferanten, sorgfältig verarbeitet zur Bewahrung des natürlichen Geschmacks, der Farbe und des Aromas. Geeignet für Lebensmittelhersteller, HoReCa, Großhändler und internationale Distributoren.",
        "highlights": [
          "100% indischer Ursprung",
          "Bewahrt natürlichen Geschmack, Farbe & Aroma",
          "Flocken, Granulat, Pulver, Scheiben und Würfel",
          "Lebensmittelechte Exportqualität nach Käuferspezifikation"
        ],
        "benefits": [
          "Lange Haltbarkeit und einfache Lagerung",
          "Ideal für Lebensmittelverarbeitung & HoReCa",
          "Feuchtigkeitsschutz durch Beutel mit Innenliner",
          "Kundenspezifische Handelsmarken- & Großverpackungen"
        ],
        "packaging": "5 kg, 10 kg, 20 kg, 25 kg & 50 kg Poly-/Papiersäcke, HDPE- und Wellpappkartons.",
        "capability": "10-12 Tonnen pro FCL. Individuelle Schnittformen & Private-Label-Verpackungen.",
        "shippingInfo": "Standard-Trockencontainer oder Kühlcontainer zu industriellen Würzmittelbetrieben.",
        "features": [
          {
            "title": "Dehydrierte Zwiebeln & Knoblauch",
            "desc": "Erhältlich als Flocken, gehackt, gemahlen, Granulat und Pulver für Suppen, Saucen und Gewürzmischungen."
          },
          {
            "title": "Dehydrierter Ingwer & Tomate",
            "desc": "Sauber geschnitten und pulverisiert für Gewürzmischungen, Getränke, Saucen, Backwaren und Fertiggerichte."
          },
          {
            "title": "Dehydrierte Karotten & Rote Bete",
            "desc": "Natürlich reich an Farbe und Nährstoffen für Suppen, Smoothies, Babynahrung und Vitalgetränke."
          },
          {
            "title": "Dehydrierter Spinat & Kohl",
            "desc": "Haltbares Blattgemüse und Kohlschnitte für Instant-Nudeln, Pasta, Chutneys und Gastronomie."
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "Dehydrierte Früchte Desk",
        "title": "Sonnengereifte Dehydrierte Früchte",
        "description": "Erlesene Fruchtscheiben und -streifen aus handgeernteten biologischen Obstgärten. Bewahrt natürliche Fruchtzucker, saftige Texturen und vitale Vitamine ohne chemische Konservierungsmittel.",
        "highlights": [
          "Ohne zugesetzten Rohrzucker oder Süßungsmittel",
          "Sulfitfrei, frei von chemischen Farbstoffen",
          "Flexible Schnittformen und anpassbare Feuchte",
          "Pestizidfrei zertifizierte Obstgärten"
        ],
        "benefits": [
          "Natürliche Süße und angenehmer Biss",
          "Hervorragende Haltbarkeit bei trockener Lagerung",
          "Ideal für Snacks und Backwaren",
          "Geringe Rückstände und Clean-Label-Verarbeitung"
        ],
        "packaging": "BOPP-laminierte Beutel mit Sauerstoffabsorbern in Master-Umkartons.",
        "capability": "6-8 Tonnen pro FCL. Maßgeschneiderte Schnittgrößen verfügbar.",
        "shippingInfo": "Trockencontainer mit niedriger Luftfeuchte und temperaturstabile Luftfracht.",
        "features": [
          {
            "title": "Aprikosenscheiben",
            "desc": "Zarte, von Natur aus süße Aprikosenscheiben mit konzentriertem Fruchtaroma und lebendiger Farbe."
          },
          {
            "title": "Feigenstücke",
            "desc": "Aromatische getrocknete Feigenstücke mit hohem Ballaststoffgehalt und karamelliger Süße."
          },
          {
            "title": "Mangostreifen",
            "desc": "Lange getrocknete Mangostreifen, die das tropische Aroma und die leuchtend goldene Farbe bewahren."
          },
          {
            "title": "Papayachips",
            "desc": "Dehydrierte Papayascheiben, geschätzt für feine Textur und Reichtum an Mikronährstoffen."
          }
        ]
      }
    }
  },
  "myBookings": {
    "badge": "Heiliges Register",
    "title": "Meine Buchungen",
    "description":
      "Verfolgen Sie Ihre geplanten hochschwingenden Therapiesitzungen und laden Sie Ihre exklusiven Residenzbelege herunter oder teilen Sie diese.",
    "paid": "Bezahlt",
    "viewSlip": "Beleg ansehen",
    "noResidencies": "Keine Residenzen geplant",
    "noSessions":
      "Sie haben bisher keine Therapiesitzungen gebucht. Bringen Sie Ihr Energiefeld noch heute in Einklang und stimmen Sie Ihre Biofrequenzen ab.",
    "scheduleSession": "Sitzung buchen",
    "downloadReceipt": "PDF-Beleg herunterladen",
    "shareReceipt": "Beleg teilen",
    "bookingReference": "Buchungsreferenz-Beleg",
    "status": "Status: Bestätigtes bezahltes Konto",
    "bookingId": "Buchungs-ID",
    "therapyType": "Therapieart",
    "date": "Datum",
    "arrivalTime": "Ankunftszeit",
    "duration": "Dauer",
    "customerEmail": "Kunden-E-Mail",
    "transactionId": "Transaktions-ID",
    "amountPaid": "Gezahlter Betrag",
    "generating": "Wird erstellt...",
    "downloadPdf": "Beleg herunterladen (PDF)",
    "close": "Schließen",
    "receiptDownloaded": "Beleg erfolgreich heruntergeladen.",
    "receiptDownloadFailed": "Erstellung des PDF-Belegs fehlgeschlagen.",
    "receiptShared": "Beleg erfolgreich geteilt.",
    "receiptShareFailed": "Teilen des Belegs fehlgeschlagen.",
    "receiptGenerateFailed": "Erstellung des Belegs fehlgeschlagen.",
    "receiptShareFailedFallback": "Teilen des Belegs fehlgeschlagen.",
    "bachFlowerTherapy": "BACHBLÜTENTHERAPIE",
  },
  "booking": {
    "clinic": "DHARAAVEDA WELLNESS",
    "sanctuary": "Vibrations-Refugium",
    "desc": "Entdecken Sie personalisierte Wellness-Sitzungen zur Förderung von Entspannung, emotionaler Ausgeglichenheit und ganzheitlichem Wohlbefinden. Erkunden Sie unsere Therapien und senden Sie eine Buchungsanfrage.",

    "confidential": "Ihre Privatsphäre",
    "confidentialDesc": "Ihre Buchungsdaten werden mit größter Sorgfalt und Vertraulichkeit behandelt.",
    "private": "Personalisierte Sitzungen",
    "privateDesc": "Erkunden Sie verfügbare Wellness-Therapien und wählen Sie eine Sitzung, die Ihren Wünschen entspricht.",
    "aligning": "Wird geladen...",
    "scheduler": "Wellness-Sitzungsbuchung",
    "title": "Therapie terminieren",
    "formDesc": "Wählen Sie Ihre bevorzugte Therapie, Datum und Uhrzeit, und geben Sie Ihre Kontaktdaten ein, um die Buchung abzuschließen.",
    "successTitle": "Buchungsanfrage erhalten",
    "successDesc": "Vielen Dank, {name}. Ihre Buchungsanfrage für {service} ist erfolgreich bei uns eingegangen.",
    "slipTitle": "Übersicht der Sitzungsbuchung",
    "date": "Sitzungsdatum",
    "hour": "Sitzungsdauer",
    "note": "Unser Team wird sich telefonisch oder per E-Mail bei Ihnen melden, falls weitere Details erforderlich sind.",
    "anotherBtn": "Weitere Sitzung buchen",
    "labelName": "Vollständiger Name *",
    "labelEmail": "Kontakt-E-Mail-Adresse *",
    "labelPhone": "Direktes Telefon *",
    "labelService": "Therapeutische Einstimmung *",
    "labelDate": "Aufnahmedatum Residenz *",
    "labelTime": "Bevorzugte Ankunftszeit *",
    "labelNotes": "Energetische Symptome, Stressauslöser oder Ernährungswünsche",
    "placeholderName": "Geben Sie Ihren vollständigen Namen ein",
    "placeholderEmail": "Geben Sie Ihre E-Mail-Adresse ein",
    "placeholderPhone": "Telefonnummer eingeben",
    "placeholderNotes": "Teilen Sie uns relevante Symptome, Vorlieben oder besondere Wünsche mit (optional)",
    "errorFields": "Bitte füllen Sie alle mit * gekennzeichneten Pflichtfelder aus.",
    "submitting": "Buchungsanfrage wird übermittelt...",
    "submit": "Weiter zur Buchung",
    "loadingModalities": "Verfügbare Therapien werden geladen...",
    "pickSlot": "Zeitfenster auswählen...",
    "slot1": "08:00 Uhr - Vormittagssitzung",
    "slot2": "11:00 Uhr - Spätvormittagssitzung",
    "slot3": "14:30 Uhr - Nachmittagssitzung",
    "slot4": "17:30 Uhr - Abendsitzung",

    "stepTherapy": "Therapie",
    "stepDate": "Datum",
    "stepTime": "Uhrzeit",
    "stepDetails": "Details",
    "stepPayment": "Zahlung",

    "selectTherapy": "Wählen Sie Ihre Refugiumstherapie",
    "emotionalEnergy": "Emotionale & energetische Erhebung",
    "connectTherapist": "Um aktuelle Angebote und individuelle Wellness-Sitzungen zu besprechen, wenden Sie sich bitte an unsere Therapeuten.",
    "session": "Sitzung",
    "choose": "Auswählen",

    "selectDate": "Sitzungsdatum auswählen",
    "back": "Zurück",
    "selectTimeSlot": "Verfügbares Zeitfenster wählen",
    "selectedDate": "Ausgewähltes Datum",
    "change": "Ändern",
    "loadingSlots": "Residenz-Zeitfenster werden geprüft...",
    "booked": "Gebucht",
    "selected": "Ausgewählt",
    "available": "Verfügbar",

    "enterDetails": "Angaben eingeben",
    "fullName": "Vollständiger Name *",
    "emailAddress": "E-Mail-Adresse *",
    "mobileNumber": "Mobilfunknummer *",
    "namePlaceholder": "z. B. Heinrich Müller",
    "otpPlaceholder": "6-stelligen OTP-Code eingeben",
    "sendOtp": "OTP senden",
    "sendingOtp": "OTP wird gesendet...",
    "verifyOtp": "OTP bestätigen",
    "verifyingOtp": "Wird geprüft...",
    "resendOtp": "OTP erneut senden",
    "emailVerified": "E-Mail erfolgreich verifiziert",
    "notesLabel": "Symptome, Hinweise oder besondere Wünsche (Optional)",
    "notesPlaceholder": "Nennen Sie eventuelle Präferenzen oder spezifische Anliegen...",
    "continueSummary": "Weiter zur Zusammenfassung",

    "healingSubtitle":
      "Ein feinsinniger Heilungsraum, in dem natürliche Therapien das innere Gleichgewicht wiederherstellen.",

    "sunriseDewIntake": "Morgentau-Aufnahme",
    "solarZenithSync": "Sonnenzenit-Synchronisation",
    "afternoonStarlight": "Nachmittags-Sternenlicht",
    "wayanadSunsetCalm": "Wayanad-Abendruhe",
    "dateNoLongerAvailable":
      "Dieses Datum ist nicht mehr verfügbar. Bitte wählen Sie heute oder ein zukünftiges Datum."
  },
  "contact": {
    "accessLines": "DIREKTE KONTAKTLINIEN",
    "council": "Kontaktieren Sie das DharaAveda-Gremium",
    "desc": "Ob Organisation von Frachtschiffen für Gewürzgroßtransporte oder Planung individueller klinischer Heilaufenthalte – unsere Vertreter bieten erstklassige Betreuung.",
    "exportDesk": "EXPORT-LOGISTIK-DESK",
    "cargoAffairs": "Rohstoff- & Seefracht-Angelegenheiten",
    "sanctuaryAdmissions": "AUFNAHME REFUGIUM-VILLEN",
    "healingReserves": "Ganzheitliche Heilreservierungen",
    "responseRate": "Die durchschnittliche Antwortzeit unserer Frachtmakler beträgt 24 Geschäftsstunden.",
    "transmissionSealed": "Übertragung versiegelt",
    "transmissionDesc": "Ihre Nachricht, {name}, wurde übermittelt. Ein Koordinator der entsprechenden Abteilung wird sich in Kürze bei Ihnen melden.",
    "sendAnother": "Weitere Nachricht senden",
    "labelName": "Ihr vollständiger Name *",
    "labelEmail": "E-Mail-Adresse *",
    "labelPhone": "Direkte Telefonnummer",
    "labelMessage": "Ihre Anfragen / Anforderungen *",
    "placeholderName": "z. B. Heinrich Müller",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+91 9175462485",
    "placeholderMessage": "Beschreiben Sie Ihren Bedarf an Gewürzfrachten, Ihre therapeutischen Wünsche oder Terminanfragen...",
    "submit": "Nachricht absenden",
    "transmitting": "Nachricht wird übertragen...",
    "errorFields": "Bitte füllen Sie alle Pflichtfelder aus.",
    "addressLine1": "B 501 Springwood, in der Nähe der HP-Tankstelle, Mharunji, Pune – 411057, Maharashtra, Indien",
    "addressLine2": "B 501 Springwood, in der Nähe der HP-Tankstelle, Mharunji, Pune – 411057, Maharashtra, Indien",
    "otpSend": "OTP senden",
    "otpSending": "Wird gesendet",
    "otpVerified": "Verifiziert",
    "otpHeading": "E-Mail-Adresse bestätigen",
    "otpSentMessage": "Ein 6-stelliger Verifizierungscode wurde gesendet an",
    "otpPlaceholder": "6-stelligen OTP eingeben",
    "otpVerify": "OTP bestätigen",
    "otpVerifying": "Bestätigen",
    "otpResend": "OTP erneut senden",
    "otpRequired": "Bitte bestätigen Sie Ihre E-Mail-Adresse per OTP, bevor Sie Ihre Anfrage absenden.",
    "phonePlaceholder": "Telefonnummer eingeben"
  },
  "testimonialTopics": {
    "backToWellness": "Zurück zu Wellness",
    "sectionLabel": "Erfahrungsberichte",
    "pageTitle": "Erfahrungen unserer Besucher entdecken",
    "pageDescription":
      "Wählen Sie ein Thema, um Erfahrungsberichte und Rückmeldungen von Gästen zu diesem Bereich zu lesen.",
    "scrollHint": "← Wischen oder scrollen, um alle Themen zu entdecken →",

    "topics": Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_DE[topic] || topic])
    )
  },
  "testimonials": {
    "back": "Zurück",
    "sectionLabel": "Erfahrungsberichte",
    "pageTitle": "Erfahrungsberichte von Gästen",
    "pageDescription":
      "Erfahren Sie, was Menschen über unsere ganzheitlichen Therapien berichten.",
    "storiesLabel": "Gästegeschichten",
    "storiesTitle": "Echte Patientenerfahrungen",
    "filterLabel": "Nach Thema filtern",
    "loading": "Erfahrungsberichte werden geladen...",
    "empty": "Keine Erfahrungsberichte verfügbar.",
    "emptyTopic": "Keine Berichte zu diesem Thema gefunden."
  },
  "product": {
    "extendedCatalogue": "ERWEITERTER KATALOG",
    "premiumItems": "Premium-Artikel",
    "viewProducts": "Produkte ansehen",
    "titleCatalogue": "Katalog",
    "modalCloseTitle": "Katalog schließen",
    "aboutProduct": "Über das Produkt",
    "applications": "Anwendungsbereiche",
    "keyFeatures": "Hauptmerkmale",
    "shelfLifeStorage": "Haltbarkeit & Lagerung",
    "storage": "Lagerung",
    "availableCurcuminGrades": "Verfügbare Curcumin-Qualitätsstufen",
    "qualityTesting": "Qualitäts- & Labortests",
    "benefitsHighCurcumin": "Vorteile von hochkonzentriertem Kurkuma",
    "gradeApplications": "Qualitätsstufe & Anwendungen",
    "benefits": "Vorteile",
    "metadataOrigin": "HERKUNFT",
    "metadataPurity": "REINHEIT",
    "metadataGrade": "QUALITÄTSSTUFE",
    "metadataPackaging": "VERPACKUNG",
    "availableCargo": "Verfügbare Frachtchargen",
    "minOrder": "Mindestbestellmenge",
    "pricingModel": "Preismodell",
    "sendInquiry": "Anfrage / Angebot anfordern",
    "close": "Schließen",
    "apedaCompliant": "APEDA-konformer Export-Frachtstandard",
    "inquiryBadge": "INT. HANDELSANFRAGE",
    "inquiryRequestQuote": "Angebot anfordern",
    "inquiryDirectAccess": "Direkter Zugang zu unserem Agrarexport-Desk für",
    "inquirySuccessTitle": "Angebotsanfrage erfasst",
    "inquirySuccessDesc": "Ihr Handelsticket wurde erstellt. Ein Frachtspezialist wird Ihre Vorgaben innerhalb von 24 Geschäftsstunden prüfen.",
    "inquiryCloseWindow": "Fenster schließen",
    "inquiryLabelName": "Vollständiger Name *",
    "inquiryLabelEmail": "Geschäftliche E-Mail *",
    "inquiryLabelCompany": "Unternehmen / Organisation",
    "inquiryLabelQuantity": "Zielmenge (z. B. Tonnen) *",
    "inquiryPlaceholderName": "z. B. Elena Rostova",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "z. B. Hanseatic Spices GmbH",
    "inquiryPlaceholderQuantity": "z. B. 5 Tonnen",
    "inquiryMessageLabel": "Zielhafen / Spezielle Verpackungsanforderungen",
    "inquiryPlaceholderMessage": "Nennen Sie besondere Vakuumanforderungen, bevorzugte Häfen (z. B. Rotterdam, Hamburg) und benötigte Zertifikate...",
    "inquiryLoggingSpecs": "Frachtdaten werden erfasst...",
    "inquirySubmit": "Anfrage absenden",
    "inquiryErrorFields": "Bitte füllen Sie alle Pflichtfelder aus.",
    "more": "Mehr",
    "less": "Weniger",
    "availableForms": "VERFÜGBARE FORMEN",
    "spicesIntroduction": "Bei Dharaaveda Global Exim verbinden wir sorgfältige Beschaffung mit kontrollierter Verarbeitung, um bei jeder Sendung gleichbleibende Qualität zu gewährleisten. Unsere Produkte werden unter strengsten Hygiene- und Qualitätskontrollen verarbeitet, mit entsprechenden Prüfungen und Dokumentationen zur Erfüllung geltender Lebensmittelsicherheits- und Exportanforderungen.\n\nVon ganzen Gewürzen und aromatischen Zutaten bis hin zu fein vermahlenen kulinarischen Pulvern legen wir größten Wert darauf, den natürlichen Geschmack, das Aroma, die Farbe und die ernährungsphysiologische Qualität während der gesamten Verarbeitung, Verpackung und des Transports zu bewahren.",
    "sendingOtp": "Wird gesendet...",
    "verified": "Verifiziert ✓",
    "sendOtp": "OTP senden",
    "orderType": "BESTELLART",
    "sampleOrder": "Musterbestellung",
    "actualOrder": "Hauptbestellung",
    "targetQuantity": "ZIELMENGE (KG)",
    "minimumQuantityPlaceholder": "Mindestens 1 kg",
    "phonePlaceholder": "Telefonnummer eingeben",
    "emailVerificationOtp": "E-Mail-Verifizierungs-OTP",
    "otpPlaceholder": "6-stelligen OTP eingeben",
    "verifyingOtp": "Wird geprüft...",
    "verifyOtp": "OTP bestätigen",
    "emailVerified": "E-Mail erfolgreich verifiziert"
  },
  "wellness": {
    "floatingCTAText": "Sitzung buchen",
    "heroBadge": "",
    "heroTitle": "FINDEN SIE IHRE INNERE BALANCE",
    "heroSubtitle": "Sanfte Unterstützung für Geist, Seele und Körper",
    "heroDesc": "Entdecken Sie einen individuellen Ansatz für emotionales Wohlbefinden durch Bachblüten-Essenzen und Rakkhenho-Therapie.\n\nDie Bachblütentherapie bietet einen sanften Weg, um emotionale Belastungsmuster wie Stress, Sorgen, Ängste, Überforderung oder mangelndes Selbstvertrauen zu reflektieren. Die Rakkhenho-Therapie schenkt Ihnen ein beruhigendes Wellness-Erlebnis zur Förderung von tiefer Entspannung und innerer Harmonie.\n\nInnehalten. Durchatmen. Wieder mit sich selbst in Einklang kommen.",
    "heroExploreBtn": "Unsere Therapien entdecken",

    "modalitiesBadge": "INDIVIDUELLES WOHLBEFINDEN",
    "modalitiesTitle": "Unsere Wellness-Dienstleistungen",
    "modalitiesDesc": "Erkunden Sie unsere verfügbaren Wellness-Angebote und besprechen Sie Ihre Wünsche mit unserem Team, um eine genau passende Sitzung zu finden.",
    "modalityNoServices": "Wellness-Angebote werden hier angezeigt, sobald sie verfügbar sind.",
    "modalityTimelineTitle": "Ablauf einer Sitzung",
    "modalityRequestBtn": "Sitzung anfragen",
    "modalityResidence": "MODALITÄTS-RESIDENZ",
    "bookingConsultation": "Beratung buchen",
    "scheduleHealingSession": "Heilsitzung vereinbaren",
    "requestAppointment": "Termin anfragen",
    "viewAllTestimonials": "Alle Erfahrungsberichte anzeigen",
    "customizedSessionNote": "Für aktuelle Angebote und individuelle Sitzungen wenden Sie sich bitte an unsere Therapeuten.",

    "testimonialsBadge": "KUNDENFEEDBACK",
    "testimonialsTitle": "Erfahrungen unserer Besucher",
    "testimonialsNoData": "Gästebewertungen erscheinen hier, sobald sie vorliegen.",
    "ratingTitle": "Kundenzufriedenheitsbewertung",
    "ratingSub": "Basierend auf {count} Kundenbewertungen.",
    "writeReview": "Bewertung schreiben",

    "reviewsBadge": "KUNDENBEWERTUNGEN",
    "reviewsTitle": "Bewertungen & Feedback",
    "reviewsDesc": "Entdecken Sie Rückmeldungen von Klienten aus sozialen Netzwerken und Bewertungsportalen.",
    "reviewsEmpty": "Bisher wurden noch keine Bewertungen hochgeladen.",
    "reviewsExpand": "Bild vergrößern",
    "badgeWhatsapp": "WhatsApp-Bewertung",
    "badgeInstagram": "Instagram-Bewertung",

    "aboutBadge": "GRÜNDERIN & WELLNESS-THERAPEUTIN",
    "aboutPhilosophyTitle": "Unser Weg zu ganzheitlichem Wohlbefinden",
    "aboutDefaultRole": "Gründerin & Wellness-Therapeutin",
    "aboutDefaultText": "Vikranti ist eine erfahrene Therapeutin mit tiefem Wissen über überlieferte Heilpraktiken, Reiki und Bachblütentherapie.",
    "aboutDefaultPhilosophy": "Unser Ansatz schafft einen geschützten Raum für Entspannung, Selbstreflexion und persönliche Erneuerung.",

    "faqBadge": "HÄUFIG GESTELLTE FRAGEN",
    "faqTitle": "Wellness-FAQ",
    "faqDesc": "Hier finden Sie Antworten auf häufige Fragen zu unseren Wellness-Leistungen, Formaten und dem Buchungsablauf.",
    "faqItems": [
      {
        "question": "Wie wähle ich zwischen Rakkhenho- und Bachblütentherapie?",
        "answer": "Besprechen Sie im Erstgespräch Ihre persönlichen Ziele und Bedürfnisse. Unser Team erklärt Ihnen die Möglichkeiten und unterstützt Sie bei der Auswahl der für Sie passenden Methode."
      },
      {
        "question": "Werden die Sitzungen vor Ort oder online durchgeführt?",
        "answer": "Die Verfügbarkeit hängt vom gewünschten Verfahren ab. Bitte kontaktieren Sie unser Team, um zu erfahren, ob Ihre Sitzung vor Ort oder digital stattfinden kann."
      },
      {
        "question": "Können Wellness-Sitzungen begleitend zur Schulmedizin genutzt werden?",
        "answer": "Unsere Wellness-Angebote verstehen sich als wertvolle Ergänzung des persönlichen Wohlbefindens und ersetzen keinesfalls ärztliche Diagnosen oder Therapien. Bei medizinischen Fragen konsultieren Sie bitte stets qualifiziertes medizinisches Fachpersonal."
      }
    ],

    "locationBadge": "UNSER STANDORT",
    "locationTitle": "Unser Wellness-Standort",
    "locationDesc": "Unser Refugium liegt in Wayanad, Kerala. Kontaktieren Sie unser Team für Standortdetails, Anfahrtsbeschreibungen und Termine.",
    "locationBanner": "Wayanad, Kerala, Indien",

    "visitorEcho": "Besucher-Feedback",
    "shareReview": "Teilen Sie Ihre Erfahrung",
    "feedbackGuideline": "Ihre Rückmeldung hilft uns, unsere Angebote kontinuierlich zu verbessern. Bewertungen werden vor der Veröffentlichung kurz geprüft.",
    "labelResonanceRating": "Ihre Bewertung *",
    "labelSilhouette": "Profilbild auswählen (Optional)",
    "placeholderReview": "Erzählen Sie uns von Ihrer Erfahrung...",
    "btnSubmitReview": "Bewertung absenden",
    "btnDiscard": "Verwerfen",
    "reviewSuccessTitle": "Bewertung eingegangen",
    "reviewSuccessDesc": "Vielen Dank für Ihren Erfahrungsbericht. Nach einer kurzen Prüfung wird er auf der Website freigeschaltet.",
    "btnPerfect": "Fertig",
    "reviewTransmitting": "Wird übermittelt...",
    "reviewNameLabel": "Vollständiger Name *",
    "reviewCityLabel": "Stadt / Land (Optional)",
    "reviewAvatarLabel": "Oder URL eines eigenen Fotos eingeben...",
    "reviewTitleDefault": "Wellness-Besucher",
    "reviewErrorName": "Vollständiger Name ist erforderlich",
    "reviewErrorContent": "Bewertungstext ist erforderlich",
    "reviewErrorRating": "Bewertung muss zwischen 1 und 5 Sternen liegen",
    "serviceBookBtn": "Beratung buchen",
    "serviceScheduleBtn": "Heilsitzung vereinbaren",
    "serviceRequestBtn": "Termin anfragen",

    "closeScheduler": "Planer schließen",
    "bookingLoading": "Buchungsassistent wird geladen...",

    "footerCtaEyebrow": "Beginnen Sie Ihren inneren Ausgleich",
    "footerCtaTitle": "Bereit, Ihren wahren Schwingungsrhythmus wiederzufinden?",
    "footerCtaDesc": "Ob emotionale Stärkung durch Bachblüten oder tiefe Reiki-Harmonisierung – unsere Meister-Therapeuten begleiten Sie zurück in Ihre Resonanz. Die Plätze in unseren Waldgärten sind limitiert.",
    "footerCtaButton": "Heilsitzung vereinbaren",

    "reviewModalEyebrow": "Refugium-Resonanz",
    "reviewModalTitle": "Teilen Sie Ihre Bewertung",
    "reviewModalDesc": "Ihre Erfahrungen bereichern unsere Gemeinschaft und werden von unserem Moderator geprüft.",

    "reviewCityPlaceholder": "z. B. Stockholm, Schweden",
    "reviewMessagePlaceholder": "Ihre Bewertung *",
    "reviewPhotoPlaceholder": "Oder Foto-URL einfügen...",
    "reviewRatingSuffix": "Sterne",

    "ratingSubtitle": "Basierend auf {count} verifizierten Resonanzberichten.",

    "aboutFounderName": "Dr. Vikranti",
    "aboutFounderRole": "Gründerin & Resonanz-Alchemistin",
    "aboutFounderDescription": "Vikranti ist eine spirituelle Therapeutin mit langer Familientradition in Biofeld-Heilung und adaptogener Botanik. Mit ihrem Wissen von Meistern der Westghats und Zertifizierungen in Usui Shiki Ryoho Reiki sowie klassischer Edward-Bach-Therapie leitet sie die Regenerationsprogramme von DharaAveda.",
    "aboutPhilosophyQuote": "Heilung geschieht in der Stille zwischen unseren Handlungen. Wir drängen Ihnen kein Wohlbefinden auf; wir lösen die Schleier aus Reizüberflutung, Stress und Rückständen, damit Ihre ursprüngliche Lebenskraft wieder frei fließen kann.",

    "scrollLeftLabel": "Nach links scrollen",
    "scrollRightLabel": "Nach rechts scrollen",

    "expandedReviewImageLabel": "Vergrößerte Bewertungsansicht",
    "closeImagePreviewLabel": "Bildvorschau schließen",
    "reviewMessageLabel": "Bewertungstext *"
  },
  "seo": {
    "homeTitle": "Lieferant für Gewürze, dehydrierte Pulver, Panchgavya & Gomay-Produkte Indien | Dharaaveda",
    "homeDesc": "Dharaaveda Global Exim liefert indische Export-Gewürze, dehydrierte Fruchtpulver, Moringa, Panchgavya-Kompost, Gomay-Figuren, Diyas, Havan Samagri und Dhoop für weltweite B2B-Käufer.",
    "exportTitle": "Lieferant & Exporteur von dehydrierten Fruchtpulvern Indien | Sprüh- & Gefriergetrocknet | Dharaaveda",
    "exportDesc": "Dharaaveda Global Exim liefert dehydrierte Fruchtpulver, sprüh- und gefriergetrocknete Zutaten, Moringa-Blattpulver, Gewürze und Panchgavya-Produkte für die weltweite Industrie.",
    "exportKeywords": "Fruchtpulver Lieferant Indien, Fruchtpulver Exporteur, Sprühgetrocknetes Fruchtpulver, Gefriergetrocknetes Fruchtpulver, Moringa Lieferant Indien, Moringa Exporteur, Panchgavya Produkte, Gomay Produkte, Havan Samagri, Gewürze Lieferant Indien, Indische Gewürze Export",
    "wellnessTitle": "Regeneratives Quanten-Refugium & Therapien | DharaAveda",
    "wellnessDesc": "Erleben Sie Usui Reiki, Bachblüten-Konsultationen und 432Hz Klangtherapie in unserem Bergrefugium in Wayanad, Kerala.",
    "bookingTitle": "Terminieren Sie Ihre Residenz | DharaAveda",
    "bookingDesc": "Reservieren Sie Ihre vertrauliche Aufnahmesitzung für Reiki, Bachblüten-Beratung oder Klangheilung.",
    "contactTitle": "Export- & Handels-Desk kontaktieren | Dharaaveda Global Exim",
    "contactDesc": "Kontaktieren Sie Dharaaveda Global Exim für Großhandels-Exportaufträge, individuelle Verpackungen und internationale Distribution."
  },
  "products": {
    "categories": {
      "spices": {
        "title": "Gewürze & Würzmittel",
        "desc": "Ganze Gewürze • Gewürzpulver • Flocken • Granulat • Masala-Mischungen • Individuelle Würzmittel • Großhandels- & Exportlieferung. Aromen nach vedischem Standard, scharfe Gewürze und edle kulinarische Pulver, vermahlen nach strengsten mikrobiologischen Sicherheitsnormen."
      },
      "veg_powders": {
        "title": "Dehydrierte Gemüsepulver",
        "desc": "Die Güte der Natur, meisterhaft bewahrt\n\nDharaaveda Global Exim bietet ein erstklassiges Sortiment an dehydrierten Gemüsepulvern, schonend hergestellt aus erntefrischem Gemüse mit moderner Trocknungstechnologie. Unsere Produkte behalten Farbe, Aroma, Geschmack und Nährstoffe – perfekt für Lebensmittel- und Industrieanwendungen."
      },
      "fruit_powders": {
        "title": "Dehydrierte Fruchtpulver",
        "desc": "Lieferant & Exporteur von Fruchtpulvern aus Indien | Feine, sprüh- & gefriergetrocknete Pulver\n\nDharaaveda Global Exim liefert getrocknete Fruchtpulver, feine Fruchtbestandteile und Smoothie-Mixe für die globale Lebensmittel-, Getränke- und Nutrazeutika-Industrie."
      },
      "moringa": {
        "title": "Moringa-Produkte",
        "desc": "Lieferant & Exporteur von Moringa-Produkten aus Indien\n\nDharaaveda Global Exim liefert Moringa-Blattpulver, Flocken, Tee, Samen und Moringa-Samenöl in Exportqualität für B2B-Käufer weltweit."
      },
      "seeds": {
        "title": "Saaten & Kerne",
        "desc": "Dharaaveda Global Exim liefert erstklassige Saaten in Exportqualität direkt von geprüften Partnerbetrieben in Indien. Jede Charge ist gereinigt, sortiert und unter strengen Hygieneauflagen verpackt, um Reinheit und APEDA-Konformität zu garantieren."
      },
      "dehydrated_veg": {
        "title": "Dehydriertes Gemüse",
        "desc": "Hochwertiges dehydriertes Gemüse aus vertrauenswürdigen Quellen Indiens, sorgsam verarbeitet zur Bewahrung von Aroma, Geschmack und Farbe. Ideal für Lebensmittelhersteller, HoReCa und internationale Händler."
      },
      "dehydrated_fruits": {
        "title": "Dehydrierte Früchte",
        "desc": "Dharaaveda Global Exim bietet ausgewählte getrocknete Früchte, die ihr charakteristisches Aroma und ihren Geschmack bei langer Haltbarkeit für Lebensmittel und Getränke bewahren."
      },
      "panchgavya": {
        "title": "Panchgavya- & Gomay-Produkte",
        "desc": "Hersteller & Exporteur von Panchgavya- und Gomay-Produkten aus Indien\n\nDharaaveda Global Exim ist führender Hersteller und Exporteur traditioneller Panchgavya- und Gomay-Erzeugnisse wie organischem Dünger, Kompost, Gomay-Ganesh-Figuren, Diyas, Havan-Hölzern, Havan Samagri, Dhoop und Räucherstäbchen für internationale Abnehmer."
      }
    },
    "items": {
      /* ==================== 1. GEWÜRZE & WÜRZMITTEL ==================== */
      "s-turmeric": {
        "name": "Kurkumapulver",
        "desc": "Dharaaveda Global Exim bietet indisches Kurkumapulver von höchster Qualität mit sorgfältig ausgewählten Rohstoffen und wählbarem Curcumin-Gehalt für Lebensmittel-, Nutrazeutika- und Wellness-Anwendungen, vollkommen biologisch.",
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien (Aus erstklassigen Kurkuma-Anbaugebieten)",
          "availableForms": ["Feines Pulver", "Ganze Kurkumafinger", "Polierte Kurkumafinger", "Kurkumagranulat", "Individuelle Mahlgrade"],
          "packaging": "25 kg & 50 kg lebensmittelechte Säcke • PP-Säcke mit Innenliner • Kraftpapiersäcke • Handelsmarken & Großfrachten",
          "purity": "100% biologisch & laborgeprüft mit Analysezertifikat (COA)",
          "grade": "Standard (Curcumin 3,5%+) • Premium High-Curcumin (Curcumin 7%+)",
          "minOrder": "100 Kilogramm"
        },
        "details": {
          "about": "Unser Kurkumapulver wird aus erlesenen Kurkumawurzeln unter hygienischen Bedingungen schonend verarbeitet, um die leuchtende Farbe, das charakteristische Aroma und die Wirkstoffe zu bewahren.",
          "availableCurcuminGrades": "• Standard-Qualität: Curcumin 3,5%+\n• Premium High-Curcumin-Qualität: Curcumin 7%+\n(Die exakte Spezifikation wird durch chargenbezogene Laboranalysen/COA zertifiziert)",
          "qualityTesting": "Für Exportanforderungen kann das Produkt geprüft werden auf:\n• Curcumin-Gehalt\n• Pestizidrückstände\n• Schwermetalle\n• Aflatoxine\n• Mikrobiologische Parameter\n• Feuchtigkeitsgehalt\nChargenbezogene Analysezertifikate (COA) und Konformitätsdokumente werden kundenindividuell bereitgestellt.",
          "benefitsHighCurcumin": "Kurkuma enthält natürlicherweise Curcuminoide, wobei Curcumin der wichtigste bioaktive Bestandteil ist. Höhere Curcumin-Werte bieten eine hochkonzentrierte Quelle dieser Vitalstoffe.",
          "gradeApplications": "• Standard-Kurkumapulver (Curcumin 3,5%+): Lebensmittel, Gewürzmischungen, Saucen, Snacks\n• Premium High-Curcumin-Kurkumapulver (Curcumin 7%+): Funktionelle Lebensmittel und pharmazeutische Rezepturen"
        }
      },
      "s-redchilli": {
        "name": "Rotes Chilipulver",
        "desc": "Guntur Sannam Rotes Chilipulver mit leuchtender Naturfarbe und flexibel wählbaren Schärfegraden für internationale Abnehmer.",
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Region Guntur, Indien",
          "availableForms": ["Feines Pulver", "Mittlere Mahlung", "Grobe Mahlung", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Groß- und Kleinverpackungen",
          "purity": "Aflatoxin- & Sudanfarbstoff-negativ",
          "grade": "Kashmiri Bright Red Auslese",
          "minOrder": "500 Kilogramm"
        }
      },
      "s-coriander": {
        "name": "Korianderpulver",
        "desc": "Hergestellt aus ausgewählten Koriandersamen mit vollem Aroma, authentischem Geschmack und gleichbleibender Spitzenqualität. Ideal für Lebensmittelhersteller und Verarbeiter.",
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Rajasthan & Madhya Pradesh, Indien",
          "availableForms": ["Feines Pulver", "Grobes Pulver", "Ganze Koriandersamen"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen lieferbar",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Exportqualität • Maschinengereinigt",
          "minOrder": "500 Kilogramm"
        }
      },
      "s-cumin": {
        "name": "Kreuzkümmelpulver",
        "desc": "Fein gemahlen aus erlesenen Kreuzkümmelsamen mit erdig-warmem Aroma und natürlicher Frische. Vielseitig einsetzbar in Gewürzmischungen und Fertiggerichten.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Gewürzmischungen\n• Würzmittel\n• Fertiggerichte\n• Saucen\n• Snacks"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Gujarat & Rajasthan, Indien",
          "availableForms": ["Feines Pulver", "Mittlere Mahlung", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen lieferbar",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "s-blackpepper": {
        "name": "Schwarzer Pfeffer",
        "desc": "Ausgewählte Pfefferkörner mit intensivem Aroma, markanter Schärfe und hohem Piperin-Gehalt. Ideal für Gastronomie, Industrie und Export.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Gewürzmischungen\n• Würzmittel\n• Marinaden\n• Pharmazeutika\n• Nutrazeutika"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Kerala & Karnataka, Indien",
          "availableForms": ["Ganze Pfefferkörner", "Geschroteter Pfeffer", "Gemahlener Pfeffer", "Grobe Mahlung"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "NABL-laborgeprüft • Feuchtigkeit nach Käufervorgabe",
          "grade": "Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "s-cardamom": {
        "name": "Kardamom",
        "desc": "Erstklassiger grüner Kardamom aus renommierten Anbauregionen Indiens mit betörendem Aroma und lebendiger Farbe. Geeignet für Bäckereien, Süßwaren und Heißgetränke.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Gewürzmischungen\n• Backwaren\n• Süßwaren\n• Getränke\n• Pharmazeutika\n• Ayurveda"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Idukki, Kerala, Indien",
          "availableForms": ["Ganzer grüner Kardamom", "Kardamomsamen", "Kardamompulver"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen lieferbar",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Bold Green Kardamom",
          "minOrder": "200 Kilogramm"
        }
      },
      "s-cloves": {
        "name": "Gewürznelken",
        "desc": "Ausgewählte aromatische Gewürznelken mit hohem natürlichem Ölgehalt, intensiver Würze und reichhaltigem Geschmack.",
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Kerala & Tamil Nadu, Indien",
          "availableForms": ["Nelkenpulver", "Nelkenstücke", "Ganze Nelken"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen lieferbar",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Handverlesene ganze Nelken",
          "minOrder": "200 Kilogramm"
        }
      },
      "s-cinnamon": {
        "name": "Zimt",
        "desc": "Edler Zimt mit warm-süßlichem Aroma und feinem Geschmack, schonend hygienisch aufbereitet für Bäckerei, Gastronomie und Teeherstellung.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Backwaren\n• Süßwaren\n• Getränke\n• Gewürzmischungen\n• Pharmazeutika\n• Ayurveda"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Kerala & Tamil Nadu, Indien",
          "availableForms": ["Ganze Stangen", "Bruchstangen", "Zimt-Pulver", "Zimtschnipsel"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Feine Alba-Stangen",
          "minOrder": "500 Kilogramm"
        }
      },
      "s-nutmeg": {
        "name": "Muskatnuss",
        "desc": "Ausgewählte Muskatnüsse mit nussig-warmem Duft und natürlicher Frische, ideal für feine Backwaren, Getränke und Speisen.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Backwaren\n• Süßwaren\n• Getränke\n• Gewürzmischungen\n• Pharmazeutika\n• Ayurveda"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Kerala, Indien",
          "availableForms": ["Ganze Muskatnuss", "Muskatnusspulver", "Gebrochene Muskatnuss"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Exportqualität Ganze Muskatnuss",
          "minOrder": "100 Kilogramm"
        }
      },
      "s-staranise": {
        "name": "Sternanis",
        "desc": "Aromatisches Sternanis mit unverwechselbarer Sternform und lakritzig-süßem Aroma, sorgfältig sortiert und verarbeitet.",
        "details": {
          "applications": "• Kulinarik\n• Gewürzmischungen\n• Kräuterprodukte\n• Getränke\n• Pharmazeutika"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Arunachal Pradesh & Nordost-Indien",
          "availableForms": ["Ganz", "Gebrochen", "Pulver"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Exportqualität Ganzer Sternanis",
          "minOrder": "100 Kilogramm"
        }
      },
      "s-fennel": {
        "name": "Fenchelsamen",
        "desc": "Süß-aromatischer Fenchel mit leuchtend grüner Farbe und frischem Geschmack, traditionell geschätzt in der Kulinarik und Naturheilkunde.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Gewürzmischungen\n• Backwaren\n• Süßwaren\n• Getränke\n• Kräuterprodukte\n• Ayurveda"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Rajasthan & Gujarat, Indien",
          "availableForms": ["Ganze Fenchelsamen", "Fenchelpulver", "Geschroteter Fenchel"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Exportqualität Grüne Fenchelsamen",
          "minOrder": "100 Kilogramm"
        }
      },
      "s-mustard": {
        "name": "Senfkörner",
        "desc": "Würzige Senfsamen mit charakteristischer Schärfe und hohem Ölgehalt aus traditionsreichen Anbaugebieten Indiens.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Gewürzmischungen\n• Eingelegtes\n• Würzmittel\n• Ölgewinnung\n• Marinaden"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Rajasthan & Uttar Pradesh, Indien",
          "availableForms": ["Ganze Senfkörner", "Senfpulver", "Geschroteter Senf"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Exportqualität Ganze Senfkörner",
          "minOrder": "100 Kilogramm"
        }
      },
      "s-bayleaves": {
        "name": "Lorbeerblätter",
        "desc": "Aromatische indische Lorbeerblätter (Tejpatta) mit feinen Kräuternoten für Suppen, Currys, Reisgerichte und Brühen.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Gewürzmischungen\n• Suppen\n• Currys\n• Reisgerichte\n• Würzmittel\n• Kräuterprodukte"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Uttarakhand & Himachal Pradesh, Indien",
          "availableForms": ["Ganze Blätter", "Zerkleinerte Blätter", "Lorbeerblattpulver"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Großverpackung",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "s-garammasala": {
        "name": "Garam Masala",
        "desc": "Meisterhaft komponierte Gewürzmischung aus erlesenen ganzen Gewürzen mit ausgewogenem warmem Aroma und traditioneller Tiefe.",
        "details": {
          "applications": "• Kochen\n• Currys\n• Saucen\n• Marinaden\n• Snacks\n• Fertiggerichte\n• Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Grobe Mischung", "Kundenspezifische Mischungen"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium-Gewürzmischung",
          "minOrder": "100 Kilogramm"
        }
      },
      "s-mixedspice": {
        "name": "Gewürzmischungen (Blends)",
        "desc": "Individuell formulierte Gewürzmischungen aus erlesenen Rohstoffen für Restaurantketten, Lebensmittelmarken und Großabnehmer weltweit.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Fertigmischungen\n• Würzmittel\n• Marinaden\n• Snacks\n• Saucen\n• Gastronomie & Catering"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Grobe Mischung", "Individuelle Rezepturen"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Groß- und Private-Label-Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium-Gewürzmischung",
          "minOrder": "100 Kilogramm"
        }
      },
      "s-kalamasala": {
        "name": "Kala Masala",
        "desc": "Dharaaveda Kala Masala ist eine traditionelle maharashtrische Gewürzmischung aus gerösteten ganzen Gewürzen mit dunkler Färbung, reichem Aroma und milder Schärfe ohne Streckmittel.",
        "details": {
          "applications": "• Maharashtrische Currys und Saucen\n• Gemüsegerichte\n• Misal, Usal & Zunka\n• Street-Food-Spezialitäten\n• Reis & Pulao\n• Linsengerichte\n• Hotel- & Gastronomieküchen\n• Fertiggerichte & Lebensmittelindustrie"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien – Maharashtra",
          "availableForms": ["Feines Pulver", "Mittlere Mahlung", "Individuelle Mahlgrade"],
          "packaging": "Einzel- & Großverpackungen: 20 g • 50 g • 100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 25 kg",
          "purity": "Reine authentische Gewürzmischung • Ohne Füllstoffe",
          "grade": "Premium Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "200 Kilogramm"
        }
      },

      /* ==================== 2. DEHYDRIERTE GEMÜSEPULVER ==================== */
      "vp-beetroot": {
        "name": "Rote-Bete-Pulver",
        "desc": "Gewonnen aus erlesener Roter Bete mit satter natürlicher Farbe und feinem Geschmack für Smoothies, Backwaren, Lebensmittel und Naturfarben.",
        "details": {
          "applications": "• Reformkost\n• Getränke\n• Smoothies\n• Backwaren\n• Lebensmittelverarbeitung\n• Nutrazeutika\n• Natürliche Lebensmittelfarben"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-tomatopowder": {
        "name": "Tomatenpulver",
        "desc": "Hergestellt aus sonnengereiften Tomaten, schonend dehydriert und feinst vermahlen, um Frische, Aroma und Lycopingehalt zu bewahren.",
        "details": {
          "applications": "• Suppen\n• Saucen\n• Ketchup\n• Würzmittel\n• Snacks\n• Instantgerichte\n• Fertigmenüs\n• Backwaren\n• Nutrazeutika"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade"],
          "packaging": "1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Individuelle Verpackungen",
          "purity": "100% reines Tomatenpulver – Frei von künstlichen Zusätzen",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-potato": {
        "name": "Kartoffelpulver",
        "desc": "Glattes, gut lösliches Kartoffelpulver mit natürlichem Geschmack und verlässlicher Bindekraft für Suppen, Pürees, Teigwaren und Snacks.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Suppen\n• Saucen\n• Snacks\n• Backwaren\n• Instant-Mischungen\n• Fertiggerichte"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-garlic": {
        "name": "Knoblauchpulver",
        "desc": "Ausgewählte Knoblauchzehen hygienisch verarbeitet zu feinem Pulver mit intensivem Aroma und schneller Löslichkeit für Würzmittel und Saucen.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Würzmittel\n• Gewürzmischungen\n• Saucen\n• Snacks\n• Fertiggerichte\n• Backwaren"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Grobes Pulver", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-ginger": {
        "name": "Ingwerpulver",
        "desc": "Aromatisches Ingwerpulver aus frischen Rhizomen mit wärmender Schärfe für Tees, Backwaren, Würzmittel und ganzheitliche Wellnessprodukte.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Getränke\n• Backwaren\n• Gewürzmischungen\n• Würzmittel\n• Nutrazeutika\n• Ayurveda"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Grobes Pulver", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-onion": {
        "name": "Zwiebelpulver",
        "desc": "Feines Zwiebelpulver mit vollem, süßlich-würzigem Geschmack aus sorgfältig sortierten Zwiebeln für Saucen, Suppen und Snack-Würzungen.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Würzmittel\n• Gewürzmischungen\n• Suppen\n• Saucen\n• Snacks\n• Fertiggerichte"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Grobes Pulver", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-spinach": {
        "name": "Spinatpulver",
        "desc": "Hergestellt aus frischen Spinatblättern, schonend getrocknet zur Erhaltung von Chlorophyll, Eisen und Ballaststoffen für Nudeln, Teige und Getränke.",
        "details": {
          "applications": "• Nutrazeutika & Nahrungsergänzung\n• Smoothies & Funktionsgetränke\n• Suppen & Saucen\n• Backwaren & Teigwaren\n• Nudeln & Fertiggerichte\n• Würzmittel & Mischungen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-carrot": {
        "name": "Karottenpulver",
        "desc": "Frische Karotten, schonend vermahlen zu feinem Pulver reich an Beta-Carotin für Suppen, Babynahrung, Smoothies und Backmischungen.",
        "details": {
          "applications": "• Nahrungsergänzung & Nutrazeutika\n• Suppen & Saucen\n• Back- & Süßwaren\n• Instant-Mischungen\n• Babynahrungsrezepturen\n• Smoothies & Vitalgetränke\n• Pasta, Nudeln & Snacks"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-cabbage": {
        "name": "Kohlpulver",
        "desc": "Feines Kohlpulver aus frischem Weißkohl für Instant-Suppen, Nudelmischungen, Würzmittel und industrielle Fertigkost.",
        "details": {
          "applications": "• Suppen & Saucen\n• Würz- & Gewürzmischungen\n• Instant-Mischungen\n• Fertiggerichte\n• Backwaren & herzhafte Snacks\n• Nudeln & Convenience-Produkte"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade auf Anfrage"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-moringa": {
        "name": "Moringa-Schotenpulver (Drumstick)",
        "desc": "Gewonnen aus frischen Moringa-Schoten, schonend verarbeitet zur Erhaltung des Nährstoffprofils für funktionelle Lebensmittel und Suppen.",
        "details": {
          "applications": "• Suppen & Saucen\n• Würz- & Gewürzmischungen\n• Instant-Mischungen\n• Fertiggerichte\n• Backwaren & herzhafte Snacks\n• Funktionelle Lebensmittelrezepturen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade auf Anfrage"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-greenchilli": {
        "name": "Grünes Chilipulver",
        "desc": "Frische grüne Chilis zu feinem Pulver getrocknet, mit lebendiger grüner Farbe und frischer Schärfe für Marinaden, Snacks und Saucen.",
        "details": {
          "applications": "• Suppen & Saucen\n• Würz- & Gewürzmischungen\n• Instant-Mischungen\n• Fertiggerichte\n• Herzhafte Snacks\n• Tiefkühl- & Fertiggerichte"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade auf Anfrage"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-corianderleaf": {
        "name": "Korianderblattpulver",
        "desc": "Schonend getrocknete Korianderblätter zu feinem Pulver verarbeitet, mit frischem Kräuterduft und natürlichem Grün für Saucen und Dips.",
        "details": {
          "applications": "• Suppen & Saucen\n• Würz- & Gewürzmischungen\n• Instant-Mischungen\n• Fertiggerichte\n• Snacks & Knabbereien\n• Marinaden & Dressings"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade auf Anfrage"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "vp-mintpowder": {
        "name": "Minzpulver",
        "desc": "Hergestellt aus getrockneten Minzblättern mit belebendem Aroma und frischem Geschmack für Getränke, Tees, Chutneys und Würzmittel.",
        "details": {
          "applications": "• Würzmittel\n• Gewürzmischungen\n• Getränke\n• Kräutertees\n• Chutneys\n• Saucen\n• Snacks\n• Wellnessrezepturen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Mittlere Mahlung", "Individuelle Mahlgrade"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 10 kg • 20 kg • 25 kg • Individuelle Verpackungen",
          "purity": "100% reines Minzpulver – Ohne künstliche Zusätze",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      /* ==================== 3. DEHYDRIERTE FRUCHTPULVER ==================== */
      "fp-banana": {
        "name": "Bananenpulver",
        "desc": "Hergestellt aus sonnengereiften Bananen, schonend getrocknet zur Erhaltung der natürlichen Süße, des Aromas und der Nährstoffe für Backwaren, Babynahrung und Smoothies.",
        "details": {
          "applications": "• Nahrungsergänzung & Nutrazeutika\n• Babynahrung & Säuglingsernährung\n• Smoothies & Funktionsgetränke\n• Back- & Süßwaren\n• Milchprodukte & Speiseeis\n• Instant-Mischungen\n• Frühstückszerealien\n• Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade auf Anfrage"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke • Kundenspezifische Verpackungen",
          "purity": "Premium Exportqualität • Hygienisch verarbeitet",
          "grade": "Premium Lebensmittelqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-mango": {
        "name": "Mangopulver",
        "desc": "Aus erstklassigen indischen Mangos gewonnen, mit tropischem Aroma, leuchtend goldener Farbe und reich an natürlichen Fruchtzuckern.",
        "details": {
          "applications": "• Getränke & Smoothie-Mixe\n• Back- & Süßwaren\n• Milchprodukte & Speiseeis\n• Nahrungsergänzung\n• Instant-Desserts\n• Frühstückszerealien\n• Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Ratnagiri & Südindische Obstgärten",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade auf Anfrage"],
          "packaging": "Aluminium-Vakuumbeutel in Masterkartons",
          "purity": "Sprühgetrocknet aus 100% Fruchtmark",
          "grade": "Lebensmittel- & Getränke-Qualitätsstufe A",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-pineapple": {
        "name": "Ananaspulver",
        "desc": "Sprühgetrocknet aus reifen Ananasfrüchten, reich an Vitamin C und Bromelain, mit spritzig-süßem Tropengeschmack für Getränke und Füllungen.",
        "details": {
          "applications": "• Getränke & Smoothie-Mixe\n• Nahrungsergänzung\n• Back- & Süßwaren\n• Milchprodukte & Speiseeis\n• Instant-Mischungen\n• Fruchtdesserts\n• Frühstückszerealien"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Kerala & Nordost-Indien",
          "availableForms": ["Sprühgetrocknetes feines Pulver", "Gefriergetrocknetes Pulver auf Anfrage", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke mit lebensmittelechtem Innenliner • Aluminium-Vakuumbeutel für Export",
          "purity": "100% reines Fruchtpulver • Ohne künstliche Farbstoffe • Ohne Zuckerzusatz",
          "grade": "Premium Lebensmittel- & Getränkequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-papaya": {
        "name": "Papayapulver",
        "desc": "Aus vollreifen Papayas schonend pulverisiert, reich an natürlichen Enzymen (Papain) und Vitaminen für Wellness-Getränke und Lebensmittel.",
        "details": {
          "applications": "• Lebensmittel- & Getränkerezepturen\n• Smoothies, Shakes & Vitalgetränke\n• Back- & Süßwaren\n• Desserts & Instant-Mixe\n• Saucen & Dressings\n• Nutrazeutika & funktionelle Lebensmittel"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Partikelgrößen", "Groß- & Private-Label-Verpackungen"],
          "packaging": "100 g / 250 g / 500 g / 1 kg Einzelbeutel • 5 kg / 10 kg / 25 kg Großpackungen",
          "purity": "100% reines Papayapulver • Ohne Konservierungsstoffe",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-guava": {
        "name": "Guavenpulver",
        "desc": "Sprühgetrocknet aus frischen Guaven, außergewöhnlich reich an Vitamin C und Ballaststoffen mit exotisch-mildem Aroma.",
        "details": {
          "applications": "• Getränke & Smoothie-Mixe\n• Nahrungsergänzung & Nutrazeutika\n• Back- & Süßwaren\n• Milchprodukte & Speiseeis\n• Instant-Mischungen\n• Fruchtdesserts\n• Zerealien & Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien (Maharashtra & Andhra Pradesh)",
          "availableForms": ["Sprühgetrocknetes feines Pulver", "Gefriergetrocknet auf Anfrage", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke mit Poly-Liner • Aluminiumfolien-Vakuumbeutel",
          "purity": "100% reines Guavenfruchtpulver • Ohne Zuckerzusatz",
          "grade": "Premium Lebensmittel- & Getränkequalität",
          "minOrder": "500 Kilogramm"
        }
      },
      "fp-pomegranate": {
        "name": "Granatapfelpulver",
        "desc": "Gewonnen aus Granatapfelsaft, leuchtend rubinrot und reich an wertvollen Polyphenolen, Antioxidantien und Vitamin C.",
        "details": {
          "applications": "• Getränke & Smoothie-Mixe\n• Nahrungsergänzung\n• Back- & Süßwaren\n• Milchprodukte & Speiseeis\n• Instant-Mischungen\n• Fruchtdesserts\n• Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien (Maharashtra & Gujarat)",
          "availableForms": ["Sprühgetrocknetes feines Pulver", "Gefriergetrocknet auf Anfrage", "Individuelle Mahlgrade"],
          "packaging": "25 kg Mehrlagen-Kraftpapiersäcke mit Poly-Liner • Aluminiumfolien-Vakuumbeutel",
          "purity": "100% reines Granatapfelfruchtpulver • Ohne künstliche Zusätze",
          "grade": "Premium Lebensmittel- & Getränkequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-amla": {
        "name": "Amla-Pulver (Indische Stachelbeere)",
        "desc": "Hochwertiges Pulver aus frischen Amla-Früchten, eine der reichsten natürlichen Vitamin-C-Quellen der Natur, traditionell im Ayurveda geschätzt.",
        "details": {
          "applications": "• Vitalgetränke & Wellness-Drinks\n• Smoothies & Funktionsgetränke\n• Ayurvedische & pflanzliche Rezepturen\n• Nutrazeutika\n• Nahrungsergänzung\n• Kräutertees\n• Kosmetik- & Haarpflegeprodukte"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Amla-Pulver", "Individuelle Mahlgrade", "Großmengen & Private Label"],
          "packaging": "100 g bis 1 kg Beutel • 5 kg bis 25 kg Großpackungen • Kraftpapiersäcke mit lebensmittelechtem Innenliner",
          "purity": "100% Amla-Pulver – frei von Farb- und Konservierungsstoffen",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-strawberry": {
        "name": "Erdbeerpulver",
        "desc": "Schonend dehydriertes Erdbeerpulver mit vollfruchtigem Aroma und schöner roter Naturfarbe für Shakes, Eis, Schokolade und Desserts.",
        "details": {
          "applications": "• Smoothies, Shakes & Drinks\n• Instant-Getränkemischungen\n• Back- & Süßwaren\n• Kuchen, Kekse & Desserts\n• Speiseeis & Joghurt\n• Schokolade & Füllungen\n• Müsli & Zerealien\n• Nutrazeutika"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien (Mahabaleshwar-Obstgärten)",
          "availableForms": ["Feines Erdbeerpulver", "Individuelle Mahlgrade", "Großmengen & Private Label"],
          "packaging": "100 g bis 1 kg Beutel • 5 kg bis 25 kg Großpackungen • Kraftpapiersäcke mit Innenliner",
          "purity": "100% Erdbeerpulver – frei von künstlichen Aromen und Farbstoffen",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-apple": {
        "name": "Apfelpulver",
        "desc": "Hergestellt aus knackigen Äpfeln mit feiner Fruchtnote und natürlicher Pektinstruktur für Backwaren, Frühstückszerealien und Saucen.",
        "details": {
          "applications": "• Smoothies, Shakes & Vitalgetränke\n• Back- & Süßwaren\n• Desserts, Speiseeis & Joghurt\n• Instant-Getränkepulver\n• Zerealien, Granola & Müsli\n• Funktionelle Lebensmittel\n• Fruchtfüllungen & Saucen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien (Himachal Pradesh & Kaschmir)",
          "availableForms": ["Feines Apfelpulver", "Individuelle Partikelgrößen", "Groß- & Private Label"],
          "packaging": "100 g bis 1 kg Beutel • 5 kg bis 25 kg Großpackungen • Kraftpapiersäcke mit Innenliner",
          "purity": "100% reines Apfelfruchtpulver",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-orange": {
        "name": "Orangenpulver",
        "desc": "Feines Fruchtpulver aus sonnigen Orangen mit fruchtig-spritzigem Zitrusgeschmack für Erfrischungsgetränke, Marinaden und Süßwaren.",
        "details": {
          "applications": "• Smoothies, Shakes & Vitaldrinks\n• Back- & Süßwaren\n• Instant-Getränkemischungen\n• Kuchen, Kekse & Desserts\n• Eiscreme, Joghurt & Milchprodukte\n• Saucen & Dressings\n• Gewürz- & Aromamischungen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien (Nagpur-Plantagen)",
          "availableForms": ["Feines Orangenpulver", "Individuelle Mahlgrade", "Großmengen & Private Label"],
          "packaging": "100 g bis 1 kg Beutel • 5 kg bis 25 kg Großpackungen • Kraftpapiersäcke mit Innenliner",
          "purity": "100% Orangenpulver – frei von Farb- und Konservierungsstoffen",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-lemon": {
        "name": "Zitronenpulver",
        "desc": "Gewonnen aus frischen Zitronen mit natürlicher Säure und frischem Zitronenöl für Getränke, Limonaden, Backwaren und Marinaden.",
        "details": {
          "applications": "• Instant-Getränke, Säfte & Mischungen\n• Limonaden & Wellness-Drinks\n• Desserts, Speiseeis & Joghurt\n• Saucen, Dressings & Marinaden\n• Würz- & Gewürzmischungen\n• Snacks & Knabbereien\n• Back- & Süßwaren"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Zitronenpulver", "Individuelle Partikelgrößen", "Groß- & Private Label"],
          "packaging": "100 g bis 1 kg Beutel • 5 kg bis 25 kg Großpackungen • Kraftpapiersäcke mit Innenliner",
          "purity": "100% reines Zitronenpulver – ohne chemische Zusätze",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-dragonfruit": {
        "name": "Drachenfruchtpulver",
        "desc": "Leuchtend purpurrotes Drachenfruchtpulver, reich an Antioxidantien und Ballaststoffen für auffällige Smoothie-Bowls, Desserts und Getränke.",
        "details": {
          "applications": "• Smoothies\n• Getränke\n• Vitaldrinks\n• Backwaren\n• Desserts\n• Speiseeis\n• Süßwaren\n• Natürliche Farbgebung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Gefriergetrocknetes Pulver"],
          "packaging": "1 kg • 5 kg • 10 kg • 25 kg lebensmittelechte Verpackung • Exportverpackungen",
          "purity": "100% reines Drachenfruchtpulver – Ohne künstliche Zusätze",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-jackfruit": {
        "name": "Jackfruchtpulver",
        "desc": "Aus vollreifen Jackfrüchten gewonnen, mit exotischem Fruchtaroma und wertvollen Ballaststoffen für pflanzliche Desserts und Puddings.",
        "details": {
          "applications": "• Back- & Süßwaren\n• Smoothies, Shakes & Drinks\n• Desserts, Eiscreme & Puddings\n• Vital- & Nährstoffmischungen\n• Instant-Zubereitungen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien – sorgfältig aus erlesenen Anbaugebieten bezogen",
          "availableForms": ["Feines Pulver", "Gefriergetrocknetes Pulver"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg • Feuchtigkeitsresistente Exportverpackung",
          "purity": "100% reines Jackfruchtpulver • Ohne künstliche Farb- oder Aromastoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Für B2B- und Industrieanwendungen",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-chikoo": {
        "name": "Chikoo-Pulver (Sapodilla)",
        "desc": "Natürlich süßes Fruchtpulver aus reifem Chikoo mit unverwechselbarem Karamell-Fruchtgeschmack für Milchshakes, Eis und Süßspeisen.",
        "details": {
          "applications": "• Smoothies\n• Milchshakes\n• Getränke\n• Desserts\n• Speiseeis\n• Backwaren\n• Süßwaren\n• Nährstoffmischungen\n• Natürliche Aromatisierung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Gefriergetrocknetes Pulver"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 25 kg • Großverpackungen",
          "purity": "100% reines Chikoo-Pulver • frei von künstlichen Aromen",
          "grade": "Lebensmittelqualität • Premium-Qualität • Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-coconut": {
        "name": "Kokosnusspulver",
        "desc": "Hergestellt aus reifem Kokosnussfleisch, mit cremigem Geschmack und feinem Kokosduft für Bäckereien, Currys, Desserts und Süßigkeiten.",
        "details": {
          "applications": "• Backwaren\n• Süßwaren\n• Pralinen & Schokolade\n• Desserts\n• Snacks\n• Currys & Saucen\n• Kokosgetränke\n• Instant-Mischungen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade nach Käuferwunsch"],
          "packaging": "25 kg lebensmittelechte PP-Säcke mit Innenliner • Private Label & Großverpackungen",
          "purity": "100% Kokosnuss • Ohne Konservierungsstoffe • Hygienisch verarbeitet",
          "grade": "Lebensmittelqualität • Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-fig": {
        "name": "Feigenpulver",
        "desc": "Schonend vermahlen aus getrockneten Feigen mit reichem Ballaststoffgehalt und milder Karamellsüße für Riegel, Backwaren und Shakes.",
        "details": {
          "applications": "• Smoothies\n• Milchshakes\n• Backwaren\n• Süßwaren\n• Desserts\n• Vitalgetränke\n• Nährstoffmischungen\n• Babynahrungsrezepturen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Gefriergetrocknetes Pulver"],
          "packaging": "25 kg PP/HDPE-Säcke mit Innenliner • Kundenspezifische Verpackungen",
          "purity": "100% reines Feigenpulver • Ohne Zuckerzusatz • Ohne Konservierungsstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Für Industrie & Handel",
          "minOrder": "100 Kilogramm"
        }
      },
      "fp-watermelon": {
        "name": "Wassermelonenpulver",
        "desc": "100% natürliches Wassermelonenpulver aus reifen Früchten, erfrischend fruchtig und feuchtigkeitsspendend für Getränke und Kosmetik.",
        "details": {
          "applications": "• Smoothies\n• Getränke\n• Instant-Getränkemischungen\n• Desserts\n• Backwaren\n• Nutrazeutika\n• Kosmetik- & Hautpflegerezepturen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Gefriergetrocknetes Pulver"],
          "packaging": "500 g bis 25 kg lebensmittelechte Verpackungen • Individuelle Optionen",
          "purity": "100% Wassermelonenpulver, frei von Farb- und Konservierungsstoffen (Reinheit ≥99%)",
          "grade": "Lebensmittelqualität • Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },

      /* ==================== 4. MORINGA-PRODUKTE ==================== */
      "m-leaf-powder": {
        "name": "Moringa-Blattpulver",
        "desc": "Fein verarbeitetes Blattpulver aus sorgfältig geernteten Moringa-Blättern. Reich an Proteinen, Eisen und Vitaminen für Nahrungsergänzung und Smoothies.",
        "details": {
          "applications": "• Smoothies & Vitaldrinks\n• Nährstoffgetränke\n• Wellness- & Ergänzungsprodukte\n• Funktionelle Lebensmittel\n• Suppen & Saucen\n• Pflanzliche Rezepturen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Individuelle Mahlgrade", "Großmengen"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg & 25 kg",
          "purity": "100% reines Moringa-Blattpulver",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "200 Kilogramm"
        }
      },
      "m-leaf-flakes": {
        "name": "Moringa-Blattflocken",
        "desc": "Schonend getrocknete Moringa-Blätter in Flockenform, die ihre satte grüne Farbe und das frische Aroma behalten.",
        "details": {
          "applications": "• Kräutertees\n• Suppen\n• Würzmittel\n• Lebensmittelzubereitungen\n• Nährstoffmischungen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Getrocknete Flocken", "Individuelle Schnittgrößen"],
          "packaging": "100 g bis 25 kg",
          "purity": "100% reines Moringa",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "200 Kilogramm"
        }
      },
      "m-tea": {
        "name": "Moringa-Tee",
        "desc": "Ausgesuchte getrocknete Moringa-Blätter, ideal geschnitten für die Zubereitung von bekömmlichem, vitalisierendem Kräutertee.",
        "details": {
          "applications": "• Kräuterteemischungen\n• Wellness-Getränke\n• Teebeutel\n• Loser Tee\n• Funktionelle Getränke"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Lose Blätter", "Feinschnitt", "Teebeutel-Qualität"],
          "packaging": "Einzelhandelsbeutel, Teebeutel & Großpackungen",
          "purity": "100% reines Moringa",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "200 Kilogramm"
        }
      },
      "m-seed-powder": {
        "name": "Moringa-Samenpulver",
        "desc": "Fein vermahlenes Pulver aus gereinigten Moringa-Samen für ausgewählte Nutrazeutika-, Kosmetik- und Industrieanwendungen.",
        "details": {
          "applications": "• Nutrazeutische Rezepturen\n• Funktionelle Lebensmittel\n• Forschung & Spezialzutaten\n• Pflanzliche Formulierungen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Feines Pulver", "Kundenspezifische Vorgaben"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% reines Moringa",
          "grade": "Lebensmittel- / Industriequalität je nach Einsatzzweck",
          "minOrder": "200 Kilogramm"
        }
      },
      "m-seeds": {
        "name": "Moringa-Samen",
        "desc": "Ausgesuchte, gereinigte Moringa-Samen aus Indien für landwirtschaftliche Aussaat, Ölgewinnung und Weiterverarbeitung.",
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Ganze Samen", "Gereinigte & sortierte Samen"],
          "packaging": "1 kg, 5 kg, 10 kg, 25 kg & Großverpackungen",
          "purity": "100% reines Moringa",
          "grade": "Exportqualität",
          "minOrder": "200 Kilogramm"
        }
      },
      "m-seed-oil": {
        "name": "Moringa-Samenöl (Behenöl)",
        "desc": "Kaltgepresstes, wertvolles Öl aus Moringa-Samen, besonders geschätzt in Kosmetik, Hautpflege und Anti-Aging-Rezepturen.",
        "details": {
          "applications": "• Kosmetik\n• Hautpflegeformulierungen\n• Haarpflegeprodukte\n• Körperpflege\n• Naturölmischungen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Gefiltertes Öl", "Raffinierte Stufen nach Vorgabe"],
          "packaging": "100 ml, 250 ml, 500 ml, 1 L, 5 L & Fässer",
          "purity": "100% reines Moringa-Öl",
          "grade": "Kosmetik- / Industriequalität",
          "minOrder": "200 Kilogramm"
        }
      },
      "m-leaf-extract": {
        "name": "Moringa-Blattextrakt",
        "desc": "Hochkonzentrierter Extrakt aus Moringa-Blättern mit standardisiertem Bioflavonoid-Gehalt für pharmazeutische und Nahrungsergänzungsprodukte.",
        "details": {
          "applications": "• Nutrazeutika\n• Nahrungsergänzungsmittel\n• Funktionelle Lebensmittel\n• Kräuterrezepturen\n• Getränke"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Pulverextrakt", "Standardisierte Extrakte"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% reines Moringa",
          "grade": "Lebensmittel- / Nutrazeutika-Qualität",
          "minOrder": "200 Kilogramm"
        }
      },
      "m-capsules": {
        "name": "Moringa-Kapseln / Tabletten",
        "desc": "Verzehrfertige Nahrungsergänzungsmittel auf Moringa-Basis nach strengen regulatorischen Vorgaben für Handelsmarken und Distributoren.",
        "details": {
          "applications": "• Nahrungsergänzungsmittel\n• Wellness-Produkte\n• Private-Label-Marken"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Kapseln", "Tabletten"],
          "packaging": "Dosen, Gläser, Blister, Umkartons",
          "purity": "100% reines Moringa",
          "grade": "Nahrungsergänzungsmittel-Qualität",
          "minOrder": "100 Kilogramm"
        }
      },

      /* ==================== 5. SAATEN & KERNE ==================== */
      "sd-flax": {
        "name": "Leinsamen",
        "desc": "Leinsamen (Linum usitatissimum), reich an Omega-3-Fettsäuren (ALA), Ballaststoffen, Proteinen und Mineralien. Ideal für Bäckereien, Müsli und Kaltpressöle.",
        "details": {
          "applications": "• Bäckerei & Konditorei\n• Frühstückszerealien & Granola\n• Reformkost & Nahrungsergänzung\n• Smoothies & Funktionsgetränke\n• Kaltgepresste Ölgewinnung\n• Tier- & Geflügelfutter\n• Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Ganze Leinsamen", "Braune Leinsamen", "Goldene Leinsamen", "Leinsamenmehl", "Kaltgepresstes Leinöl"],
          "packaging": "25 kg PP-Säcke • 50 kg PP-Säcke • HDPE-Säcke • Papiersäcke • Big Bags (500–1000 kg) • Exportverpackungen",
          "purity": "• 99% – 99,99% • Feuchtigkeit: Max. 8%",
          "grade": "Maschinengereinigt • Sortex-gereinigt • Exportqualität",
          "minOrder": "500 Kilogramm"
        }
      },
      "sd-pumpkin": {
        "name": "Kürbiskerne",
        "desc": "Nährstoffreiche Speisekürbiskerne (Pepitas) mit reichhaltigem Gehalt an Zink, Magnesium, gesunden Fetten und pflanzlichem Eiweiß.",
        "details": {
          "applications": "• Gesunde Snacks\n• Bäckerei & Konditorei\n• Frühstückszerealien & Müsli\n• Riegel & Studentenfutter\n• Nahrungsergänzung\n• Salattoppings\n• Ölgewinnung\n• Lebensmittelverarbeitung",
          "keyFeatures": "• Reich an Protein & ungesättigten Fettsäuren\n• Hervorragende Zink- & Magnesiumquelle\n• Hohe Reinheit und einheitliche Größe\n• Hygienisch aufbereitet\n• Internationale Exportstandards\n• Großmengen mit flexibler Verpackung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Ganze Kürbiskerne", "Geschälte Kerne", "Rohe Kürbiskerne", "Geröstete Kürbiskerne"],
          "packaging": "10 kg lebensmittelechte Beutel • 25 kg PP-Säcke • Big Bags (500–1000 kg) • Private Label",
          "purity": "• 99% – 99,99% • Feuchtigkeit: Max. 8%",
          "grade": "Maschinengereinigt • Sortex-gereinigt • Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "sd-sesame": {
        "name": "Sesamsamen",
        "desc": "Ausgesuchte Sesamsamen mit hohem Ölgehalt, reich an Calcium, Eisen und Antioxidantien für Tahini, Bäckereien, Halva und Ölgewinnung.",
        "details": {
          "applications": "• Bäckerei & Süßwaren\n• Tahini & Sesampaste\n• Speiseölgewinnung\n• Snacks & Energieriegel\n• Frühstückszerealien & Granola\n• Würzmittel & Toppings\n• Reformkost & Nutrazeutika"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Natürlicher weißer Sesam", "Geschälter weißer Sesam", "Schwarzer Sesam", "Brauner Sesam", "Gerösteter Sesam", "Sesamöl"],
          "packaging": "10 kg Beutel • 25 kg PP-Säcke • 50 kg PP-Säcke • Kraftpapiersäcke • Big Bags (500–1000 kg)",
          "purity": "• 99% – 99,99% • Feuchtigkeit: Max. 8% • Besatz: Max. 1%",
          "grade": "Maschinengereinigt • Sortex-gereinigt • Exportqualität",
          "minOrder": "500 Kilogramm"
        }
      },
      "sd-sunflower": {
        "name": "Sonnenblumenkerne",
        "desc": "Erstklassige Speisesonnenblumenkerne mit mild-nussigem Geschmack, reich an Vitamin E, ungesättigten Fetten und Proteinen für Bäckereien und Snacks.",
        "details": {
          "applications": "• Gesunde Snacks\n• Bäckerei & Konditorei\n• Frühstückszerealien & Müsli\n• Studentenfutter & Riegel\n• Salate & Toppings\n• Speiseölgewinnung\n• Tier- & Vogelfutter",
          "keyFeatures": "• Reich an Vitamin E & gesunden Fetten\n• Hoher Protein- und Ballaststoffgehalt\n• Einheitliche Korngröße und Qualität\n• Hygienisch verarbeitet\n• Exportqualität\n• Großmengen lieferbar"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Ganze Sonnenblumenkerne mit Schale", "Geschälte Sonnenblumenkerne", "Roh", "Geröstet", "Gesalzen", "Sonnenblumenöl"],
          "packaging": "10 kg Beutel • 25 kg PP-Säcke • 50 kg Säcke • Kraftpapiersäcke • Big Bags",
          "purity": "• 99% – 99,99% • Feuchtigkeit: Max. 8% • Besatz: Max. 1%",
          "grade": "Maschinengereinigt • Sortex-gereinigt • Exportqualität",
          "minOrder": "500 Kilogramm"
        }
      },
      "sd-chia": {
        "name": "Chiasamen",
        "desc": "Chiasamen (Salvia hispanica) sind wertvolle Nährstoffbomben, reich an pflanzlichen Omega-3-Fettsäuren, löslichen Ballaststoffen und Proteinen für Puddings, Drinks und Müsli.",
        "details": {
          "applications": "• Reformkost & Superfoods\n• Smoothies & Funktionsgetränke\n• Bäckerei & Konditorei\n• Frühstückszerealien & Granola\n• Energieriegel & Snacks\n• Puddings & Desserts\n• Nahrungsergänzung",
          "keyFeatures": "• Reich an Omega-3-Fettsäuren\n• Exzellente Ballaststoff- & Proteinquelle\n• Hoher Calcium- & Magnesiumgehalt\n• Von Natur aus glutenfrei\n• Hygienisch verarbeitet\n• Exportkonform"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Schwarze Chiasamen", "Weiße Chiasamen", "Bio-Chiasamen", "Chiasamenpulver", "Chiaöl"],
          "packaging": "10 kg Beutel • 25 kg PP-Säcke • HDPE-Säcke • Kraftpapiersäcke • Big Bags",
          "purity": "• 99% – 99,99% • Feuchtigkeit: Max. 8% • Besatz: Max. 1%",
          "grade": "Maschinengereinigt • Sortex-gereinigt • Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "sd-watermelon": {
        "name": "Wassermelonenkerne",
        "desc": "Traditionell geschätzte Speisemelonenkerne (Magaz), geschält oder ungeschält, reich an Magnesium und Eiweiß für indische Süßspeisen und Snacks.",
        "details": {
          "applications": "• Gesunde Knabberkerne\n• Bäckerei & Konditorei\n• Studentenfutter & Riegel\n• Frühstückszerealien\n• Salattoppings\n• Traditionelle Desserts & Süßwaren\n• Nahrungsergänzung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Ganze Kerne mit Schale", "Geschälte Melonenkerne (Magaz)", "Roh", "Geröstet", "Gesalzen", "Melonenkernöl"],
          "packaging": "10 kg Beutel • 25 kg PP-Säcke • 50 kg Säcke • Kraftpapiersäcke • Big Bags",
          "purity": "• 99% – 99,99% • Feuchtigkeit: Max. 8% • Besatz: Max. 1%",
          "grade": "Maschinengereinigt • Sortex-gereinigt • Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "sd-basil": {
        "name": "Basilikumsamen (Sabja)",
        "desc": "Basilikumsamen (Sabja Seeds) mit starker Quellfähigkeit und kühlenden Eigenschaften, reich an Ballaststoffen und Eisen für Falooda, Drinks und Puddings.",
        "details": {
          "applications": "• Erfrischungs- & Funktionsgetränke\n• Falooda & traditionelle Süßspeisen\n• Smoothies & Detox-Drinks\n• Toppings für Eis & Joghurt\n• Bäckerei & Konditorei\n• Nahrungsergänzungsmittel\n• Gewichtsmanagementprodukte"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Ganze Basilikumsamen (Sabja)", "Schwarze süße Basilikumsamen", "Maschinengereinigt", "Sortex-gereinigt", "Bio-Qualität", "Basilikumsamenpulver"],
          "packaging": "10 kg Beutel • 25 kg PP-Säcke • 50 kg Säcke • Kraftpapiersäcke • Big Bags",
          "purity": "• 99% – 99,99% • Feuchtigkeit: Max. 8% • Besatz: Max. 1%",
          "grade": "Maschinengereinigt • Sortex-gereinigt • Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      /* ==================== 6. DEHYDRIERTES GEMÜSE ==================== */
      "dv-onion": {
        "name": "Dehydrierte Zwiebeln",
        "desc": "Aus frischen, sorgfältig selektierten Zwiebeln gewonnen. Das Dehydrieren bewahrt das natürliche Aroma und ermöglicht eine lange Haltbarkeit ohne Kühlung.",
        "details": {
          "applications": "• Breiter Einsatz in Fertiggerichten, Tütensuppen, Saucen, Gewürzmischungen, Snacks, Großküchen und industrieller Lebensmittelherstellung."
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien – aus renommierten Zwiebelanbaugebieten",
          "availableForms": ["Zwiebelflocken", "Zwiebeln gehackt", "Zwiebeln fein gehackt (Minced)", "Zwiebelgranulat", "Zwiebelpulver"],
          "packaging": "5 kg, 10 kg, 20 kg und 25 kg lebensmittelechte Säcke oder Kartons mit feuchtigkeitshemmendem Innenliner",
          "purity": "100% reine Zwiebel • Bewahrt natürliches Aroma & Geschmack",
          "grade": "Lebensmittelechte Exportqualität • Kundenspezifische Schnittgrößen",
          "minOrder": "100 Kilogramm"
        }
      },
      "dv-garlic": {
        "name": "Dehydrierter Knoblauch",
        "desc": "Hergestellt aus gereinigten, geschnittenen und schonend getrockneten Knoblauchzehen. Bewahrt die markante Würze und Frische bei langer Lagerfähigkeit.",
        "details": {
          "applications": "• Lebensmittelverarbeitung\n• Würz- & Gewürzmischungen\n• Fertiggerichte & Halbfertigprodukte\n• Suppen & Saucen\n• Snacks & Knabbereien\n• Instant-Nudeln & Pasta\n• Fleisch- & Geflügelzubereitungen\n• Marinaden & Eingelegtes\n• Gastronomie & Catering"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien (Gujarat, Madhya Pradesh & Rajasthan)",
          "availableForms": ["Knoblauchflocken", "Knoblauch gehackt (Minced)", "Knoblauchgranulat", "Knoblauchpulver", "Knoblauch geschrotet (Kibbled)"],
          "packaging": "10 kg Polybeutel • 20 kg Wellpappkartons • 25 kg HDPE-/Papiersäcke mit Innenliner • Private Label",
          "purity": "100% reiner Knoblauch • Hygienisch verarbeitet",
          "grade": "Premium Exportqualität • Güteklasse A • Standardspezifikationen",
          "minOrder": "100 Kilogramm"
        }
      },
      "dv-ginger": {
        "name": "Dehydrierter Ingwer",
        "desc": "Schonend getrockneter Ingwer mit wärmender Schärfe und vollem Aroma für Gewürzmischungen, Bäckereien, Tees und Fertigmenüs.",
        "details": {
          "applications": "• Gewürzmischungen & Masalas\n• Ingwertee & Heißgetränke\n• Suppen, Saucen & Currys\n• Back- & Süßwaren\n• Fertiggerichte & Instant-Menüs\n• Knabbersnacks & Würzmittel\n• Kräuter- & Wellness-Rezepturen\n• Industrielle Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien – sorgfältig bezogen und hygienisch aufbereitet",
          "availableForms": ["Ingwerpulver", "Ingwerflocken", "Ingwergranulat", "Ingwerscheiben", "Ingwer gehackt"],
          "packaging": "1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Private-Label-Verpackungen",
          "purity": "Einheitliche Farbe & intensiver Geschmack • Feuchtigkeitsarm",
          "grade": "Premium Exportqualität • Lebensmittelqualität • Labordokumentation auf Anfrage",
          "minOrder": "100 Kilogramm"
        }
      },
      "dv-tomato": {
        "name": "Dehydrierte Tomaten",
        "desc": "Sonnengereifte Tomaten, gewaschen, geschnitten und schonend getrocknet zur Erhaltung der intensiven Farbe, des Umami-Aromas und des Nährwerts.",
        "details": {
          "applications": "• Suppen, Saucen, Pizzabeläge, Nudelgerichte, Würzmittel, Fertiggerichte, Snacks und industrielle Lebensmittelzubereitungen.",
          "shelfLifeStorage": "• Haltbarkeit: Typischerweise 12–18 Monate bei kühler, trockener Lagerung in versiegelter Verpackung.\n• Lagerung: Kühl, trocken und vor direkter Sonneneinstrahlung geschützt lagern."
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Tomatenflocken", "Tomatenscheiben", "Tomatengranulat", "Tomatenpulver", "Tomatenstücke (Chunks)"],
          "packaging": "10 kg / 20 kg / 25 kg Großbeutel oder Kartons mit Innenliner • Individuelle Verpackungen",
          "purity": "100% reine Tomate • Erhält natürliche Farbe & vollen Geschmack",
          "grade": "Lebensmittelqualität / Exportqualität",
          "minOrder": "100 Kilogramm"
        }
      },
      "dv-carrot": {
        "name": "Dehydrierte Karotten",
        "desc": "Schonend getrocknete Karotten mit leuchtender Naturfarbe, milder Süße und reichem Beta-Carotin-Gehalt für Suppen, Instant-Nudeln und Babynahrung.",
        "details": {
          "applications": "• Suppen, Saucen & Eintöpfe\n• Fertiggerichte & Instant-Mahlzeiten\n• Würz- & Gemüsemischungen\n• Nudeln & Pasta\n• Herzhafte Snacks\n• Backwaren\n• Babynahrung & Nährstoffmischungen\n• Gastronomie & Großverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Karottenflocken", "Karottengranulat", "Karottenpulver", "Karottenscheiben", "Karottenwürfel (Dices)"],
          "packaging": "100 g bis 25 kg Großverpackungen • Kundenspezifische Exportverpackung",
          "purity": "Schonend dehydriert • Bewahrt Naturfarbe & Geschmack",
          "grade": "Premium Lebensmittelqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "dv-beetroot": {
        "name": "Dehydrierte Rote Bete",
        "desc": "Gereinigte und schonend getrocknete Rote-Bete-Stücke und -Flocken, ideal als nährstoffreiche Gemüsezutat oder natürliche rote Lebensmittelfarbe.",
        "details": {
          "applications": "• Lebensmittel- & Getränkeherstellung\n• Suppen, Saucen & Pürees\n• Back- & Süßwaren\n• Smoothies & Vitaldrinks\n• Würz- & Farbmischungen\n• Natürliche Lebensmittelfärbung\n• Instant-Zubereitungen\n• Snacks & funktionelle Lebensmittel"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien – unter kontrollierten Hygienebedingungen verarbeitet",
          "availableForms": ["Rote-Bete-Flocken", "Rote-Bete-Pulver", "Granulat", "Scheiben", "Würfel"],
          "packaging": "100 g bis 25 kg • Großexportverpackung: Lebensmittelechter Innenliner mit PP/HDPE-Außensack",
          "purity": "Kontrollierte hygienische Verarbeitung • Bewahrt Farbe & Aroma",
          "grade": "Lebensmittelqualität • Exportqualität • Premium-Stufen auf Anfrage",
          "minOrder": "100 Kilogramm"
        }
      },
      "dv-spinach": {
        "name": "Dehydrierter Spinat",
        "desc": "Frischer Blattspinat, sorgfältig gewaschen und schonend getrocknet zur Bewahrung der kräftigen Grünfärbung, des Geschmacks und wertvoller Nährstoffe.",
        "details": {
          "applications": "• Spinatflocken\n• Spinatgranulat\n• Spinatpulver\n• Spinat grob gehackt\n• Spinat geschrotet",
          "storage": "• Kühl und trocken, vor Feuchtigkeit und direkter Sonneneinstrahlung geschützt lagern."
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Spinatflocken", "Spinatgranulat", "Spinatpulver", "Gehackter Spinat", "Geschroteter Spinat"],
          "packaging": "100 g bis 25 kg • Großverpackungen nach Käuferanforderung",
          "purity": "Charakteristische Grünfärbung & natürliches Aroma bewahrt",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "dv-cabbage": {
        "name": "Dehydrierter Kohl",
        "desc": "Sauber geschnittener und getrockneter Weißkohl für Instant-Suppen, Nudelgerichte, Gemüsemischungen und Gastronomiebetriebe.",
        "details": {
          "applications": "• Instant-Suppen & Tütensuppen\n• Nudeln, Pasta & Fertigmahlzeiten\n• Chutneys & Eingelegtes\n• Würz- & Gemüsemischungen\n• Snackwürzungen\n• Saucen & Curryzubereitungen\n• Bäckereien & herzhafte Füllungen\n• Großverpflegung & Lebensmittelindustrie"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Flocken", "Granulat", "Pulver", "Streifen/Scheiben", "Würfel"],
          "packaging": "5 kg, 10 kg, 20 kg, 25 kg, 50 kg • Individuelle Verpackungen",
          "purity": "Gereinigt, geschnitten & getrocknet • Naturgeschmack erhalten",
          "grade": "Lebensmittelqualität • Exportqualität • Großhandelsqualität",
          "minOrder": "100 Kilogramm"
        }
      },

      /* ==================== 7. DEHYDRIERTE FRÜCHTE ==================== */
      "df-banana": {
        "name": "Bananenscheiben",
        "desc": "Getrocknete Bananenscheiben aus vollreifen Bananen, knusprig oder zart, reich an natürlicher Süße für Müslis, Riegel und Snacks.",
        "details": {
          "applications": "• Frühstückszerealien\n• Granola & Müsli\n• Studentenfutter & Riegel\n• Backwaren\n• Süßwaren\n• Knabbersnacks\n• Smoothies\n• Desserts\n• Babynahrung\n• Lebensmittelindustrie"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Scheiben", "Chips", "Würfel", "Stücke", "Flocken", "Pulver"],
          "packaging": "100 g bis 25 kg • Individuelle Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-mango": {
        "name": "Mangostreifen",
        "desc": "Sonnengereifte Mangos in aromatische Streifen geschnitten und schonend getrocknet, mit vollem tropischem Geschmack und feinem Biss.",
        "details": {
          "applications": "• Snacks\n• Studentenfutter\n• Zerealien\n• Backwaren\n• Süßwaren\n• Desserts\n• Smoothies\n• Fruchtzubereitungen\n• Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Flocken", "Stücke", "Pulver", "Streifen/Scheiben", "Würfel", "Chunks"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-pineapple": {
        "name": "Ananasscheiben",
        "desc": "Süß-säuerliche getrocknete Ananasstücke aus reifen Tropenfrüchten, aromatisch und saftig für Backwaren, Müslis und Knabbereien.",
        "details": {
          "applications": "• Backwaren\n• Süßwaren\n• Zerealien & Müsli\n• Granola & Studentenfutter\n• Desserts & Snacks\n• Getränke & Fruchtmischungen\n• Joghurtprodukte\n• Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Flocken", "Chunks", "Pulver", "Scheiben", "Würfel", "Stücke"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-apple": {
        "name": "Apfelscheiben",
        "desc": "Getrocknete Apfelringe und -stücke aus knackigen Früchten, mit charakteristischem Fruchtaroma für Teemischungen, Müslis und Snacks.",
        "details": {
          "applications": "• Zerealien & Granola\n• Backwaren\n• Süßwaren\n• Snackmischungen\n• Teemischungen\n• Desserts\n• Fruchtmischungen & Saucen\n• Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Flocken", "Chunks", "Pulver", "Scheiben", "Würfel", "Stücke"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-papaya": {
        "name": "Papayascheiben",
        "desc": "Ausgewählte Papayastücke schonend getrocknet, reich an Ballaststoffen und natürlicher Fruchtsüße für Riegel, Backwaren und Snacks.",
        "details": {
          "applications": "• Backwaren\n• Süßwaren\n• Fruchtmischungen\n• Zerealien & Granola\n• Studentenfutter\n• Desserts & Snacks\n• Getränke & Lebensmittelherstellung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Flocken", "Chunks", "Pulver", "Scheiben", "Würfel", "Stücke"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-strawberry": {
        "name": "Erdbeerscheiben",
        "desc": "Gefrier- oder luftgetrocknete Erdbeerscheiben mit intensiver roter Farbe und fruchtigem Geschmack für Schokoladen, Cerealien und Tees.",
        "details": {
          "applications": "• Zerealien & Granola\n• Backwaren\n• Pralinen & Schokolade\n• Desserts & Eiscreme\n• Joghurt & Smoothies\n• Knabbermischungen\n• Getränkeanwendungen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Flocken", "Hälften", "Pulver", "Scheiben", "Würfel", "Stücke", "Geschrotet"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-guava": {
        "name": "Guavenscheiben",
        "desc": "Tropische getrocknete Guavenstücke mit angenehmer Fruchtnote und natürlicher Nährstoffdichte für Müsli, Riegel und Gebäck.",
        "details": {
          "applications": "• Snacks & Knabbereien\n• Fruchtmischungen\n• Zerealien & Granola\n• Back- & Süßwaren\n• Getränke & Desserts\n• Smoothies\n• Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Flocken", "Chunks", "Pulver", "Scheiben", "Würfel", "Stücke"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-Orange": {
        "name": "Orangenscheiben",
        "desc": "Getrocknete Orangenscheiben und -räder mit intensivem Zitrusduft für Heiß- und Kaltgetränke, Dekoration, Bäckereien und Glühweingewürze.",
        "details": {
          "applications": "• Teemischungen\n• Getränke & Cocktails\n• Backwaren\n• Süßwaren\n• Desserts & Zerealien\n• Snackmischungen\n• Garnitur & Deko\n• Saucen & Würzmittel"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Flocken", "Räder (Wheels)", "Pulver", "Scheiben", "Schale (Zest)", "Stücke"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-Lemon": {
        "name": "Zitronenscheiben",
        "desc": "Getrocknete Zitronenräder und -schalen mit frischer Zitrussäure und natürlichem Aroma für Tees, Cocktails, Marinaden und Feingebäck.",
        "details": {
          "applications": "• Tee- & Aufgussmischungen\n• Getränke\n• Backwaren & Desserts\n• Süßwaren\n• Würzmittel & Saucen\n• Marinaden\n• Dekoration & Garnitur\n• Lebensmittelherstellung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Scheiben", "Räder", "Stücke", "Zesten", "Schale", "Flocken", "Pulver"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-Watermelon": {
        "name": "Wassermelonenscheiben",
        "desc": "Schonend getrocknete Melonenstücke mit süß-fruchtigem Geschmack für sommerliche Snackmischungen, Müsli und Gebäck.",
        "details": {
          "applications": "• Fruchtsnacks\n• Studentenfutter\n• Zerealien & Müsli\n• Granola\n• Süßwaren & Backwaren\n• Desserts\n• Getränke\n• Fruchtmischungen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Scheiben", "Würfel", "Stücke", "Flocken", "Pulver"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-Jackfruit": {
        "name": "Jackfruchtscheiben",
        "desc": "Tropische getrocknete Jackfruchtstücke mit unverwechselbarem Geschmack und angenehmer Textur für exotische Snacks und Mischungen.",
        "details": {
          "applications": "• Snacks\n• Studentenfutter\n• Zerealien & Granola\n• Back- & Süßwaren\n• Desserts\n• Fruchtmischungen\n• Getränke\n• Lebensmittelverarbeitung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Scheiben", "Chunks", "Stücke", "Würfel", "Flocken", "Pulver"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-Amla": {
        "name": "Amla-Stücke",
        "desc": "Getrocknete Stücke der indischen Stachelbeere, reich an natürlichem Vitamin C und Gerbstoffen, traditionell vielseitig verwendet.",
        "details": {
          "applications": "• Pflanzliche Erzeugnisse\n• Funktionelle Lebensmittel\n• Knabberspezialitäten\n• Süßwaren\n• Getränke & Teemischungen\n• Diätetische Zubereitungen\n• Fruchtmischungen"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Scheiben", "Stücke", "Würfel", "Flocken", "Zerkleinert", "Pulver"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-Coconut": {
        "name": "Dehydrierte Kokosnuss",
        "desc": "Raspel, Flocken und Chips aus frischen reifen Kokosnüssen, aromatisch nussig für Bäckereien, Schokolade, Currys und Desserts.",
        "details": {
          "applications": "• Bäckerei & Konditorei\n• Schokolade & Pralinen\n• Zerealien & Müsli\n• Desserts & Eis\n• Currys & Saucen\n• Knabberartikel\n• Lebensmittelindustrie"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Kokosraspel", "Flocken", "Chips", "Streifen", "Scheiben", "Würfel", "Pulver"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-Kiwi": {
        "name": "Kiwischeiben",
        "desc": "Säuerlich-frische Kiwischeiben mit leuchtend grüner Fruchtfarbe für Müsli, Desserts, Schokolade und edle Fruchtmischungen.",
        "details": {
          "applications": "• Zerealien & Granola\n• Studentenfutter\n• Backwaren\n• Süßwaren & Schokolade\n• Desserts & Eiscreme\n• Joghurt & Smoothies\n• Snacks"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Scheiben", "Würfel", "Stücke", "Chunks", "Flocken", "Pulver"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },
      "df-Pomegranate": {
        "name": "Granatapfelkerne (Arils)",
        "desc": "Schonend getrocknete Granatapfelkerne mit rubinroter Farbe und süß-herber Fruchtnote für Schokolade, Müsli, Salate und Tees.",
        "details": {
          "applications": "• Zerealien & Granola\n• Studentenfutter & Riegel\n• Backwaren & Konditorei\n• Desserts & Eis\n• Getränke & Tees\n• Snackprodukte\n• Lebensmittelherstellung"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Arils (Kerne)", "Samen", "Stücke", "Flocken", "Geschrotet", "Pulver"],
          "packaging": "100 g bis 25 kg • Großverpackungen",
          "purity": "Ohne Zuckerzusatz, ohne Sulfite, ohne Farbstoffe",
          "grade": "Lebensmittelqualität • Exportqualität • Industriequalität",
          "minOrder": "100 Kilogramm"
        }
      },

      /* ==================== 8. PANCHGAVYA- & GOMAY-PRODUKTE ==================== */
      "pg-ganesh": {
        "name": "Gomay Ganesh Idol",
        "desc": "Traditionell handgefertigte Ganesh-Statue aus reinem Kuhdung (Gomay) und natürlichen pflanzlichen Bindemitteln. Ökologisch abbaubar und festlich verehrt.",
        "details": {
          "applications": "• Ganesh Chaturthi\n• Haus-Puja & Andacht\n• Büro- & Arbeitsplatz-Dekoration\n• Festliche Anlässe\n• Spirituelle Geschenke\n• Umweltfreundliche Feierlichkeiten",
          "benefits": "• Unterstützt umweltbewusste Feste\n• Aus natürlichen Rohstoffen gefertigt\n• Traditionelle Handwerkskunst\n• Vollständig biologisch abbaubar\n• Harmonische Alternative zu Gipsfiguren"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["2 Zoll", "3 Zoll", "7 Zoll", "Individuelle Maße und Designs"],
          "packaging": "Schutzverpackung • Geschenkboxen • Großgebinde • Exportverpackung",
          "purity": "Natürlich • Umweltfreundlich • Handgefertigt",
          "grade": "Traditionelle Handwerkskunst",
          "minOrder": "100 Einheiten"
        }
      },
      "pg-shreeyantra": {
        "name": "Gomay Shree Yantra",
        "desc": "Heiliges Shree Yantra Relief, kunstvoll gefertigt aus Gomay und pflanzlichen Naturmaterialien nach alten indischen Tempeltraditionen.",
        "details": {
          "applications": "• Puja-Räume\n• Wohndekoration\n• Büros\n• Tempel\n• Meditationsräume\n• Spirituelle Geschenke",
          "benefits": "• Traditionelle spirituelle Symbolik\n• Reine Naturmaterialien\n• Ideal für Meditation und Fokus\n• Edles kulturelles Geschenk\n• Umweltbewusste Dekoration"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Standardgröße", "Wandmontage-Format", "Tischaufsteller", "Individuelle Designs"],
          "packaging": "Schutzverpackung • Geschenkbox • Exportverpackung",
          "purity": "Natürlich • Umweltfreundlich • Handgefertigt",
          "grade": "Traditionelle Handwerkskunst",
          "minOrder": "100 Einheiten"
        }
      },
      "pg-shubhlabh": {
        "name": "Gomay Shubh Labh",
        "desc": "Glücksverheißendes Shubh-Labh-Set für Eingangsbereiche und Festtage, handgefertigt aus natürlichem Gomay.",
        "details": {
          "applications": "• Hauseingangsdekoration\n• Puja-Räume\n• Geschäfte & Boutiquen\n• Büros\n• Diwali-Fest\n• Geschenke"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Shubh-Labh-Set", "Wandhänger", "Türmontage", "Tischaufsteller"],
          "packaging": "Einzelverpackung • Geschenksets • Großgebinde",
          "purity": "Natürlich • Umweltfreundlich • Handgefertigt",
          "grade": "Traditionelle Handwerkskunst",
          "minOrder": "100 Sets"
        }
      },
      "pg-mobilestand": {
        "name": "Gomay Smartphone-Halter",
        "desc": "Umweltbewusster Schreibtisch-Handyhalter, gefertigt aus gepresstem Gomay und Naturharzen. Verbindet traditionelle Werkstoffe mit moderner Nutzung.",
        "details": {
          "applications": "• Smartphone-Halterung\n• Heimbüro & Schreibtisch\n• Arbeitsplatz\n• Nachttisch\n• Nachhaltiges Geschenk"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Standard-Halter", "Horizontales Design", "Vertikales Design", "Individuelle Formen"],
          "packaging": "Schutzverpackung • Geschenkverpackung • Großfracht",
          "purity": "Natürlich • Umweltfreundlich • Handgefertigt",
          "grade": "Traditionelle Handwerkskunst",
          "minOrder": "100 Einheiten"
        }
      },
      "pg-antiradiation": {
        "name": "Gomay Strahlenschutz-Plakette",
        "desc": "Kompakte Gomay-Plakette zur Anbringung an Mobiltelefonen und Elektronikgeräten, gefertigt nach traditionellen ayurvedischen Prinzipien.",
        "details": {
          "applications": "• Mobiltelefone\n• Laptops\n• Router & Monitore\n• Büroarbeitsplätze\n• Lifestyle-Accessoire"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Rund", "Quadratisch", "Ornamentale Formen", "Individuelle Designs"],
          "packaging": "Einzelbeutel • Geschenkboxen • Großgebinde",
          "purity": "Natürlich • Umweltfreundlich • Handgefertigt",
          "grade": "Traditionelle Handwerkskunst",
          "minOrder": "500 Einheiten"
        }
      },
      "pg-dhoop": {
        "name": "Panchgavya Dhoop Räucherwerk",
        "desc": "Traditionelles Räucherwerk aus Panchgavya-Kräutermischungen, Harzen und aromatischen Hölzern für reinigende Raumdüfte bei Gebet und Meditation.",
        "details": {
          "applications": "• Puja\n• Meditation\n• Gebetsräume\n• Tempel\n• Raumduft & Klärung\n• Spirituelle Zeremonien\n• Rituale"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Dhoop-Stäbchen", "Dhoop-Kegel", "Dhoop-Cups", "Tabletten", "Individuelle Formen"],
          "packaging": "10 Stk. • 20 Stk. • 50 Stk. • 100 Stk. • 250 g • 500 g • Exportverpackung",
          "purity": "Natürlich • Umweltfreundlich • Ohne Holzkohle",
          "grade": "Ritualqualität",
          "minOrder": "200 Packungen"
        }
      },
      "pg-diya": {
        "name": "Panchgavya Diya (Öllampe)",
        "desc": "Handgefertigte Festtags-Öllämpchen aus Gomay und natürlichen Bindemitteln. Bei der Verbrennung verglimmen sie rückstandslos zu natürlicher Asche.",
        "details": {
          "applications": "• Diwali & Lichterfest\n• Puja & Andacht\n• Religiöse Zeremonien\n• Tempel\n• Raumbeleuchtung\n• Festliche Geschenke"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Einzel-Diya", "Diya-Sets", "Dekorative Diyas", "Festtags-Geschenksets"],
          "packaging": "Einzelpack • Sets zu 2/4/6/12 • Geschenkboxen • Großverpackung",
          "purity": "Natürlich • Umweltfreundlich • Vollständig kompostierbar",
          "grade": "Traditionelle Handwerkskunst",
          "minOrder": "500 Einheiten"
        }
      },
      "pg-havansamagri": {
        "name": "Panchgavya Havan Samagri",
        "desc": "Authentische Opferkräutermischung mit heiligen Kräutern, Panchgavya-Bestandteilen, Ghee und wohlriechenden Wurzeln für vedische Feuerzeremonien.",
        "details": {
          "applications": "• Havan\n• Yagna\n• Puja\n• Religiöse Zeremonien\n• Tempelzeremonien\n• Traditionelle Rituale",
          "benefits": "• Authentische vedische Rezeptur\n• Ausgesuchte reine Naturkräuter\n• Entwickelt für heilige Feuerzeremonien"
        },
        "pricing": "Handels-Desk kontaktieren",
        "spec": {
          "origin": "Indien",
          "availableForms": ["Pulver", "Granulat", "Kräutermischung", "Traditionelle Mischung", "Individuelle Rezepturen"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg Großverpackungen",
          "purity": "Natürlich • Reine Ritualmischung",
          "grade": "Ritualqualität • Exportqualität",
          "minOrder": "200 Kilogramm"
        }
      }
    }
  }
};
