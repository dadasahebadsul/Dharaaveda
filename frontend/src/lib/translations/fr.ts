import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// Dictionnaire de traduction des thèmes (Topic Translations Mapping in French)
const TOPIC_TRANSLATIONS_FR: Record<string, string> = {
  "All": "Tous",
  "Addiction": "Addiction",
  "ADHD": "TDAH",
  "Aggression": "Agressivité",
  "Agitation": "Agitation",
  "Alertness": "Vigilance et clarté",
  "Allergies": "Allergies",
  "Anger": "Colère",
  "Ankle Ache": "Douleur à la cheville",
  "Anxiety": "Anxiété",
  "Anxity": "Anxiété",
  "Arguing": "Disputes fréquentes",
  "Attention": "Attention",
  "Autism": "Autisme",
  "Back pain": "Mal de dos",
  "Balance": "Équilibre",
  "Behavioral patterns": "Schémas comportementaux",
  "Bitterness": "Amertume",
  "Bloating": "Ballonnements",
  "Blood pressure": "Pression artérielle",
  "Blood sugar": "Glycémie",
  "Body aches": "Douleurs corporelles",
  "Body itching": "Démangeaisons corporelles",
  "Breathing difficulty": "Difficulté respiratoire",
  "Calm": "Calme",
  "Calmness": "Tranquillité",
  "Cold": "Rhume",
  "Concentration": "Concentration",
  "Confidence": "Confiance en soi",
  "Confusion": "Confusion",
  "Consultation": "Consultation",
  "Control": "Contrôle",
  "Course": "Parcours",
  "Covid": "Covid",
  "CP": "Paralysie cérébrale (CP)",
  "Crying": "Pleurs fréquents",
  "Dementia": "Démence",
  "Depression": "Dépression",
  "Detachment": "Détachement",
  "Diabetes": "Diabète",
  "Disinterested": "Manque d'intérêt",
  "Disrespect": "Manque de respect",
  "Emergency": "Urgence",
  "Emoions": "Émotions",
  "Emotion": "Émotion",
  "Emotional connection": "Connexion émotionnelle",
  "Emotional Imbalance": "Déséquilibre émotionnel",
  "Emotions": "Émotions",
  "Enthusiastic": "Enthousiasme",
  "Epilepsy": "Épilepsie",
  "Exhaustion": "Épuisement",
  "Extra marital affair": "Crise de couple",
  "Extreme stress": "Stress extrême",
  "Facial patches": "Taches cutanées",
  "Fear": "Peur",
  "Fears": "Peurs",
  "Fever": "Fièvre",
  "Food poisoning": "Intoxication alimentaire",
  "Grateful": "Gratitude",
  "Guilt": "Culpabilité",
  "Hair loss": "Chute de cheveux",
  "Hairfall": "Perte de cheveux",
  "Happiness": "Bonheur",
  "Headache": "Maux de tête",
  "Hyper": "Hyperactivité",
  "Illusion": "Illusion",
  "Impatient": "Impatience",
  "Improve cource": "Amélioration du parcours",
  "Insomnia": "Insomnie",
  "Interactive": "Interactif",
  "Kidney stone": "Calcul rénal",
  "Knee arthritis": "Arthrite du genou",
  "Knee operation": "Opération du genou",
  "Lack of motivation": "Manque de motivation",
  "Loss of cartilage": "Perte de cartilage",
  "Low BP": "Hypotension artérielle",
  "Low confidence": "Faible estime de soi",
  "Maigrain": "Migraine",
  "Medicine": "Médecine",
  "Menopause": "Ménopause",
  "Mental issues": "Difficultés émotionnelles / mentales",
  "Migraine": "Migraine",
  "Mouth burning sensation": "Sensation de brûlure buccale",
  "Mouth swollen": "Bouche enflée",
  "Negativity": "Négativité",
  "Not Stepping": "Blocage face à l'action",
  "OCD": "TOC (Trouble Obsessionnel Compulsif)",
  "Overtired": "Fatigue intense",
  "Pain": "Douleur",
  "Panic attacks": "Attaques de panique",
  "Past trauma": "Traumatisme passé",
  "Patience": "Patience",
  "Physical issues": "Troubles physiques",
  "Positive": "Positivité",
  "Quick response": "Réponse rapide",
  "Regret": "Regret",
  "Relationship issues": "Difficultés relationnelles",
  "Relationship probelms": "Problèmes de couple",
  "Remedies": "Remèdes",
  "Remedy": "Remède",
  "Remedy result": "Résultat du remède",
  "Rescue": "Secours",
  "Rescue remedy": "Remède de Secours (Rescue Remedy)",
  "Rude": "Irritabilité / Dureté",
  "Running nose": "Écoulement nasal",
  "Sadness": "Tristesse",
  "Screen addiction": "Addiction aux écrans",
  "Self doubt": "Doute de soi",
  "Severe grief": "Deuil profond",
  "Shame": "Honte",
  "Shock": "Choc émotionnel",
  "Shouting": "Cris / Emportement",
  "Sleep": "Sommeil",
  "Sleep disorder": "Trouble du sommeil",
  "Sleep issue": "Difficulté de sommeil",
  "Sleep issues": "Troubles du sommeil",
  "Sneezing": "Éternuements",
  "Stomach pain": "Maux d'estomac",
  "Stress": "Stress",
  "Studies": "Études et scolarité",
  "Stuttering": "Bégaiement",
  "Sulking": "Bouderie / Rancœur",
  "Surgery": "Chirurgie",
  "Swelling, tiredness": "Gonflement et fatigue",
  "Teeth removal": "Extraction dentaire",
  "Throat congestion": "Gorge encombrée",
  "Throat pain": "Mal de gorge",
  "Thyroid": "Thyroïde",
  "Trauma": "Traumatisme",
  "Travel anxiety": "Anxiété en voyage",
  "Trembling": "Tremblements",
  "Urinary incontinence": "Incontinence urinaire",
  "Vomiting": "Vomissements",
  "Weakness": "Faiblesse générale",
  "Weight loss": "Perte de poids",
  "Worry": "Inquiétude constante"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "Accueil",
    "export": "Exportation",
    "therapy": "Thérapie",
    "contact": "Contact",
    "myBookings": "Mes Réservations",
    "admin": "Admin",
    "console": "Console",
    "language": "Langue",
    "selectLanguage": "Sélectionner la Langue",
    "subTitle": "Agriculture & Clinique de l'Aura",
    "searchPlaceholder": "Rechercher une langue...",
    "toggleMenu": "Basculer le menu de navigation",
    "adminTitle": "Panneau de Contrôle Administrateur"
  },
  "footer": {
    "desc": "Un écosystème d'élite et de haute vibration associant la chaîne d'approvisionnement agricole d'entreprise et la distribution mondiale d'épices à des cliniques de bien-être holistique par fréquences florales et sons quantiques.",
    "agriTitle": "Division Agricole",
    "wellnessTitle": "Division Bien-être",
    "corpTitle": "Bureau Corporatif",
    "agriLink1": "Épices d'Élite & Joyaux Culinaires",
    "agriLink2": "Résine de Shilajit Purifiée de l'Himalaya",
    "agriLink3": "Extraits Purs d'Aromathérapie Biologique",
    "agriLink4": "Certification Phytosanitaire Personnalisée",
    "agriStatus": "● 100% Audité et Traçable",
    "wellnessLink1": "Fleurs de Bach",
    "wellnessLink2": "Thérapie Rekkhanoho",
    "wellnessLink3": "Harmonisations Polyphoniques de Quartz à 432Hz",
    "wellnessLink4": "Planifier une Session de Résidence Privée",
    "corpOffice": "Bureau du Commerce Mondial :",
    "corpSanctuary": "Sanctuaire de Bien-être :",
    "rights": "Tous droits réservés. Entité Commerciale Enregistrée.",
    "myBookings": "Mes Réservations",
    "badgeApeda": "CERTIFIÉ APEDA",
    "badgeFssai": "EXPORTATION STANDARD FSSAI",
    "badgeUsda": "Conforme à USDA ORGANIC"
  },
  "home": {
    "heroTitle": "La Convergence du Commerce Mondial et de la Guérison Holistique",
    "heroSubtitle": "Dharaaveda harmonise des chaînes d'approvisionnement agricole haut de gamme avec des thérapies énergétiques régénératrices.",
    "ctaExports": "Découvrir les Exportations",
    "ctaTherapies": "Découvrir les Thérapies",
    "aboutTitle": "Relier les Trésors de la Terre à la Régénération Individuelle",
    "aboutSubtitle": "NOTRE PHILOSOPHIE À DOUBLE VOCATION",
    "aboutDesc1": "Dharaaveda Global Exim se consacre à fournir des produits agricoles indiens de qualité supérieure aux marchés internationaux tout en promouvant un bien-être holistique ancré dans la nature. Nous sommes spécialisés dans les épices éthiques, les légumes déshydratés, les poudres de fruits et de légumes, les herbes, les millets, le riz, les ingrédients alimentaires et les produits à valeur ajoutée répondant aux normes internationales les plus strictes.",
    "aboutDesc2": "Parallèlement à nos activités d'exportation internationale, notre Division de Bien-être Holistique propose des thérapies naturelles conçues pour soutenir l'équilibre physique, émotionnel et mental. À travers les Fleurs de Bach, la sonothérapie, la méditation, le rééquilibrage énergétique et la pleine conscience, nous aidons les individus à restaurer leur harmonie et à vivre plus sainement. Ensemble, notre engagement envers la qualité, la durabilité et le bien-être crée une valeur durable pour les communautés du monde entier.",
    "showcaseTitle": "Explorez Nos Divisions",
    "showcaseSubtitle": "Sélectionnez un secteur pour découvrir nos espaces dédiés",

    "exportCardTitle": "Division Exportation",
    "exportCardSubtitle": "Commerce International d'Entreprise",
    "exportCardBadge": "CHAÎNE D'APPROVISIONNEMENT MONDIALE",
    "exportCardDesc": "Dharaaveda Global Exim est un partenaire d'approvisionnement mondial de premier plan pour les produits agricoles, alimentaires, de bien-être et Panchgavya indiens d'exception. Nous collaborons avec des agriculteurs certifiés, des fabricants et des groupements de producteurs pour fournir des épices entières, des mélanges d'épices, des légumes déshydratés, des légumes exotiques frais, des herbes, des poudres de fruits et légumes, des millets, du riz, des ingrédients alimentaires, des en-cas comestibles et d'authentiques produits Panchgavya aux marchés internationaux. Chaque cargaison provient de filières responsables, bénéficie d'une assurance qualité certifiée par des laboratoires accrédités NABL et satisfait pleinement aux exigences sanitaires et réglementaires internationales.",

    "exportCardHighlight1": "Exportateur Enregistré auprès d'APEDA",
    "exportCardHighlight2": "Exportateur Agréé FSSAI",
    "exportCardHighlight3": "Conforme aux Normes IEC & GST",
    "exportCardHighlight4": "Produits Testés en Laboratoires NABL",
    "exportCardHighlight5": "Accompagnement Documentaire d'Exportation",
    "exportCardHighlight6": "Conditionnement Personnalisé en Marque Blanche & OEM",
    "exportCardHighlight7": "Logistique Maritime, Aérienne et Multimodale",
    "exportCardHighlight8": "Assurance Qualité Internationale",
    "exportCardHighlight9": "Approvisionnement Éthique et Durable",
    "exportCardHighlight10": "Solutions de Conditionnement Vrac et Détail",

    "exportHighlight1": "Certifié APEDA & SGS",
    "exportHighlight2": "Approvisionnement direct aux champs",
    "exportHighlight3": "Routage maritime et aérien mondial",
    "exportHighlight4": "Conditionnement sur mesure en gros",

    "exportCardBtn": "Voir les Services d'Exportation",
    "therapyCardTitle": "Division Thérapie",

    "therapyCardSubtitle": "Bien-être Holistique & Régénérateur",

    "therapyCardBadge": "HARMONISATION DU BIOCAMP",

    "therapyCardDesc":
      "Renouez avec l'équilibre intérieur, la sérénité émotionnelle et un sentiment profond de vitalité grâce à une approche personnalisée du bien-être holistique.",

    "therapyCardDesc2":
      "Nos séances associent avec délicatesse sagesses ancestrales et pratiques contemporaines de bien-être, créant un espace paisible et confidentiel propice au relâchement, à la clarté émotionnelle et au ressourcement personnel.",

    "therapySectionTitle": "Nos Thérapies",

    "therapyHighlight1": "Thérapie Florale de Bach",

    "therapyHighlight1Desc":
      "Consultations personnalisées d'élixirs floraux conçues pour favoriser l'équilibre émotionnel, la conscience de soi et l'harmonie intérieure selon les besoins de chacun.",

    "therapyHighlight2": "Séances de Bien-être Émotionnel",

    "therapyHighlight2Desc":
      "Séances d'accompagnement bienveillant créant un espace de réflexion émotionnelle, de détente profonde et d'alignement intérieur.",

    "therapyHighlight3": "Thérapie de Bien-être Rekkhanho",

    "therapyHighlight3Desc":
      "Une pratique traditionnelle axée sur la relaxation, la conscience corporelle attentive et la culture d'un équilibre global harmonieux.",

    "therapyCardBtn": "Découvrir les Services de Bien-être",
    "whyTitle": "Pourquoi Choisir Dharaaveda",
    "whySubtitle": "Des standards d'excellence sans compromis entre logistique et bien-être",
    "whyTrustTitle": "Confiance Absolue",
    "whyTrustDesc": "Transparence totale, conformité phytosanitaire irréprochable et protocoles stricts de confidentialité.",
    "whyQualityTitle": "Qualité Védique",
    "whyQualityDesc": "Traçabilité directe du champ au port et remèdes de biofréquence formulés sur mesure.",
    "whyExpertiseTitle": "Expertise Éprouvée",
    "whyExpertiseDesc": "Des générations de tradition agricole associées à des praticiens énergétiques certifiés.",
    "whyReachTitle": "Envergure Mondiale",
    "whyReachDesc": "Lignes d'expédition fiables livrant aux principaux importateurs dans plus de 34 pays.",
    "whyHolisticTitle": "Bien-être Holistique",
    "whyHolisticDesc": "Régénération cellulaire profonde au sein de sanctuaires naturels de montagne.",
    "highlightsTitle": "Points Forts",
    "highlightsSubtitle": "Domaines clés de nos activités",
    "exportHighlightTitle": "Pôle Division Exportation",
    "therapyHighlightTitle": "Pôle Division Thérapie",
    "highlightsExport1": "Produits Agricoles",
    "highlightsExport1Desc": "Bananes Cavendish récoltées à la main, mangues Alphonso et extraits biologiques de canne à sucre.",
    "highlightsExport2": "Épices d'Élite",
    "highlightsExport2Desc": "Curcuma de Salem, cardamome verte bold, piments de Guntur et poivre noir de Malabar.",
    "highlightsExport3": "Produits Déshydratés",
    "highlightsExport3Desc": "Flocons d'oignon à basse température, tomate atomisée et poudres fines de betterave.",
    "highlightsExport4": "Logistique Mondiale",
    "highlightsExport4Desc": "Scellage sous vide à barrière protectrice, certifications SGS et dédouanement portuaire.",
    "highlightsTherapy1": "Thérapie Florale de Bach",
    "highlightsTherapy1Desc": "Remèdes liquides sur mesure pour dissoudre le stress cognitif et libérer les tensions neurales.",
    "highlightsTherapy2": "Rekkhanoho",
    "highlightsTherapy2Desc": "Rééquilibrage non invasif des chakras et restauration chromatique du champ d'énergie.",
    "highlightsTherapy3": "Bien-être Émotionnel",
    "highlightsTherapy3Desc": "Protocoles de récupération nerveuse conçus pour dissiper la fatigue liée au mode de vie.",
    "highlightsTherapy4": "Guérison Énergétique",
    "highlightsTherapy4Desc": "Accords sonores polyphoniques en cristal de quartz à 432Hz dans des chambres sans ondes.",
    "statsTitle": "Notre Empreinte Opérationnelle",
    "statsSubtitle": "Mesurer notre impact international et notre succès clinique",
    "statCountries": "Pays Desservis",
    "statProducts": "Catégories de Produits",
    "statSessions": "Séances Thérapeutiques",
    "statSatisfaction": "Satisfaction Client",
    "testimonialsTitle": "Échos de Résonance",
    "testimonialsSubtitle": "Témoignages de nos partenaires commerciaux et hôtes du sanctuaire",
    "ctaTitle": "Commencez Votre Voyage",
    "ctaSubtitle": "Entrez en contact avec nos pôles spécialisés",
    "ctaExportBoxTitle": "Vous Recherchez des Solutions d'Exportation ?",
    "ctaExportBoxDesc": "Contactez notre bureau de négociation de matières premières pour des contrats de conteneurs, emballages sur mesure ou logistique maritime.",
    "ctaExportBoxBtn": "Contacter le Pôle Export",
    "ctaTherapyBoxTitle": "En Quête de Guérison Holistique ?",
    "ctaTherapyBoxDesc": "Planifiez une consultation privée ou réservez un séjour dans notre sanctuaire montagnard de Wayanad pour harmoniser votre biocamp.",
    "ctaTherapyBoxBtn": "Réserver une Entrée au Sanctuaire"
  },
  "export": {
    "division": "Division Commerce International",
    "heroTitle": "EXCELLENCE DE LA CHAÎNE D'APPROVISIONNEMENT MONDIALE",
    "heroDesc": "Dharaaveda Global Exim est spécialisée dans l'exportation de produits agricoles premium, d'ingrédients alimentaires et de produits de bien-être naturel auprès d'acheteurs du monde entier. Notre réseau intégré garantit des livraisons ponctuelles, une traçabilité intégrale et le strict respect des réglementations internationales du commerce et de la sécurité alimentaire.",
    "apedaAuth": "Approvisionnement Éthique",
    "sgsPurity": "Logistique Mondiale",
    "cargoTransit": "TRANSIT INTERNATIONAL DE FRET",
    "cargoDesc": "Acheminement Maritime et Aérien de Marchandises",
    "secure": "SÉCURISÉ",
    "catalogue": "CATALOGUE DYNAMIQUE",
    "selectGoods": "Sélectionnez vos Produits Agricoles",
    "searchPlaceholder": "Rechercher des catégories ou produits...",
    "noMatch": "Aucune catégorie ni produit ne correspond à votre recherche.",
    "adjustSearch": "Essayez de modifier votre terme de recherche.",
    "freightNetworks": "Réseaux Mondiaux de Fret",
    "operationsTitle": "Des Opérations Commerciales Fondées sur l'Intégrité",
    "sgsTitle": "Vérification Complète par SGS",
    "sgsDesc": "Chaque lot tracé est soumis à la chromatographie en phase gazeuse et à des tests de pureté. La conformité phytosanitaire assure un passage en douane fluide.",
    "isoTitle": "Standard Réciproque ISO",
    "isoDesc": "Opérant sous des directives d'hygiène rigoureuses. L'emballage hermétique sous vide bloque les rayons UV, conservant toute la fraîcheur pendant le transport.",
    "originTitle": "Origine Directe de Wayanad",
    "originDesc": "Nos plantations d'épices éliminent les intermédiaires superflus, assurant ainsi une juste rémunération directe aux petits producteurs védiques locaux.",
    "fastTrack": "DEVIS RAPIDE",
    "speakArbitrage": "Échangez avec notre bureau de négociation",
    "arbitrageDesc": "Besoin d'un taux d'humidité spécifique, de forts volumes ou de contrats maritimes en conteneurs pleins (FCL) ? Contactez-nous pour un traitement prioritaire.",
    "cargoTimelines": "Délais Habituels de Fret",
    "sgsClearance": "Validation d'analyse SGS :",
    "sgsDays": "4 à 5 Jours Ouvrés",
    "packagingPrep": "Préparation de l'emballage :",
    "packagingDays": "5 à 7 Jours Ouvrés",
    "portOfLoad": "Port de chargement FOB :",
    "portName": "Nhava Sheva, Mumbai",
    "secureTransit": "TRANSIT SÉCURISÉ",
    "readyStatus": "100% PRÊT",
    "qualityHighlights": "Points Clés de Qualité Export",
    "keyBenefits": "Avantages Clés",
    "shippingPacking": "Expédition & Emballage International",
    "packageLabel": "Emballage :",
    "capabilityLabel": "Capacité :",
    "showcaseCategories": {
      "spices": {
        "badge": "Division Épices et Assaisonnements",
        "title": "Épices d'Élite & Assaisonnements Authentiques",
        "description": "Aromates de grade védique, piments ardents et poudres culinaires complexes moulus selon des normes rigoureuses de sécurité microbiologique. L'approvisionnement direct garantit une teneur élevée en huiles essentielles et des saveurs puissantes.",
        "highlights": [
          "Curcuma de sélection Curcumin Gold (>5%)",
          "Poivre noir de Tellicherry à teneur certifiée en pipérine",
          "Piments de Guntur exempts de colorant Soudan",
          "Broyage cryogénique hygiénique à basse température"
        ],
        "benefits": [
          "Haute conservation des huiles essentielles volatiles",
          "Stabilité aromatique et gustative exceptionnelle",
          "Traitement 100% biologique sans additifs",
          "Conformité mondiale garantie sans aflatoxines"
        ],
        "packaging": "Sacs Kraft multicouches de 25 kg avec doublure polyéthylène, options sous vide.",
        "capability": "Expéditions en groupage LCL ou jusqu'à 20 tonnes métriques par conteneur plein (FCL).",
        "shippingInfo": "FOB Nhava Sheva (Mumbai) ou Port de Mundra. Acheminement prioritaire par fret aérien.",
        "features": [
          {
            "title": "Curcumin Gold",
            "desc": "Poudre de curcuma dorée titrée à plus de 5% de curcumine active pour usages alimentaires et cliniques."
          },
          {
            "title": "Poivre de Malabar",
            "desc": "Grains de poivre noir extra-bold réputés pour leur piquant intense en pipérine et leurs notes boisées complexes."
          },
          {
            "title": "Piment Cryo-Moulu",
            "desc": "Poudre de piment Guntur Sannam broyée sous contrôle cryogénique pour préserver les huiles naturelles."
          },
          {
            "title": "Coriandre Citronnée",
            "desc": "Graines de Malwa moulues à maille fine, dégageant des fractions volatiles douces et citronnées."
          }
        ]
      },
      "veg_powders": {
        "badge": "Pôle Poudres Végétales",
        "title": "Poudres Pures de Légumes Déshydratés",
        "description": "Les Bienfaits de la Nature, Préservés avec Expertise\n\nDharaaveda Global Exim propose une gamme supérieure de poudres de légumes déshydratés, obtenues à partir de légumes frais de la ferme grâce à des technologies avancées de déshydratation. Nos produits préservent leur couleur naturelle, leur arôme, leur saveur et leur profil nutritionnel, convenant parfaitement à l'industrie agroalimentaire et aux applications industrielles.\n\nTransformées dans des conditions d'hygiène rigoureuses et conformes aux standards internationaux, nos poudres ont la confiance des industriels de l'agroalimentaire, des fabricants de compléments et des exportateurs mondiaux.",
        "highlights": [
          "100% Naturel & Qualité Supérieure",
          "Transformé Hygiéniquement",
          "Sans Colorants ni Conservateurs Artificiels",
          "Qualité Homogène pour l'Exportation",
          "Conditionnements en Vrac et au Détail",
          "Spécifications Personnalisées sur Demande"
        ],
        "benefits": [
          "Reconstitution rapide dans l'eau",
          "Concentration intense en saveurs végétales",
          "Préservation des vitamines et fibres naturelles",
          "Excellente tenue des pigments naturels"
        ],
        "packaging": "Fûts en fibre avec double sachet intérieur en polyéthylène (20 kg / 25 kg).",
        "capability": "12 à 15 Tonnes Métriques par FCL. Formulations sur mesure de mélanges légumes et épices.",
        "shippingInfo": "Transit maritime en conteneurs réfrigérés à température contrôlée vers les ports mondiaux.",
        "features": [
          {
            "title": "Tomate Atomisée",
            "desc": "Poudre de pulpe de tomate soluble riche en lycopène, conférant une délicieuse note umami immédiate."
          },
          {
            "title": "Betterave à Bétalaïne",
            "desc": "Betterave finement broyée offrant une teinte pourpre naturelle éclatante et une richesse en nitrates."
          },
          {
            "title": "Épinard à la Chlorophylle",
            "desc": "Poudre soluble vert intense préservant le fer d'origine végétale et la chlorophylle vivante."
          },
          {
            "title": "Ail à l'Allicine",
            "desc": "Poudre d'ail puissante issue de gousses de premier choix, à dispersion rapide et saveur authentique."
          }
        ]
      },
      "fruit_powders": {
        "badge": "Pôle Poudres de Fruits",
        "title": "Poudres de Fruits du Verger & Solubles",
        "description": "Poudres de Fruits Supérieures pour l'Industrie Alimentaire Mondiale\n\nDharaaveda Global Exim propose une gamme raffinée de poudres de fruits déshydratés, produites à partir de fruits frais soigneusement sélectionnés grâce à une déshydratation avancée. Nos poudres conservent l'arôme, la couleur, le goût fruité et la richesse nutritive de la cueillette fraîche, ce qui en fait l'ingrédient idéal pour les boissons, la pâtisserie, la confiserie et les compléments alimentaires.",
        "highlights": [
          "100% Naturel & Qualité Exceptionnelle",
          "Élaboration Hygiénique",
          "Sans Colorants, Arômes ni Conservateurs Synthétiques",
          "Saveur Franche et Parfum Végétal Généreux",
          "Standards Internationaux d'Exportation",
          "Solutions de Vrac et Prêtes à Commercialiser",
          "Spécifications Techniques Adaptables"
        ],
        "benefits": [
          "Parfum fruité pur et douceur équilibrée",
          "Haute conservation de la Vitamine C et des antioxydants",
          "Parfaite intégration aux produits laitiers et desserts",
          "Ingrédients conformes aux exigences Clean-Label"
        ],
        "packaging": "Sachets en aluminium hermétiques sous vide dans des cartons d'expédition renforcés.",
        "capability": "8 à 10 Tonnes Métriques par FCL. Possibilité de conditionnement en marque de distributeur.",
        "shippingInfo": "Fret aérien express ou transport maritime sous atmosphère contrôlée.",
        "features": [
          {
            "title": "Banane Cavendish",
            "desc": "Poudre de banane verte et mûre riche en amidons résistants, parfaite pour les mélanges sans gluten."
          },
          {
            "title": "Mangue Kesar",
            "desc": "Extrait doré capturant les notes sucrées et ensoleillées des mangues indiennes récoltées à la main."
          },
          {
            "title": "Amla Ascorbique",
            "desc": "Groseille indienne biologique concentrant une quantité exceptionnelle de Vitamine C naturelle."
          },
          {
            "title": "Grenade Antioxydante",
            "desc": "Poudre de jus de grenade atomisée apportant des polyphénols précieux et une belle teinte rosée."
          }
        ]
      },
      "moringa": {
        "badge": "Pôle Superaliment Moringa",
        "title": "Produits Biologiques de Moringa Premium",
        "description": "Feuilles, poudres, infusions et extraits de Moringa oleifera issus de cultures biologiques certifiées en Inde, sans pesticides. Traités selon un séchage traditionnel à l'ombre pour préserver la totalité des acides aminés.",
        "highlights": [
          "Cultures certifiées biologiques par USDA et APEDA",
          "Séchage soigné des feuilles à l'ombre",
          "Teneur garantie en flavonoïdes et composés actifs",
          "99,9% de matière foliaire pure, sans sable ni impuretés"
        ],
        "benefits": [
          "Protéine végétale complète comprenant les 9 acides aminés essentiels",
          "Teneur élevée en fer, calcium et vitamines",
          "Stabilité et longue conservation sous emballage scellé",
          "Idéal pour la nutraceutique et la cosmétique naturelle"
        ],
        "packaging": "Sacs barrière sous vide avec sachet déshydratant, disposés dans des cartons renforcés.",
        "capability": "5 à 8 Tonnes Métriques par lot. Coupes foliaires personnalisables et sacs de gros.",
        "shippingInfo": "Conteneurs secs scellés, fret aérien prioritaire vers les distributeurs de santé et bien-être.",
        "features": [
          {
            "title": "Poudre de Feuilles Bio",
            "desc": "Poudre de moringa d'un vert émeraude vibrant au goût herbacé doux et nutritif."
          },
          {
            "title": "Feuilles Séchées Entières",
            "desc": "Feuilles entières séchées à l'abri du soleil, débarrassées des tiges et impuretés mécaniquement."
          },
          {
            "title": "Infusion de Moringa",
            "desc": "Coupe régulière optimisée pour sachets de thé, délivrant une boisson tonifiante et saine."
          },
          {
            "title": "Extrait Standardisé",
            "desc": "Extrait concentré de feuille titré en bioflavonoïdes totaux pour formulations cliniques et gélules."
          }
        ]
      },
      "seeds": {
        "badge": "Pôle Graines Oléagineuses",
        "title": "Graines Alimentaires & Oléagineuses Triées",
        "description": "Dharaaveda Global Exim propose des graines d'exportation de premier choix, récoltées auprès d'exploitations agricoles indiennes réputées. Chaque lot est minutieusement nettoyé par tri optique et conditionné sous des normes d'hygiène strictes, assurant une pureté maximale et la conformité aux normes APEDA.",
        "highlights": [
          "Qualité Exportation",
          "Haute Pureté",
          "Traitement Hygiénique",
          "Conforme aux Normes APEDA",
          "Approvisionnement en Gros Disponible"
        ],
        "benefits": [
          "Taux d'extraction d'huile végétale élevé",
          "Graines immaculées sans poussière ni résidus",
          "Calibre et coloration parfaitement uniformes",
          "Emballage étanche préservant de l'humidité"
        ],
        "packaging": "Sacs en polypropylène tissé ou sacs papier multicouches (25 kg / 50 kg).",
        "capability": "18 à 22 Tonnes Métriques par conteneur (FCL). Taux d'humidité ajustables.",
        "shippingInfo": "Lignes maritimes directes, approvisionnement des boulangeries industrielles et grossistes.",
        "features": [
          {
            "title": "Graines de Lin",
            "desc": "Graines de lin (Linum usitatissimum) appréciées pour leur richesse en Oméga-3 (ALA), fibres solubles et protéines."
          },
          {
            "title": "Graines de Sésame",
            "desc": "Graines de sésame (Sesamum indicum) à forte teneur en lipides sains, calcium, fer et antioxydants."
          },
          {
            "title": "Graines de Chia",
            "desc": "Graines de chia (Salvia hispanica), superaliment complet riche en fibres mucilagineuses et acides gras essentiels."
          },
          {
            "title": "Graines de Courge (Pépins)",
            "desc": "Pépins de courge décortiqués débordant de zinc, magnésium, protéines végétales et fer."
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "Pôle Légumes Déshydratés",
        "title": "Catalogue de Légumes Déshydratés Supérieurs",
        "description": "Légumes déshydratés de haute qualité issus de partenaires agricoles indiens rigoureusement sélectionnés. Traités avec précision pour préserver saveurs, couleurs et arômes naturels. Idéals pour l'agroalimentaire, la RHD (HoReCa) et l'exportation.",
        "highlights": [
          "Origine 100% Inde garantie",
          "Préservation du goût, de la couleur et de l'arôme",
          "Formes : flocons, granulés, poudre, lamelles et dés",
          "Qualité alimentaire certifiée selon le cahier des charges"
        ],
        "benefits": [
          "Longue durée de conservation et stockage aisé",
          "Idéal pour préparations industrielles et restauration",
          "Protection anti-humidité grâce aux sachets intérieurs",
          "Emballage sur mesure en vrac ou sous marque propre"
        ],
        "packaging": "Sacs doublés de 5 kg, 10 kg, 20 kg, 25 kg et 50 kg, caisses en carton ondulé.",
        "capability": "10 à 12 Tonnes Métriques par FCL. Découpes et granulométries à la demande.",
        "shippingInfo": "Conteneurs secs standards ou ventilés vers les ateliers d'assaisonnement et usines agroalimentaires.",
        "features": [
          {
            "title": "Oignon et Ail Déshydratés",
            "desc": "Disponibles en flocons, hachés, granulés et poudres fines pour soupes, potages et mélanges saumurés."
          },
          {
            "title": "Gingembre et Tomate Déshydratés",
            "desc": "Tranches et poudres fines pour currys, sauces, biscuiterie et plats préparés déshydratés."
          },
          {
            "title": "Carotte et Betterave Déshydratées",
            "desc": "Couleurs intenses et bienfaits nutritifs pour potages, smoothies, petits pots et colorants naturels."
          },
          {
            "title": "Épinard et Chou Déshydratés",
            "desc": "Légumes verts stables parfaits pour nouilles instantanées, potages lyophilisés et garnitures."
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "Pôle Fruits Déshydratés",
        "title": "Fruits Déshydratés Séchés à l'Abri du Soleil",
        "description": "Tranches et lamelles de fruits séchés issues de vergers biologiques récoltés manuellement. Conservation des sucres naturels de fructose, de la texture moelleuse et des vitamines essentielles sans conservateur chimique.",
        "highlights": [
          "Sans sucre ajouté ni édulcorant synthétique",
          "Sans sulfites, sans colorant artificiel",
          "Découpes variées et humidité maîtrisée",
          "Vergers certifiés sans pesticides"
        ],
        "benefits": [
          "Douceur naturelle et texture moelleuse en bouche",
          "Excellente conservation à température ambiante",
          "Idéal pour le snacking et les inclusions de biscuiterie",
          "Ingrédient sain et naturel (Clean-Label)"
        ],
        "packaging": "Poches laminées étanches avec absorbeurs d'oxygène sous cartons maîtres.",
        "capability": "6 à 8 Tonnes Métriques par FCL. Formats de coupe personnalisables.",
        "shippingInfo": "Conteneurs secs à faible hygrométrie et transport aérien à température régulée.",
        "features": [
          {
            "title": "Tranches d'Abricot",
            "desc": "Abricots tendres et naturellement sucrés, concentrant une saveur fruitée éclatante."
          },
          {
            "title": "Morceaux de Figue",
            "desc": "Morceaux de figues séchées à la texture charnue, riches en fibres et en douceur caramélisée."
          },
          {
            "title": "Lamelles de Mangue",
            "desc": "Tiges de mangue déshydratée capturant l'arôme tropical et une belle teinte ambrée."
          },
          {
            "title": "Chips de Papaye",
            "desc": "Tranches de papaye séchée appréciées pour leur texture agréable et leur apport en micronutriments."
          }
        ]
      }
    }
  },
  myBookings: {
    badge: "Registre Sacré",
    title: "Mes Réservations",
    description: "Consultez l'historique de vos séances thérapeutiques vibratoires et téléchargez ou partagez vos reçus de résidence.",
    paid: "Payé",
    viewSlip: "Consulter le Reçu",
    noResidencies: "Aucune résidence programmée",
    noSessions: "Vous n'avez pas encore planifié de séance. Laissez-nous harmoniser votre champ énergétique et accorder vos fréquences vibratoires dès aujourd'hui.",
    scheduleSession: "Planifier une Séance",
    downloadReceipt: "Télécharger le Reçu PDF",
    shareReceipt: "Partager le Reçu",
    bookingReference: "Bordereau de Confirmation de Réservation",
    status: "Statut : Compte avec Paiement Validé",
    bookingId: "Identifiant de Réservation",
    therapyType: "Type de Thérapie",
    date: "Date",
    arrivalTime: "Heure d'Arrivée",
    duration: "Durée",
    customerEmail: "Courriel du Client",
    transactionId: "Identifiant de Transaction",
    amountPaid: "Montant Réglé",
    generating: "Génération en cours...",
    downloadPdf: "Télécharger le Reçu (PDF)",
    close: "Fermer",
    receiptDownloaded: "Reçu téléchargé avec succès.",
    receiptDownloadFailed: "Échec de génération du reçu PDF.",
    receiptShared: "Reçu partagé avec succès.",
    receiptShareFailed: "Impossible de partager le reçu.",
    receiptGenerateFailed: "Échec de création du reçu.",
    receiptShareFailedFallback: "Le partage a échoué.",
    bachFlowerTherapy: "THÉRAPIE FLORALE DE BACH",
  },
  "booking": {
    "clinic": "DHARAAVEDA WELLNESS",
    "sanctuary": "Sanctuaire Vibratoire",
    "desc": "Découvrez des séances de bien-être personnalisées favorisant la détente, l'harmonie émotionnelle et l'équilibre intérieur. Explorez nos soins et soumettez votre demande de réservation auprès de notre thérapeute.",

    "confidential": "Votre Vie Privée",
    "confidentialDesc": "Vos informations de réservation sont traitées avec la plus grande discrétion et bienveillance.",
    "private": "Séances Personnalisées",
    "privateDesc": "Consultez les soins de bien-être proposés et choisissez la formule en accord avec vos attentes.",
    "aligning": "Chargement en cours...",
    "scheduler": "Réservation de Soins de Bien-être",
    "title": "Planifiez Votre Thérapie",
    "formDesc": "Sélectionnez votre thérapie, la date et l'horaire souhaités, puis saisissez vos coordonnées pour valider votre demande.",
    "successTitle": "Demande de Réservation Reçue",
    "successDesc": "Merci, {name}. Votre demande de réservation pour {service} a bien été enregistrée.",
    "slipTitle": "Récapitulatif de Réservation de Séance",
    "date": "Date de la Séance",
    "hour": "Durée de la Séance",
    "note": "Notre équipe prendra contact avec vous par téléphone ou par courriel si des précisions sont nécessaires.",
    "anotherBtn": "Réserver une Autre Séance",
    "labelName": "Nom et Prénom *",
    "labelEmail": "Adresse Courriel *",
    "labelPhone": "Téléphone Direct *",
    "labelService": "Soin Thérapeutique d'Harmonisation *",
    "labelDate": "Date d'Arrivée en Résidence *",
    "labelTime": "Heure d'Arrivée Souhaitée *",
    "labelNotes": "Sensibilités énergétiques, facteurs de stress ou préférences alimentaires",
    "placeholderName": "Entrez votre nom complet",
    "placeholderEmail": "Entrez votre adresse courriel",
    "placeholderPhone": "Entrez votre numéro de téléphone",
    "placeholderNotes": "Mentionnez toute précision, besoin particulier ou préférence (facultatif)",
    "errorFields": "Veuillez renseigner tous les champs obligatoires signalés par un astérisque (*).",
    "submitting": "Transmission de votre demande en cours...",
    "submit": "Continuer vers la Réservation",
    "loadingModalities": "Chargement des thérapies disponibles...",
    "pickSlot": "Sélectionnez un créneau horaire...",
    "slot1": "08:00 - Séance Matinale",
    "slot2": "11:00 - Séance de Milieu de Journée",
    "slot3": "14:30 - Séance de l'Après-midi",
    "slot4": "17:30 - Séance du Soir",

    "stepTherapy": "Thérapie",
    "stepDate": "Date",
    "stepTime": "Heure",
    "stepDetails": "Coordonnées",
    "stepPayment": "Paiement",

    "selectTherapy": "Sélectionnez Votre Soin au Sanctuaire",
    "emotionalEnergy": "Élévation Émotionnelle & Énergétique",
    "connectTherapist": "Pour découvrir nos formules sur mesure, n'hésitez pas à échanger avec notre thérapeute.",
    "session": "Séance",
    "choose": "Sélectionner",

    "selectDate": "Sélectionnez la Date de la Séance",
    "back": "Retour",
    "selectTimeSlot": "Sélectionnez un Créneau Disponible",
    "selectedDate": "Date Sélectionnée",
    "change": "Modifier",
    "loadingSlots": "Recherche des disponibilités...",
    "booked": "Complet",
    "selected": "Sélectionné",
    "available": "Disponible",

    "enterDetails": "Saisir vos Coordonnées",
    "fullName": "Nom Complet *",
    "emailAddress": "Adresse Courriel *",
    "mobileNumber": "Numéro de Mobile *",
    "namePlaceholder": "ex. Jean Dupont",
    "otpPlaceholder": "Saisissez le code OTP à 6 chiffres",
    "sendOtp": "Envoyer le Code OTP",
    "sendingOtp": "Envoi du code en cours...",
    "verifyOtp": "Vérifier le Code",
    "verifyingOtp": "Vérification...",
    "resendOtp": "Renvoyer le Code OTP",
    "emailVerified": "Adresse courriel vérifiée avec succès",
    "notesLabel": "Symptômes, remarques ou demandes spécifiques (Facultatif)",
    "notesPlaceholder": "Indiquez toute sensibilité ou attente spécifique...",
    "continueSummary": "Continuer vers le Récapitulatif",

    healingSubtitle: "Un refuge thérapeutique raffiné où les soins naturels restaurent l'équilibre depuis l'intérieur.",
    sunriseDewIntake: "Éveil au lever du jour",
    solarZenithSync: "Harmonisation au zénith solaire",
    afternoonStarlight: "Douceur crépusculaire",
    wayanadSunsetCalm: "Sérénité du couchant à Wayanad",
    dateNoLongerAvailable: "Cette date n'est plus disponible. Veuillez choisir la date du jour ou une date ultérieure.",
  },
  "contact": {
    "accessLines": "LIGNES DE COMMUNICATION DIRECTES",
    "council": "Contacter le Conseil de DharaAveda",
    "desc": "Qu'il s'agisse d'affréter des navires pour vos approvisionnements d'épices en gros ou de préparer un séjour thérapeutique sur mesure, nos conseillers vous assurent un accompagnement corporatif attentif.",
    "exportDesk": "PÔLE LOGISTIQUE EXPORT",
    "cargoAffairs": "Affaires Maritimes et Matières Premières",
    "sanctuaryAdmissions": "ADMISSIONS AUX VILLAS DU SANCTUAIRE",
    "healingReserves": "Réservations de Soins Holistiques",
    "responseRate": "Délai de réponse moyen de nos courtiers sous 24 heures ouvrées.",
    "transmissionSealed": "Message Transmis avec Succès",
    "transmissionDesc": "Votre message, {name}, a bien été reçu. Un conseiller référent du pôle concerné prendra contact avec vous dans les plus brefs délais.",
    "sendAnother": "Envoyer un Autre Message",
    "labelName": "Votre Nom Complet *",
    "labelEmail": "Adresse Courriel *",
    "labelPhone": "Téléphone de Contact Direct",
    "labelMessage": "Vos Demandes / Spécifications *",
    "placeholderName": "ex. Jean Dupont",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+91 9175462485",
    "placeholderMessage": "Détaillez vos besoins d'approvisionnement d'épices en gros, vos souhaits de thérapie ou vos demandes de calendrier...",
    "submit": "Transmettre le Message",
    "transmitting": "Envoi en cours...",
    "errorFields": "Veuillez renseigner tous les champs obligatoires.",
    "addressLine1": "B 501 Springwood, Près de la Station HP, Mharunji, Pune – 411057, Maharashtra, Inde",
    "addressLine2": "B 501 Springwood, Près de la Station HP, Mharunji, Pune – 411057, Maharashtra, Inde",
    "otpSend": "Envoyer le Code OTP",
    "otpSending": "Envoi",
    "otpVerified": "Vérifié",
    "otpHeading": "Validez votre adresse courriel",
    "otpSentMessage": "Un code de vérification à 6 chiffres a été transmis à",
    "otpPlaceholder": "Entrez le code OTP à 6 chiffres",
    "otpVerify": "Vérifier l'OTP",
    "otpVerifying": "Vérification",
    "otpResend": "Renvoyer l'OTP",
    "otpRequired": "Veuillez vérifier votre adresse courriel à l'aide de l'OTP avant d'expédier votre demande.",
    phonePlaceholder: "Saisissez votre numéro de téléphone",
  },
  testimonialTopics: {
    backToWellness: "Retour au Bien-être",
    sectionLabel: "Témoignages de Patients",
    pageTitle: "Découvrez les Expériences de nos Hôtes",
    pageDescription: "Sélectionnez une thématique pour consulter les avis et ressentis de nos consultants.",
    scrollHint: "← Glissez ou faites défiler pour voir tous les thèmes →",
    topics: Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_FR[topic] || topic])
    ),
  },
  testimonials: {
    back: "Retour",
    sectionLabel: "Avis Clients",
    pageTitle: "Témoignages des Consultants",
    pageDescription: "Découvrez les partages de personnes ayant fait l'expérience de nos soins énergétiques.",
    storiesLabel: "Récits d'Expérience",
    storiesTitle: "Expériences Réelles de Guérison",
    filterLabel: "Filtrer par Thème",
    loading: "Chargement des témoignages...",
    empty: "Aucun témoignage disponible pour le moment.",
    emptyTopic: "Aucun récit trouvé pour cette thématique.",
  },
  "product": {
    "extendedCatalogue": "CATALOGUE ÉLARGI",
    "premiumItems": "Articles d'Exception",
    "viewProducts": "Consulter les Produits",
    "titleCatalogue": "Catalogue",
    "modalCloseTitle": "Fermer le Catalogue",
    "aboutProduct": "À Propos du Produit",
    "applications": "Applications Culinaires & Industrielles",
    "keyFeatures": "Caractéristiques Clés",
    "shelfLifeStorage": "Durabilité & Conditions de Stockage",
    "storage": "Stockage",
    "availableCurcuminGrades": "Teneurs en Curcumine Disponibles",
    "qualityTesting": "Contrôles de Qualité & Analyses en Laboratoire",
    "benefitsHighCurcumin": "Avantages d'un Curcuma Fortement Titré",
    "gradeApplications": "Grades et Domaines d'Application",
    "benefits": "Bénéfices",
    "metadataOrigin": "ORIGINE",
    "metadataPurity": "PURETÉ",
    "metadataGrade": "GRADE",
    "metadataPackaging": "EMBALLAGE",
    "availableCargo": "Lots de Fret Disponibles",
    "minOrder": "Commande Minimale",
    "pricingModel": "Structure Tarifaire",
    "sendInquiry": "Demander une Cotation / Des Informations",
    "close": "Fermer",
    "apedaCompliant": "Standard de Fret Agréé par APEDA",
    "inquiryBadge": "DEMANDE DE COMMERCE INTERNATIONAL",
    "inquiryRequestQuote": "Demander un Devis",
    "inquiryDirectAccess": "Liaison directe avec notre Bureau d'Exportation Agricole pour",
    "inquirySuccessTitle": "Demande de Devis Enregistrée",
    "inquirySuccessDesc": "Votre dossier a été transmis à notre service commercial. Un responsable examinera vos spécifications sous 24 heures ouvrées.",
    "inquiryCloseWindow": "Fermer la Fenêtre",
    "inquiryLabelName": "Nom Complet *",
    "inquiryLabelEmail": "Courriel Professionnel *",
    "inquiryLabelCompany": "Entreprise / Organisation",
    "inquiryLabelQuantity": "Volume Ciblé (ex. Tonnes) *",
    "inquiryPlaceholderName": "ex. Elena Rostova",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "ex. Hanseatic Spices GmbH",
    "inquiryPlaceholderQuantity": "ex. 5 Tonnes Métriques",
    "inquiryMessageLabel": "Port de Destination / Exigences de Conditionnement",
    "inquiryPlaceholderMessage": "Précisez vos attentes (mise sous vide, port d'arrivée tel que Rotterdam ou Le Havre, certificats phytosanitaires requis)...",
    "inquiryLoggingSpecs": "Enregistrement des paramètres de fret...",
    "inquirySubmit": "Envoyer la Demande",
    "inquiryErrorFields": "Veuillez compléter l'ensemble des champs requis.",
    "more": "Plus",
    "less": "Moins",
    "availableForms": "FORMES PROPOSÉES",
    "spicesIntroduction": "Chez Dharaaveda Global Exim, nous combinons une sélection culturale attentive à des procédés de transformation rigoureux afin d'offrir une qualité constante sur chaque cargaison. Nos épices sont conditionnées sous un contrôle d'hygiène strict et accompagnées de certifications d'analyses complètes répondant aux normes sanitaires d'importation.\n\nDes épices entières aux poudres micronisées, notre engagement réside dans la conservation optimale de la puissance aromatique, des teintes naturelles et des vertus intrinsèques.",
    sendingOtp: "Envoi en cours...",
    verified: "Vérifié ✓",
    sendOtp: "Envoyer le Code OTP",
    orderType: "TYPE D'ORDRE",
    sampleOrder: "Commande d'Échantillons",
    actualOrder: "Commande Commerciale",
    targetQuantity: "QUANTITÉ ESTIMÉE (KG)",
    minimumQuantityPlaceholder: "Minimum 1 kg",
    phonePlaceholder: "Saisissez votre numéro de téléphone",
    emailVerificationOtp: "Code OTP de Vérification Courriel",
    otpPlaceholder: "Code à 6 chiffres",
    verifyingOtp: "Vérification...",
    verifyOtp: "Valider le Code",
    emailVerified: "Courriel validé avec succès",
  },
  "wellness": {
    "floatingCTAText": "Réserver une Séance",
    "heroBadge": "",
    "heroTitle": "RETROUVEZ VOTRE ÉQUILIBRE INTÉRIEUR",
    "heroSubtitle": "Un accompagnement bienveillant pour l'esprit, les émotions et le corps",
    "heroDesc": "Explorez une voie individualisée vers la sérénité émotionnelle grâce aux Fleurs de Bach et aux soins énergétiques Rakkhenho.\n\nLa Thérapie Florale de Bach propose une introspection douce face aux tensions, inquiétudes, peurs ou baisses d'assurance. La Thérapie Rakkhenho offre une relaxation enveloppante restaurant l'apaisement intérieur.\n\nFaites une pause. Respirez. Renouez avec vous-même.",
    "heroExploreBtn": "Découvrir Nos Soins",

    "modalitiesBadge": "BIEN-ÊTRE INDIVIDUALISÉ",
    "modalitiesTitle": "Nos Prestations de Bien-être",
    "modalitiesDesc": "Parcourez notre offre de soins et échangez avec notre équipe pour identifier l'accompagnement le plus adapté à votre cheminement.",
    "modalityNoServices": "Nos soins seront présentés ici dès leur ouverture.",
    "modalityTimelineTitle": "Déroulement d'une Séance",
    "modalityRequestBtn": "Demander une Séance",
    "modalityResidence": "RÉSIDENCE HOLISTIQUE",
    "bookingConsultation": "Prendre Rendez-vous",
    "scheduleHealingSession": "Planifier une Séance de Soin",
    "requestAppointment": "Faire une Demande de Rendez-vous",
    "viewAllTestimonials": "Consulter Tous les Avis",
    "customizedSessionNote": "Pour vous renseigner sur nos séjours et soins personnalisés, entrez directement en contact avec notre thérapeute.",

    "testimonialsBadge": "RETOURS D'EXPÉRIENCE",
    "testimonialsTitle": "Témoignages Partagés par nos Consultants",
    "testimonialsNoData": "Les témoignages de nos hôtes apparaîtront ici prochainement.",
    "ratingTitle": "Indice de Satisfaction des Consultants",
    "ratingSub": "Établi sur la base de {count} retours d'expérience.",
    "writeReview": "Laisser un Avis",

    "reviewsBadge": "AVIS DES CLIENTS",
    "reviewsTitle": "Retours & Appréciations",
    "reviewsDesc": "Consultez les partages spontanés transmis par nos hôtes sur les réseaux sociaux et plateformes d'échange.",
    "reviewsEmpty": "Aucune capture de témoignage n'est enregistrée pour le moment.",
    "reviewsExpand": "Agrandir l'Image",
    "badgeWhatsapp": "Message WhatsApp",
    "badgeInstagram": "Partage Instagram",

    "aboutBadge": "FONDATRICE & PRATICIENNE DE BIEN-ÊTRE",
    "aboutPhilosophyTitle": "Notre Vision de la Guérison",
    "aboutDefaultRole": "Fondatrice & Thérapeute Énergétique",
    "aboutDefaultText": "Vikranti est une praticienne chevronnée initiée aux traditions holistiques ancestrales, au Reiki et à la Thérapie Florale de Bach.",
    "aboutDefaultPhilosophy": "Notre philosophie privilégie l'instauration d'un sanctuaire propice au lâcher-prise, à la prise de recul et à la régénération profonde.",

    "faqBadge": "QUESTIONS FRÉQUENTES",
    "faqTitle": "Foire Aux Questions de Bien-être",
    "faqDesc": "Trouvez les réponses aux interrogations régulières concernant nos soins, le déroulement des séances et les réservations.",
    "faqItems": [
      {
        "question": "Comment choisir entre la Thérapie Rakkhenho et les Fleurs de Bach ?",
        "answer": "Durant l'échange initial, décrivez vos attentes et le soutien recherché. Notre équipe saura vous guider vers la pratique la plus en accord avec vos sensibilités."
      },
      {
        "question": "Les séances s'effectuent-elles sur place ou à distance ?",
        "answer": "Les modalités dépendent du soin requis. Contactez notre équipe pour confirmer si votre séance peut se dérouler au sanctuaire ou par visioconsultation."
      },
      {
        "question": "Ces approches peuvent-elles compléter un traitement médical classique ?",
        "answer": "Nos soins de bien-être visent l'harmonisation personnelle et ne se substituent en aucun cas à un diagnostic, avis ou traitement médical. Consultez toujours un professionnel de santé agréé pour toute considération médicale."
      }
    ],

    "locationBadge": "NOTRE LOCALISATION",
    "locationTitle": "Le Sanctuaire de Bien-être",
    "locationDesc": "Notre sanctuaire est situé à Wayanad, au Kerala. Contactez-nous pour obtenir le plan d'accès et les modalités de réservation.",
    "locationBanner": "Wayanad, Kerala, Inde",

    "visitorEcho": "Avis de l'Hôte",
    "shareReview": "Partagez Votre Ressenti",
    "feedbackGuideline": "Faites-nous part de votre expérience afin d'enrichir notre accompagnement. Les contributions sont relues avant mise en ligne.",
    "labelResonanceRating": "Votre Évaluation *",
    "labelSilhouette": "Photo de Profil (Facultatif)",
    "placeholderReview": "Décrivez votre vécu lors de la séance...",
    "btnSubmitReview": "Envoyer l'Avis",
    "btnDiscard": "Annuler",
    "reviewSuccessTitle": "Avis Bien Reçu",
    "reviewSuccessDesc": "Nous vous remercions pour ce partage. Votre appréciation a été enregistrée et paraîtra sur le site après validation.",
    "btnPerfect": "Terminé",
    "reviewTransmitting": "Envoi en cours...",
    "reviewNameLabel": "Nom et Prénom *",
    "reviewCityLabel": "Ville / Pays (Facultatif)",
    "reviewAvatarLabel": "Ou lien d'une photo personnalisée...",
    "reviewTitleDefault": "Consultant du Sanctuaire",
    "reviewErrorName": "Le nom complet est requis",
    "reviewErrorContent": "Le texte de l'avis est obligatoire",
    "reviewErrorRating": "L'évaluation doit être comprise entre 1 et 5 étoiles",
    "serviceBookBtn": "Prendre Rendez-vous",
    "serviceScheduleBtn": "Planifier une Séance de Soin",
    "serviceRequestBtn": "Solliciter un Rendez-vous",

    "closeScheduler": "Fermer le Calendrier",
    "bookingLoading": "Chargement du module de réservation...",

    "footerCtaEyebrow": "Initiez votre chemin vers l'harmonie",
    "footerCtaTitle": "Prêt(e) à Retrouver Votre Véritable Rythme Vibratoire ?",
    "footerCtaDesc": "Que vous cherchiez un réconfort émotionnel par les fleurs de Bach ou un alignement énergétique par le Reiki Usui, nos thérapeutes sont là pour vous guider. Les disponibilités au sein de nos jardins forestiers sont limitées.",
    "footerCtaButton": "Planifier une Séance de Soin",

    "reviewModalEyebrow": "Échos du Sanctuaire",
    "reviewModalTitle": "Partagez Votre Expérience au Sanctuaire",
    "reviewModalDesc": "Votre avis inspire notre cheminement communautaire et sera publié après modération.",

    "reviewCityPlaceholder": "ex. Paris, France",
    "reviewMessagePlaceholder": "Votre message de retour d'expérience*",
    "reviewPhotoPlaceholder": "Ou insérez le lien d'une photo...",
    "reviewRatingSuffix": "Étoiles",

    "ratingSubtitle": "Basé sur {count} retours d'expérience vérifiés.",

    "aboutFounderName": "Dr. Vikranti",
    "aboutFounderRole": "Fondatrice & Alchimiste de Résonance",
    "aboutFounderDescription": "Vikranti est une praticienne reconnue issue d'un lignage familial ancré dans le magnétisme et la botanique adaptogène. Formée auprès de maîtres traditionnels des Ghâts occidentaux et certifiée en Usui Shiki Ryoho Reiki ainsi qu'en thérapie florale du Dr Edward Bach, elle préside aux programmes de rééquilibrage énergétique de DharaAveda.",
    "aboutPhilosophyQuote": "La véritable guérison s'épanouit dans le silence entre nos actions. Nous n'imposons pas le bien-être ; nous estompons le bruit cognitif et les surcharges sensorielles pour permettre à votre souffle vital de circuler librement.",

    "scrollLeftLabel": "Défiler vers la gauche",
    "scrollRightLabel": "Défiler vers la droite",

    "expandedReviewImageLabel": "Aperçu Agrandi de l'Avis",
    "closeImagePreviewLabel": "Fermer l'aperçu",
    "reviewMessageLabel": "Message de l'Avis *",
  },
  "seo": {
    "homeTitle": "Fournisseur d'Épices, Légumes Déshydratés & Produits Panchgavya en Inde | Dharaaveda",
    "homeDesc": "Dharaaveda Global Exim exporte des épices indiennes de qualité supérieure, poudres de fruits déshydratés, moringa, compost Panchgavya, statues sacrées en bouse de vache Gomay, diyas, encens dhoop et havan samagri pour les professionnels aux EAU, États-Unis, Royaume-Uni, Singapour et Malaisie.",
    "exportTitle": "Fournisseur et Exportateur de Poudres de Fruits Déshydratés en Inde | Dharaaveda",
    "exportDesc": "Dharaaveda Global Exim exporte des poudres fines de fruits déshydratés, produits de moringa, épices et articles traditionnels Gomay destinés aux secteurs agroalimentaires, nutraceutiques et B2B à l'échelle mondiale.",
    "exportKeywords": "fournisseur poudre de fruits déshydratés Inde, exportateur fruits en poudre Inde, fruits déshydratés en vrac, poudre de moringa Inde, exportateur moringa Inde, produits Panchgavya EAU, exportateur produits Gomay États-Unis, havan samagri indien, diyas écologiques bouse de vache, encens dhoop naturel Inde, fournisseur épices Inde, grossiste épices indiennes",
    "wellnessTitle": "Sanctuaire Quantique & Soins Énergétiques Holistiques | DharaAveda",
    "wellnessDesc": "Vivez l'expérience du Reiki Usui, des consultations de Fleurs de Bach et de la sonothérapie à 432Hz dans notre sanctuaire à Wayanad, au Kerala.",
    "bookingTitle": "Planifiez Votre Retraite Thérapeutique | DharaAveda",
    "bookingDesc": "Réservez votre séance privée de rééquilibrage Reiki, consultation de fleurs de Bach ou harmonisation sonore par le quartz.",
    "contactTitle": "Contacter le Pôle Export & Négociation | Dharaaveda Global Exim",
    "contactDesc": "Prenez contact avec Dharaaveda Global Exim pour vos commandes d'exportation en gros, vos emballages sur mesure et votre distribution internationale."
  },
  "products": {
    "categories": {
      "spices": {
        "title": "Épices et Assaisonnements",
        "desc": "Épices Entières • Poudres d'Épices • Flocons • Granulés • Mélanges de Masala • Assaisonnements Sur Mesure • Approvisionnement Vrac & Export. Épices aromatiques de grade védique et poudres culinaires broyées selon les normes de sécurité microbiologique les plus strictes."
      },
      "veg_powders": {
        "title": "Poudres de Légumes Déshydratés",
        "desc": "Les Bienfaits de la Nature, Préservés avec Expertise\n\nDharaaveda Global Exim propose une sélection raffinée de poudres de légumes déshydratés issues de récoltes fraîches de plein champ grâce à des procédés thermiques doux. Nos produits conservent leur couleur, parfum, goût et bienfaits nutritifs, répondant parfaitement aux attentes de l'industrie alimentaire."
      },
      "fruit_powders": {
        "title": "Poudres de Fruits Déshydratés",
        "desc": "Fournisseur & Exportateur de Poudres de Fruits Déshydratés en Inde | Fines, Atomisées & Lyophilisées\n\nDharaaveda Global Exim fournit des poudres de fruits séchés, atomisées et lyophilisées d'une solubilité optimale pour les filières des boissons, glaces, confiseries et nutraceutiques."
      },
      "moringa": {
        "title": "Produits à Base de Moringa",
        "desc": "Fournisseur et Exportateur de Produits de Moringa en Inde\n\nDharaaveda Global Exim fournit de la poudre de feuille de moringa de qualité export, des flocons, du thé, des graines, de la poudre de graines et de l'huile de moringa pure pour les professionnels des secteurs alimentaire, des compléments et des cosmétiques."
      },
      "seeds": {
        "title": "Graines Alimentaires & Oléagineuses",
        "desc": "Dharaaveda Global Exim propose des graines d'exportation haut de gamme issues directement d'exploitations agricoles de confiance en Inde. Chaque lot est trié, nettoyé et conditionné sous des normes strictes de pureté et d'hygiène."
      },
      "dehydrated_veg": {
        "title": "Légumes Déshydratés",
        "desc": "Légumes déshydratés de première qualité provenant de producteurs indiens rigoureusement suivis, séchés avec précision pour préserver toutes leurs qualités gustatives et nutritionnelles. Adaptés à l'industrie, aux grossistes et à la restauration."
      },
      "dehydrated_fruits": {
        "title": "Fruits Déshydratés",
        "desc": "Dharaaveda Global Exim met à votre disposition des fruits déshydratés sélectionnés avec soin pour préserver leurs saveurs acidulées, leur parfum et leur texture tendre, avec une excellente durée de conservation."
      },
      "panchgavya": {
        "title": "Produits Panchgavya et Gomay",
        "desc": "Fournisseur & Exportateur de Produits Panchgavya & Gomay en Inde | EAU • États-Unis • Royaume-Uni • Singapour • Malaisie\n\nDharaaveda Global Exim est un producteur et exportateur d'excellence d'articles traditionnels Panchgavya : compost biologique, engrais végétal, statues rituelles en bouse de vache Gomay, lampes diyas, bûches rituelles, Havan Samagri, coupelles d'encens, bâtonnets dhoop et encens Sambrani. Conditionnements personnalisés et qualité export garantie."
      }
    },
    "items": {
      /* ==================== 1. SPICES & SEASONINGS ==================== */
      "s-turmeric": {
        "name": "Curcuma en Poudre (Turmeric Powder)",
        "desc": "Dharaaveda Global Exim commercialise une poudre de curcuma indien de premier ordre, issue d'une sélection rigoureuse de rhizomes avec calibrage précis de la curcumine, 100% biologique, parfaite pour l'alimentation, la nutraceutique et les soins de bien-être.",
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde (Cultivé dans les terroirs réputés pour leur curcuma supérieur)",
          "availableForms": ["Poudre Fine", "Doigts de Curcuma Entiers", "Doigts Polis", "Granulés de Curcuma", "Maillages Sur Mesure"],
          "packaging": "Sacs alimentaires de 25 kg et 50 kg • Sacs PP avec doublure étanche • Sacs Kraft • Conditionnement en vrac et marque blanche",
          "purity": "100% Biologique & Testé en Laboratoire avec COA (Curcumine, Pesticides, Métaux Lourds, Aflatoxines, Microbiologie, Humidité)",
          "grade": "Standard (Curcumine 3.5%+) • Premium Forte Teneur (Curcumine 7%+)",
          "minOrder": "100 Kilogrammes"
        },
        "details": {
          "about": "Notre poudre de curcuma est produite à partir de rhizomes sains et broyée sous des conditions hygiéniques strictes afin de préserver sa couleur dorée, son parfum franc et ses vertus naturelles.",
          "availableCurcuminGrades": "• Grade Standard : Curcumine 3.5%+\n• Grade Premium Haute Curcumine : Curcumine 7%+\n(Le titrage exact est validé par un certificat d'analyse COA spécifique à chaque lot)",
          "qualityTesting": "Pour l'exportation, les contrôles suivants sont certifiés :\n• Titrage en Curcumine\n• Résidus de Pesticides\n• Métaux Lourds\n• Aflatoxines\n• Paramètres Microbiologiques\n• Taux d'Humidité\n• Conformités requises selon les pays de destination\nLots délivrés avec COA officiel et dossier d'exportation complet.",
          "benefitsHighCurcumin": "Le curcuma renferme des curcuminoïdes précieux, dont la curcumine est le principe actif majeur. Une teneur élevée garantit une efficacité supérieure.",
          "gradeApplications": "• Curcuma Standard (3.5%+) : Agroalimentaire, sauces, assaisonnements, snacks\n• Curcuma Supérieur (7%+) : Aliments fonctionnels et gélules nutraceutiques"
        }
      },
      "s-redchilli": {
        "name": "Piment Rouge en Poudre (Red Chilli Powder)",
        "desc": "Piment rouge moulu Guntur Sannam garantissant une coloration rouge intense et une intensité piquante maîtrisée pour l'industrie culinaire.",
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Région de Guntur, Inde",
          "availableForms": ["Poudre Fine", "Mouture Moyenne", "Mouture Grossière", "Granulométries Dédiées"],
          "packaging": "Sacs papier Kraft multicouches de 25 kg • Emballages vrac et détail",
          "purity": "Garanti sans colorant Soudan ni aflatoxines",
          "grade": "Sélection Kashmiri Rouge Vif",
          "minOrder": "500 Kilogrammes"
        }
      },
      "s-coriander": {
        "name": "Coriandre en Poudre (Coriander Powder)",
        "desc": "Élaborée à partir de graines de coriandre sélectionnées, offrant une fraîcheur aromatique douce, une saveur authentique et une mouture homogène pour assaisonnements et mélanges d'épices.",
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Rajasthan et Madhya Pradesh, Inde",
          "availableForms": ["Poudre Fine", "Poudre Grossière", "Graines Entières de Coriandre"],
          "packaging": "Sacs papier Kraft de 25 kg • Conditionnements vrac et marque propre",
          "purity": "Qualité Exportation Supérieure • Traitement Hygiénique",
          "grade": "Grade Exportation • Nettoyage Mécanique",
          "minOrder": "500 Kilogrammes"
        }
      },
      "s-cumin": {
        "name": "Cumin en Poudre (Cumin Powder)",
        "desc": "Broyé à partir de graines de cumin de premier choix, dégageant un parfum chaud, terreux et une saveur réconfortante. Incontournable pour l'industrie des sauces, snacks et épices du monde.",
        "details": {
          "applications": "• Agroalimentaire\n• Mélanges d'Épices\n• Assaisonnements\n• Plats Cuisinés\n• Sauces\n• Snacks"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Gujarat et Rajasthan, Inde",
          "availableForms": ["Poudre Fine", "Mouture Moyenne", "Granulométries Dédiées"],
          "packaging": "Sacs Kraft multicouches de 25 kg • Emballage personnalisé",
          "purity": "Qualité Exportation Supérieure • Traitement Hygiénique",
          "grade": "Grade Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "s-blackpepper": {
        "name": "Poivre Noir (Black Pepper)",
        "desc": "Sélection de baies entières ou moulues réputées pour leur piquant net, leur teneur certifiée en pipérine et leurs effluves boisés puissants. Parfait pour la gastronomie et l'industrie.",
        "details": {
          "applications": "• Industrie Alimentaire\n• Mélanges d'Épices\n• Assaisonnements et Marinades\n• Industrie Pharmaceutique\n• Compléments Nutraceutiques"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Kerala et Karnataka, Inde",
          "availableForms": ["Poivre Noir Entier", "Poivre Concassé", "Poivre Moulu Fin", "Mouture Épaisse"],
          "packaging": "Sacs Kraft de 25 kg • Emballage vrac et détail",
          "purity": "Testé en Laboratoire NABL • Humidité conforme au cahier des charges",
          "grade": "Grade Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "s-cardamom": {
        "name": "Cardamome Verte (Cardamom)",
        "desc": "Capsules de cardamome verte cueillies dans les collines du Kerala, offrant un bouquet aromatique suave, camphré et une fraîcheur remarquable. Idéale en pâtisserie, thés, parfumerie et nutraceutique.",
        "details": {
          "applications": "• Agroalimentaire\n• Mélanges d'Épices\n• Biscuiterie et Pâtisserie\n• Confiserie\n• Boissons et Thés\n• Pharmacopée et Ayurveda"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Idukki, Kerala, Inde",
          "availableForms": ["Cardamome Verte Entière", "Graines Égrenées", "Cardamome en Poudre"],
          "packaging": "Sacs Kraft multicouches de 25 kg • Emballage à façon disponible",
          "purity": "Qualité Exportation Supérieure • Tri Hygiénique",
          "grade": "Cardamome Verte Bold Extra Large",
          "minOrder": "200 Kilogrammes"
        }
      },
      "s-cloves": {
        "name": "Clous de Girofle (Cloves)",
        "desc": "Clous de girofle cueillis à la main réputés pour leur parfum pénétrant, leur teneur exceptionnelle en eugénol et leur chaleur épicée. Ingrédient clé en cuisine, dentisterie et herboristerie.",
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Kerala et Tamil Nadu, Inde",
          "availableForms": ["Girofle en Poudre", "Clous Concassés", "Clous Entiers"],
          "packaging": "Sacs Kraft multicouches de 25 kg • Emballage sur mesure",
          "purity": "Qualité Exportation Supérieure • Traitement Hygiénique",
          "grade": "Clous Entiers Sélectionnés Manuellement",
          "minOrder": "200 Kilogrammes"
        }
      },
      "s-cinnamon": {
        "name": "Cannelle (Cinnamon)",
        "desc": "Bâtons et poudre de cannelle raffinée dégageant des notes naturellement boisées, douces et chaleureuses. Prisée en boulangerie-pâtisserie, boissons chaudes et compléments de santé.",
        "details": {
          "applications": "• Agroalimentaire\n• Boulangerie et Pâtisserie\n• Confiserie\n• Boissons et Liqueurs\n• Mélanges d'Épices\n• Pharmacie et Ayurveda"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Kerala et Tamil Nadu, Inde",
          "availableForms": ["Tuyaux Entiers (Quills)", "Bâtons Concassés", "Cannelle en Poudre", "Copeaux"],
          "packaging": "Sacs Kraft multicouches de 25 kg • Emballage personnalisé",
          "purity": "Qualité Exportation Supérieure • Traitement Hygiénique",
          "grade": "Bâtons Fins Grade Alba",
          "minOrder": "500 Kilogrammes"
        }
      },
      "s-nutmeg": {
        "name": "Noix de Muscade (Nutmeg)",
        "desc": "Noix de muscade entière ou moulue issue de terroirs reconnus, au parfum envoûtant et aux saveurs doucement poivrées pour l'alimentation, les sauces et la diététique.",
        "details": {
          "applications": "• Industrie Alimentaire\n• Boulangerie et Pâtisserie\n• Confiserie\n• Boissons\n• Mélanges d'Épices\n• Pharmacie et Ayurveda"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Kerala, Inde",
          "availableForms": ["Noix Entière", "Poudre de Muscade", "Muscade Concassée"],
          "packaging": "Sacs Kraft multicouches de 25 kg • Conditionnements variés",
          "purity": "Qualité Exportation Supérieure • Traitement Hygiénique",
          "grade": "Noix de Muscade Entière Grade Export",
          "minOrder": "100 Kilogrammes"
        }
      },
      "s-staranise": {
        "name": "Badiane / Anis Étoilé (Star Anise)",
        "desc": "Étoiles d'anis entières aux saveurs anisées franches et sucrées. Utilisée en gastronomie, liquoristerie, infusions bien-être et mélanges d'épices orientaux.",
        "details": {
          "applications": "• Art Culinaire\n• Mélanges d'Épices\n• Tisanes et Infusions\n• Boissons et Spiritueux\n• Industrie Pharmaceutique"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Arunachal Pradesh et Nord-Est de l'Inde",
          "availableForms": ["Étoiles Entières", "Morceaux Concassés", "Poudre"],
          "packaging": "Sacs Kraft de 25 kg • Conditionnements sur mesure",
          "purity": "Qualité Exportation Supérieure • Traitement Hygiénique",
          "grade": "Anis Étoilé Entier Grade Export",
          "minOrder": "100 Kilogrammes"
        }
      },
      "s-fennel": {
        "name": "Graines de Fenouil (Fennel Seeds)",
        "desc": "Graines de fenouil vert au parfum naturellement anisé et digestif. Très recherchées en confiserie, biscuiterie, infusions et préparations ayurvédiques.",
        "details": {
          "applications": "• Agroalimentaire\n• Mélanges d'Épices\n• Boulangerie et Confiserie\n• Boissons et Thés\n• Herboristerie et Ayurveda"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Rajasthan et Gujarat, Inde",
          "availableForms": ["Graines Entières", "Poudre de Fenouil", "Graines Concassées"],
          "packaging": "Sacs Kraft de 25 kg • Sacs de gros et formats de détail",
          "purity": "Qualité Exportation Supérieure • Traitement Hygiénique",
          "grade": "Graines de Fenouil Vert Grade Export",
          "minOrder": "100 Kilogrammes"
        }
      },
      "s-mustard": {
        "name": "Graines de Moutarde (Mustard Seeds)",
        "desc": "Graines de moutarde d'Inde réputées pour leur mordant caractéristique, leur arôme piquant et leur pureté. Pour condiments, marinades et pressage d'huile.",
        "details": {
          "applications": "• Transformation Alimentaire\n• Mélanges d'Épices\n• Condiments et Moutardes\n• Pickles et Conserves\n• Huiles Alimentaires\n• Assaisonnements"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Rajasthan et Uttar Pradesh, Inde",
          "availableForms": ["Graines Entières", "Moutarde en Poudre", "Moutarde Concassée"],
          "packaging": "Sacs Kraft de 25 kg • Conditionnements sur mesure",
          "purity": "Qualité Exportation Supérieure • Traitement Hygiénique",
          "grade": "Graines de Moutarde Entières Grade Export",
          "minOrder": "100 Kilogrammes"
        }
      },
      "s-bayleaves": {
        "name": "Feuilles de Laurier Indien (Bay Leaves / Tejpatta)",
        "desc": "Feuilles entières de laurier indien cueillies avec soin, offrant des notes herbacées, poivrées et boisées. Parfaites pour mijotés, bouillons et riz biryani.",
        "details": {
          "applications": "• Agroalimentaire\n• Mélanges d'Épices\n• Bouillons et Potages\n• Ragoûts et Currys\n• Plats de Riz\n• Assaisonnements"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Uttarakhand et Himachal Pradesh, Inde",
          "availableForms": ["Feuilles Entières", "Feuilles Concassées", "Poudre de Laurier"],
          "packaging": "Sacs Kraft multicouches de 25 kg • Emballages en vrac",
          "purity": "Qualité Exportation Supérieure • Traitement Hygiénique",
          "grade": "Grade Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "s-garammasala": {
        "name": "Garam Masala Traditionnel",
        "desc": "Formulation d'épices nobles entières torréfiées et moulues dans les règles de l'art culinaire indien, garantissant une richesse d'arôme et une saveur équilibrée.",
        "details": {
          "applications": "• Cuisine Quotidienne\n• Currys et Sauces\n• Marinades\n• Plats Cuisinés et Snacks\n• Industrie Agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Mélange Grossier", "Formulations Sur Mesure"],
          "packaging": "Sacs Kraft de 25 kg • Vrac et emballages au détail",
          "purity": "Qualité Exportation Supérieure • Traitement Hygiénique",
          "grade": "Mélange d'Épices Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "s-mixedspice": {
        "name": "Mélanges d'Épices Dédiés (Mixed Spice Blends)",
        "desc": "Assortiments d'épices formulés pour les industries alimentaires, la restauration et les marques de distributeurs, aux profils gustatifs stables et personnalisables.",
        "details": {
          "applications": "• Agroalimentaire\n• Préparations Prêtes à Cuire\n• Assaisonnements\n• Marinades Industrielles\n• Snacks et Biscuits Apéritifs\n• Restauration et Traiteurs"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Mélange Grossier", "Recettes Personnalisées"],
          "packaging": "Sacs Kraft de 25 kg • Conditionnements marque blanche et vrac",
          "purity": "Qualité Exportation Supérieure • Traitement Hygiénique",
          "grade": "Mélange d'Épices Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "s-kalamasala": {
        "name": "Kala Masala Authentique du Maharashtra",
        "desc": "Mélange traditionnel réputé du Maharashtra, obtenu par torréfaction lente d'épices nobles entières, conférant une teinte sombre inimitable et une délicieuse note fumée sans aucun additif ni charge.",
        "details": {
          "applications": "• Currys et mijotés traditionnels du Maharashtra\n• Préparations de légumes et légumineuses\n• Misal, usal et zunka\n• Street food et vada pav\n• Riz parfumé et pulao\n• Restauration et cuisines professionnelles\n• Plats prêts à cuisiner\n• Fabrication agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Maharashtra, Inde",
          "availableForms": ["Poudre Fine", "Mouture Moyenne", "Granulométries Dédiées"],
          "packaging": "Détail & Vrac : 20 g • 50 g • 100 g • 200 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg",
          "purity": "Mélange d'Épices Authentique Pur • Garanti Sans Remplissage ni Adultération",
          "grade": "Qualité Alimentaire Premium • Grade Export • Qualité Industrielle",
          "minOrder": "200 Kilogrammes"
        }
      },

      /* ==================== 2. DEHYDRATED VEGETABLE POWDERS ==================== */
      "vp-beetroot": {
        "name": "Betterave en Poudre (Beetroot Powder)",
        "desc": "Poudre de betterave obtenue à partir de racines fraîches sélectionnées, offrant une couleur carmin naturelle resplendissante, une saveur douce et une grande concentration de nutriments bioactifs.",
        "details": {
          "applications": "• Nutrition Santé\n• Boissons et Jus Détox\n• Smoothies\n• Pâtisserie et Biscuiterie\n• Industrie Alimentaire\n• Nutraceutique\n• Colorant Alimentaire Naturel"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Granulométrie sur Demande"],
          "packaging": "Sacs Kraft de 25 kg • Formats vrac et détail",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-tomatopowder": {
        "name": "Tomate en Poudre (Tomato Powder)",
        "desc": "Tomate atomisée hautement soluble préparée à partir de tomates mûres saines. Préserve le bouquet aromatique, la saveur umami et la totalité du lycopène naturel.",
        "details": {
          "applications": "• Potages et Soupes\n• Sauces et Ketchup\n• Assaisonnements\n• Snacks et Biscuits\n• Plats Prêts à l'Emploi\n• Ragoûts\n• Boulangerie Salée\n• Nutraceutique"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Granulométrie sur Demande"],
          "packaging": "1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage personnalisé",
          "purity": "100% Pure Tomate en Poudre - Sans colorant, arôme ni conservateur synthétique.",
          "grade": "Grade Alimentaire / Qualité Export",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-potato": {
        "name": "Pomme de Terre en Poudre (Potato Powder)",
        "desc": "Préparée avec des tubercules de choix, d'une grande finesse et d'un pouvoir liant optimal pour les potages, purées instantanées, snacks et préparations culinaires.",
        "details": {
          "applications": "• Agroalimentaire\n• Soupes et Veloutés\n• Sauces Épaissies\n• Snacks et Chips\n• Boulangerie\n• Préparations Déshydratées"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Granulométrie sur Demande"],
          "packaging": "Sacs Kraft de 25 kg • Vrac et formats distributeur",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-garlic": {
        "name": "Ail en Poudre (Garlic Powder)",
        "desc": "Poudre d'ail pur aux notes gustatives prononcées, indispensable pour les assaisonnements, sauces, produits charcutiers et mélanges culinaires.",
        "details": {
          "applications": "• Agroalimentaire\n• Assaisonnements\n• Mélanges d'Épices\n• Sauces et Marinades\n• Biscuits Salés et Snacks\n• Charcuterie"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Poudre Grossière", "Maillages Sur Mesure"],
          "packaging": "Sacs Kraft de 25 kg • Emballages personnalisés",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-ginger": {
        "name": "Gingembre en Poudre (Ginger Powder)",
        "desc": "Poudre fine issue de rhizomes de gingembre séchés sous hygiène rigoureuse, offrant un piquant revigorant et des bienfaits digestifs pour l'alimentation et la santé.",
        "details": {
          "applications": "• Industrie Alimentaire\n• Boissons et Thés Chauds\n• Pâtisserie et Pain d'Épices\n• Mélanges d'Épices\n• Nutraceutique\n• Ayurveda"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Poudre Grossière", "Maillages Sur Mesure"],
          "packaging": "Sacs Kraft de 25 kg • Emballages personnalisés",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-onion": {
        "name": "Oignon en Poudre (Onion Powder)",
        "desc": "Poudre d'oignon au goût riche et équilibré, adaptée pour relever sauces, caldos, plats cuisinés et préparations de biscuiterie salée.",
        "details": {
          "applications": "• Agroalimentaire\n• Assaisonnements\n• Mélanges d'Épices\n• Soupes et Sauces\n• Snacks et Apéritifs\n• Plats Préparés"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Poudre Grossière", "Maillages Sur Mesure"],
          "packaging": "Sacs Kraft de 25 kg • Emballage professionnel",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-spinach": {
        "name": "Épinard en Poudre (Spinach Powder)",
        "desc": "Feuilles d'épinards fraîches déshydratées à température contrôlée pour préserver la chlorophylle vivante, le fer d'origine végétale et les fibres.",
        "details": {
          "applications": "• Nutraceutiques & Santé\n• Smoothies Verts & Jus Détox\n• Soupes et Sauces\n• Pâtes et Nouilles Végétales\n• Boulangerie Salée\n• Colorant Végétal Vert"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Maillages Dédiés"],
          "packaging": "Sacs Kraft de 25 kg • Sacs de gros et détail",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-carrot": {
        "name": "Carotte en Poudre (Carrot Powder)",
        "desc": "Carottes fraîches micronisées conservant la douceur naturelle du légume, une belle nuance orangée et une teneur remarquable en bêta-carotène.",
        "details": {
          "applications": "• Compléments Alimentaires\n• Veloutés et Potages\n• Aliments pour Nourrissons\n• Biscuiterie et Gâteaux\n• Smoothies et Boissons Santé\n• Pâtes Alimentaires"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Maillages Dédiés"],
          "packaging": "Sacs Kraft de 25 kg • Emballage personnalisé",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-cabbage": {
        "name": "Chou en Poudre (Cabbage Powder)",
        "desc": "Chou blanc déshydraté et moulu fin pour enrichir en nutriments et arômes soupes, bouillons et mélanges alimentaires instantanés.",
        "details": {
          "applications": "• Soupes Déshydratées\n• Mélanges d'Épices et Bouillons\n• Plats Prêts à Consommer\n• Pâtisserie Salée et Biscuits\n• Nouilles et Pâtes Rapides\n• Nutraceutique"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Granulométrie sur Demande"],
          "packaging": "Sacs Kraft de 25 kg • Emballages professionnels",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-moringa": {
        "name": "Gousses de Moringa en Poudre (Drumstick Pod Powder)",
        "desc": "Poudre issue de jeunes gousses de moringa, séchées avec soin pour préserver leurs fibres minérales et leur saveur végétale douce.",
        "details": {
          "applications": "• Bouillons et Soupes\n• Assaisonnements\n• Plats Déshydratés\n• Pâtisserie et Biscuits Santé\n• Formulations d'Aliments Fonctionnels"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Granulométrie sur Demande"],
          "packaging": "Sacs Kraft de 25 kg • Emballage personnalisé",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-greenchilli": {
        "name": "Piment Vert en Poudre (Green Chilli Powder)",
        "desc": "Piments verts frais séchés et réduits en poudre pour conférer un piquant vif et herbacé sans colorant artificiel.",
        "details": {
          "applications": "• Potages et Sauces Piquantes\n• Assaisonnements Culinaires\n• Snacks Apéritifs\n• Plats Préparés\n• Produits Surgelés"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Granulométrie sur Demande"],
          "packaging": "Sacs Kraft de 25 kg • Vrac et détail",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-corianderleaf": {
        "name": "Feuilles de Coriandre en Poudre (Coriander Leaf Powder)",
        "desc": "Poudre de feuilles de coriandre fraîche séchées avec soin pour capturer l'arôme vert éclatant et la fraîcheur aromatique de l'herbe fraîche.",
        "details": {
          "applications": "• Potages et Sauces\n• Mélanges d'Épices\n• Vinaigrettes et Marinades\n• Snacks Salés\n• Industrie Alimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Granulométrie sur Demande"],
          "packaging": "Sacs Kraft de 25 kg • Emballage personnalisé",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "vp-mintpowder": {
        "name": "Menthe en Poudre (Mint Powder)",
        "desc": "Feuilles de menthe soigneusement séchées pour conserver toute leur fraîcheur mentholée, idéales pour thés, chutneys, sauces et mélanges digestifs.",
        "details": {
          "applications": "• Assaisonnements Culinaires\n• Thés et Infusions\n• Sauces et Chutneys\n• Confiserie et Desserts\n• Snacks Salés\n• Soins de Santé"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Mouture Moyenne", "Granulométries Dédiées"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 10 kg • 20 kg • 25 kg • Emballage personnalisé",
          "purity": "100% Pure Menthe - Sans colorant, arôme ni conservateur synthétique.",
          "grade": "Grade Alimentaire / Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      /* ==================== 3. DEHYDRATED FRUIT POWDERS ==================== */
      "fp-banana": {
        "name": "Banane en Poudre (Banana Powder)",
        "desc": "Élaborée à partir de bananes mûres sélectionnées, délicatement déshydratées et finement broyées pour préserver leur douceur naturelle, leur arôme et leur valeur nutritive. Très utilisée en agroalimentaire, boissons, pâtisserie, nutraceutique et alimentation infantile.",
        "details": {
          "applications": "• Compléments Alimentaires & Nutraceutiques\n• Aliments Infantiles et Bouillies\n• Smoothies et Boissons Fonctionnelles\n• Boulangerie et Pâtisserie\n• Produits Laitiers et Glaces\n• Préparations Instantanées\n• Céréales du Petit-Déjeuner\n• Industrie Agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Granulométries Dédiées sur Demande"],
          "packaging": "Sacs papier Kraft multicouches de 25 kg • Emballage vrac et détail",
          "purity": "Qualité Exportation Supérieure • Élaboration Hygiénique",
          "grade": "Grade Alimentaire Premium",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-mango": {
        "name": "Mangue en Poudre (Mango Powder)",
        "desc": "Préparée à partir de mangues mûres de première qualité, déshydratées avec soin et micronisées pour conserver leur parfum tropical, leur belle robe dorée, leur douceur naturelle et leur richesse vitaminique.",
        "details": {
          "applications": "• Boissons et Smoothies\n• Boulangerie et Pâtisserie\n• Produits Laitiers et Glaces\n• Compléments Alimentaires & Nutraceutique\n• Desserts et Entremets\n• Céréales du Petit-Déjeuner\n• Industrie Agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Vergers de Ratnagiri et Sud de l'Inde",
          "availableForms": ["Poudre Fine", "Granulométries Dédiées"],
          "packaging": "Sachets sous vide en aluminium dans cartons d'expédition",
          "purity": "Poudre atomisée 100% issue de purée de fruits biologiques",
          "grade": "Grade A pour Aliments et Boissons",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-pineapple": {
        "name": "Ananas en Poudre (Pineapple Powder)",
        "desc": "Ananas atomisé (spray-dried) produit à partir d'ananas mûrs sélectionnés afin de conserver leur saveur acidulée, leur bouquet exotique, leur teinte dorée et leur bromélaïne naturelle. Très prisé pour les jus, entremets et compléments diététiques.",
        "details": {
          "applications": "• Boissons Instantanées et Smoothies\n• Compléments Alimentaires & Nutraceutique\n• Pâtisserie et Confiserie\n• Produits Laitiers et Glacerie\n• Préparations Prêtes à l'Emploi\n• Desserts Fruités\n• Céréales du Petit-Déjeuner\n• Industrie Agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Kerala et Nord-Est de l'Inde",
          "availableForms": ["Poudre Fine Atomisée (Spray-Dried)", "Poudre Lyophilisée (Freeze-Dried)", "Granulométries Dédiées"],
          "packaging": "Sacs Kraft de 25 kg avec doublure polyéthylène de qualité alimentaire • Conditionnement sous vide sous aluminium pour export • Formats détail disponibles",
          "purity": "100% Pur Fruit d'Ananas • Sans colorant artificiel • Sans conservateur • Sans sucre ajouté",
          "grade": "Grade Premium pour Aliments et Boissons",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-papaya": {
        "name": "Papaye en Poudre (Papaya Powder)",
        "desc": "Poudre de papaye déshydratée de qualité supérieure obtenue à partir de fruits mûrs rigoureusement triés. Traitée sous un contrôle hygiénique strict pour préserver sa couleur lumineuse, sa saveur suave et sa papaïne digestive naturelle.",
        "details": {
          "applications": "• Formulations d'Aliments et Boissons\n• Smoothies et Boissons Santé\n• Pâtisserie et Confiserie\n• Desserts et Préparations Instantanées\n• Sauces, Vinaigrettes et Assaisonnements\n• Nutraceutique et Aliments Fonctionnels\n• Ingrédients pour l'Industrie Alimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Granulométrie sur Demande", "Conditionnement vrac / marque blanche"],
          "packaging": "• Sachets Doypack de 100 g / 250 g / 500 g / 1 kg • Sacs vrac de 5 kg / 10 kg / 20 kg / 25 kg • Emballages laminés étanches qualité alimentaire",
          "purity": "100% Pure Papaye en Poudre • Sans colorant ni conservateur artificiel",
          "grade": "Grade Alimentaire / Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-guava": {
        "name": "Goyave en Poudre (Guava Powder)",
        "desc": "Poudre issue de goyaves mûres fraîches, atomisée pour restituer intact son arôme tropical captivant, sa coloration douce et sa remarquable concentration en vitamine C et fibres alimentaires.",
        "details": {
          "applications": "• Boissons et Smoothies\n• Compléments Alimentaires & Nutraceutique\n• Boulangerie et Pâtisserie\n• Produits Laitiers et Glaces\n• Desserts Fruités\n• Céréales du Matin\n• Aliments Fonctionnels"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde (Maharashtra et Andhra Pradesh)",
          "availableForms": ["Poudre Fine Atomisée", "Poudre Lyophilisée sur Commande", "Granulométries Dédiées"],
          "packaging": "Sacs Kraft de 25 kg avec doublure alimentaire • Sachets sous vide en aluminium pour export • Formats détail disponibles",
          "purity": "100% Pure Goyave en Poudre • Sans additif • Sans sucre ajouté",
          "grade": "Grade Premium pour Aliments et Boissons",
          "minOrder": "500 Kilogrammes"
        }
      },
      "fp-pomegranate": {
        "name": "Grenade en Poudre (Pomegranate Powder)",
        "desc": "Élaborée à partir de grains de grenade mûrs atomisés afin de sauvegarder leur teinte rubis inimitable, leur saveur gourmande et leur richesse prodigieuse en polyphénols antioxydants.",
        "details": {
          "applications": "• Boissons et Préparations pour Smoothies\n• Nutraceutique et Protection Cellulaire\n• Pâtisserie et Confiserie\n• Glaces et Yaourts\n• Mélanges Instantanés\n• Céréales et Barres Énergétiques\n• Industrie Agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde (Maharashtra et Gujarat)",
          "availableForms": ["Poudre Fine Atomisée", "Poudre Lyophilisée sur Demande", "Granulométries Dédiées"],
          "packaging": "Sacs Kraft de 25 kg avec poche intérieure alimentaire • Conditionnement sous vide aluminium",
          "purity": "100% Pur Fruit de Grenade • Sans colorant ni conservateur",
          "grade": "Grade Premium pour Aliments et Boissons",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-amla": {
        "name": "Amla en Poudre (Indian Gooseberry Powder)",
        "desc": "Poudre pure d'amla (groseille indienne) issue de fruits déshydratés de première sélection. Restitue sa saveur astringente et acidulée distinctive, avec une concentration exceptionnelle en vitamine C naturelle et tanins protecteurs.",
        "details": {
          "applications": "• Boissons Bien-être & Santé\n• Jus Détox et Smoothies Verts\n• Formulations Ayurvédiques et Phytothérapie\n• Nutraceutique et Compléments Alimentaires\n• Thés et Tisanes\n• Cosmétique et Soins Capillaires"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine d'Amla", "Granulométrie sur Mesure", "Approvisionnement en vrac et marque blanche"],
          "packaging": "Sachets de 100 g / 250 g / 500 g / 1 kg • Sacs de 5 kg / 10 kg / 20 kg / 25 kg • Sacs Kraft avec doublure hermétique",
          "purity": "100% Poudre d'Amla — Sans colorant, arôme ni conservateur synthétique",
          "grade": "Grade Alimentaire / Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-strawberry": {
        "name": "Fraise en Poudre (Strawberry Powder)",
        "desc": "Poudre de fraises fraîches déshydratées récoltées manuellement. Conserve l'arôme gourmand, la teinte rouge appétissante et la fraîcheur authentique du fruit frais.",
        "details": {
          "applications": "• Smoothies, Milkshakes et Boissons Santé\n• Préparations de Boissons Instantanées\n• Pâtisserie et Confiserie\n• Glaces, Yaourts et Produits Laitiers\n• Chocolaterie et Entremets\n• Barres de Céréales et Muesli\n• Fourrages Fruités et Coulis\n• Formulations Nutraceutiques"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde (Vergers de Mahabaleshwar)",
          "availableForms": ["Poudre Fine de Fraise", "Granulométrie sur Mesure", "Marque de distributeur disponible"],
          "packaging": "Doypack de 100 g à 1 kg • Sacs vrac de 5 kg à 25 kg • Sachets barrière certifiés contact alimentaire",
          "purity": "100% Pure Fraise — Sans colorant, arôme ni conservateur",
          "grade": "Grade Alimentaire / Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-apple": {
        "name": "Pomme en Poudre (Apple Powder)",
        "desc": "Pomme déshydratée et micropulvérisée à partir de pommes fraîches soigneusement triées. Apporte une saveur fruitée douce, des arômes chaleureux et de la pectine soluble bénéfique.",
        "details": {
          "applications": "• Smoothies et Boissons\n• Boulangerie, Biscuits et Moelleux\n• Desserts, Glaces et Yaourts\n• Céréales et Granolas\n• Aliments pour Bébés\n• Nutraceutique\n• Fourrages et Compotes"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde (Himachal Pradesh et Cachemire)",
          "availableForms": ["Poudre Fine de Pomme", "Granulométrie sur Demande", "Livraison en vrac"],
          "packaging": "Sachets de 100 g / 250 g / 500 g / 1 kg • Sacs de 5 kg / 10 kg / 20 kg / 25 kg",
          "purity": "100% Pur Fruit de Pomme",
          "grade": "Grade Alimentaire / Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-orange": {
        "name": "Orange en Poudre (Orange Powder)",
        "desc": "Poudre d'orange naturelle préparée à partir d'oranges juteuses sélectionnées, restituant leur parfum hespéridé vif, leur douce acidité et toute leur fraîcheur revigorante.",
        "details": {
          "applications": "• Smoothies et Boissons Rafraîchissantes\n• Pâtisserie, Cakes et Confiserie\n• Boissons Instantanées en Poudre\n• Glaces et Yaourts\n• Sauces et Vinaigrettes Ciselées\n• Assaisonnements et Glaçages\n• Aliments Fonctionnels"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde (Vergers de Nagpur)",
          "availableForms": ["Poudre Fine d'Orange", "Granulométrie sur Demande", "Marque blanche"],
          "packaging": "Sachets de 100 g à 1 kg • Sacs de 5 kg à 25 kg • Sacs Kraft avec barrière protectrice",
          "purity": "100% Orange en Poudre — Sans additif chimique",
          "grade": "Grade Alimentaire / Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-lemon": {
        "name": "Citron en Poudre (Lemon Powder)",
        "desc": "Poudre de citron pur déshydraté obtenue à partir de citrons frais pressés. Offre une acidité nette et vivifiante, un parfum zesté intense et une solubilité totale pour l'agroalimentaire.",
        "details": {
          "applications": "• Boissons Instantanées et Citronnades\n• Tisanes et Boissons Bien-être\n• Mousses, Glaces et Entremets\n• Sauces, Marinades et Vinaigrettes\n• Mélanges d'Épices et Assaisonnements Salés\n• Snacks et Boulangerie"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine de Citron", "Granulométrie sur Mesure", "Conditionnement commercial"],
          "packaging": "Sachets de 100 g à 1 kg • Sacs d'expédition de 5 kg à 25 kg",
          "purity": "100% Pur Citron en Poudre — Garanti sans colorant ni conservateur",
          "grade": "Grade Alimentaire / Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-dragonfruit": {
        "name": "Fruit du Dragon / Pitaya en Poudre (Dragon Fruit Powder)",
        "desc": "Poudre naturelle de pitaya rouge obtenue par déshydratation sous basse température pour conserver sa magnifique couleur fuchsia éclatante, ses antioxydants et sa douceur subtile.",
        "details": {
          "applications": "• Smoothies et Smoothie Bowls\n• Cocktails et Boissons Colorées\n• Glaçages et Pâtisserie Créative\n• Desserts et Glaces\n• Confiserie Fine\n• Nutraceutique\n• Colorant Alimentaire Naturel Rose/Fuchsia"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Poudre Lyophilisée"],
          "packaging": "Conditionnements alimentaires de 1 kg • 5 kg • 10 kg • 25 kg • Emballage export dédié",
          "purity": "100% Pur Fruit de Pitaya — Sans colorant ni conservateur synthétique",
          "grade": "Grade Alimentaire / Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-jackfruit": {
        "name": "Jacquier en Poudre (Jackfruit Powder)",
        "desc": "Poudre de fruit du jacquier produite avec des fruits mûrs sélectionnés. Lavée, transformée et séchée avec soin pour préserver son parfum exotique suave et ses qualités nutritionnelles.",
        "details": {
          "applications": "• Boulangerie et Pâtisserie\n• Smoothies et Boissons Exotiques\n• Flans, Glaces et Desserts\n• Mélanges Nutritifs\n• Préparations Culinaires Instantanées"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde (Régions productrices d'excellence)",
          "availableForms": ["Poudre Fine", "Poudre Lyophilisée"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg • Emballage export étanche anti-humidité",
          "purity": "100% Pur Jacquier • Sans arôme ni conservateur synthétique",
          "grade": "Grade Alimentaire • Qualité Export • Adapté B2B et industrie",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-chikoo": {
        "name": "Sapotille en Poudre (Chikoo / Sapota Powder)",
        "desc": "Poudre fine issue de sapotilles (chikoo) mûries naturellement. Conserve les notes caramélisées maltées, la douceur gourmande et les oligo-éléments de ce fruit tropical réputé.",
        "details": {
          "applications": "• Milkshakes et Smoothies\n• Boissons Lactées Gourmandes\n• Desserts Traditionnels\n• Glaces Artisanales\n• Pâtisserie et Biscuiterie\n• Mélanges Nutritionnels\n• Aromatisation Naturelle"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Poudre Lyophilisée"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 25 kg • Conditionnement en vrac",
          "purity": "100% Pure Sapotille en Poudre • Exempte d'additifs de synthèse",
          "grade": "Grade Alimentaire • Grade Premium • Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-coconut": {
        "name": "Noix de Coco en Poudre (Coconut Powder)",
        "desc": "Poudre de noix de coco supérieure issue de noix fraîches sélectionnées, offrant une texture veloutée, un parfum enivrant, des acides gras sains (TCM) et une saveur authentique.",
        "details": {
          "applications": "• Pâtisserie et Biscuiterie\n• Confiserie et Bonbons\n• Chocolaterie et Ganaches\n• Currys et Sauces Asiatiques\n• Boissons au Lait de Coco\n• Mélanges Instantanés"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Granulométrie sur Mesure selon Cahier des Charges"],
          "packaging": "Sacs PP de 25 kg avec poche intérieure • Marque blanche et formats détail disponibles",
          "purity": "100% Noix de Coco • Sans colorant ni conservateur ajouté",
          "grade": "Grade Alimentaire • Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-fig": {
        "name": "Figue en Poudre (Fig Powder)",
        "desc": "Poudre de figue produite à partir de figues séchées naturellement au soleil. Apporte des fibres solubles de haute qualité, une douceur raffinée et une richesse minérale idéale pour l'alimentation saine.",
        "details": {
          "applications": "• Smoothies et Boissons d'Avoine\n• Milkshakes Santé\n• Boulangerie Complète et Biscuits Diététiques\n• Confiserie\n• Desserts\n• Boissons Énergétiques\n• Petits Pots et Bouillies pour Bébés"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Poudre Lyophilisée"],
          "packaging": "Sacs de 25 kg qualité alimentaire avec doublure hermétique • Emballage sur mesure",
          "purity": "100% Pure Figue en Poudre • Sans sucre ajouté • Sans colorant ni conservateur",
          "grade": "Grade Alimentaire • Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "fp-watermelon": {
        "name": "Pastèque en Poudre (Watermelon Powder)",
        "desc": "Pastèque 100% naturelle déshydratée sous température contrôlée pour sauvegarder sa fraîcheur fruitée, sa robe rose tendre, sa citrulline et sa délicieuse douceur sucrée.",
        "details": {
          "applications": "• Boissons Sportives et Smoothies\n• Mélanges pour Boissons Instantanées\n• Desserts Frais et Sorbets\n• Pâtisserie Légère\n• Formulations Nutraceutiques\n• Cosmétique et Soins Cutanés"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Poudre Lyophilisée"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage personnalisé",
          "purity": "100% Pastèque en Poudre, sans additifs artificiels • Pureté typique : ≥99%",
          "grade": "Grade Alimentaire • Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },

      /* ==================== 4. MORINGA PRODUCTS ==================== */
      "m-leaf-powder": {
        "name": "Feuilles de Moringa en Poudre (Moringa Leaf Powder)",
        "desc": "Poudre micronisée de feuilles sélectionnées de Moringa oleifera. Idéale pour les applications en diététique, boissons fonctionnelles, bien-être et herboristerie moderne.",
        "details": {
          "applications": "• Smoothies et Jus Verts\n• Boissons Nutritionnelles\n• Compléments Alimentaires & Bien-être\n• Aliments Fonctionnels\n• Bouillons, Veloutés et Sauces\n• Nutraceutique\n• Formulations de Phytothérapie"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Granulométrie sur Demande", "Poudre en Vrac"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg et 25 kg",
          "purity": "100% Pure Poudre de Feuilles de Moringa",
          "grade": "Grade Alimentaire / Qualité Exportation",
          "minOrder": "200 Kilogrammes"
        }
      },
      "m-leaf-flakes": {
        "name": "Flocons de Feuilles de Moringa (Moringa Leaf Flakes)",
        "desc": "Feuilles entières de moringa séchées sous conditions maîtrisées et concassées en flocons, conservant leur couleur vert prairie et leur fraîcheur aromatique naturelle.",
        "details": {
          "applications": "• Thés et Infusions de Plantes\n• Potages et Bouillons\n• Assaisonnements Culinaires\n• Préparations Agroalimentaires\n• Produits Diététiques\n• Mélanges Nutraceutiques"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Flocons Déshydratés", "Calibre sur Mesure"],
          "packaging": "De 100 g à 25 kg",
          "purity": "100% Pur Moringa",
          "grade": "Grade Alimentaire / Qualité Exportation",
          "minOrder": "200 Kilogrammes"
        }
      },
      "m-tea": {
        "name": "Infusion de Moringa (Moringa Tea)",
        "desc": "Feuilles de moringa triées et coupées pour infusion pure ou pour servir de base haut de gamme aux mélanges de tisanes bien-être.",
        "details": {
          "applications": "• Mélanges d'Infusions de Plantes\n• Boissons de Bien-être\n• Sachets de Thé (Pyramidaux / Standards)\n• Feuilles de Thé en Vrac\n• Boissons Fonctionnelles Prêtes à Boire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Feuilles Entières Vrac", "Coupe Spéciale Sachet (Cut & Sifted)", "Grade Pyramidal"],
          "packaging": "Sachets pour vente au détail, sachets individuels et sacs vrac",
          "purity": "100% Pur Moringa",
          "grade": "Grade Alimentaire / Qualité Exportation",
          "minOrder": "200 Kilogrammes"
        }
      },
      "m-seed-powder": {
        "name": "Graines de Moringa en Poudre (Moringa Seed Powder)",
        "desc": "Poudre fine issue de graines sélectionnées de moringa, convenant aux compléments nutraceutiques, aux formulations cosmétiques et aux applications de purification.",
        "details": {
          "applications": "• Formulations Nutraceutiques\n• Aliments Fonctionnels\n• Recherche et Développement d'Ingrédients Actifs\n• Formulations Traditionnelles de Plantes"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre Fine", "Spécifications Techniques Dédiées"],
          "packaging": "1 kg, 5 kg, 10 kg et 25 kg",
          "purity": "100% Pur Moringa",
          "grade": "Grade Alimentaire / Industriel selon usage",
          "minOrder": "200 Kilogrammes"
        }
      },
      "m-seeds": {
        "name": "Graines de Moringa (Moringa Seeds)",
        "desc": "Graines entières de moringa nettoyées, calibrées et originaires d'Inde, parfaites pour la culture agricole, l'extraction d'huile vierge ou les usages industriels.",
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Graines Entières", "Graines Triées et Calibrées"],
          "packaging": "1 kg, 5 kg, 10 kg, 25 kg et conditionnements de gros personnalisés",
          "purity": "100% Pur Moringa",
          "grade": "Qualité Exportation",
          "minOrder": "200 Kilogrammes"
        }
      },
      "m-seed-oil": {
        "name": "Huile de Graines de Moringa (Moringa Seed Oil / Ben Oil)",
        "desc": "Huile vierge de première pression à froid extraite de graines de moringa. Remarquable pour sa stabilité à l'oxydation, sa concentration en acide oléique et ses vertus dermo-cosmétiques de prestige.",
        "details": {
          "applications": "• Soins du Visage et du Corps\n• Cosmétique Anti-Âge et Hydratation Cutanée\n• Soins Capillaires et Sérums Cheveux\n• Savons Artisanaux et Huiles de Massage\n• Élaboration d'Élixirs Botaniques Purs"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Huile Filtrée Pressée à Froid", "Grades Raffinés selon Spécifications"],
          "packaging": "Flacons de 100 ml, 250 ml, 500 ml, 1 L, 5 L et fûts industriels",
          "purity": "100% Pure Huile de Moringa",
          "grade": "Grade Cosmétique / Grade Industriel",
          "minOrder": "200 Kilogrammes"
        }
      },
      "m-leaf-extract": {
        "name": "Extrait de Feuilles de Moringa (Moringa Leaf Extract)",
        "desc": "Extrait concentré et standardisé de feuilles de moringa, conçu spécifiquement pour l'encapsulation, les comprimés et les aliments fonctionnels.",
        "details": {
          "applications": "• Nutraceutiques\n• Compléments Alimentaires\n• Aliments Fonctionnels\n• Formules Botaniques\n• Concentrés pour Boissons Santé"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Extrait en Poudre", "Spécifications Standardisées sur Mesure"],
          "packaging": "1 kg, 5 kg, 10 kg et 25 kg",
          "purity": "100% Pur Moringa",
          "grade": "Grade Nutraceutique / Grade Alimentaire",
          "minOrder": "200 Kilogrammes"
        }
      },
      "m-capsules": {
        "name": "Gélules et Comprimés de Moringa (Moringa Capsules / Tablets)",
        "desc": "Compléments nutritionnels formulés à base de moringa pur, fabriqués sous strictes normes de bonnes pratiques de fabrication (BPF / GMP) pour marques et laboratoires.",
        "details": {
          "applications": "• Compléments Alimentaires Quotidiens\n• Produits de Vitalité et Bien-être\n• Marques Blanches pour Laboratoires Nutraceutiques"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Gélules Végétales", "Comprimés"],
          "packaging": "Flacons, piluliers et blisters sécurisés",
          "purity": "100% Pur Moringa",
          "grade": "Grade Complément Alimentaire",
          "minOrder": "100 Kilogrammes"
        }
      },

      /* ==================== 5. SEEDS CATEGORY ==================== */
      "sd-flax": {
        "name": "Graines de Lin (Flax Seeds)",
        "desc": "Graines de lin (Linum usitatissimum) réputées pour leur profil nutritionnel d'exception : acides gras oméga-3 (ALA), fibres solubles et insolubles, protéines végétales et lignanes antioxydantes. Nettoyées avec précision par tri optique Sortex pour satisfaire les normes de pureté internationales les plus rigoureuses.",
        "details": {
          "applications": "• Boulangerie, Pains Spéciaux et Biscuiterie\n• Céréales du Matin, Granola et Muesli\n• Compléments Alimentaires et Smoothies Protéinés\n• Pression à Froid d'Huile de Lin Vierge\n• Aliments Santé et Nutrition Animale\n• Industrie Agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Graines de Lin Entières", "Lin Brun", "Lin Doré", "Farine / Poudre de Lin", "Huile Pressée à Froid"],
          "packaging": "Sacs PP de 25 kg et 50 kg • Sacs en papier Kraft contact alimentaire • Big Bags (500-1000 kg) • Formats détail disponibles",
          "purity": "• 99% à 99.99% • Humidité : 8% Maximum",
          "grade": "Nettoyage Mécanique • Tri Optique Sortex • Qualité Exportation",
          "minOrder": "500 Kilogrammes"
        }
      },
      "sd-pumpkin": {
        "name": "Graines de Courge (Pumpkin Seeds / Pepitas)",
        "desc": "Graines de courge décortiquées de qualité supérieure, riches en magnésium, zinc, acides gras insaturés et protéines végétales. Calibrées et prêtes pour la consommation directe, le grillage ou l'incorporation en boulangerie.",
        "details": {
          "applications": "• Snacks Sains et Mélanges Apéritifs\n• Boulangerie Artisanale et Pains Gourmets\n• Granolas et Barres Énergétiques\n• Topping pour Salades et Veloutés\n• Nutraceutique\n• Pression d'Huile de Pépins de Courge\n• Industrie Agroalimentaire",
          "keyFeatures": "• Riche en Protéines et Bonnes Graisses\n• Source Privilégiée de Magnésium et Zinc\n• Calibre Homogène et Haute Pureté\n• Traitement Sous Hygiène Contrôlée\n• Qualité Conforme aux Normes Internationales d'Exportation\n• Approvisionnement en Vrac avec Conditionnement Personnalisé"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Graines avec Coque", "Graines Décortiquées (Kernels GWS / Shine Skin)", "Crues", "Grillées"],
          "packaging": "Sacs de 10 kg et 25 kg • Sacs PP de 50 kg • Big Bags • Emballage détail",
          "purity": "• 99% à 99.99% • Humidité : 8% Maximum",
          "grade": "Nettoyage Sortex • Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "sd-sesame": {
        "name": "Graines de Sésame (Sesame Seeds)",
        "desc": "Graines de sésame (Sesamum indicum) réputées pour leur haute teneur en huile, leur goût toasté exquis, leur calcium, fer et antioxydants naturels (sésamol). Calibrées par tri optique pour répondre aux cahiers des charges les plus exigeants du tahini, de la boulangerie et du grand export.",
        "details": {
          "applications": "• Boulangerie, Pains Burgers et Bagels\n• Fabrication de Tahini et Halva\n• Extraction d'Huile de Sésame\n• Snacks et Barres au Sésame\n• Mélanges d'Épices (Zaatar, Gomasio, Furikake)\n• Cuisine Asiatique et Gastronomie\n• Alimentation Santé"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Sésame Blanc Naturel", "Sésame Blanc Décortiqué (Hulled)", "Sésame Noir", "Sésame Brun", "Sésame Grillé", "Huile de Sésame"],
          "packaging": "Sacs de 10 kg, 25 kg et 50 kg • Sacs laminés PEHD • Sacs Kraft • Big Bags",
          "purity": "• 99% à 99.99% • Humidité : Max 8% • Impuretés : Max 1%",
          "grade": "Nettoyage Sortex • Qualité Exportation",
          "minOrder": "500 Kilogrammes"
        }
      },
      "sd-sunflower": {
        "name": "Graines de Tournesol (Sunflower Seeds)",
        "desc": "Pépins de tournesol (Helianthus annuus) sélectionnés pour leur goût subtil de noisette et leur apport généreux en vitamine E, acides gras insaturés cardio-protecteurs et protéines.",
        "details": {
          "applications": "• Snacks Gourmands & Sains\n• Boulangerie Complète et Pâtisserie\n• Muesli, Granola et Céréales\n• Barres Nutritionnelles\n• Salades et Cuisine Créative\n• Pression d'Huile de Tournesol\n• Alimentation Oisellerie et Animale",
          "keyFeatures": "• Riche en Vitamine E et Acides Gras Insaturés\n• Haute Teneur en Protéines et Fibres\n• Calibre Régulier et Qualité Supérieure\n• Traitement Hygiénique Contrôlé\n• Conformité aux Standards d'Exportation Mondiaux"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Graines avec Coque", "Graines Décortiquées (Kernels)", "Crues", "Grillées", "Grillées Salées", "Huile de Tournesol"],
          "packaging": "Sacs de 10 kg, 25 kg et 50 kg • Sacs papier Kraft • Big Bags",
          "purity": "• 99% à 99.99% • Humidité : Max 8% • Impuretés : Max 1%",
          "grade": "Nettoyage Sortex • Qualité Exportation",
          "minOrder": "500 Kilogrammes"
        }
      },
      "sd-chia": {
        "name": "Graines de Chia (Chia Seeds)",
        "desc": "Graines de chia (Salvia hispanica) à densité nutritive exceptionnelle, riches en oméga-3 végétaux, fibres solubles mucilagineuses, calcium, phosphore et antioxydants. Produit naturel sans gluten, minutieusement trié et d'une pureté absolue.",
        "details": {
          "applications": "• Superaliments et Smoothies\n• Boissons aux Graines de Chia et Jus Vivifiants\n• Boulangerie Sans Gluten\n• Granolas et Céréales\n• Barres Énergétiques\n• Puddings et Desserts Sains\n• Compléments Alimentaires"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Chia Noire Entière", "Chia Blanche Entière", "Chia Biologique", "Farine / Poudre de Chia", "Huile de Chia"],
          "packaging": "Sacs de 10 kg et 25 kg • Sacs Kraft • Big Bags • Emballage au détail disponible",
          "purity": "• 99% à 99.99% • Humidité : Max 8% • Impuretés : Max 1%",
          "grade": "Nettoyage Sortex • Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "sd-watermelon": {
        "name": "Graines de Pastèque (Watermelon Seeds)",
        "desc": "Pépins de pastèque comestibles (Citrullus lanatus), très nutritifs et prisés pour leur teneur remarquable en protéines, minéraux essentiels (magnésium, fer) et lipides sains. Utilisés en pâtisserie traditionnelle, apéritifs et diététique.",
        "details": {
          "applications": "• Snacks Sains et Graines Grillées Apéritives\n• Boulangerie et Confiserie\n• Barres Énergétiques et Mélanges de Fruits Secs\n• Céréales et Mueslis\n• Topping pour Salades\n• Pâtisseries Traditionnelles Indiennes (Mithai)\n• Compléments et Nutrition Sportive"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Avec Coque", "Graines Décortiquées (Kernels)", "Crues", "Grillées", "Salées", "Huile de Graines de Pastèque"],
          "packaging": "Sacs de 10 kg, 25 kg et 50 kg • Sacs Kraft • Big Bags",
          "purity": "• 99% à 99.99% • Humidité : Max 8% • Impuretés : Max 1%",
          "grade": "Nettoyage Sortex • Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },
      "sd-basil": {
        "name": "Graines de Basilic / Sabja (Basil Seeds / Sabja)",
        "desc": "Graines de basilic doux (Ocimum basilicum), traditionnellement appelées graines de Sabja. Célèbres pour leurs vertus rafraîchissantes ayurvédiques, leurs fibres mucilagineuses gélifiantes, leur apport en fer et leurs antioxydants. Incontournables pour les boissons fraîches, desserts et cures minceur.",
        "details": {
          "applications": "• Boissons Rafraîchissantes & Fonctionnelles\n• Falooda et Desserts Traditionnels\n• Smoothies et Jus Détox\n• Nappage de Glaces et Yaourts\n• Boulangerie Santé\n• Compléments en Fibres et Gestion du Poids\n• Industrie Agroalimentaire et Boissons"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Graines de Basilic Entières (Sabja)", "Graines Noires Triées", "Nettoyage Mécanique", "Tri Optique Sortex", "Biologiques", "Poudre de Graines de Basilic"],
          "packaging": "Sacs de 10 kg et 25 kg • Sacs papier Kraft • Formats détail disponibles",
          "purity": "• 99% à 99.99% • Humidité : Max 8% • Impuretés : Max 1%",
          "grade": "Nettoyage Sortex • Qualité Exportation",
          "minOrder": "100 Kilogrammes"
        }
      },

      /* ==================== 6. DEHYDRATED VEGETABLES ==================== */
      "dv-onion": {
        "name": "Oignon Déshydraté (Dehydrated Onion)",
        "desc": "Oignon déshydraté de première qualité produit à partir d'oignons frais rigoureusement sélectionnés. La déshydratation préserve le parfum piquant et la saveur caractéristique de l'oignon, assurant une longue durée de conservation et un stockage aisé.",
        "details": {
          "applications": "• Largement utilisé dans la transformation agroalimentaire, les plats instantanés, potages, sauces, bouillons, mélanges d'assaisonnement, snacks apéritifs, plats cuisinés, mélanges d'épices, pour l'hôtellerie, la restauration et les fabrications industrielles."
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – issu des terroirs réputés de culture d'oignons",
          "availableForms": ["Flocons d'Oignon Déshydraté", "Oignon Haché (Chopped)", "Oignon Émincé Fin (Minced)", "Granulés d'Oignon", "Oignon en Poudre"],
          "packaging": "Emballages alimentaires de 5 kg, 10 kg, 20 kg et 25 kg ou emballages en vrac personnalisés avec doublure étanche anti-humidité",
          "purity": "100% Pur Oignon • Préserve sa saveur et son arôme naturels",
          "grade": "Grade Alimentaire, Qualité Export • Découpes et maillages sur mesure",
          "minOrder": "100 Kilogrammes"
        }
      },
      "dv-garlic": {
        "name": "Ail Déshydraté (Dehydrated Garlic)",
        "desc": "Produit à partir de gousses d'ail frais calibrées qui sont épluchées, découpées, séchées et conditionnées sous strictes conditions d'hygiène. Conserve le parfum caractéristique, la saveur puissante et les vertus de l'ail frais avec une excellente stabilité de stockage.",
        "details": {
          "applications": "• Industrie Agroalimentaire\n• Mélanges d'Épices et Assaisonnements\n• Plats Prêts à Consommer et Prêts à Cuisiner\n• Veloutés, Soupes et Sauces\n• Snacks et Biscuits Salés\n• Nouilles et Pâtes Instantanées\n• Charcuterie et Produits Carnés\n• Pickles, Condiments et Marinades\n• Restauration Collective et Traiteurs"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde (Approvisionnement Gujarat, Madhya Pradesh et Rajasthan)",
          "availableForms": ["Flocons d'Ail (Flakes)", "Ail Émincé (Minced)", "Granulés d'Ail", "Ail en Poudre", "Ail Haché (Chopped)", "Ail Concassé (Kibbled)"],
          "packaging": "Sachets PE de 10 kg • Cartons d'expédition ondulés de 20 kg • Sacs PEHD de 25 kg • Sacs Kraft avec doublure • Marque propre et emballage vrac",
          "purity": "100% Pur Ail • Élaboration Hygiénique",
          "grade": "Grade Exportation Premium • Grade A • Grade Standard • Spécifications Personnalisées",
          "minOrder": "100 Kilogrammes"
        }
      },
      "dv-ginger": {
        "name": "Gingembre Déshydraté (Dehydrated Ginger)",
        "desc": "Gingembre déshydraté de première qualité obtenu à partir de rhizomes frais soigneusement sélectionnés. Traité et séché sous contrôle d'hygiène pour préserver sa chaleur piquante, son arôme chaleureux, sa couleur et ses principes digestifs.",
        "details": {
          "applications": "• Mélanges d'épices et fabrications de masalas\n• Thés au gingembre et boissons instantanées\n• Soupes, ragoûts et marinades\n• Pâtisserie, biscuits, pain d'épices et confiserie\n• Plats cuisinés déshydratés\n• Assaisonnements pour snacks\n• Formules herboristes et infusions santé\n• Ingrédients pour l'industrie agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde — issu de terroirs d'excellence et transformé sous hygiène stricte",
          "availableForms": ["Gingembre en Poudre", "Flocons de Gingembre", "Granulés de Gingembre", "Tranches de Gingembre", "Morceaux Concassés"],
          "packaging": "1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Emballage personnalisé avec marque blanche disponible",
          "purity": "Couleur, arôme et saveur homogènes • Faible taux d'humidité résiduelle",
          "grade": "Grade Exportation Supérieur • Grade Alimentaire • COA et analyses de laboratoire délivrés",
          "minOrder": "100 Kilogrammes"
        }
      },
      "dv-tomato": {
        "name": "Tomate Déshydratée (Dehydrated Tomato)",
        "desc": "Tomates saines de première sélection, lavées, découpées et déshydratées sous conditions thermiques contrôlées pour sauvegarder leur éclat rouge, leur saveur umami naturelle, leur arôme et leur teneur en lycopène.",
        "details": {
          "applications": "• Préparations de soupes, sauces, bouillons, repas instantanés, garnitures de pizzas, pâtes, assaisonnements, plats préparés, snacks et mélanges d'épices.",
          "shelfLifeStorage": "• Durée de conservation : Généralement de 12 à 18 mois dans un endroit frais et sec en emballage hermétique.\n• Stockage : Conserver à l'abri des rayons du soleil et de l'humidité."
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Flocons de Tomate", "Tranches de Tomate", "Granulés de Tomate", "Tomate en Poudre", "Dés de Tomate"],
          "packaging": "Sacs ou cartons de 10 kg / 20 kg / 25 kg avec doublure alimentaire étanche • Emballage sur mesure",
          "purity": "100% Pure Tomate • Conserve couleur, arôme, saveur et nutriments d'origine",
          "grade": "Grade Alimentaire / Qualité Export (Spécifications adaptables)",
          "minOrder": "100 Kilogrammes"
        }
      },
      "dv-carrot": {
        "name": "Carotte Déshydratée (Dehydrated Carrot)",
        "desc": "Élaborée à partir de carottes fraîches lavées, triées, coupées et séchées délicatement pour retirer l'humidité tout en préservant leur teinte orangée naturelle, leur saveur sucrée et leur richesse en bêta-carotène.",
        "details": {
          "applications": "• Potages, veloutés et bouillons déshydratés\n• Plats instantanés et repas prêts à servir\n• Mélanges d'assaisonnement et d'épices\n• Nouilles, pâtes et garnitures cuisinées\n• Biscuits apéritifs et boulangerie salée\n• Aliments infantiles et petits pots\n• Restauration collective et industrie alimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Flocons de Carotte", "Granulés de Carotte", "Carotte en Poudre", "Rondelles de Carotte", "Cubes de Carotte (Dices)"],
          "packaging": "Emballages de 100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, et sacs vrac de 20-25 kg • Emballage certifié export",
          "purity": "Déshydratation Douce • Préserve Couleur et Saveur Naturelles",
          "grade": "Grade Alimentaire Premium • Grade Standard • Grade Industriel • Spécifications sur Mesure",
          "minOrder": "100 Kilogrammes"
        }
      },
      "dv-beetroot": {
        "name": "Betterave Déshydratée (Dehydrated Beetroot)",
        "desc": "Préparée à partir de betteraves fraîches sélectionnées, lavées, tranchées et déshydratées sous hygiène rigoureuse pour capturer leur teinte rubis profonde, leur goût doux et terreux et leurs précieux nitrates végétaux.",
        "details": {
          "applications": "• Industrie Agroalimentaire et Boissons\n• Potages, Veloutés et Bouillons\n• Pâtisserie et Boulangerie Créative\n• Smoothies, Jus et Boissons Santé\n• Mélanges d'Assaisonnements\n• Colorant Alimentaire Naturel Rouge/Pourpre\n• Plats Instantanés et Snacks\n• Formulations Nutraceutiques"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde — sélectionnée dans les meilleurs bassins agricoles sous contrôle qualité",
          "availableForms": ["Flocons de Betterave", "Betterave en Poudre", "Granulés de Betterave", "Tranches de Betterave", "Cubes de Betterave (Dices)"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Sacs export avec doublure polyéthylène",
          "purity": "Procédé Hygiénique Maîtrisé • Maintien de la Couleur et de l'Arôme Naturels",
          "grade": "Grade Alimentaire • Qualité Export • Grade Supérieur sur Demande",
          "minOrder": "100 Kilogrammes"
        }
      },
      "dv-spinach": {
        "name": "Épinard Déshydraté (Dehydrated Spinach)",
        "desc": "Feuilles d'épinards fraîches soigneusement lavées, effeuillées et déshydratées pour éliminer l'eau tout en conservant leur teinte verte intense, leur saveur herbacée, leur fer et leur chlorophylle.",
        "details": {
          "applications": "• Flocons d'Épinard\n• Granulés d'Épinard\n• Épinard en Poudre\n• Épinard Haché (Chopped)\n• Épinard Concassé (Crushed)",
          "storage": "• Conserver dans un endroit frais et sec, à l'abri de la lumière solaire directe et de l'humidité."
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde — issu de cultures sélectionnées et séché sous hygiène stricte",
          "availableForms": ["Flocons d'Épinard", "Granulés d'Épinard", "Épinard en Poudre", "Épinard Haché", "Épinard Concassé"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Emballage vrac adapté aux exigences du client",
          "purity": "Couleur Verte Vive et Arôme Naturel Préservés",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "dv-cabbage": {
        "name": "Chou Déshydraté (Dehydrated Cabbage)",
        "desc": "Élaboré à partir de chou blanc frais et sain, lavé, émincé et séché pour offrir une stabilité de conservation exemplaire et une grande praticité sans recours à la chaîne du froid.",
        "details": {
          "applications": "• Soupes instantanées et mélanges déshydratés\n• Nouilles, pâtes et repas cuisinés\n• Pickles et conserves\n• Mélanges d'épices et assaisonnements\n• Bouillons et bases culinaires\n• Snacks déshydratés\n• Boulangerie salée\n• Restauration et industrie alimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – transformé sous conditions hygiéniques à partir de choux sélectionnés",
          "availableForms": ["Flocons", "Granulés", "Poudre", "Lanières / Tranches", "Cubes"],
          "packaging": "5 kg, 10 kg, 20 kg, 25 kg, 50 kg • Emballage personnalisé disponible",
          "purity": "Nettoyé, Émincé et Déshydraté • Préserve Couleur et Saveur Naturelles",
          "grade": "Grade Alimentaire • Qualité Export • Grade Premium • Spécifications Personnalisées",
          "minOrder": "100 Kilogrammes"
        }
      },

      /* ==================== 7. DEHYDRATED FRUITS ==================== */
      "df-banana": {
        "name": "Tranches de Banane Déshydratée (Banana Slices)",
        "desc": "Préparées à partir de bananes mûres délicatement séchées pour réduire l'humidité tout en retenant la douceur fruitée naturelle, la saveur, la couleur dorée et les minéraux essentiels.",
        "details": {
          "applications": "• Céréales du petit-déjeuner\n• Granola et muesli\n• Mélanges de fruits secs (Trail mixes)\n• Produits de boulangerie et pâtisserie\n• Confiserie et chocolats\n• Snacks sains\n• Smoothies\n• Desserts\n• Aliments infantiles\n• Industrie agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – cultivé dans les régions bananières d'excellence.",
          "availableForms": ["Tranches", "Chips", "Cubes (Dices)", "Morceaux", "Flocons", "Poudre"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage en vrac",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-mango": {
        "name": "Tranches de Mangue Déshydratée (Mango Slices)",
        "desc": "Élaborées à partir de mangues mûres sélectionnées pour constituer un ingrédient stable et gourmand préservant le parfum tropical exotique, une belle nuance ambrée et une texture moelleuse.",
        "details": {
          "applications": "• Snacks et en-cas sains\n• Mélanges de fruits secs\n• Céréales et granolas\n• Pâtisserie et biscuiterie\n• Confiserie\n• Desserts et glaces\n• Smoothies et boissons\n• Boissons fruitées\n• Préparations et fourrages de fruits\n• Industrie agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – récolté dans des vergers renommés.",
          "availableForms": ["Flocons", "Lanières", "Morceaux", "Poudre", "Tranches", "Cubes", "Gros Morceaux (Chunks)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage sur mesure",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-pineapple": {
        "name": "Tranches d'Ananas Déshydraté (Pineapple Slices)",
        "desc": "Fruits mûrs séchés sous contrôle thermique doux pour offrir un ingrédient fruité à l'équilibre sucré-acidulé harmonieux et aux saveurs tropicales préservées.",
        "details": {
          "applications": "• Boulangerie et pâtisserie\n• Confiserie\n• Céréales et muesli\n• Granola\n• Mélanges de fruits secs\n• Desserts et tartes\n• Snacks\n• Boissons\n• Mélanges de fruits\n• Yaourts et entremets\n• Industrie agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – issu de plantations d'ananas de premier choix.",
          "availableForms": ["Flocons", "Gros Morceaux (Chunks)", "Poudre", "Tranches", "Cubes", "Morceaux Moyens"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage en vrac",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-apple": {
        "name": "Tranches de Pomme Déshydratée (Apple Slices)",
        "desc": "Confectionnées avec des pommes fraîches lavées et calibrées, déshydratées avec soin pour offrir un snack croustillant et savoureux aux notes aromatiques authentiques.",
        "details": {
          "applications": "• Céréales et muesli\n• Granola\n• Pâtisserie et biscuiterie\n• Confiserie\n• Mélanges de fruits secs\n• Infusions et thés aux fruits\n• Desserts\n• Compotes et fourrages de tartes\n• Sauces\n• Industrie agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – récolté dans des vergers de pommiers d'altitude.",
          "availableForms": ["Flocons", "Morceaux", "Poudre", "Tranches", "Cubes", "Dés Moyens"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage personnalisé",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-papaya": {
        "name": "Tranches de Papaye Déshydratée (Papaya Slices)",
        "desc": "Papayes mûres sélectionnées déshydratées à basse température pour offrir une texture tendre et moelleuse avec un profil sucré naturel, idéale pour mueslis et en-cas.",
        "details": {
          "applications": "• Pâtisserie et biscuiterie\n• Confiserie\n• Mélanges de fruits déshydratés\n• Céréales et muesli\n• Granola\n• Mélanges apéritifs et fruits secs\n• Desserts\n• Snacks santé\n• Boissons\n• Fabrication agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – sélectionnée dans les grandes régions productrices de papaye.",
          "availableForms": ["Flocons", "Morceaux", "Poudre", "Tranches", "Cubes (Dices)", "Lanières", "Petits Cubes"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage en vrac",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-strawberry": {
        "name": "Tranches de Fraise Déshydratée (Strawberry Slices)",
        "desc": "Fraises mûres cueillies à la main et séchées délicatement pour obtenir un ingrédient fruité d'une robe rouge profonde et d'un équilibre sucré-acidulé irrésistible.",
        "details": {
          "applications": "• Céréales et muesli\n• Granola\n• Boulangerie et pâtisserie\n• Confiserie\n• Chocolats et ganaches\n• Desserts et entremets\n• Yaourts et desserts lactés\n• Glaces artisanales\n• Smoothies et boissons\n• En-cas et snacks sains\n• Infusions fruitées"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – issue des meilleurs bassins de fraiseraies.",
          "availableForms": ["Flocons", "Moitiés (Halves)", "Poudre", "Tranches", "Cubes", "Morceaux", "Concassée"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage personnalisé",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-guava": {
        "name": "Tranches de Goyave Déshydratée (Guava Slices)",
        "desc": "Goyaves mûres déshydratées avec soin pour concevoir un ingrédient fruité stable doté d'un parfum exotique intense, de fibres végétales et d'une chair moelleuse.",
        "details": {
          "applications": "• Snacks sains\n• Mélanges de fruits secs\n• Céréales et muesli\n• Granola\n• Pâtisserie\n• Confiserie\n• Boissons et tisanes\n• Desserts\n• Smoothies\n• Industrie agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – récoltée dans les régions réputées pour leurs goyaves douces.",
          "availableForms": ["Flocons", "Morceaux Épais", "Poudre", "Tranches", "Cubes", "Morceaux"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage en vrac",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-Orange": {
        "name": "Rondelles d'Orange Déshydratée (Orange Slices)",
        "desc": "Rondelles entières d'oranges douces séchées avec délicatesse afin de préserver l'écorce aromatique, la pulpe hespéridée et un aspect visuel éclatant. Idéales pour cocktails, thés et garnitures gourmandes.",
        "details": {
          "applications": "• Thés et infusions bien-être\n• Mixologie et cocktails de prestige\n• Boulangerie et pâtisserie\n• Confiserie et chocolaterie\n• Desserts\n• Céréales et mueslis\n• Mélanges apéritifs\n• Décoration et dressage d'assiettes gastronomiques\n• Sauces à l'orange\n• Assaisonnements aux agrumes"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – cueillie dans des vergers d'agrumes sélectionnés.",
          "availableForms": ["Flocons", "Rondelles / Roues Entières (Wheels)", "Poudre", "Tranches", "Zestes (Zest)", "Morceaux", "Écorce (Peel)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage personnalisé",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-Lemon": {
        "name": "Rondelles de Citron Déshydraté (Lemon Slices)",
        "desc": "Rondelles de citrons frais déshydratées pour restituer une note aromatique nette, vivifiante et zestée dans les thés, boissons, marinades et créations de haute cuisine.",
        "details": {
          "applications": "• Infusions, thés et tisanes\n• Boissons, citronnades et mixologie\n• Pâtisserie et gâteaux\n• Confiserie\n• Assaisonnements et mélanges botaniques\n• Sauces et vinaigrettes\n• Marinades pour poissons et viandes\n• Desserts et glaçages\n• Garnitures et décorations culinaires\n• Transformation alimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – issu de terroirs réputés pour la qualité de leurs citrons.",
          "availableForms": ["Tranches", "Rondelles Entières", "Morceaux", "Zestes (Zest)", "Écorces", "Flocons", "Poudre"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage sur mesure",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-Watermelon": {
        "name": "Tranches de Pastèque Déshydratée (Watermelon Slices)",
        "desc": "Pastèque naturelle déshydratée sous température contrôlée pour constituer un encas fruité, doux et léger convenant aux snacks sains et aux créations de confiserie.",
        "details": {
          "applications": "• Snacks de fruits sains\n• Mélanges de fruits secs\n• Céréales et muesli\n• Granola\n• Confiserie\n• Pâtisserie\n• Desserts\n• Boissons\n• Mélanges de fruits\n• Industrie agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – issue de récoltes de pastèques rigoureusement contrôlées.",
          "availableForms": ["Tranches", "Cubes (Dices)", "Petits Cubes", "Morceaux", "Flocons", "Poudre"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage en vrac",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-Jackfruit": {
        "name": "Tranches de Jacquier Déshydraté (Jackfruit Slices)",
        "desc": "Fruit du jacquier mûr séché avec soin pour concevoir un snack exotique unique grâce à sa texture fibreuse agréablement moelleuse et son parfum tropical suave.",
        "details": {
          "applications": "• Snacks et en-cas\n• Mélanges de fruits secs\n• Céréales et granolas\n• Pâtisserie\n• Confiserie\n• Desserts\n• Mélanges fruités\n• Boissons\n• Industrie agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – issu de vergers traditionnels de jacquiers.",
          "availableForms": ["Tranches", "Morceaux Épais (Chunks)", "Morceaux", "Cubes", "Flocons", "Haché", "Poudre"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage en vrac",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-Amla": {
        "name": "Tranches d'Amla Déshydratée (Amla Slices)",
        "desc": "Amla (groseille indienne) séchée avec minutie pour fournir un snack botanique traditionnel réputé pour sa saveur astringente vive et sa concentration naturelle en vitamine C.",
        "details": {
          "applications": "• Produits de phytothérapie et préparations ayurvédiques\n• Aliments fonctionnels\n• Snacks santé\n• Confiserie médicinale\n• Boissons et décoctions\n• Mélanges de thés bien-être\n• Compléments alimentaires diététiques\n• Industrie de transformation alimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – récoltée dans les bassins de production d'amla sauvage et cultivée.",
          "availableForms": ["Tranches", "Morceaux", "Cubes", "Flocons", "Hachée", "Poudre"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage en vrac",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-Coconut": {
        "name": "Noix de Coco Déshydratée (Dehydrated Coconut)",
        "desc": "Noix de coco mûre séchée sous atmosphère contrôlée pour réduire l'humidité tout en sauvegardant son parfum naturel suave, ses lipides végétaux sains et sa texture croquante.",
        "details": {
          "applications": "• Boulangerie et pâtisserie\n• Confiserie et chocolaterie\n• Chocolats et barres de céréales\n• Céréales et mueslis\n• Desserts et glaces\n• Currys et cuisine traditionnelle asiatique\n• Snacks santé\n• Industrie agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – issue des meilleures cocoteraies des régions côtières.",
          "availableForms": ["Coco Râpée (Desiccated)", "Flocons (Flakes)", "Chips de Coco", "Lanières (Shreds)", "Tranches", "Cubes", "Poudre"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage en vrac",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-Kiwi": {
        "name": "Tranches de Kiwi Déshydraté (Kiwi Slices)",
        "desc": "Kiwis mûrs déshydratés pour offrir un en-cas d'un vert éclatant, au délicieux équilibre sucré-acidulé et à la texture souple et agréable.",
        "details": {
          "applications": "• Céréales et mueslis\n• Granola\n• Mélanges de fruits secs\n• Boulangerie et pâtisserie\n• Confiserie\n• Desserts et tartes\n• Yaourts et glaces\n• Smoothies\n• Snacks sains\n• Industrie agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – cultivé dans des vallées de climat tempéré.",
          "availableForms": ["Tranches", "Cubes (Dices)", "Morceaux", "Gros Morceaux", "Flocons", "Concassé", "Poudre"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage en vrac",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },
      "df-Pomegranate": {
        "name": "Grains de Grenade Déshydratée (Pomegranate Arils)",
        "desc": "Arilles de grenades mûres séchées avec minutie pour proposer un fruit sec gourmand au goût acidulé concentré et à l'abondance remarquable d'antioxydants naturels.",
        "details": {
          "applications": "• Céréales et mueslis\n• Granola\n• Mélanges de fruits secs et oléagineux\n• Pâtisserie fine\n• Confiserie et chocolats de luxe\n• Desserts gastronomiques\n• Cocktails et boissons fraîches\n• Thés et infusions de fruits\n• Snacks santé\n• Industrie agroalimentaire"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde – récolté dans des vergers de grenade d'excellence.",
          "availableForms": ["Arilles Entières", "Graines", "Morceaux", "Flocons", "Concassée", "Poudre"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Emballage en vrac",
          "purity": "Sans sucre ajouté, sulfites ni colorants",
          "grade": "Grade Alimentaire • Qualité Export • Grade Industriel / Commercial",
          "minOrder": "100 Kilogrammes"
        }
      },

      /* ==================== 8. PANCHGAVYA & GOMAY PRODUCTS ==================== */
      "pg-ganesh": {
        "name": "Statuette de Ganesh en Gomay (Gomay Ganesh)",
        "desc": "La statuette de Gomay Ganesh est une sculpture rituelle façonnée artisanalement à partir de bouse pure de vache indigène sacrée (Gomay) et de liants végétaux naturels. Elle allie art traditionnel indien et engagement écologique pour des festivités respectueuses de la Terre.",
        "details": {
          "applications": "• Célébration de Ganesh Chaturthi\n• Prières et rituels de puja au domicile\n• Décoration pour bureaux et lieux de travail\n• Célébrations festives\n• Cadeaux spirituels\n• Événements écologiques durables",
          "benefits": "• Favorise des célébrations festives écoresponsables\n• Façonnée intégralement à partir de matières naturelles et biodégradables\n• Œuvre artisanale de dévotion traditionnelle\n• Idéale pour offrandes et autels de prière\n• Conçue comme alternative écologique aux statues en plâtre ou en plastique"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["2 Pouces", "3 Pouces", "7 Pouces", "Formats et Sculptures sur Mesure"],
          "packaging": "Emballage individuel renforcé • Boîtes cadeaux • Emballage en vrac • Conditionnement export",
          "purity": "Naturel • Écologique • Fait Main",
          "grade": "Grade Traditionnel",
          "minOrder": "100 Unités"
        }
      },
      "pg-shreeyantra": {
        "name": "Gomay Shree Yantra",
        "desc": "Le Gomay Shree Yantra est un emblème sacré traditionnel conçu à partir de Gomay pur et de résines végétales, inspiré de la géométrie sacrée védique pour attirer harmonie et abondance.",
        "details": {
          "applications": "• Autels de prière et pièces de méditation\n• Décoration intérieure de la maison\n• Bureaux et sièges d'entreprises\n• Temples et ashrams\n• Espaces de yoga et de sérénité\n• Cadeaux spirituels précieux",
          "benefits": "• Décoration spirituelle traditionnelle à haute fréquence vibratoire\n• Artisanat en matières naturelles 100% biodégradables\n• Parfait pour harmoniser les espaces de méditation\n• Excellent choix pour cadeaux culturels et spirituels\n• Alternative décorative respectueuse de la nature"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Taille Standard", "Format Mural", "Format Posé sur Table", "Modèles Personnalisés"],
          "packaging": "Emballage protecteur individuel • Boîte cadeau • Emballage vrac • Exportation",
          "purity": "Naturel • Écologique • Fait Main",
          "grade": "Grade Traditionnel",
          "minOrder": "100 Unités"
        }
      },
      "pg-shubhlabh": {
        "name": "Gomay Shubh Labh",
        "desc": "Ornements traditionnels muraux confectionnés en Gomay, symbolisant les bénédictions védiques de bon augure et de prospérité. Façonnés à la main avec dévotion et matières premières écologiques.",
        "details": {
          "applications": "• Décoration de la porte d'entrée principale\n• Espaces de prière et autels familiaux\n• Commerces et magasins\n• Cabinets et bureaux professionnels\n• Décorations festives de Diwali\n• Cadeaux traditionnels",
          "benefits": "• Ornements traditionnels de bon augure\n• Idéal pour les fêtes et cérémonies d'ouverture\n• Conception artisanale d'origine végétale et naturelle\n• Adapté pour cadeaux d'entreprise et familiaux\n• Alternative décorative saine et biodégradable"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Ensemble Shubh Labh", "Suspension Murale", "Fixation sur Porte", "Pose sur Table", "Modèles Personnalisés"],
          "packaging": "Emballage individuel • Boîte cadeau • Coffrets complets • Emballage de gros",
          "purity": "Naturel • Écologique • Fait Main",
          "grade": "Grade Traditionnel",
          "minOrder": "100 Ensembles"
        }
      },
      "pg-mobilestand": {
        "name": "Support de Téléphone en Gomay (Gomay Mobile Stand)",
        "desc": "Support de téléphone écologique façonné à la main avec du Gomay pur et des éléments naturels. Conjugue l'artisanat ancestral et la praticité de la vie technologique moderne.",
        "details": {
          "applications": "• Support ergonomique pour smartphones et mobiles\n• Utilisation à la maison\n• Bureaux professionnels\n• Décoration d'espaces de travail\n• Tables d'étude et de lecture\n• Cadeaux écoresponsables originaux",
          "benefits": "• Accessoire pratique et stable au quotidien\n• Artisanat basé sur des matières organiques saines\n• Esthétique naturelle et distinctive\n• Parfait pour la maison et les bureaux modernes\n• Cadeau respectueux de l'environnement"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Support Standard", "Design Horizontal", "Design Vertical", "Formes Personnalisées"],
          "packaging": "Emballage protecteur individuel • Boîte cadeau • Emballage en vrac • Exportation",
          "purity": "Naturel • Écologique • Fait Main",
          "grade": "Grade Artisanal Traditionnel",
          "minOrder": "100 Unités"
        }
      },
      "pg-antiradiation": {
        "name": "Pastille Anti-Rayonnements en Gomay (Gomay Anti-Radiation Chip)",
        "desc": "Petite pastille artisanale naturelle conçue en Gomay, destinée à être placée près des appareils électroniques (smartphones, ordinateurs portables, routeurs) comme accessoire d'harmonie et d'art de vivre traditionnel.",
        "details": {
          "applications": "• Téléphones mobiles\n• Ordinateurs portables\n• Postes de travail et bureaux\n• Environnements de vie et de travail\n• Petits cadeaux bienveillants",
          "benefits": "• Compacte, discrète et simple à positionner\n• Confectionnée traditionnellement à base de Gomay pur\n• Accessoire de mode de vie conscient\n• Concept respectueux de la nature\n• Idéale à offrir"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Ronde", "Carrée", "Formes Décoratives", "Modèles Sur Mesure"],
          "packaging": "Pochette individuelle • Boîte unitaire • Coffret cadeau • Emballage vrac pour l'exportation",
          "purity": "Naturel • Écologique • Fait Main",
          "grade": "Grade Traditionnel",
          "minOrder": "500 Unités"
        }
      },
      "pg-dhoop": {
        "name": "Encens Panchgavya Dhoop (Panchgavya Dhoop)",
        "desc": "Encens traditionnel naturel pur préparé à partir d'ingrédients nobles de Panchgavya, de plantes médicinales et de résines aromatiques. Inspiré des rituels védiques millénaires pour purifier l'atmosphère lors de la prière et de la méditation.",
        "details": {
          "applications": "• Rituels de prière et de puja\n• Séances de méditation et de yoga\n• Lieux de recueillement\n• Temples et sanctuaires\n• Aromatisation saine et naturelle de la maison\n• Cérémonies spirituelles\n• Rituels traditionnels",
          "benefits": "• Expérience olfactive pure, apaisante et bienfaisante\n• Idéal pour les lieux sacrés et la paix de l'esprit\n• Pratique et facile à embraser\n• 100% naturel, exempt de charbon et de parfums de synthèse\n• Parfait pour les célébrations et présents spirituels"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Bâtonnets de Dhoop (Sticks)", "Cônes de Dhoop", "Coupelles d'Encens", "Pastilles de Dhoop", "Formats Sur Mesure"],
          "packaging": "10 pcs • 20 pcs • 50 pcs • 100 pcs • 250 g • 500 g • Emballage de gros pour export",
          "purity": "Naturel • Écologique",
          "grade": "Grade Rituel et Méditatif",
          "minOrder": "200 Boîtes"
        }
      },
      "pg-diya": {
        "name": "Lampe Rituelle Panchgavya (Panchgavya Diya)",
        "desc": "Lampe traditionnelle diya façonnée à la main à partir de bouse de vache sacrée et de composants naturels de Panchgavya. Conçue pour illuminer les festivals, cérémonies religieuses, prières quotidiennes et autels familiaux.",
        "details": {
          "applications": "• Fête des Lumières (Diwali)\n• Célébrations de prière et puja\n• Cérémonies religieuses et vœux\n• Temples et autels sacrés\n• Illumination et décoration du foyer\n• Cadeaux de fêtes spirituelles",
          "benefits": "• Idéale pour les célébrations traditionnelles et festives\n• Faite de matières 100% naturelles et biodégradables\n• Option écologique fertilisant le sol après consumation\n• Superbe cadeau lors des grands événements spirituels\n• Décoration authentique et porteuse de sens"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Diya Unitaire", "Lot de Diyas", "Diyas Décoratives", "Coffrets Cadeaux de Fêtes", "Dessins Personnalisés"],
          "packaging": "Sous blister individuel • Lots de 2/4/6/12 • Coffrets cadeaux • Emballage de gros pour l'export",
          "purity": "Naturel • Écologique • Fait Main",
          "grade": "Grade Traditionnel",
          "minOrder": "500 Unités"
        }
      },
      "pg-havansamagri": {
        "name": "Panchgavya Havan Samagri",
        "desc": "Mélange rituel sacré pour offrandes au feu sacré (Havan, Yajna et Homa), préparé avec des herbes médicinales rares, des résines précieuses, des bois sacrés et des éléments purs de Panchgavya.",
        "details": {
          "applications": "• Cérémonies de feu sacré Havan\n• Rituels védiques Yajna\n• Célébrations de puja et de consécration\n• Rituels religieux solennels\n• Usage dans les temples et ashrams\n• Rites ancestraux",
          "benefits": "• Formulation rituelle authentique et pure\n• Ingrédients botaniques naturels méticuleusement dosés\n• Spécifiquement composé pour les cérémonies de feu sacré"
        },
        "pricing": "Consulter le Bureau Commercial",
        "spec": {
          "origin": "Inde",
          "availableForms": ["Poudre", "Granulés", "Mélange Herboriste Concassé", "Mélange Traditionnel de Havan", "Formulations Sur Mesure"],
          "packaging": "500 g • 1 kg • 5 kg • Sacs de gros de 25 kg",
          "purity": "Naturel • Pur Mélange Rituel Sacré",
          "grade": "Grade Rituel • Qualité Exportation",
          "minOrder": "200 Kilogrammes"
        }
      }
    }
  }
};
