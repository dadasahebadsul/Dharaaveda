import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// Dizionario di traduzione degli argomenti (Topic Translations Mapping in Italian)
const TOPIC_TRANSLATIONS_IT: Record<string, string> = {
  "All": "Tutti",
  "Addiction": "Dipendenza",
  "ADHD": "ADHD",
  "Aggression": "Aggressività",
  "Agitation": "Agitazione",
  "Alertness": "Vigile prontezza e lucidità",
  "Allergies": "Allergie",
  "Anger": "Rabbia e ira",
  "Ankle Ache": "Dolore alla caviglia",
  "Anxiety": "Ansia",
  "Anxity": "Ansia",
  "Arguing": "Conflittualità e litigi",
  "Attention": "Attenzione",
  "Autism": "Autismo",
  "Back pain": "Mal di schiena",
  "Balance": "Equilibrio",
  "Behavioral patterns": "Schemi comportamentali",
  "Bitterness": "Amarezza e rancore",
  "Bloating": "Gonfiore addominale",
  "Blood pressure": "Pressione sanguigna",
  "Blood sugar": "Glicemia",
  "Body aches": "Dolori muscolari e corporei",
  "Body itching": "Prurito cutaneo",
  "Breathing difficulty": "Difficoltà respiratoria",
  "Calm": "Calma",
  "Calmness": "Serenità e pace",
  "Cold": "Raffreddore",
  "Concentration": "Concentrazione",
  "Confidence": "Fiducia in se stessi",
  "Confusion": "Confusione mentale",
  "Consultation": "Consulenza",
  "Control": "Autocontrollo",
  "Course": "Percorso terapeutico",
  "Covid": "Post-Covid",
  "CP": "Paralisi cerebrale (CP)",
  "Crying": "Pianto frequente e fragilità",
  "Dementia": "Demenza",
  "Depression": "Depressione",
  "Detachment": "Distacco e serenità",
  "Diabetes": "Diabete",
  "Disinterested": "Mancanza di interesse",
  "Disrespect": "Mancanza di rispetto",
  "Emergency": "Supporto d'emergenza",
  "Emoions": "Emozioni",
  "Emotion": "Emozione",
  "Emotional connection": "Connessione emotiva",
  "Emotional Imbalance": "Squilibrio emotivo",
  "Emotions": "Stato emotivo",
  "Enthusiastic": "Entusiasmo",
  "Epilepsy": "Epilessia",
  "Exhaustion": "Esaurimento e stanchezza profonda",
  "Extra marital affair": "Crisi di coppia",
  "Extreme stress": "Stress estremo",
  "Facial patches": "Macchie cutanee sul viso",
  "Fear": "Paura",
  "Fears": "Fobie e paure",
  "Fever": "Febbre",
  "Food poisoning": "Intossicazione alimentare",
  "Grateful": "Gratitudine",
  "Guilt": "Senso di colpa",
  "Hair loss": "Caduta dei capelli",
  "Hairfall": "Perdita di capelli",
  "Happiness": "Felicità e gioia",
  "Headache": "Mal di testa e cefalea",
  "Hyper": "Iperattività",
  "Illusion": "Illusioni",
  "Impatient": "Impazienza",
  "Improve cource": "Miglioramento nel percorso",
  "Insomnia": "Insonnia",
  "Interactive": "Interazione",
  "Kidney stone": "Calcoli renali",
  "Knee arthritis": "Artrite al ginocchio",
  "Knee operation": "Post-operatorio ginocchio",
  "Lack of motivation": "Mancanza di motivazione",
  "Loss of cartilage": "Perdita di cartilagine",
  "Low BP": "Pressione bassa (Ipotensione)",
  "Low confidence": "Bassa autostima",
  "Maigrain": "Emicrania",
  "Medicine": "Rimedi naturali",
  "Menopause": "Menopausa",
  "Mental issues": "Disagi emotivi e mentali",
  "Migraine": "Emicrania",
  "Mouth burning sensation": "Bruciore alla bocca",
  "Mouth swollen": "Bocca gonfia",
  "Negativity": "Negatività",
  "Not Stepping": "Blocco all'azione",
  "OCD": "Disturbo Ossessivo Compulsivo (DOC)",
  "Overtired": "Sovraffaticamento",
  "Pain": "Sollievo dal dolore",
  "Panic attacks": "Attacchi di panico",
  "Past trauma": "Trauma passato",
  "Patience": "Pazienza",
  "Physical issues": "Disturbi fisici",
  "Positive": "Positività ed energia",
  "Quick response": "Risposta rapida",
  "Regret": "Rimpianto e rimorso",
  "Relationship issues": "Difficoltà relazionali",
  "Relationship probelms": "Problemi di coppia",
  "Remedies": "Rimedi floreali e naturali",
  "Remedy": "Rimedio",
  "Remedy result": "Risultati del rimedio",
  "Rescue": "Pronto soccorso emotivo",
  "Rescue remedy": "Rescue Remedy (Rimedio di Emergenza)",
  "Rude": "Irritabilità e durezza",
  "Running nose": "Naso che cola",
  "Sadness": "Tristezza profonda",
  "Screen addiction": "Dipendenza da schermi e smartphone",
  "Self doubt": "Dubbio su se stessi",
  "Severe grief": "Lutto profondo",
  "Shame": "Vergogna",
  "Shock": "Shock emotivo",
  "Shouting": "Scoppi d'ira e grida",
  "Sleep": "Qualità del sonno",
  "Sleep disorder": "Disturbi del sonno",
  "Sleep issue": "Difficoltà ad addormentarsi",
  "Sleep issues": "Problemi di insonnia e risvegli",
  "Sneezing": "Starnuti continui",
  "Stomach pain": "Mal di stomaco e crampi",
  "Stress": "Gestione dello stress",
  "Studies": "Stress da studio ed esami",
  "Stuttering": "Balbuzie",
  "Sulking": "Chiusura in se stessi e rancore",
  "Surgery": "Supporto pre/post chirurgico",
  "Swelling, tiredness": "Gonfiore e stanchezza",
  "Teeth removal": "Paura estrazione dentale",
  "Throat congestion": "Congestione alla gola",
  "Throat pain": "Mal di gola",
  "Thyroid": "Tiroide ed equilibrio",
  "Trauma": "Superamento del trauma",
  "Travel anxiety": "Ansia da viaggio",
  "Trembling": "Tremori e agitazione",
  "Urinary incontinence": "Incontinenza urinaria",
  "Vomiting": "Nausea e vomito",
  "Weakness": "Debolezza e astenia",
  "Weight loss": "Controllo del peso",
  "Worry": "Preoccupazione costante"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "Home",
    "export": "Esportazione",
    "therapy": "Terapia",
    "contact": "Contatti",
    "myBookings": "Le mie prenotazioni",
    "admin": "Amministrazione",
    "console": "Console",
    "language": "Lingua",
    "selectLanguage": "Seleziona Lingua Sacra",
    "subTitle": "Agricoltura & Clinica dell'Aura",
    "searchPlaceholder": "Cerca lingua...",
    "toggleMenu": "Attiva/disattiva menu",
    "adminTitle": "Pannello di Controllo Amministratore"
  },
  "footer": {
    "desc": "Un ecosistema d'élite e ad alta vibrazione che unisce la catena di fornitura agricola aziendale e la distribuzione globale di spezie con cliniche di benessere a bio-frequenza floreale e suono quantico di alto livello.",
    "agriTitle": "Divisione Agricola",
    "wellnessTitle": "Divisione Benessere",
    "corpTitle": "Sede Aziendale",
    "agriLink1": "Spezie d'Élite & Gemme Culinarie",
    "agriLink2": "Resina di Shilajit Purificata dell'Himalaya",
    "agriLink3": "Estratti Puri per Aromaterapia Biologica",
    "agriLink4": "Certificazione Fitosanitaria Personalizzata",
    "agriStatus": "● 100% Tracciato e Certificato",
    "wellnessLink1": "Fiori di Bach",
    "wellnessLink2": "Terapia Rekkhanoho",
    "wellnessLink3": "Armonizzazioni Polifoniche al Quarzo a 432Hz",
    "wellnessLink4": "Prenota Sessione Privata in Residenza",
    "corpOffice": "Ufficio Commerciale Globale:",
    "corpSanctuary": "Santuario del Benessere:",
    "rights": "Tutti i diritti riservati. Entità commerciale registrata.",
    "myBookings": "Le mie prenotazioni",
    "badgeApeda": "CERTIFICATO APEDA",
    "badgeFssai": "EXPORT STANDARD FSSAI",
    "badgeUsda": "CONFORME USDA ORGANIC"
  },
  "home": {
    "heroTitle": "La Convergenza tra Commercio Globale & Guarigione Olistica",
    "heroSubtitle": "Dharaaveda armonizza filiere agricole di qualità superiore con terapie energetiche rigenerative.",
    "ctaExports": "Esplora Esportazioni",
    "ctaTherapies": "Esplora Terapie",
    "aboutTitle": "Unire i Doni della Terra & la Rinascita Individuale",
    "aboutSubtitle": "LA NOSTRA FILOSOFIA A DUE DIVISIONI",
    "aboutDesc1": "Dharaaveda Global Exim si dedica alla fornitura di prodotti agricoli indiani di qualità superiore sui mercati internazionali, promuovendo al contempo un benessere olistico radicato nella natura. Siamo specializzati in spezie di origine etica, verdure disidratate, polveri di frutta e verdura, erbe, miglio, riso, ingredienti alimentari e prodotti a valore aggiunto conformi ai più rigorosi standard internazionali di qualità.",
    "aboutDesc2": "Accanto alle nostre operazioni di esportazione globale, la nostra divisione Benessere Olistico offre terapie di guarigione naturale studiate per sostenere il benessere fisico, emotivo e mentale. Attraverso la terapia con i Fiori di Bach, la guarigione con i suoni, la meditazione, la guarigione energetica, la mindfulness e altre pratiche olistiche, aiutiamo le persone a ritrovare l'armonia e condurre una vita più sana. Insieme, il nostro impegno per la qualità, la sostenibilità e il benessere crea valore per le comunità di tutto il mondo.",
    "showcaseTitle": "Esplora le Nostre Divisioni",
    "showcaseSubtitle": "Seleziona un settore per entrare nei nostri spazi dedicati",

    "exportCardTitle": "Divisione Esportazione",
    "exportCardSubtitle": "Commercio Aziendale Globale",
    "exportCardBadge": "FILIERA GLOBALE",
    "exportCardDesc": "Dharaaveda Global Exim è un partner di approvvigionamento globale affidabile per prodotti agricoli, alimentari, benessere e Panchgavya indiani di prima qualità. Collaboriamo con agricoltori certificati, produttori e consorzi agricoli per fornire spezie intere, miscele di spezie, verdure disidratate, verdure fresche esotiche, erbe, polveri di frutta e verdura, miglio, riso, ingredienti alimentari, snack commestibili, prodotti a valore aggiunto e autentici articoli Panchgavya sui mercati esteri. Ogni fornitura viene reperita in modo responsabile, testata qualitativamente da laboratori accreditati NABL ove richiesto, ed è pienamente conforme agli standard internazionali di sicurezza alimentare ed esportazione — garantendo affidabilità, tracciabilità ed eccellenza lungo l'intera catena di fornitura globale.",

    "exportCardHighlight1": "Esportatore Registrato APEDA",
    "exportCardHighlight2": "Esportatore con Licenza FSSAI",
    "exportCardHighlight3": "Conforme IEC & GST",
    "exportCardHighlight4": "Prodotti Testati in Laboratori NABL",
    "exportCardHighlight5": "Supporto Documentazione per Esportazione",
    "exportCardHighlight6": "Imballaggio Personalizzato White Label & OEM",
    "exportCardHighlight7": "Logistica Marittima, Aerea & Multimodale",
    "exportCardHighlight8": "Garanzia di Qualità Globale",
    "exportCardHighlight9": "Approvvigionamento Sostenibile ed Etico",
    "exportCardHighlight10": "Soluzioni di Imballaggio all'Ingrosso & al Dettaglio",

    "exportHighlight1": "Certificato APEDA & SGS",
    "exportHighlight2": "Approvvigionamento Diretto dal Produttore",
    "exportHighlight3": "Rotte Merci Marittime & Aeree Globali",
    "exportHighlight4": "Imballaggio all'Ingrosso su Misura",

    "exportCardBtn": "Visualizza Servizi di Esportazione",
    "therapyCardTitle": "Divisione Terapia",

    "therapyCardSubtitle": "Benessere Rigenerativo & Olistico",

    "therapyCardBadge": "ARMONIZZAZIONE DEL BIOCAMPO",

    "therapyCardDesc":
      "Ritrova l'equilibrio interiore, la leggerezza emotiva e un profondo senso di benessere attraverso un approccio personalizzato e consapevole alla cura di sé.",

    "therapyCardDesc2":
      "Le nostre sessioni di benessere fondono armoniosamente saggezza tradizionale e pratiche contemporanee, offrendo uno spazio sereno e protetto dedicato al rilassamento, alla consapevolezza di sé, alla chiarezza emotiva e al rinnovamento personale.",

    "therapySectionTitle": "Le Nostre Terapie",

    "therapyHighlight1": "Terapia con i Fiori di Bach",

    "therapyHighlight1Desc":
      "Consulenze personalizzate con essenze floreali per favorire l'equilibrio emotivo, la consapevolezza interiore e il benessere generale, create su misura per le tue esigenze.",

    "therapyHighlight2": "Sessioni di Benessere Emotivo",

    "therapyHighlight2Desc":
      "Incontri di supporto dedicati alla riflessione emotiva, alla scoperta di sé, al rilassamento e alla riconnessione con la propria pace interiore.",

    "therapyHighlight3": "Terapia del Benessere Rekkhanho",

    "therapyHighlight3Desc":
      "Una pratica tradizionale di benessere volta a promuovere un profondo rilassamento, la calma corporea e il recupero della naturale vitalità ed equilibrio.",

    "therapyCardBtn": "Esplora Offerte Benessere",
    "whyTitle": "Perché Scegliere Dharaaveda",
    "whySubtitle": "Standard inflessibili nella logistica e nel benessere",
    "whyTrustTitle": "Fiducia Assoluta",
    "whyTrustDesc": "Trasparenza totale, rigorosa conformità fitosanitaria e protocolli di riservatezza certificati.",
    "whyQualityTitle": "Qualità Vedica",
    "whyQualityDesc": "Tracciabilità diretta dal campo al porto marittimo e rimedi bio-frequenziali su misura.",
    "whyExpertiseTitle": "Competenza Consolidata",
    "whyExpertiseDesc": "Generazioni di tradizione agricola unite a terapisti energetici certificati.",
    "whyReachTitle": "Raggio d'Azione Globale",
    "whyReachDesc": "Rotte marittime merci collaudate al servizio dei principali importatori in oltre 34 paesi.",
    "whyHolisticTitle": "Benessere Olistico",
    "whyHolisticDesc": "Profonda rigenerazione cellulare in santuari montani puri e incontaminati.",
    "highlightsTitle": "Caratteristiche in Evidenza",
    "highlightsSubtitle": "I punti di forza delle nostre divisioni",
    "exportHighlightTitle": "Focus Divisione Esportazione",
    "therapyHighlightTitle": "Focus Divisione Terapia",
    "highlightsExport1": "Prodotti Agricoli",
    "highlightsExport1Desc": "Banane Cavendish raccolte a mano, manghi Alphonso ed estratti biologici di canna da zucchero.",
    "highlightsExport2": "Spezie d'Élite",
    "highlightsExport2Desc": "Curcuma di Salem, cardamomo aromatico, peperoncini di Guntur e pepe nero di Malabar.",
    "highlightsExport3": "Prodotti Disidratati",
    "highlightsExport3Desc": "Fiocchi di cipolla a bassa temperatura, polveri di pomodoro e barbabietola atomizzate.",
    "highlightsExport4": "Logistica Globale",
    "highlightsExport4Desc": "Sigillatura sottovuoto su misura, certificazioni SGS e pratiche doganali celeri.",
    "highlightsTherapy1": "Fiori di Bach",
    "highlightsTherapy1Desc": "Essenze liquide personalizzate formulate per lo stress cognitivo e il sollievo neuronale.",
    "highlightsTherapy2": "Rekkhanoho",
    "highlightsTherapy2Desc": "Delicato riequilibrio dei chakra nel biocampo e armonizzazione energetica cromatica.",
    "highlightsTherapy3": "Benessere Emotivo",
    "highlightsTherapy3Desc": "Protocolli di ripristino del sistema nervoso per superare stati di affaticamento e burn-out.",
    "highlightsTherapy4": "Guarigione Energetica",
    "highlightsTherapy4Desc": "Armonizzazioni polifoniche con campane di quarzo a 432Hz in sale schermate elettromagneticamente.",
    "statsTitle": "La Nostra Presenza Operativa",
    "statsSubtitle": "Misuriamo il nostro impatto globale e i risultati di guarigione",
    "statCountries": "Paesi Riforniti",
    "statProducts": "Categorie di Prodotti",
    "statSessions": "Sessioni Terapeutiche",
    "statSatisfaction": "Soddisfazione Clienti",
    "testimonialsTitle": "Voci di Risonanza",
    "testimonialsSubtitle": "Testimonianze dei nostri partner commerciali e ospiti del santuario",
    "ctaTitle": "Inizia il Tuo Viaggio",
    "ctaSubtitle": "Mettiti in contatto con le nostre divisioni specializzate",
    "ctaExportBoxTitle": "Cerchi Soluzioni di Esportazione?",
    "ctaExportBoxDesc": "Contatta il nostro desk di commercio materie prime per contratti di fornitura in container completi, imballaggi personalizzati o coordinamento logistico.",
    "ctaExportBoxBtn": "Contatta Divisione Esportazione",
    "ctaTherapyBoxTitle": "Cerchi una Guarigione Olistica?",
    "ctaTherapyBoxDesc": "Pianifica una consulenza privata o prenota un soggiorno in villa nel nostro santuario montano di Wayanad per un'armonizzazione del biocampo.",
    "ctaTherapyBoxBtn": "Richiedi Ammissione al Santuario"
  },
  "export": {
    "division": "Divisione Commercio Internazionale",
    "heroTitle": "ECCELLENZA NELLA CATENA DI FORNITURA GLOBALE",
    "heroDesc": "Dharaaveda Global Exim è specializzata nell'esportazione di prodotti agricoli di prima qualità, ingredienti alimentari e prodotti naturali per il benessere a clienti in tutto il mondo. La nostra rete integrata di approvvigionamento, controllo qualità e logistica garantisce consegne affidabili, tracciabilità completa e piena conformità alle normative internazionali sul commercio e sulla sicurezza alimentare.",
    "apedaAuth": "Approvvigionamento Etico",
    "sgsPurity": "Logistica Globale",
    "cargoTransit": "TRANSITO MERCI GLOBALE",
    "cargoDesc": "Pianificazione Rotte Merci Marittime & Aeree",
    "secure": "PROTETTO",
    "catalogue": "CATALOGO DINAMICO",
    "selectGoods": "Seleziona Beni Agricoli",
    "searchPlaceholder": "Cerca categorie o prodotti...",
    "noMatch": "Nessuna categoria o prodotto corrisponde ai criteri di ricerca.",
    "adjustSearch": "Prova a modificare i termini di ricerca.",
    "freightNetworks": "Reti di Trasporto Globali",
    "operationsTitle": "Operazioni Commerciali Fondate sull'Integrità",
    "sgsTitle": "Verifica Completa SGS",
    "sgsDesc": "Ogni lotto è sottoposto a gascromatografia e test di purezza. La conformità fitosanitaria garantisce uno sdoganamento rapido e privo di intoppi nei porti d'arrivo.",
    "isoTitle": "Standard ISO Reciproco",
    "isoDesc": "Operiamo nel rispetto dei più rigori protocolli sanitari internazionali. Gli imballaggi sottovuoto bloccano i raggi UV preservando la freschezza e l'aroma originale durante la navigazione.",
    "originTitle": "Origine Diretta Wayanad",
    "originDesc": "Le nostre piantagioni eliminano intermediari superflui, garantendo un compenso equo e diretto ai piccoli agricoltori vedici locali.",
    "fastTrack": "PREVENTIVO RAPIDO",
    "speakArbitrage": "Parla con il Nostro Desk di Commercio Materie Prime",
    "arbitrageDesc": "Hai bisogno di livelli di umidità specifici, grandi tonnellaggi o contratti per container marittimi? Contattaci direttamente per ricevere assistenza prioritaria.",
    "cargoTimelines": "Tempistiche Tipiche delle Spedizioni",
    "sgsClearance": "Approvazione Analisi SGS:",
    "sgsDays": "4-5 Giorni Lavorativi",
    "packagingPrep": "Preparazione Imballaggio Personalizzato:",
    "packagingDays": "5-7 Giorni Lavorativi",
    "portOfLoad": "Porto di Imbarco FOB:",
    "portName": "Nhava Sheva, Mumbai",
    "secureTransit": "TRANSITO SICURO",
    "readyStatus": "100% PRONTO",
    "qualityHighlights": "Caratteristiche di Qualità per l'Export",
    "keyBenefits": "Vantaggi Principali",
    "shippingPacking": "Spedizione Globale & Imballaggio",
    "packageLabel": "Imballaggio:",
    "capabilityLabel": "Capacità:",
    "showcaseCategories": {
      "spices": {
        "badge": "Divisione Spezie & Condimenti",
        "title": "Spezie d'Élite & Condimenti Autentici",
        "description": "Aromi di standard vedico, peperoncini piccanti e pregiate polveri culinarie macinate secondo i più severi standard di sicurezza microbiologica. L'approvvigionamento diretto dalle aziende agricole garantisce un elevato contenuto di oli volatili e profili aromatici intensi.",
        "highlights": [
          "Curcuma Curcumin Gold (>5%)",
          "Pepe Nero di Tellicherry testato per piperina",
          "Peperoncini di Guntur privi di coloranti Sudan",
          "Macinazione criogenica igienica a bassa temperatura"
        ],
        "benefits": [
          "Elevata ritenzione degli oli essenziali volatili",
          "Straordinaria stabilità aromatica e gustativa",
          "Lavorazione 100% biologica senza additivi",
          "Conformità globale certificata esente da aflatossine"
        ],
        "packaging": "Sacchi in carta kraft multistrato da 25 kg con rivestimento interno in polietilene, opzioni sottovuoto.",
        "capability": "Spedizioni container LCL consolidate o fino a 20 tonnellate metriche per FCL.",
        "shippingInfo": "FOB Nhava Sheva (Mumbai) o Porto di Mundra. Rotte aeree prioritarie.",
        "features": [
          {
            "title": "Curcumin Gold",
            "desc": "Polvere di curcuma dorata con contenuto di curcumina attiva superiore al 5% per impieghi alimentari e nutraceutici."
          },
          {
            "title": "Pepe di Malabar",
            "desc": "Grani di pepe nero particolarmente corposi, rinomati per la loro intensa piccantezza di piperina e complesse note legnose."
          },
          {
            "title": "Peperoncino Crio-Macinato",
            "desc": "Polvere di peperoncino Guntur Sannam macinata criogenicamente per evitare la degradazione termica degli oli essenziali."
          },
          {
            "title": "Coriandolo Agrumato",
            "desc": "Semi pregiati di Malwa finemente polverizzati, ricchi di aromi volatili caldi e agrumati."
          }
        ]
      },
      "veg_powders": {
        "badge": "Desk Polveri di Verdura",
        "title": "Polveri di Verdura Disidratata Pura",
        "description": "La bontà della natura, preservata con maestria\n\nDharaaveda Global Exim offre una gamma premium di polveri di verdura disidratata, ottenute da verdure fresche selezionate e lavorate con tecnologie avanzate di disidratazione. I nostri prodotti preservano colore naturale, aroma, gusto e valore nutritivo, rendendoli ideali per molteplici applicazioni alimentari e industriali.\n\nLavorate in condizioni igieniche controllate e nel pieno rispetto degli standard di qualità internazionali, le nostre polveri di verdura godono della fiducia di produttori alimentari, aziende nutraceutiche, case di condimenti ed esportatori globali. Garantiamo qualità costante, forniture affidabili e soluzioni di imballaggio personalizzate.",
        "highlights": [
          "100% Naturale & Qualità Premium",
          "Lavorazione Igienica",
          "Senza coloranti o conservanti artificiali",
          "Qualità costante per i mercati esteri",
          "Opzioni di imballaggio all'ingrosso e al dettaglio",
          "Specifiche personalizzate su richiesta"
        ],
        "benefits": [
          "Rapida velocità di reidratazione in acqua",
          "Intensa concentrazione dei sapori naturali",
          "Preserva vitamine e fibre alimentari naturali",
          "Eccellente conservazione dei pigmenti vegetali"
        ],
        "packaging": "Fusti in fibra con doppio sacco interno in polietilene (20 kg / 25 kg).",
        "capability": "12-15 tonnellate metriche per FCL. Miscele personalizzate di spezie e verdure.",
        "shippingInfo": "Trasporto marittimo in container refrigerati a temperatura controllata verso porti mondiali.",
        "features": [
          {
            "title": "Pomodoro Atomizzato",
            "desc": "Polvere solubile di concentrato di pomodoro rosso ricca di licopene per un'immediata sapidità umami."
          },
          {
            "title": "Barbabietola Betalaina",
            "desc": "Polvere finemente macinata di barbabietola per intensi colori purpurei naturali e ricchezza di nitrati."
          },
          {
            "title": "Spinaci con Clorofilla",
            "desc": "Polvere verde brillante e solubile di spinaci, ricca di ferro vegetale biodisponibile e clorofilla."
          },
          {
            "title": "Aglio Ricco di Allicina",
            "desc": "Polvere d'aglio pungente e aromatica da spicchi selezionati per una dispersione rapida e un sapore intenso."
          }
        ]
      },
      "fruit_powders": {
        "badge": "Desk Polveri di Frutta",
        "title": "Polveri di Frutta ed Estratti Solubili",
        "description": "Polveri di frutta premium per l'industria alimentare globale\n\nDharaaveda Global Exim offre una prestigiosa linea di polveri di frutta disidratata, prodotte con frutti di altissima qualità tramite tecnologie d'essiccazione all'avanguardia. Le nostre polveri preservano il gusto autentico, l'aroma, il colore brillante e i nutrienti della frutta fresca, costituendo l'ingrediente ideale per alimenti, bevande, integratori e confetteria.\n\nProdotte in rigorose condizioni igieniche e in piena conformità agli standard internazionali, le nostre polveri di frutta sono scelte dai maggiori produttori e importatori mondiali.",
        "highlights": [
          "100% Naturale & Qualità Premium",
          "Lavorazione Igienica",
          "Senza aromi, coloranti o conservanti artificiali",
          "Gusto e aroma naturale ricchi e intensi",
          "Prodotti standard export di eccellenza",
          "Opzioni di imballaggio all'ingrosso e al dettaglio",
          "Specifiche personalizzate su richiesta"
        ],
        "benefits": [
          "Puro aroma fruttato e sapore autentico",
          "Alta ritenzione di vitamina C e composti bioattivi",
          "Perfetta solubilità per latticini e prodotti da forno",
          "Ingredienti puliti conformi a etichette 'Clean Label'"
        ],
        "packaging": "Sacchetti sottovuoto in foglio d'alluminio in cartoni rinforzati.",
        "capability": "8-10 tonnellate metriche per FCL. Supporto per imballaggio a marchio privato.",
        "shippingInfo": "Spedizione aerea rapida o trasporto marittimo in container a temperatura controllata.",
        "features": [
          {
            "title": "Banana Cavendish",
            "desc": "Polvere di banana verde e matura, ricca di amido resistente, ideale per miscele senza glutine."
          },
          {
            "title": "Mango Kesar",
            "desc": "Solidi dorati di frutta con la dolce fragranza inconfondibile dei manghi indiani raccolti a mano."
          },
          {
            "title": "Amla con Acido Ascorbico",
            "desc": "Polvere di uva spina indiana da coltivazioni biologiche con altissima concentrazione di vitamina C naturale."
          },
          {
            "title": "Melograno Antiossidante",
            "desc": "Polvere atomizzata di succo di melograno, ricca di polifenoli e con una brillante sfumatura naturale."
          }
        ]
      },
      "moringa": {
        "badge": "Desk Superfood Moringa",
        "title": "Prodotti di Moringa Biologica di Prima Scelta",
        "description": "Foglie di Moringa oleifera, polveri, tisane ed estratti coltivati biologicamente in piantagioni indiane prive di pesticidi e ad alta resa. Lavorati mediante protocolli di essiccazione all'ombra per proteggere gli amminoacidi essenziali e i nutrienti termolabili.",
        "highlights": [
          "Colture certificate biologiche USDA e APEDA",
          "Rigorosa essiccazione all'ombra delle foglie",
          "Standardizzata per fitochimici e flavonoidi",
          "Materiale fogliare puro al 99,9%, totalmente privo di sabbia"
        ],
        "benefits": [
          "Proteina vegetale completa con tutti i 9 amminoacidi essenziali",
          "Livelli straordinari di ferro, calcio e vitamine",
          "Lunga durata di conservazione in confezioni sottovuoto",
          "Ideale per integratori alimentari, formulazioni e cosmesi"
        ],
        "packaging": "Sacchi barriera sottovuoto con sacchetti di silice in cartoni rinforzati.",
        "capability": "5-8 tonnellate metriche per lotto. Tagli fogliari e formati all'ingrosso personalizzabili.",
        "shippingInfo": "Container per carichi asciutti sigillati, spedizioni aeree prioritarie per distributori del benessere.",
        "features": [
          {
            "title": "Polvere di Foglie Bio",
            "desc": "Polvere finissima di foglie di moringa dal colore verde smeraldo intenso e sapore fresco ed erbaceo."
          },
          {
            "title": "Foglie Secche Pure",
            "desc": "Foglie intere essiccate all'ombra, pulite meccanicamente da rami, steli e impurità."
          },
          {
            "title": "Tisana alla Moringa",
            "desc": "Foglie tagliate uniformemente per bustine da tè, per un infuso d'erbe rinvigorente e salutare."
          },
          {
            "title": "Estratto Standardizzato",
            "desc": "Estratto concentrato di foglie di moringa con contenuto standardizzato di bioflavonoidi per formulazioni."
          }
        ]
      },
      "seeds": {
        "badge": "Desk Semi Oleosi",
        "title": "Semi Commestibili e Oleosi Selezionati",
        "description": "Dharaaveda Global Exim fornisce semi di qualità premium per l'esportazione direttamente da produttori fidati in tutta l'India. Ogni lotto viene accuratamente pulito, selezionato e confezionato in condizioni igieniche rigorose per garantire elevata purezza, freschezza e piena conformità ai requisiti di esportazione APEDA.",
        "highlights": [
          "Qualità da Esportazione",
          "Alta Purezza",
          "Lavorazione Igienica",
          "Conforme APEDA",
          "Disponibilità all'ingrosso"
        ],
        "benefits": [
          "Alta resa di oli naturali",
          "Semi estremamente puliti privi di corpi estranei",
          "Dimensioni e colorazione omogenee",
          "Confezionati per proteggere dall'umidità atmosferica"
        ],
        "packaging": "Sacchi in tessuto di polipropilene o sacchi di carta multistrato (25 kg / 50 kg).",
        "capability": "18-22 tonnellate metriche per container (FCL). Livelli di umidità personalizzati.",
        "shippingInfo": "Navi di linea merci dirette, rotte per carichi sfusi verso panifici industriali e grossisti.",
        "features": [
          {
            "title": "Semi di Lino",
            "desc": "I semi di lino (Linum usitatissimum) sono preziosi semi oleosi ricchi di acidi grassi Omega-3 (ALA), fibre, proteine e minerali."
          },
          {
            "title": "Semi di Sesamo",
            "desc": "I semi di sesamo (Sesamum indicum) sono semi nutrienti apprezzati per l'alto contenuto di olio, grassi sani, calcio e ferro."
          },
          {
            "title": "Semi di Chia",
            "desc": "I semi di chia (Salvia hispanica) sono superfood ricchi di nutrienti, fibre solubili, proteine vegetali e Omega-3."
          },
          {
            "title": "Semi di Zucca",
            "desc": "I semi di zucca (pepite) sono semi sani e croccanti ricchi di proteine, grassi buoni, magnesio, zinco, ferro e antiossidanti."
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "Desk Verdure Disidratate",
        "title": "Catalogo Verdure Disidratate",
        "description": "Verdure disidratate di alta qualità da fornitori indiani verificati, lavorate meticolosamente per preservare il sapore originale, il colore e l'aroma naturale. Adatte per industrie alimentari, HoReCa, grossisti e distributori internazionali.",
        "highlights": [
          "Origine 100% indiana",
          "Preserva sapore naturale, colore e aroma",
          "Fiocchi, granuli, polveri, fette e cubetti",
          "Qualità alimentare da esportazione secondo le specifiche dell'acquirente"
        ],
        "benefits": [
          "Lunga durata di conservazione e facilità di stoccaggio",
          "Ideale per l'industria alimentare e il canale HoReCa",
          "Protezione dall'umidità con sacchi a rivestimento interno",
          "Imballaggi personalizzati per marchi privati e grandi forniture"
        ],
        "packaging": "Sacchi in poli/carta da 5 kg, 10 kg, 20 kg, 25 kg e 50 kg, cartoni HDPE e ondulati.",
        "capability": "10-12 tonnellate metriche per FCL. Formati di taglio e imballaggi personalizzati per private label.",
        "shippingInfo": "Container standard per merci asciutte o container refrigerati per produttori di condimenti industriali.",
        "features": [
          {
            "title": "Cipolla & Aglio Disidratati",
            "desc": "Disponibili in fiocchi, tritati, macinati, granuli e polvere per zuppe, salse e miscele di spezie."
          },
          {
            "title": "Zenzero & Pomodoro Disidratati",
            "desc": "Tagliati e polverizzati per miscele di condimenti, bevande, salse, panificati e piatti pronti."
          },
          {
            "title": "Carota & Barbabietola Disidratate",
            "desc": "Naturalmente ricche di colore e sostanze nutritive per zuppe, frullati, omogeneizzati e bevande salutari."
          },
          {
            "title": "Spinaci & Cavolo Disidratati",
            "desc": "Verdure a foglia e tagli di cavolo a lunga conservazione per noodle istantanei, paste, chutney e ristorazione."
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "Desk Frutta Disidratata",
        "title": "Frutta Disidratata Maturata al Sole",
        "description": "Pregiate fette e strisce di frutta da frutteti biologici raccolti a mano. Conservano gli zuccheri naturali della frutta, consistenze succose e vitamine vitali senza conservanti chimici.",
        "highlights": [
          "Senza aggiunta di zucchero di canna o dolcificanti",
          "Senza solfiti, priva di coloranti sintetici",
          "Tagli flessibili e livelli di umidità su misura",
          "Frutteti certificati esenti da pesticidi"
        ],
        "benefits": [
          "Dolcezza naturale e piacevole consistenza al morso",
          "Eccellente durata in condizioni di conservazione asciutta",
          "Ideale per snack salutari e prodotti da forno",
          "Bassi residui e lavorazione compatibile con etichetta pulita"
        ],
        "packaging": "Sacchetti laminati BOPP con assorbitori di ossigeno in cartoni master.",
        "capability": "6-8 tonnellate metriche per FCL. Dimensioni di taglio personalizzate disponibili.",
        "shippingInfo": "Container per carichi asciutti a bassa umidità e spedizioni aeree a temperatura stabile.",
        "features": [
          {
            "title": "Fette di Albicocca",
            "desc": "Fette di albicocca tenere e naturalmente dolci con aroma concentrato e colore vibrante."
          },
          {
            "title": "Pezzi di Fico",
            "desc": "Pezzi di fichi secchi aromatici ad alto contenuto di fibre e dolcezza caramellata."
          },
          {
            "title": "Strisce di Mango",
            "desc": "Lunghe strisce di mango essiccato che conservano l'aroma tropicale e il vivido colore dorato."
          },
          {
            "title": "Chips di Papaya",
            "desc": "Fette di papaya disidratata apprezzate per la consistenza delicata e la ricchezza di micronutrienti."
          }
        ]
      }
    }
  },
  "myBookings": {
    "badge": "Registro Sacro",
    "title": "Le Mie Prenotazioni",
    "description":
      "Monitora le tue sessioni terapeutiche ad alta vibrazione in programma e scarica o condividi le tue ricevute esclusive di residenza.",
    "paid": "Pagato",
    "viewSlip": "Visualizza Ricevuta",
    "noResidencies": "Nessuna Residenza in Programma",
    "noSessions":
      "Non hai ancora prenotato alcuna sessione terapeutica. Riequilibra il tuo campo energetico e armonizza le tue bio-frequenze oggi stesso.",
    "scheduleSession": "Prenota una Sessione",
    "downloadReceipt": "Scarica Ricevuta PDF",
    "shareReceipt": "Condividi Ricevuta",
    "bookingReference": "Ricevuta di Riferimento Prenotazione",
    "status": "Stato: Account Confermato e Saldato",
    "bookingId": "ID Prenotazione",
    "therapyType": "Tipo di Terapia",
    "date": "Data",
    "arrivalTime": "Orario di Arrivo",
    "duration": "Durata",
    "customerEmail": "Email Cliente",
    "transactionId": "ID Transazione",
    "amountPaid": "Importo Pagato",
    "generating": "Generazione in corso...",
    "downloadPdf": "Scarica Ricevuta (PDF)",
    "close": "Chiudi",
    "receiptDownloaded": "Ricevuta scaricata con successo.",
    "receiptDownloadFailed": "Generazione della ricevuta PDF non riuscita.",
    "receiptShared": "Ricevuta condivisa con successo.",
    "receiptShareFailed": "Condivisione della ricevuta non riuscita.",
    "receiptGenerateFailed": "Generazione della ricevuta non riuscita.",
    "receiptShareFailedFallback": "Condivisione della ricevuta non riuscita.",
    "bachFlowerTherapy": "TERAPIA CON I FIORI DI BACH"
  },
  "booking": {
    "clinic": "DHARAAVEDA WELLNESS",
    "sanctuary": "Santuario delle Vibrazioni",
    "desc": "Scopri sessioni di benessere su misura dedicate al rilassamento profondo, all'equilibrio emotivo e alla salute olistica. Esplora le nostre terapie e invia una richiesta di prenotazione.",

    "confidential": "La Tua Privacy",
    "confidentialDesc": "I dati della tua prenotazione sono trattati con la massima discrezione, attenzione e riservatezza.",
    "private": "Sessioni Personalizzate",
    "privateDesc": "Esplora le terapie disponibili e scegli la sessione che risponde meglio alle tue esigenze.",
    "aligning": "Caricamento in corso...",
    "scheduler": "Pianificatore di Sessioni di Benessere",
    "title": "Prenota una Terapia",
    "formDesc": "Seleziona la terapia desiderata, la data e l'orario, e inserisci i tuoi recapiti per completare la richiesta di prenotazione.",
    "successTitle": "Richiesta di Prenotazione Ricevuta",
    "successDesc": "Grazie, {name}. La tua richiesta di prenotazione per {service} è stata registrata con successo.",
    "slipTitle": "Riepilogo della Prenotazione",
    "date": "Data della Sessione",
    "hour": "Durata della Sessione",
    "note": "Il nostro team ti contatterà telefonicamente o via email qualora fossero necessari ulteriori dettagli.",
    "anotherBtn": "Prenota un'Altra Sessione",
    "labelName": "Nome e Cognome *",
    "labelEmail": "Indirizzo Email *",
    "labelPhone": "Telefono Diretto *",
    "labelService": "Armonizzazione Terapeutica *",
    "labelDate": "Data di Arrivo in Residenza *",
    "labelTime": "Orario di Arrivo Preferito *",
    "labelNotes": "Sintomi energetici, cause di stress o esigenze alimentari",
    "placeholderName": "Inserisci il tuo nome e cognome",
    "placeholderEmail": "Inserisci il tuo indirizzo email",
    "placeholderPhone": "Inserisci il numero di telefono",
    "placeholderNotes": "Condividi eventuali sintomi rilevanti, preferenze o richieste particolari (facoltativo)",
    "errorFields": "Compila tutti i campi obbligatori contrassegnati da *.",
    "submitting": "Invio della richiesta di prenotazione...",
    "submit": "Procedi con la Prenotazione",
    "loadingModalities": "Caricamento delle terapie disponibili...",
    "pickSlot": "Seleziona una fascia oraria...",
    "slot1": "08:00 - Sessione Mattutina",
    "slot2": "11:00 - Sessione Tarda Mattinata",
    "slot3": "14:30 - Sessione Pomeridiana",
    "slot4": "17:30 - Sessione Serale",

    "stepTherapy": "Terapia",
    "stepDate": "Data",
    "stepTime": "Orario",
    "stepDetails": "Dettagli",
    "stepPayment": "Pagamento",

    "selectTherapy": "Seleziona la tua terapia del santuario",
    "emotionalEnergy": "Elevazione emotiva ed energetica",
    "connectTherapist": "Per discutere le offerte attuali e le sessioni di benessere personalizzate, contatta i nostri terapisti.",
    "session": "Sessione",
    "choose": "Seleziona",

    "selectDate": "Seleziona la data della sessione",
    "back": "Indietro",
    "selectTimeSlot": "Seleziona fascia oraria disponibile",
    "selectedDate": "Data selezionata",
    "change": "Modifica",
    "loadingSlots": "Verifica fasce orarie della residenza...",
    "booked": "Prenotato",
    "selected": "Selezionato",
    "available": "Disponibile",

    "enterDetails": "Inserisci i tuoi dati",
    "fullName": "Nome e cognome *",
    "emailAddress": "Indirizzo email *",
    "mobileNumber": "Numero di cellulare *",
    "namePlaceholder": "es. Marco Rossi",
    "otpPlaceholder": "Inserisci il codice OTP a 6 cifre",
    "sendOtp": "Invia OTP",
    "sendingOtp": "Invio OTP in corso...",
    "verifyOtp": "Verifica OTP",
    "verifyingOtp": "Verifica in corso...",
    "resendOtp": "Reinvia OTP",
    "emailVerified": "Email verificata con successo",
    "notesLabel": "Sintomi, note o preferenze personali (Facoltativo)",
    "notesPlaceholder": "Condividi eventuali preferenze o esigenze specifiche...",
    "continueSummary": "Continua al riepilogo",

    "healingSubtitle":
      "Uno spazio sacro di guarigione dove le terapie naturali ripristinano l'armonia interiore.",

    "sunriseDewIntake": "Accoglienza Rugiada del Mattino",
    "solarZenithSync": "Sincronizzazione Zenit Solare",
    "afternoonStarlight": "Luce Stellare del Pomeriggio",
    "wayanadSunsetCalm": "Calma del Tramonto di Wayanad",
    "dateNoLongerAvailable":
      "Questa data non è più disponibile. Seleziona la data odierna o una data futura."
  },
  "contact": {
    "accessLines": "LINEE DI COMUNICAZIONE DIRETTA",
    "council": "Contatta il Consiglio di DharaAveda",
    "desc": "Dall'organizzazione di navi da carico per grandi spedizioni di spezie alla pianificazione di soggiorni clinici di guarigione su misura, i nostri delegati garantiscono un'assistenza impeccabile.",
    "exportDesk": "DESK LOGISTICA ESPORTAZIONI",
    "cargoAffairs": "Commercio Materie Prime & Spedizioni Marittime",
    "sanctuaryAdmissions": "AMMISSIONI VILLE DEL SANTUARIO",
    "healingReserves": "Prenotazioni Guarigione Olistica",
    "responseRate": "Il tempo medio di risposta dei nostri broker marittimi è di 24 ore lavorative.",
    "transmissionSealed": "Messaggio Sigillato",
    "transmissionDesc": "Il tuo messaggio, {name}, è stato inoltrato. Un coordinatore della divisione pertinente ti risponderà a breve.",
    "sendAnother": "Invia un Altro Messaggio",
    "labelName": "Nome e Cognome *",
    "labelEmail": "Indirizzo Email *",
    "labelPhone": "Numero di Telefono Diretto",
    "labelMessage": "Richieste / Specifiche *",
    "placeholderName": "es. Marco Rossi",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+91 9175462485",
    "placeholderMessage": "Descrivi le tue esigenze di spedizione spezie, richieste terapeutiche o date preferite...",
    "submit": "Invia Messaggio",
    "transmitting": "Trasmissione messaggio in corso...",
    "errorFields": "Compila tutti i campi obbligatori.",
    "addressLine1": "B 501 Springwood, vicino alla stazione di servizio HP, Mharunji, Pune – 411057, Maharashtra, India",
    "addressLine2": "B 501 Springwood, vicino alla stazione di servizio HP, Mharunji, Pune – 411057, Maharashtra, India",
    "otpSend": "Invia OTP",
    "otpSending": "Invio in corso",
    "otpVerified": "Verificato",
    "otpHeading": "Verifica indirizzo email",
    "otpSentMessage": "Un codice di verifica a 6 cifre è stato inviato a",
    "otpPlaceholder": "Inserisci OTP a 6 cifre",
    "otpVerify": "Verifica OTP",
    "otpVerifying": "Verifica...",
    "otpResend": "Reinvia OTP",
    "otpRequired": "Verifica il tuo indirizzo email tramite OTP prima di inviare la richiesta.",
    "phonePlaceholder": "Inserisci il numero di telefono"
  },
  "testimonialTopics": {
    "backToWellness": "Torna al Benessere",
    "sectionLabel": "Testimonianze",
    "pageTitle": "Scopri le Esperienze dei Nostri Visitatori",
    "pageDescription":
      "Seleziona un argomento qui sotto per leggere le testimonianze e i riscontri degli ospiti.",
    "scrollHint": "← Scorri o trascina per scoprire tutti gli argomenti →",

    "topics": Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_IT[topic] || topic])
    )
  },
  "testimonials": {
    "back": "Indietro",
    "sectionLabel": "Testimonianze",
    "pageTitle": "Testimonianze degli Ospiti",
    "pageDescription":
      "Scopri cosa raccontano le persone sulle nostre terapie e percorsi di benessere naturale.",
    "storiesLabel": "Storie degli Ospiti",
    "storiesTitle": "Esperienze Reali dei Pazienti",
    "filterLabel": "Filtra per Argomento",
    "loading": "Caricamento testimonianze in corso...",
    "empty": "Nessuna testimonianza disponibile al momento.",
    "emptyTopic": "Nessuna testimonianza trovata per questo argomento."
  },
  "product": {
    "extendedCatalogue": "CATALOGO ESTESO",
    "premiumItems": "Articoli Premium",
    "viewProducts": "Visualizza Prodotti",
    "titleCatalogue": "Catalogo",
    "modalCloseTitle": "Chiudi Catalogo",
    "aboutProduct": "Informazioni sul Prodotto",
    "applications": "Campi di Applicazione",
    "keyFeatures": "Caratteristiche Principali",
    "shelfLifeStorage": "Durata & Conservazione",
    "storage": "Conservazione",
    "availableCurcuminGrades": "Gradi di Curcumina Disponibili",
    "qualityTesting": "Test di Laboratorio & Controllo Qualità",
    "benefitsHighCurcumin": "Benefici dell'Alta Concentrazione di Curcumina",
    "gradeApplications": "Grado di Qualità & Applicazioni",
    "benefits": "Vantaggi",
    "metadataOrigin": "ORIGINE",
    "metadataPurity": "PUREZZA",
    "metadataGrade": "GRADO DI QUALITÀ",
    "metadataPackaging": "IMBALLAGGIO",
    "availableCargo": "Lotti di Carico Disponibili",
    "minOrder": "Quantità Minima d'Ordine",
    "pricingModel": "Modello di Prezzo",
    "sendInquiry": "Richiedi Informazioni / Preventivo",
    "close": "Chiudi",
    "apedaCompliant": "Standard Merci da Esportazione Conforme APEDA",
    "inquiryBadge": "RICHIESTA COMMERCIALE INT.",
    "inquiryRequestQuote": "Richiedi un Preventivo",
    "inquiryDirectAccess": "Accesso Diretto al Nostro Desk Esportazioni Agricole per",
    "inquirySuccessTitle": "Richiesta Preventivo Registrata",
    "inquirySuccessDesc": "Il tuo ticket commerciale è stato generato. Uno specialista merci analizzerà le tue specifiche entro 24 ore lavorative.",
    "inquiryCloseWindow": "Chiudi Finestra",
    "inquiryLabelName": "Nome e Cognome *",
    "inquiryLabelEmail": "Email Aziendale *",
    "inquiryLabelCompany": "Azienda / Organizzazione",
    "inquiryLabelQuantity": "Quantità Obiettivo (es. Tonnellate) *",
    "inquiryPlaceholderName": "es. Elena Rostova",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "es. Mediterra Spices SpA",
    "inquiryPlaceholderQuantity": "es. 5 Tonnellate metriche",
    "inquiryMessageLabel": "Porto di Destinazione / Requisiti Speciali di Imballaggio",
    "inquiryPlaceholderMessage": "Indica esigenze di sottovuoto, porti preferiti (es. Genova, Trieste, Rotterdam) e certificati richiesti...",
    "inquiryLoggingSpecs": "Registrazione specifiche di carico...",
    "inquirySubmit": "Invia Richiesta",
    "inquiryErrorFields": "Compila tutti i campi obbligatori.",
    "more": "Altro",
    "less": "Meno",
    "availableForms": "FORME DISPONIBILI",
    "spicesIntroduction": "In Dharaaveda Global Exim uniamo un approvvigionamento rigoroso a processi di lavorazione controllati per garantire una qualità costante in ogni spedizione. I nostri prodotti vengono lavorati sotto stretti controlli igienici e di qualità, corredati da analisi e documentazione complete per soddisfare tutte le normative vigenti sulla sicurezza alimentare e sull'esportazione.\n\nDalle spezie intere e ingredienti aromatici fino alle polveri culinarie finemente macinate, poniamo la massima cura nel preservare il gusto naturale, l'aroma, il colore e le virtù nutrizionali durante l'intero ciclo di lavorazione, imballaggio e trasporto.",
    "sendingOtp": "Invio in corso...",
    "verified": "Verificato ✓",
    "sendOtp": "Invia OTP",
    "orderType": "TIPO DI ORDINE",
    "sampleOrder": "Ordine Campione",
    "actualOrder": "Ordine Principale",
    "targetQuantity": "QUANTITÀ OBIETTIVO (KG)",
    "minimumQuantityPlaceholder": "Minimo 1 kg",
    "phonePlaceholder": "Inserisci il numero di telefono",
    "emailVerificationOtp": "OTP di verifica email",
    "otpPlaceholder": "Inserisci OTP a 6 cifre",
    "verifyingOtp": "Verifica in corso...",
    "verifyOtp": "Verifica OTP",
    "emailVerified": "Email verificata con successo"
  },
  "wellness": {
    "floatingCTAText": "Prenota una Sessione",
    "heroBadge": "",
    "heroTitle": "RITROVA IL TUO EQUILIBRIO INTERIORE",
    "heroSubtitle": "Supporto delicato per mente, anima e corpo",
    "heroDesc": "Scopri un approccio personalizzato al benessere emotivo attraverso i rimedi floreali di Bach e la terapia Rakkhenho.\n\nLa terapia con i Fiori di Bach offre un percorso dolce per esplorare schemi emotivi complessi come stress, preoccupazione, paure, senso di sopraffazione o insicurezza. La terapia Rakkhenho dona un'esperienza profondamente rilassante volta a favorire la calma interiore e il riequilibrio naturale.\n\nFermati. Respira. Riconnettiti con la tua essenza profonda.",
    "heroExploreBtn": "Esplora le Nostre Terapie",

    "modalitiesBadge": "BENESSERE PERSONALIZZATO",
    "modalitiesTitle": "I Nostri Servizi per il Benessere",
    "modalitiesDesc": "Esplora la nostra selezione di trattamenti e consulta il nostro team per individuare il percorso più adatto alle tue esigenze personali.",
    "modalityNoServices": "I servizi per il benessere saranno visibili qui non appena disponibili.",
    "modalityTimelineTitle": "Come si Svolge una Sessione",
    "modalityRequestBtn": "Richiedi Sessione",
    "modalityResidence": "RESIDENZA DI MODALITÀ",
    "bookingConsultation": "Prenota una Consulenza",
    "scheduleHealingSession": "Pianifica Sessione di Guarigione",
    "requestAppointment": "Richiedi Appuntamento",
    "viewAllTestimonials": "Visualizza Tutte le Testimonianze",
    "customizedSessionNote": "Per conoscere le offerte attuali o creare una sessione personalizzata, ti invitiamo a contattare i nostri terapisti.",

    "testimonialsBadge": "OPINIONI DEI CLIENTI",
    "testimonialsTitle": "Le Esperienze dei Nostri Ospiti",
    "testimonialsNoData": "Le testimonianze degli ospiti appariranno qui appena disponibili.",
    "ratingTitle": "Valutazione di Soddisfazione Clienti",
    "ratingSub": "Basato su {count} recensioni di clienti.",
    "writeReview": "Scrivi una Recensione",

    "reviewsBadge": "RECENSIONI CLIENTI",
    "reviewsTitle": "Valutazioni & Riscontri",
    "reviewsDesc": "Scopri i feedback spontanei lasciati dai nostri clienti sui social network e sulle piattaforme di recensione.",
    "reviewsEmpty": "Nessuna recensione è stata ancora caricata.",
    "reviewsExpand": "Ingrandisci immagine",
    "badgeWhatsapp": "Recensione WhatsApp",
    "badgeInstagram": "Recensione Instagram",

    "aboutBadge": "FONDATRICE & TERAPISTA DEL BENESSERE",
    "aboutPhilosophyTitle": "La Nostra Visione di Benessere Olistico",
    "aboutDefaultRole": "Fondatrice & Terapista del Benessere",
    "aboutDefaultText": "Vikranti è una terapeuta esperta con una profonda conoscenza delle pratiche tradizionali, del Reiki e dei Fiori di Bach.",
    "aboutDefaultPhilosophy": "Il nostro approccio crea uno spazio protetto dedicato al rilassamento, all'introspezione e al rinnovamento personale.",

    "faqBadge": "DOMANDE FREQUENTI",
    "faqTitle": "FAQ sul Benessere",
    "faqDesc": "Trova risposte chiare ai dubbi più comuni sui nostri percorsi di benessere, formati di trattamento e modalità di prenotazione.",
    "faqItems": [
      {
        "question": "Come scegliere tra la terapia Rakkhenho e i Fiori di Bach?",
        "answer": "Durante il contatto iniziale potrai condividere i tuoi obiettivi e le tue esigenze personali. Il nostro team ti illustrerà ciascun approccio per aiutarti a selezionare quello più adatto a te."
      },
      {
        "question": "Le sessioni si svolgono di persona o online?",
        "answer": "La modalità dipende dal tipo di terapia selezionata. Contatta il nostro team per verificare se la sessione desiderata è disponibile in presenza oppure da remoto."
      },
      {
        "question": "Le sessioni di benessere possono affiancare le cure mediche convenzionali?",
        "answer": "Le nostre pratiche di benessere sono pensate esclusivamente come supporto complementare e non sostituiscono diagnosi, trattamenti o prescrizioni mediche. Per qualsiasi problematica clinica, consulta sempre un medico qualificato."
      }
    ],

    "locationBadge": "LA NOSTRA SEDE",
    "locationTitle": "Il Nostro Santuario di Benessere",
    "locationDesc": "Il nostro santuario si trova a Wayanad, nel Kerala. Contatta il nostro team per dettagli sulla posizione, indicazioni stradali e appuntamenti.",
    "locationBanner": "Wayanad, Kerala, India",

    "visitorEcho": "Eco dei Visitatori",
    "shareReview": "Condividi la Tua Esperienza",
    "feedbackGuideline": "Il tuo riscontro ci aiuta a perfezionare costantemente le nostre offerte. Le testimonianze vengono brevemente verificate prima della pubblicazione.",
    "labelResonanceRating": "La Tua Valutazione *",
    "labelSilhouette": "Scegli Immagine del Profilo (Facoltativo)",
    "placeholderReview": "Raccontaci la tua esperienza...",
    "btnSubmitReview": "Invia Recensione",
    "btnDiscard": "Annulla",
    "reviewSuccessTitle": "Recensione Inviata",
    "reviewSuccessDesc": "Grazie per aver condiviso la tua esperienza. La tua testimonianza sarà pubblicata a breve dopo una rapida verifica.",
    "btnPerfect": "Completato",
    "reviewTransmitting": "Invio in corso...",
    "reviewNameLabel": "Nome e Cognome *",
    "reviewCityLabel": "Città / Paese (Facoltativo)",
    "reviewAvatarLabel": "Oppure inserisci l'URL di una tua foto...",
    "reviewTitleDefault": "Visitatore del Benessere",
    "reviewErrorName": "Il nome e cognome è obbligatorio",
    "reviewErrorContent": "Il testo della recensione è obbligatorio",
    "reviewErrorRating": "La valutazione deve essere compresa tra 1 e 5 stelle",
    "serviceBookBtn": "Prenota Consulenza",
    "serviceScheduleBtn": "Pianifica Seduta di Guarigione",
    "serviceRequestBtn": "Richiedi Appuntamento",

    "closeScheduler": "Chiudi Pianificatore",
    "bookingLoading": "Caricamento assistente di prenotazione...",

    "footerCtaEyebrow": "Inizia la Tua Armonizzazione Interiore",
    "footerCtaTitle": "Pronto a Riscoprire il Tuo Ritmo di Risonanza?",
    "footerCtaDesc": "Che tu stia cercando una riconnessione emotiva con i Fiori di Bach o una profonda armonizzazione Reiki, i nostri maestri terapisti ti guideranno verso la tua originale armonia. La disponibilità nei nostri padiglioni montani è limitata.",
    "footerCtaButton": "Pianifica Seduta di Guarigione",

    "reviewModalEyebrow": "Risonanza del Santuario",
    "reviewModalTitle": "Condividi la Tua Recensione",
    "reviewModalDesc": "La tua testimonianza arricchisce la nostra comunità e verrà verificata dal nostro team di moderazione.",

    "reviewCityPlaceholder": "es. Milano, Italia",
    "reviewMessagePlaceholder": "La tua recensione *",
    "reviewPhotoPlaceholder": "Oppure incolla l'URL della foto...",
    "reviewRatingSuffix": "Stelle",

    "ratingSubtitle": "Basato su {count} testimonianze di risonanza verificate.",

    "aboutFounderName": "Dott.ssa Vikranti",
    "aboutFounderRole": "Fondatrice & Alchimista di Risonanza",
    "aboutFounderDescription": "Vikranti è una terapeuta spirituale erede di una lunga tradizione familiare nella guarigione del biocampo e nella botanica adattogena. Guidata dagli insegnamenti dei maestri dei Ghati Occidentali e con certificazioni in Usui Shiki Ryoho Reiki e nel metodo classico di Edward Bach, dirige i programmi di rigenerazione di DharaAveda.",
    "aboutPhilosophyQuote": "La vera guarigione si compie nel silenzio tra i nostri respiri. Non imponiamo il benessere; solleviamo i veli di sovraccarico sensoriale, stress e tossicità affinché la tua originaria forza vitale torni a fluire liberamente.",

    "scrollLeftLabel": "Scorri a sinistra",
    "scrollRightLabel": "Scorri a destra",

    "expandedReviewImageLabel": "Visualizzazione ingrandita della recensione",
    "closeImagePreviewLabel": "Chiudi anteprima immagine",
    "reviewMessageLabel": "Testo della recensione *"
  },
  "seo": {
    "homeTitle": "Fornitore di Spezie, Polveri Disidratate, Prodotti Panchgavya & Gomay India | Dharaaveda",
    "homeDesc": "Dharaaveda Global Exim esporta spezie indiane di qualità superiore, polveri di frutta disidratata, moringa, compost Panchgavya, idoli Gomay, Diya, Havan Samagri e Dhoop per acquirenti B2B globali.",
    "exportTitle": "Fornitore ed Esportatore di Polveri di Frutta Disidratata India | Atomizzate & Liofilizzate | Dharaaveda",
    "exportDesc": "Dharaaveda Global Exim fornisce all'industria alimentare mondiale polveri di frutta disidratata, ingredienti atomizzati e liofilizzati, polvere di moringa, spezie e prodotti Panchgavya.",
    "exportKeywords": "Fornitore polveri di frutta India, Esportatore polveri di frutta, Polvere di frutta atomizzata, Polvere di frutta liofilizzata, Fornitore moringa India, Esportatore moringa, Prodotti Panchgavya, Prodotti Gomay, Havan Samagri, Fornitore spezie India, Esportazione spezie indiane",
    "wellnessTitle": "Santuario Quantico Rigenerativo & Terapie Olistiche | DharaAveda",
    "wellnessDesc": "Sperimenta Usui Reiki, consulenze con i Fiori di Bach e terapia del suono a 432Hz nel nostro rifugio montano di Wayanad, Kerala.",
    "bookingTitle": "Prenota la Tua Residenza | DharaAveda",
    "bookingDesc": "Riserva la tua sessione riservata di ammissione per Reiki, consulenze floreali di Bach o armonizzazioni del suono.",
    "contactTitle": "Contatta il Desk Esportazioni & Commercio | Dharaaveda Global Exim",
    "contactDesc": "Contatta Dharaaveda Global Exim per ordini di esportazione all'ingrosso, imballaggi personalizzati e distribuzione internazionale."
  },
  "products": {
    "categories": {
      "spices": {
        "title": "Spezie & Condimenti",
        "desc": "Spezie intere • Spezie in polvere • Fiocchi • Granuli • Miscele Masala • Condimenti personalizzati • Forniture all'ingrosso e per l'esportazione. Aromi di standard vedico, spezie piccanti e pregiate polveri gastronomiche lavorate secondo le più rigide norme di sicurezza microbiologica."
      },
      "veg_powders": {
        "title": "Polveri di Verdura Disidratata",
        "desc": "La bontà della natura, preservata con maestria\n\nDharaaveda Global Exim propone un'eccellente linea di polveri di verdura disidratata, ottenute da ortaggi freschi accuratamente selezionati mediante tecnologie avanzate di essiccazione. I nostri prodotti conservano colore, profumo, gusto e proprietà nutritive, perfetti per l'industria alimentare e la produzione artigianale."
      },
      "fruit_powders": {
        "title": "Polveri di Frutta Disidratata",
        "desc": "Fornitore ed Esportatore di Polveri di Frutta dall'India | Polveri Finissime, Atomizzate e Liofilizzate\n\nDharaaveda Global Exim fornisce polveri di frutta essiccata, solidi di frutta e miscele per frullati destinati all'industria alimentare, delle bevande e dei nutraceutici in tutto il mondo."
      },
      "moringa": {
        "title": "Prodotti a Base di Moringa",
        "desc": "Fornitore ed Esportatore di Prodotti di Moringa dall'India\n\nDharaaveda Global Exim fornisce polvere di foglie di moringa, fiocchi, tisane, semi e olio di semi di moringa standard export per acquirenti B2B in tutto il mondo."
      },
      "seeds": {
        "title": "Semi Commestibili & Semi Oleosi",
        "desc": "Dharaaveda Global Exim fornisce semi di altissima qualità da esportazione direttamente da produttori certificati in India. Ogni partita viene pulita, selezionata e imballata in condizioni igieniche controllate per garantire massima purezza e piena conformità APEDA."
      },
      "dehydrated_veg": {
        "title": "Verdure Disidratate",
        "desc": "Verdure disidratate di alta qualità provenienti da fonti fidate in India, lavorate con cura per conservare l'aroma naturale, il colore e il sapore originale. Ideali per aziende alimentari, settore HoReCa e distributori internazionali."
      },
      "dehydrated_fruits": {
        "title": "Frutta Disidratata",
        "desc": "Dharaaveda Global Exim offre frutta essiccata selezionata che mantiene inalterati aroma, gusto e principi nutritivi, garantendo una lunga conservazione ideale per formulazioni alimentari e snack."
      },
      "panchgavya": {
        "title": "Prodotti Panchgavya & Gomay",
        "desc": "Produttore ed Esportatore di Prodotti Panchgavya e Gomay dall'India\n\nDharaaveda Global Exim è un produttore ed esportatore leader di creazioni tradizionali Panchgavya e Gomay come fertilizzanti biologici, compost, idoli di Ganesh in Gomay, Diya, legni per Havan, Havan Samagri, Dhoop e incensi per importatori globali."
      }
    },
    "items": {
      /* ==================== 1. SPEZIE & CONDIMENTI ==================== */
      "s-turmeric": {
        "name": "Curcuma in Polvere",
        "desc": "Dharaaveda Global Exim fornisce curcuma in polvere indiana di altissima qualità con materie prime attentamente selezionate e tenore di curcumina personalizzabile per usi alimentari, nutraceutici e cosmetici, al 100% biologica.",
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India (Dalle principali zone vocate per la coltivazione della curcuma)",
          "availableForms": ["Polvere finissima", "Dita di curcuma intere", "Dita di curcuma levigate", "Granuli di curcuma", "Granulometrie personalizzate"],
          "packaging": "Sacchi per alimenti da 25 kg e 50 kg • Sacchi in PP con rivestimento interno • Sacchi in carta kraft • Confezioni per marchi privati e carichi sfusi",
          "purity": "100% biologica e testata in laboratorio con Certificato di Analisi (COA)",
          "grade": "Standard (Curcumina 3,5%+) • Premium Alto Tenore di Curcumina (Curcumina 7%+)",
          "minOrder": "100 Chilogrammi"
        },
        "details": {
          "about": "La nostra curcuma in polvere è ottenuta da rizomi di curcuma selezionati, lavorati in condizioni igieniche controllate per salvaguardare il colore brillante, l'aroma tipico e i principi attivi.",
          "availableCurcuminGrades": "• Grado Standard: Curcumina 3,5%+\n• Grado Premium High-Curcumin: Curcumina 7%+\n(Le specifiche esatte sono verificate tramite Certificato di Analisi/COA per singolo lotto)",
          "qualityTesting": "Per i requisiti di esportazione, il prodotto può essere analizzato per:\n• Tenore di curcumina\n• Residui di antiparassitari\n• Metalli pesanti\n• Aflatossine\n• Parametri microbiologici\n• Umidità residua\nCertificati di Analisi (COA) di lotto e documentazione di conformità vengono forniti in base alle richieste del cliente.",
          "benefitsHighCurcumin": "La curcuma contiene naturalmente curcuminoidi, dei quali la curcumina costituisce il principio bioattivo principale. Percentuali più elevate di curcumina forniscono una concentrazione eccezionale di questi preziosi fitonutrienti.",
          "gradeApplications": "• Curcuma Standard (Curcumina 3,5%+): Alimentazione, miscele di spezie, salse, snack\n• Curcuma Premium High-Curcumin (Curcumina 7%+): Alimenti funzionali, integratori e preparati fitoterapici"
        }
      },
      "s-redchilli": {
        "name": "Peperoncino Rosso in Polvere",
        "desc": "Peperoncino rosso in polvere Guntur Sannam dal colore rosso naturale brillante e livelli di piccantezza modulabili per clienti internazionali.",
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Regione di Guntur, India",
          "availableForms": ["Polvere finissima", "Macinatura media", "Macinatura grossolana", "Granulometrie su richiesta"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi su misura sia al dettaglio che all'ingrosso",
          "purity": "Esente da aflatossine e coloranti sintetici Sudan",
          "grade": "Selezione Kashmiri Rosso Brillante",
          "minOrder": "500 Chilogrammi"
        }
      },
      "s-coriander": {
        "name": "Coriandolo in Polvere",
        "desc": "Ottenuto da semi di coriandolo scelti, offre un aroma avvolgente, gusto autentico e una qualità costante. Perfetto per aziende alimentari e miscele.",
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Rajasthan & Madhya Pradesh, India",
          "availableForms": ["Polvere fine", "Polvere grossolana", "Semi di coriandolo interi"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Confezioni personalizzate disponibili",
          "purity": "Qualità Premium da Esportazione • Lavorazione Igienica",
          "grade": "Standard Export • Pulito a macchina",
          "minOrder": "500 Chilogrammi"
        }
      },
      "s-cumin": {
        "name": "Cumino in Polvere",
        "desc": "Finemente macinato da semi di cumino selezionati, dal profumo caldo ed erbaceo e freschezza naturale. Indispensabile per miscele e piatti pronti.",
        "details": {
          "applications": "• Industria alimentare\n• Miscele di spezie\n• Condimenti\n• Piatti pronti\n• Salse\n• Snack salati"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Gujarat & Rajasthan, India",
          "availableForms": ["Polvere fine", "Macinatura media", "Granulometrie personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Confezioni su misura",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Grado da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "s-blackpepper": {
        "name": "Pepe Nero",
        "desc": "Grani di pepe nero scelti con fragranza intensa, spiccata piccantezza e alto tenore di piperina. Ottimo per ristorazione, industria e mercati esteri.",
        "details": {
          "applications": "• Industria alimentare\n• Miscele di spezie\n• Condimenti\n• Marinature\n• Prodotti farmaceutici\n• Nutraceutica"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Kerala & Karnataka, India",
          "availableForms": ["Grani interi", "Pepe frantumato", "Pepe macinato fine", "Macinatura grossolana"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Testato in laboratori accreditati NABL • Umidità a norma dell'acquirente",
          "grade": "Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "s-cardamom": {
        "name": "Cardamomo Verde",
        "desc": "Cardamomo verde di prima scelta dai rinomati altipiani dell'India, dall'aroma penetrante e colore verde vivace. Ideale per pasticceria, bevande e miscele.",
        "details": {
          "applications": "• Industria alimentare\n• Miscele di spezie\n• Pasticceria e prodotti da forno\n• Dolciumi\n• Bevande e tè\n• Farmaceutica\n• Ayurveda"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Idukki, Kerala, India",
          "availableForms": ["Cardamomo verde intero", "Semi di cardamomo", "Cardamomo in polvere"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Confezioni personalizzate disponibili",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Cardamomo Verde Bold Extra",
          "minOrder": "200 Chilogrammi"
        }
      },
      "s-cloves": {
        "name": "Chiodi di Garofano",
        "desc": "Chiodi di garofano aromatici selezionati, caratterizzati da un alto contenuto di oli essenziali naturali e sapore intensamente speziato.",
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Kerala & Tamil Nadu, India",
          "availableForms": ["Chiodi di garofano in polvere", "Spezzati", "Chiodi di garofano interi"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi su specifica del cliente",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Chiodi di garofano interi selezionati a mano",
          "minOrder": "200 Chilogrammi"
        }
      },
      "s-cinnamon": {
        "name": "Cannella",
        "desc": "Pregiata cannella dall'aroma dolce e legnoso e sapore raffinato, lavorata con cura per panificazione, gastronomia e produzione di infusi.",
        "details": {
          "applications": "• Industria alimentare\n• Pasticceria e panificazione\n• Dolciumi\n• Bevande e infusi\n• Miscele di spezie\n• Prodotti farmaceutici\n• Ayurveda"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Kerala & Tamil Nadu, India",
          "availableForms": ["Stecche intere", "Stecche spezzate", "Cannella in polvere", "Tagli per infusi"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Stecche Pregiate Tipo Alba",
          "minOrder": "500 Chilogrammi"
        }
      },
      "s-nutmeg": {
        "name": "Noce Moscata",
        "desc": "Noci moscate scelte dalla fragranza calda e speziata, eccellenti per panetteria fine, bevande, salse e preparazioni salate.",
        "details": {
          "applications": "• Industria alimentare\n• Panificazione e pasticceria\n• Confetteria\n• Bevande\n• Miscele di spezie\n• Farmaceutica\n• Ayurveda"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Kerala, India",
          "availableForms": ["Noce moscata intera", "Noce moscata in polvere", "Noce moscata spezzata"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Esportazione Noce Moscata Intera",
          "minOrder": "100 Chilogrammi"
        }
      },
      "s-staranise": {
        "name": "Anice Stellato",
        "desc": "Anice stellato aromatico dall'inconfondibile geometria a stella e profilo gustativo dolce e anisato, accuratamente mondato e calibrato.",
        "details": {
          "applications": "• Gastronomia\n• Miscele di spezie\n• Prodotti erboristici\n• Bevande\n• Settore farmaceutico"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Arunachal Pradesh & Nord-Est dell'India",
          "availableForms": ["Intero", "Spezzato", "Polvere"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Esportazione Anice Stellato Intero",
          "minOrder": "100 Chilogrammi"
        }
      },
      "s-fennel": {
        "name": "Semi di Finocchio",
        "desc": "Semi di finocchio dolci e profumati dal colore verde brillante e sapore fresco, tradizionalmente impiegati sia in cucina che in erboristeria.",
        "details": {
          "applications": "• Trasformazione alimentare\n• Miscele di spezie\n• Prodotti da forno\n• Dolciumi\n• Bevande\n• Erboristeria\n• Ayurveda"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Rajasthan & Gujarat, India",
          "availableForms": ["Semi di finocchio interi", "Finocchio in polvere", "Finocchio spezzato"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Semi di Finocchio Verdi Export",
          "minOrder": "100 Chilogrammi"
        }
      },
      "s-mustard": {
        "name": "Semi di Senape",
        "desc": "Semi di senape dal sapore pungente e caratteristico e alto contenuto di olio, coltivati nelle regioni agricole tradizionali dell'India.",
        "details": {
          "applications": "• Industria alimentare\n• Miscele di spezie\n• Sottaceti e conserve\n• Condimenti\n• Estrazione oli\n• Marinature"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Rajasthan & Uttar Pradesh, India",
          "availableForms": ["Semi di senape interi", "Senape in polvere", "Senape spezzata"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Semi di Senape Interi Export",
          "minOrder": "100 Chilogrammi"
        }
      },
      "s-bayleaves": {
        "name": "Foglie di Alloro Indiano (Tejpatta)",
        "desc": "Aromatiche foglie di alloro indiano con caratteristiche note erbacee e speziate, perfette per zuppe, curry, riso e salse.",
        "details": {
          "applications": "• Industria alimentare\n• Miscele di spezie\n• Zuppe\n• Curry e stufati\n• Piatti a base di riso\n• Condimenti\n• Erboristeria"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Uttarakhand & Himachal Pradesh, India",
          "availableForms": ["Foglie intere", "Foglie sminuzzate", "Alloro in polvere"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi all'ingrosso su misura",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Grado da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "s-garammasala": {
        "name": "Garam Masala",
        "desc": "Miscela magistrale di spezie nobili tostate, dall'aroma caldo ed equilibrato che dona la tipica complessità gustativa della tradizione indiana.",
        "details": {
          "applications": "• Cucina e ristorazione\n• Curry e stufati\n• Salse\n• Marinature\n• Snack\n• Piatti pronti\n• Industria alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Miscela granulare", "Formulazioni personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Miscela di Spezie Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "s-mixedspice": {
        "name": "Miscele di Spezie (Blends)",
        "desc": "Miscele di spezie formulate su misura con ingredienti selezionati per catene di ristorazione, marchi alimentari e distributori in tutto il mondo.",
        "details": {
          "applications": "• Industria alimentare\n• Miscele pronte\n• Condimenti\n• Marinature\n• Snack\n• Salse\n• Ristorazione e catering"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Miscela grossolana", "Formule personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Confezioni grandi o per marchi privati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Miscela di Spezie Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "s-kalamasala": {
        "name": "Kala Masala",
        "desc": "Il Kala Masala Dharaaveda è un'autentica miscela del Maharashtra a base di spezie tostate scure, dal sapore profondo e piccantezza moderata, priva di riempitivi.",
        "details": {
          "applications": "• Curry e salse del Maharashtra\n• Piatti di verdure\n• Misal, Usal & Zunka\n• Specialità di street food\n• Riso e Pulao\n• Piatti di lenticchie e legumi\n• Cucine professionali di hotel e ristoranti\n• Piatti pronti e industria conserviera"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India – Maharashtra",
          "availableForms": ["Polvere fine", "Macinatura media", "Granulometrie personalizzate"],
          "packaging": "Confezioni al dettaglio e all'ingrosso: 20 g • 50 g • 100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 25 kg",
          "purity": "Miscela autentica pura • Senza riempitivi né additivi",
          "grade": "Qualità Alimentare Premium • Qualità Export • Grado Industriale",
          "minOrder": "200 Chilogrammi"
        }
      },

      /* ==================== 2. POLVERI DI VERDURA DISIDRATATA ==================== */
      "vp-beetroot": {
        "name": "Polvere di Barbabietola",
        "desc": "Ottenuta da barbabietole selezionate dal colore cremisi intenso e gusto dolce e terroso, adatta a frullati, prodotti da forno e coloranti naturali.",
        "details": {
          "applications": "• Alimenti salutari\n• Bevande e succhi\n• Frullati e smoothie\n• Pasticceria e panificazione\n• Industria alimentare\n• Nutraceutica\n• Coloranti alimentari naturali"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-tomatopowder": {
        "name": "Polvere di Pomodoro",
        "desc": "Prodotta con pomodori maturati al sole, delicatamente disidratata e macinata fine per preservare freschezza, aroma autentico e licopene.",
        "details": {
          "applications": "• Zuppe\n• Salse e sughi\n• Ketchup\n• Condimenti e insaporitori\n• Snack\n• Piatti istantanei\n• Menù pronti\n• Panificazione e pasticceria\n• Nutraceutica"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie personalizzate"],
          "packaging": "1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Confezioni personalizzate",
          "purity": "100% pura polvere di pomodoro – Priva di additivi sintetici",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-potato": {
        "name": "Polvere di Patata",
        "desc": "Polvere di patata omogenea e facilmente solubile, dal sapore neutro e ottime proprietà leganti per vellutate, purea, impasti e snack.",
        "details": {
          "applications": "• Industria alimentare\n• Zuppe e vellutate\n• Salse\n• Snack salati\n• Panificazione\n• Miscele istantanee\n• Piatti pronti"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-garlic": {
        "name": "Polvere d'Aglio",
        "desc": "Spicchi d'aglio selezionati lavorati igienicamente in polvere fine, dall'aroma penetrante e pronta solubilità per condimenti e sughi.",
        "details": {
          "applications": "• Industria alimentare\n• Condimenti e insaporitori\n• Miscele di spezie\n• Salse\n• Snack\n• Piatti pronti\n• Panificazione"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Polvere granulare", "Granulometrie personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-ginger": {
        "name": "Polvere di Zenzero",
        "desc": "Aromatica polvere di zenzero ottenuta da rizomi freschi, con una gradevole nota calda e piccante per infusi, dolci, condimenti e rimedi naturali.",
        "details": {
          "applications": "• Industria alimentare\n• Bevande e tisane\n• Prodotti da forno e pasticceria\n• Miscele di spezie\n• Condimenti\n• Nutraceutica\n• Ayurveda"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Polvere grossolana", "Granulometrie personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-onion": {
        "name": "Polvere di Cipolla",
        "desc": "Pregiata polvere di cipolla dal gusto dolce e aromatico ricavata da cipolle selezionate, ideale per salse, brodi e condimenti per snack.",
        "details": {
          "applications": "• Industria alimentare\n• Condimenti e insaporitori\n• Miscele di spezie\n• Zuppe e brodi\n• Salse\n• Snack salati\n• Piatti pronti"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Polvere grossolana", "Granulometrie personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-spinach": {
        "name": "Polvere di Spinaci",
        "desc": "Prodotta con foglie di spinaci freschi, disidratata delicatamente per preservare clorofilla, ferro e fibre alimentari per pasta, impasti e frullati.",
        "details": {
          "applications": "• Nutraceutica & integratori\n• Frullati & bevande funzionali\n• Zuppe & salse\n• Panificazione & pasta fresca\n• Noodle & piatti pronti\n• Condimenti & miscele"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-carrot": {
        "name": "Polvere di Carota",
        "desc": "Carote fresche macinate con cura in una polvere fine ricca di beta-carotene, per zuppe, omogeneizzati, bevande e preparati da forno.",
        "details": {
          "applications": "• Integratori & nutraceutica\n• Zuppe & salse\n• Prodotti da forno & pasticceria\n• Miscele istantanee\n• Alimenti per l'infanzia\n• Frullati & bevande salutari\n• Pasta, noodle & snack"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-cabbage": {
        "name": "Polvere di Cavolo",
        "desc": "Polvere fine di cavolo bianco fresco per zuppe istantanee, condimenti per noodle, snack e piatti pronti industriali.",
        "details": {
          "applications": "• Zuppe & salse\n• Miscele di condimenti\n• Preparati istantanei\n• Piatti pronti\n• Panificazione & snack salati\n• Noodle & prodotti pronti all'uso"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie su richiesta"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-moringa": {
        "name": "Polvere di Baccelli di Moringa (Drumstick)",
        "desc": "Ricavata da baccelli freschi di moringa, disidratata per salvaguardarne il profilo nutrizionale per alimenti funzionali e zuppe.",
        "details": {
          "applications": "• Zuppe & salse\n• Miscele di condimenti\n• Preparati istantanei\n• Piatti pronti\n• Panificazione & snack salati\n• Ricette alimentari funzionali"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie su richiesta"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-greenchilli": {
        "name": "Polvere di Peperoncino Verde",
        "desc": "Peperoncini verdi freschi disidratati in polvere fine, dal colore verde vivo e piccantezza erbacea e vivace per marinate, snack e salse.",
        "details": {
          "applications": "• Zuppe & salse\n• Miscele di condimenti\n• Preparati istantanei\n• Piatti pronti\n• Snack salati\n• Alimenti surgelati e pronti"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie su richiesta"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-corianderleaf": {
        "name": "Polvere di Foglie di Coriandolo",
        "desc": "Foglie di coriandolo delicatamente essiccate e trasformate in polvere fine, dall'aroma fresco di erbe e verde naturale per salse e intingoli.",
        "details": {
          "applications": "• Zuppe & salse\n• Miscele di condimenti\n• Preparati istantanei\n• Piatti pronti\n• Snack salati\n• Marinature & condimenti per insalate"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie su richiesta"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "vp-mintpowder": {
        "name": "Polvere di Menta",
        "desc": "Prodotta con foglie di menta essiccate dall'aroma rinfrescante e sapore brioso, ideale per bevande, tisane, chutney e condimenti.",
        "details": {
          "applications": "• Insaporitori\n• Miscele di spezie\n• Bevande\n• Tisane ed infusi\n• Chutney\n• Salse\n• Snack\n• Formulazioni benessere"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Macinatura media", "Granulometrie su misura"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 10 kg • 20 kg • 25 kg • Confezioni personalizzate",
          "purity": "100% pura polvere di menta – Senza additivi artificiali",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      /* ==================== 3. POLVERI DI FRUTTA DISIDRATATA ==================== */
      "fp-banana": {
        "name": "Polvere di Banana",
        "desc": "Ottenuta da banane maturate al sole, delicatamente disidratata per conservare dolcezza naturale, aroma e profilo nutrizionale per panificazione, omogeneizzati e frullati.",
        "details": {
          "applications": "• Integratori & nutraceutica\n• Alimenti per neonati e prima infanzia\n• Frullati & bevande funzionali\n• Pasticceria, panificazione & confetteria\n• Prodotti lattiero-caseari & gelati\n• Preparati istantanei\n• Cereali per la colazione\n• Industria alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie su richiesta"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg • Imballaggi personalizzati",
          "purity": "Qualità Premium Export • Lavorazione Igienica",
          "grade": "Qualità Alimentare Premium",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-mango": {
        "name": "Polvere di Mango",
        "desc": "Prodotta con pregiati manghi indiani selezionati, dall'intenso profumo tropicale, brillante colorazione dorata e naturalmente ricca di zuccheri della frutta.",
        "details": {
          "applications": "• Bevande & miscele per smoothie\n• Pasticceria & dolciumi\n• Latticini & gelateria\n• Integratori alimentari\n• Dessert istantanei\n• Cereali da colazione\n• Industria alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Ratnagiri & frutteti dell'India meridionale",
          "availableForms": ["Polvere fine", "Granulometrie su richiesta"],
          "packaging": "Buste sottovuoto in alluminio in cartoni rinforzati",
          "purity": "Atomizzata da pura polpa di frutta al 100%",
          "grade": "Alimenti & Bevande Grado A",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-pineapple": {
        "name": "Polvere di Ananas",
        "desc": "Atomizzata da ananas maturi, ricca di vitamina C e bromelina, dal gradevole gusto tropicale agro-dolce per bevande, farciture e dolci.",
        "details": {
          "applications": "• Bevande & miscele per smoothie\n• Integratori alimentari\n• Pasticceria & confetteria\n• Gelati & prodotti a base di latte\n• Preparati istantanei\n• Dessert alla frutta\n• Cereali da colazione"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "Kerala & Nord-Est dell'India",
          "availableForms": ["Polvere fine atomizzata", "Liofilizzata su richiesta", "Granulometrie personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg con rivestimento alimentare • Buste sottovuoto in foglio d'alluminio per export",
          "purity": "100% pura polvere di frutta • Senza coloranti artificiali • Senza zuccheri aggiunti",
          "grade": "Qualità Premium per Alimenti & Bevande",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-papaya": {
        "name": "Polvere di Papaya",
        "desc": "Ottenuta da papaie perfettamente mature, ricca di enzimi digestivi naturali (papaina) e vitamine per bevande benessere e formulazioni alimentari.",
        "details": {
          "applications": "• Formulazioni per alimenti e bevande\n• Frullati, shake & bevande salutari\n• Prodotti da forno & pasticceria\n• Dessert & miscele istantanee\n• Salse & condimenti\n• Nutraceutica & alimenti funzionali"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie personalizzate", "Confezionamento all'ingrosso e a marchio privato"],
          "packaging": "Buste da 100 g / 250 g / 500 g / 1 kg • Confezioni all'ingrosso da 5 kg / 10 kg / 25 kg",
          "purity": "100% pura polvere di papaya • Senza conservanti",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-guava": {
        "name": "Polvere di Guava",
        "desc": "Atomizzata da frutti di guava freschi, eccezionalmente ricca di vitamina C e fibre alimentari con un delicato ed esotico aroma fruttato.",
        "details": {
          "applications": "• Bevande & miscele per frullati\n• Integratori & nutraceutica\n• Prodotti da forno & dolciumi\n• Gelati & latticini\n• Preparati istantanei\n• Dessert alla frutta\n• Cereali & trasformazione alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India (Maharashtra & Andhra Pradesh)",
          "availableForms": ["Polvere fine atomizzata", "Liofilizzata su richiesta", "Granulometrie personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg con liner in polietilene • Sacchetti sottovuoto in alluminio",
          "purity": "100% pura polvere di guava • Senza zuccheri aggiunti",
          "grade": "Qualità Premium per Alimenti & Bevande",
          "minOrder": "500 Chilogrammi"
        }
      },
      "fp-pomegranate": {
        "name": "Polvere di Melograno",
        "desc": "Ricavata da puro succo di melograno, dal vivo colore rosso rubino e ricca di preziosi polifenoli antiossidanti e vitamina C.",
        "details": {
          "applications": "• Bevande & miscele per smoothie\n• Integratori alimentari\n• Pasticceria & prodotti da forno\n• Gelateria & latticini\n• Miscele istantanee\n• Dessert alla frutta\n• Industria alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India (Maharashtra & Gujarat)",
          "availableForms": ["Polvere fine atomizzata", "Liofilizzata su richiesta", "Granulometrie personalizzate"],
          "packaging": "Sacchi in carta kraft multistrato da 25 kg con liner in polietilene • Buste sottovuoto in alluminio",
          "purity": "100% pura polvere di melograno • Priva di additivi sintetici",
          "grade": "Qualità Premium per Alimenti & Bevande",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-amla": {
        "name": "Polvere di Amla (Uva Spina Indiana)",
        "desc": "Pregiata polvere di amla ottenuta da frutti freschi, tra le più ricche fonti naturali di vitamina C, tradizionalmente venerata nell'Ayurveda.",
        "details": {
          "applications": "• Bevande rinvigorenti & drink benessere\n• Smoothie & succhi funzionali\n• Preparati erboristici & ayurvedici\n• Nutraceutica\n• Integratori alimentari\n• Tisane ed infusi\n• Cosmesi & prodotti per capelli"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine di amla", "Granulometrie personalizzate", "Forniture all'ingrosso e private label"],
          "packaging": "Buste da 100 g a 1 kg • Sacchi industriali da 5 kg a 25 kg • Sacchi in carta kraft con liner alimentare",
          "purity": "100% polvere di amla – priva di coloranti e conservanti",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-strawberry": {
        "name": "Polvere di Fragola",
        "desc": "Delicatamente disidratata con gusto fruttato intenso e accattivante colore rosso naturale per frullati, gelati, cioccolato e dessert.",
        "details": {
          "applications": "• Frullati, shake & bevande\n• Preparati per bevande istantanee\n• Pasticceria & panificazione\n• Torte, biscotti & dessert\n• Gelati & yogurt\n• Cioccolato & farciture\n• Muesli & cereali da colazione\n• Nutraceutica"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India (Frutteti di Mahabaleshwar)",
          "availableForms": ["Polvere fine di fragola", "Granulometrie su misura", "Forniture all'ingrosso & private label"],
          "packaging": "Buste da 100 g a 1 kg • Confezioni sfuse da 5 kg a 25 kg • Sacchi in carta kraft con liner",
          "purity": "100% polvere di fragola – senza aromi o coloranti artificiali",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-apple": {
        "name": "Polvere di Mela",
        "desc": "Ottenuta da mele croccanti con piacevole profilo aromatico e naturale contenuto di pectina per prodotti da forno, cereali e salse.",
        "details": {
          "applications": "• Frullati, frappè & bevande vitali\n• Pasticceria & prodotti da forno\n• Dessert, gelati & yogurt\n• Bevande solubili istantanee\n• Cereali, granola & muesli\n• Alimenti funzionali\n• Farciture alla frutta & salse"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India (Himachal Pradesh & Kashmir)",
          "availableForms": ["Polvere fine di mela", "Granulometrie personalizzate", "Forniture all'ingrosso & private label"],
          "packaging": "Buste da 100 g a 1 kg • Confezioni grandi da 5 kg a 25 kg • Sacchi in carta kraft con liner interno",
          "purity": "100% pura polvere di mela",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-orange": {
        "name": "Polvere di Arancia",
        "desc": "Fine polvere di frutta ricavata da arance solari con sapore agrumato fresco e vivace per bevande dissetanti, marinate e confetteria.",
        "details": {
          "applications": "• Smoothie, shake & drink salutari\n• Prodotti da forno & dolciumi\n• Preparati per bevande istantanee\n• Torte, biscotti & dessert\n• Gelati, yogurt & latticini\n• Salse & condimenti\n• Miscele di spezie & aromi"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India (Piantagioni di Nagpur)",
          "availableForms": ["Polvere fine di arancia", "Granulometrie su richiesta", "Forniture all'ingrosso & private label"],
          "packaging": "Buste da 100 g a 1 kg • Confezioni industriali da 5 kg a 25 kg • Sacchi in carta kraft con liner",
          "purity": "100% polvere di arancia – priva di coloranti e conservanti",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-lemon": {
        "name": "Polvere di Limone",
        "desc": "Ottenuta da limoni freschi con acidità naturale e oli essenziali della scorza per bevande, limonate, prodotti da forno e marinature.",
        "details": {
          "applications": "• Bevande istantanee, succhi & miscele\n• Limonate & bevande benessere\n• Dessert, gelati & yogurt\n• Salse, condimenti & marinature\n• Miscele di spezie & insaporitori\n• Snack salati\n• Pasticceria & prodotti da forno"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine di limone", "Granulometrie personalizzate", "Forniture all'ingrosso & private label"],
          "packaging": "Buste da 100 g a 1 kg • Confezioni da 5 kg a 25 kg • Sacchi in carta kraft con liner",
          "purity": "100% pura polvere di limone – senza additivi chimici",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-dragonfruit": {
        "name": "Polvere di Frutto del Drago (Pitaya)",
        "desc": "Polvere di pitaya dal vivido color magenta, ricca di antiossidanti e fibre per scenografiche smoothie bowl, dessert e bevande di tendenza.",
        "details": {
          "applications": "• Frullati\n• Bevande\n• Drink energetici e vitali\n• Pasticceria\n• Dessert\n• Gelateria\n• Dolciumi\n• Colorazione naturale di alimenti"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Polvere liofilizzata"],
          "packaging": "Confezioni per alimenti da 1 kg • 5 kg • 10 kg • 25 kg • Imballaggi per l'esportazione",
          "purity": "100% pura polvere di pitaya – Senza additivi artificiali",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-jackfruit": {
        "name": "Polvere di Jackfruit",
        "desc": "Ricavata da frutti di jackfruit maturi, dall'aroma esotico e fibre salutari, ideale per dolci a base vegetale, frullati e budini.",
        "details": {
          "applications": "• Panificazione & dolciumi\n• Frullati, shake & bevande\n• Dessert, gelati & budini\n• Miscele nutritive & salutari\n• Preparati istantanei"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India – da coltivazioni selezionate",
          "availableForms": ["Polvere fine", "Polvere liofilizzata"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg • Imballaggi resistenti all'umidità per esportazione",
          "purity": "100% pura polvere di jackfruit • Priva di coloranti o aromi sintetici",
          "grade": "Grado Alimentare • Qualità Export • Per usi B2B e industriali",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-chikoo": {
        "name": "Polvere di Chikoo (Sapodilla)",
        "desc": "Polvere naturalmente dolce da frutti maturi di chikoo con caratteristico gusto fruttato caramellato per frappè, gelati e dolciumi.",
        "details": {
          "applications": "• Frullati\n• Frappè e frappuccini\n• Bevande\n• Dessert\n• Gelati\n• Prodotti da forno\n• Dolciumi\n• Miscele nutrienti\n• Aromatizzazione naturale"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Polvere liofilizzata"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 25 kg • Confezioni grandi",
          "purity": "100% pura polvere di chikoo • priva di aromi sintetici",
          "grade": "Grado Alimentare • Qualità Premium • Qualità Export",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-coconut": {
        "name": "Polvere di Cocco",
        "desc": "Prodotta con polpa di cocco matura, dal gusto cremoso e fragranza avvolgente per pasticceria, curry, dessert e confetteria.",
        "details": {
          "applications": "• Panificazione e pasticceria\n• Confetteria\n• Praline & cioccolato\n• Dessert\n• Snack\n• Curry & salse\n• Bevande al cocco\n• Miscele istantanee"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie su richiesta del compratore"],
          "packaging": "Sacchi per alimenti in PP da 25 kg con liner interno • Private label & imballaggi industriali",
          "purity": "100% cocco • Senza conservanti • Lavorazione igienica",
          "grade": "Grado Alimentare • Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-fig": {
        "name": "Polvere di Fichi",
        "desc": "Delicatamente macinata da fichi secchi selezionati, ricca di fibre e con una dolcezza naturale al caramello per barrette, panificati e shake.",
        "details": {
          "applications": "• Frullati\n• Frappè al latte\n• Prodotti da forno\n• Dolciumi\n• Dessert\n• Bevande salutari\n• Miscele nutrizionali\n• Alimenti per la prima infanzia"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Polvere liofilizzata"],
          "packaging": "Sacchi in PP/HDPE da 25 kg con liner interno • Confezioni personalizzate",
          "purity": "100% pura polvere di fichi • Senza zuccheri aggiunti • Senza conservanti",
          "grade": "Grado Alimentare • Qualità Export • Per industria e commercio",
          "minOrder": "100 Chilogrammi"
        }
      },
      "fp-watermelon": {
        "name": "Polvere di Anguria",
        "desc": "Polvere di anguria naturale al 100% ottenuta da frutti maturi, rinfrescante e idratante per bevande, cocktail analcolici e cosmesi.",
        "details": {
          "applications": "• Frullati\n• Bevande\n• Preparati per bevande istantanee\n• Dessert\n• Panificazione\n• Nutraceutica\n• Formulazioni cosmetiche & per la cura della pelle"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Polvere liofilizzata"],
          "packaging": "Confezioni per uso alimentare da 500 g a 25 kg • Opzioni personalizzate",
          "purity": "100% polvere di anguria, priva di coloranti e conservanti (purezza ≥99%)",
          "grade": "Grado Alimentare • Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },

      /* ==================== 4. PRODOTTI A BASE DI MORINGA ==================== */
      "m-leaf-powder": {
        "name": "Polvere di Foglie di Moringa",
        "desc": "Polvere finissima ottenuta da foglie di moringa accuratamente raccolte ed essiccate all'ombra. Ricca di proteine vegetali, ferro e vitamine per integratori e smoothie.",
        "details": {
          "applications": "• Frullati & bevande vitali\n• Drink nutrizionali\n• Prodotti per il benessere & integratori\n• Alimenti funzionali\n• Zuppe & vellutate\n• Formulazioni a base di erbe"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Granulometrie personalizzate", "Grandi lotti"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg & 25 kg",
          "purity": "100% pura polvere di foglie di moringa",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "200 Chilogrammi"
        }
      },
      "m-leaf-flakes": {
        "name": "Fiocchi di Foglie di Moringa",
        "desc": "Foglie di moringa delicatamente essiccate in forma di fiocchi, che preservano il colore verde brillante e il profumo erbaceo originale.",
        "details": {
          "applications": "• Tisane ed infusi d'erbe\n• Zuppe\n• Condimenti\n• Preparazioni culinarie\n• Miscele nutrienti"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi essiccati", "Tagli personalizzati"],
          "packaging": "Da 100 g a 25 kg",
          "purity": "100% pura moringa",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "200 Chilogrammi"
        }
      },
      "m-tea": {
        "name": "Tè e Tisana alla Moringa",
        "desc": "Foglie di moringa essiccate scelte, tagliate con precisione per la preparazione di un infuso d'erbe rigenerante, salutare e altamente digeribile.",
        "details": {
          "applications": "• Miscele di tisane alle erbe\n• Bevande per il benessere\n• Bustine da tè\n• Tè sfuso\n• Bevande funzionali"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Foglie sfuse", "Taglio fine", "Taglio per bustine da tè"],
          "packaging": "Confezioni retail, bustine da tè & sacchi industriali",
          "purity": "100% pura moringa",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "200 Chilogrammi"
        }
      },
      "m-seed-powder": {
        "name": "Polvere di Semi di Moringa",
        "desc": "Polvere finemente macinata da semi di moringa purificati per formulazioni nutraceutiche avanzate, cosmesi e usi industriali speciali.",
        "details": {
          "applications": "• Formulazioni nutraceutiche\n• Alimenti funzionali\n• Ricerca & ingredienti speciali\n• Preparati fitoterapici"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere fine", "Specifiche su richiesta"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% pura moringa",
          "grade": "Grado Alimentare / Industriale a seconda della destinazione",
          "minOrder": "200 Chilogrammi"
        }
      },
      "m-seeds": {
        "name": "Semi di Moringa",
        "desc": "Semi di moringa indiani selezionati e puliti, ideali per semina agricola, estrazione di olio pregiato e lavorazioni nutraceutiche.",
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Semi interi", "Semi puliti & selezionati"],
          "packaging": "1 kg, 5 kg, 10 kg, 25 kg & grandi imballaggi",
          "purity": "100% pura moringa",
          "grade": "Qualità da Esportazione",
          "minOrder": "200 Chilogrammi"
        }
      },
      "m-seed-oil": {
        "name": "Olio di Semi di Moringa (Olio di Ben)",
        "desc": "Pregiato olio spremuto a freddo estratto da semi di moringa, particolarmente rinomato nella cosmesi d'élite, nei trattamenti anti-età e per la cura dei capelli.",
        "details": {
          "applications": "• Cosmesi\n• Formulazioni per la cura della pelle\n• Prodotti tricologici e per capelli\n• Trattamenti corpo\n• Miscele di oli naturali"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Olio filtrato", "Gradi raffinati secondo specifica"],
          "packaging": "100 ml, 250 ml, 500 ml, 1 L, 5 L & fusti industriali",
          "purity": "100% puro olio di moringa",
          "grade": "Grado Cosmetico / Industriale",
          "minOrder": "200 Chilogrammi"
        }
      },
      "m-leaf-extract": {
        "name": "Estratto di Foglie di Moringa",
        "desc": "Estratto altamente concentrato da foglie di moringa con tenore standardizzato di bioflavonoidi per integratori dietetici e prodotti farmaceutici.",
        "details": {
          "applications": "• Nutraceutica\n• Integratori alimentari\n• Alimenti funzionali\n• Formulazioni erboristiche\n• Bevande"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Estratto in polvere", "Estratti standardizzati"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% pura moringa",
          "grade": "Grado Alimentare / Nutraceutico",
          "minOrder": "200 Chilogrammi"
        }
      },
      "m-capsules": {
        "name": "Capsule & Compresse di Moringa",
        "desc": "Integratori alimentari a base di moringa pronti all'uso, formulati secondo rigorosi standard normativi per marchi privati e distributori del benessere.",
        "details": {
          "applications": "• Integratori alimentari\n• Prodotti per il benessere\n• Linee a marchio privato (Private Label)"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Capsule", "Compresse"],
          "packaging": "Flaconi, barattoli, blister, imballaggi secondari",
          "purity": "100% pura moringa",
          "grade": "Grado Integratore Alimentare",
          "minOrder": "100 Chilogrammi"
        }
      },

      /* ==================== 5. SEMI COMMESTIBILI & OLEOSI ==================== */
      "sd-flax": {
        "name": "Semi di Lino",
        "desc": "Semi di lino (Linum usitatissimum), ricchi di acidi grassi Omega-3 (ALA), fibre solubili, proteine e minerali. Ideali per panifici, muesli ed estrazione di olio spremuto a freddo.",
        "details": {
          "applications": "• Panificazione & pasticceria\n• Cereali per la colazione & granola\n• Alimenti salutari & integratori\n• Frullati & bevande funzionali\n• Estrazione di olio di lino spremuto a freddo\n• Mangimi zootecnici & avicoli\n• Industria alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Semi di lino interi", "Semi di lino bruni", "Semi di lino dorati", "Farina di lino", "Olio di lino spremuto a freddo"],
          "packaging": "Sacchi in PP da 25 kg • Sacchi in PP da 50 kg • Sacchi in HDPE • Sacchi di carta • Big Bag (500–1000 kg) • Imballaggi per l'export",
          "purity": "• 99% – 99,99% • Umidità: Max 8%",
          "grade": "Puliti a macchina • Selezionati Sortex • Qualità da Esportazione",
          "minOrder": "500 Chilogrammi"
        }
      },
      "sd-pumpkin": {
        "name": "Semi di Zucca",
        "desc": "Nutrienti semi di zucca commestibili (pepite) ricchi di zinco, magnesio, grassi sani e proteine vegetali, eccellenti come snack o ingredienti gastronomici.",
        "details": {
          "applications": "• Snack salutari\n• Panificazione & pasticceria\n• Cereali per la colazione & muesli\n• Barrette & mix di frutta secca\n• Integratori dietetici\n• Guarnizione per insalate\n• Estrazione di olio\n• Industria alimentare",
          "keyFeatures": "• Ricchi di proteine & acidi grassi insaturi\n• Straordinaria fonte naturale di zinco & magnesio\n• Elevata purezza e calibratura omogenea\n• Lavorazione igienica controllata\n• Standard internazionali di esportazione\n• Grandi forniture con imballaggi flessibili"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Semi di zucca interi", "Semi sgusciati", "Semi di zucca crudi", "Semi di zucca tostati"],
          "packaging": "Sacchetti per alimenti da 10 kg • Sacchi in PP da 25 kg • Big Bag (500–1000 kg) • Private Label",
          "purity": "• 99% – 99,99% • Umidità: Max 8%",
          "grade": "Puliti a macchina • Selezionati Sortex • Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "sd-sesame": {
        "name": "Semi di Sesamo",
        "desc": "Semi di sesamo selezionati ad alto tenore di olio, ricchi di calcio, ferro e antiossidanti per tahina, panetteria, halva ed estrazione di olio alimentare.",
        "details": {
          "applications": "• Panificazione & confetteria\n• Tahina & pasta di sesamo\n• Estrazione di oli alimentari\n• Snack & barrette energetiche\n• Cereali per la colazione & granola\n• Condimenti & guarnizioni\n• Alimenti salutari & nutraceutica"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Sesamo bianco naturale", "Sesamo bianco decorticato", "Sesamo nero", "Sesamo bruno", "Sesamo tostato", "Olio di sesamo"],
          "packaging": "Sacchi da 10 kg • Sacchi in PP da 25 kg • Sacchi in PP da 50 kg • Sacchi in carta kraft • Big Bag (500–1000 kg)",
          "purity": "• 99% – 99,99% • Umidità: Max 8% • Impurità: Max 1%",
          "grade": "Puliti a macchina • Selezionati Sortex • Qualità da Esportazione",
          "minOrder": "500 Chilogrammi"
        }
      },
      "sd-sunflower": {
        "name": "Semi di Girasole",
        "desc": "Semi di girasole commestibili di prima scelta dal gusto dolce di nocciola, ricchi di vitamina E, grassi insaturi e proteine per forni e snack.",
        "details": {
          "applications": "• Snack salutari\n• Panificazione & pasticceria\n• Cereali per la colazione & muesli\n• Mix di frutta secca & barrette\n• Insalate & guarnizioni\n• Estrazione di olio da tavola\n• Mangimi zootecnici & per uccelli",
          "keyFeatures": "• Ricchi di vitamina E & grassi buoni\n• Alto contenuto proteico e di fibre\n• Dimensione uniforme e qualità costante\n• Lavorati igienicamente\n• Qualità da esportazione\n• Disponibilità all'ingrosso"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Semi di girasole interi con guscio", "Semi di girasole decorticati", "Crudi", "Tostati", "Salati", "Olio di girasole"],
          "packaging": "Sacchi da 10 kg • Sacchi in PP da 25 kg • Sacchi da 50 kg • Sacchi in carta kraft • Big Bag",
          "purity": "• 99% – 99,99% • Umidità: Max 8% • Impurità: Max 1%",
          "grade": "Puliti a macchina • Selezionati Sortex • Qualità da Esportazione",
          "minOrder": "500 Chilogrammi"
        }
      },
      "sd-chia": {
        "name": "Semi di Chia",
        "desc": "I semi di chia (Salvia hispanica) sono autentici concentrati di nutrienti, ricchi di acidi grassi Omega-3 vegetali, fibre solubili e proteine per budini, bevande e muesli.",
        "details": {
          "applications": "• Cibi salutari & superfood\n• Smoothie & bevande funzionali\n• Panificazione & pasticceria\n• Cereali da colazione & granola\n• Barrette energetiche & snack\n• Budini & dessert\n• Integratori dietetici",
          "keyFeatures": "• Ricchi di acidi grassi Omega-3\n• Eccellente fonte di fibre e proteine\n• Alto contenuto di calcio e magnesio\n• Naturalmente senza glutine\n• Lavorazione igienica\n• Conforme agli standard di export"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Semi di chia neri", "Semi di chia bianchi", "Semi di chia biologici", "Farina di semi di chia", "Olio di chia"],
          "packaging": "Sacchi da 10 kg • Sacchi in PP da 25 kg • Sacchi in HDPE • Sacchi in carta kraft • Big Bag",
          "purity": "• 99% – 99,99% • Umidità: Max 8% • Impurità: Max 1%",
          "grade": "Puliti a macchina • Selezionati Sortex • Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "sd-watermelon": {
        "name": "Semi di Anguria (Magaz)",
        "desc": "Semi di anguria commestibili tradizionali (Magaz), decorticati o con guscio, ricchi di magnesio e proteine per dolci tradizionali indiani e snack salati.",
        "details": {
          "applications": "• Snack salutari e sfiziosi\n• Panificazione & pasticceria\n• Mix di frutta secca & barrette\n• Cereali per la colazione\n• Guarnizione per insalate\n• Dolci tradizionali & confetteria\n• Integratori nutrizionali"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Semi interi con guscio", "Semi di melone decorticati (Magaz)", "Crudi", "Tostati", "Salati", "Olio di semi di melone"],
          "packaging": "Sacchi da 10 kg • Sacchi in PP da 25 kg • Sacchi da 50 kg • Sacchi in carta kraft • Big Bag",
          "purity": "• 99% – 99,99% • Umidità: Max 8% • Impurità: Max 1%",
          "grade": "Puliti a macchina • Selezionati Sortex • Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "sd-basil": {
        "name": "Semi di Basilico (Sabja)",
        "desc": "Semi di basilico dolce (Sabja Seeds) ad alto potere gelatinizzante e rinfrescante naturale, ricchi di fibre solubili e ferro per Falooda, bevande e budini.",
        "details": {
          "applications": "• Bevande rinfrescanti & funzionali\n• Falooda & dolci tradizionali\n• Smoothie & bevande detox\n• Guarnizioni per gelati & yogurt\n• Panificazione & pasticceria\n• Integratori alimentari\n• Prodotti per il controllo del peso"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Semi di basilico interi (Sabja)", "Semi di basilico dolce neri", "Puliti a macchina", "Selezionati Sortex", "Qualità biologica", "Polvere di semi di basilico"],
          "packaging": "Sacchi da 10 kg • Sacchi in PP da 25 kg • Sacchi da 50 kg • Sacchi in carta kraft • Big Bag",
          "purity": "• 99% – 99,99% • Umidità: Max 8% • Impurità: Max 1%",
          "grade": "Puliti a macchina • Selezionati Sortex • Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      /* ==================== 6. VERDURE DISIDRATATE ==================== */
      "dv-onion": {
        "name": "Cipolle Disidratate",
        "desc": "Ottenute da cipolle fresche e accuratamente selezionate. Il processo di disidratazione preserva l'aroma pungente naturale e garantisce una lunga conservazione senza refrigerazione.",
        "details": {
          "applications": "• Ampio utilizzo in piatti pronti, zuppe liofilizzate, salse, miscele di spezie, snack, ristorazione collettiva e trasformazione alimentare industriale."
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India – dalle principali zone vocate per la cipolla",
          "availableForms": ["Fiocchi di cipolla", "Cipolla tritata", "Cipolla sminuzzata (Minced)", "Granuli di cipolla", "Polvere di cipolla"],
          "packaging": "Sacchi o cartoni per alimenti da 5 kg, 10 kg, 20 kg e 25 kg con liner interno barriera contro l'umidità",
          "purity": "100% pura cipolla • Mantiene aroma naturale & sapore",
          "grade": "Qualità Alimentare da Esportazione • Tagli personalizzati",
          "minOrder": "100 Chilogrammi"
        }
      },
      "dv-garlic": {
        "name": "Aglio Disidratato",
        "desc": "Prodotto con spicchi d'aglio puliti, affettati ed essiccati delicatamente. Conserva il sapore intenso e la freschezza caratteristica con una lunga stabilità a magazzino.",
        "details": {
          "applications": "• Industria alimentare\n• Condimenti & miscele di spezie\n• Piatti pronti & preparati veloci\n• Zuppe & salse\n• Snack & prodotti da forno salati\n• Noodle istantanei & pasta secca\n• Preparazioni di carne e pollame\n• Marinature & conserve\n• Ristorazione & catering"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India (Gujarat, Madhya Pradesh & Rajasthan)",
          "availableForms": ["Fiocchi d'aglio", "Aglio tritato (Minced)", "Granuli d'aglio", "Polvere d'aglio", "Aglio spezzato (Kibbled)"],
          "packaging": "Sacchetti in polietilene da 10 kg • Scatole in cartone ondulato da 20 kg • Sacchi in HDPE/carta da 25 kg con liner • Private label",
          "purity": "100% puro aglio • Lavorazione igienica",
          "grade": "Qualità Premium Export • Grado A • Specifiche standard",
          "minOrder": "100 Chilogrammi"
        }
      },
      "dv-ginger": {
        "name": "Zenzero Disidratato",
        "desc": "Zenzero delicatamente disidratato con piccantezza avvolgente e pieno aroma, perfetto per miscele di spezie, panetteria, infusi e piatti pronti.",
        "details": {
          "applications": "• Miscele di spezie & Masala\n• Tè allo zenzero & bevande calde\n• Zuppe, salse & curry\n• Pasticceria & panificazione\n• Piatti pronti & cibi istantanei\n• Snack salati & insaporitori\n• Formulazioni erboristiche & benessere\n• Trasformazione alimentare industriale"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India – da fonti selezionate con lavorazione igienica",
          "availableForms": ["Polvere di zenzero", "Fiocchi di zenzero", "Granuli di zenzero", "Fette di zenzero", "Zenzero sminuzzato"],
          "packaging": "1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Confezionamento per marchi privati",
          "purity": "Colore uniforme & sapore intenso • Bassa umidità residua",
          "grade": "Qualità Premium Export • Grado Alimentare • Documentazione analitica su richiesta",
          "minOrder": "100 Chilogrammi"
        }
      },
      "dv-tomato": {
        "name": "Pomodori Disidratati",
        "desc": "Pomodori maturati al sole, lavati, affettati e delicatamente essiccati per salvaguardare il colore brillante, la sapidità umami e il patrimonio nutrizionale.",
        "details": {
          "applications": "• Zuppe, salse, condimenti per pizza, pasta, insaporitori, pasti pronti, snack e produzioni alimentari industriali.",
          "shelfLifeStorage": "• Durata: Tipicamente 12–18 mesi se conservati in luogo fresco e asciutto nella confezione sigillata originale.\n• Conservazione: Mantenere in luogo fresco, asciutto e al riparo dalla luce solare diretta."
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi di pomodoro", "Fette di pomodoro", "Granuli di pomodoro", "Polvere di pomodoro", "Pezzi di pomodoro (Chunks)"],
          "packaging": "Sacchi industriali o cartoni da 10 kg / 20 kg / 25 kg con liner interno • Imballaggi personalizzati",
          "purity": "100% puro pomodoro • Preserva colore naturale & sapore pieno",
          "grade": "Grado Alimentare / Qualità da Esportazione",
          "minOrder": "100 Chilogrammi"
        }
      },
      "dv-carrot": {
        "name": "Carote Disidratate",
        "desc": "Carote accuratamente essiccate dal colore arancione brillante, dolcezza naturale e ricchezza di beta-carotene per zuppe, noodle istantanei e omogeneizzati.",
        "details": {
          "applications": "• Zuppe, salse & stufati\n• Piatti pronti & cibi istantanei\n• Miscele di condimenti & verdure secche\n• Noodle & pasta\n• Snack salati\n• Prodotti da forno\n• Alimenti per l'infanzia & mix nutrizionali\n• Ristorazione professionale & grande industria"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi di carota", "Granuli di carota", "Polvere di carota", "Rondelle di carota", "Cubetti di carota (Dices)"],
          "packaging": "Confezioni da 100 g a 25 kg • Imballaggi per esportazione su specifica",
          "purity": "Disidratata con cura • Conserva colore naturale & sapore",
          "grade": "Qualità Alimentare Premium • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "dv-beetroot": {
        "name": "Barbabietola Disidratata",
        "desc": "Fette, cubetti e fiocchi di barbabietola lavata e disidratata con cura, ideale come ingrediente vegetale nutriente o colorante naturale per alimenti.",
        "details": {
          "applications": "• Produzione alimentare & bevande\n• Zuppe, salse & vellutate\n• Prodotti da forno & pasticceria\n• Frullati & bevande salutari\n• Miscele di spezie & coloranti naturali\n• Colorazione pulita degli alimenti\n• Piatti istantanei\n• Snack & cibi funzionali"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India – lavorata in condizioni igieniche controllate",
          "availableForms": ["Fiocchi di barbabietola", "Polvere di barbabietola", "Granuli", "Fette", "Cubetti"],
          "packaging": "Da 100 g a 25 kg • Imballaggio export all'ingrosso: liner per uso alimentare e sacco esterno in PP/HDPE",
          "purity": "Lavorazione igienica controllata • Mantiene colore & aroma",
          "grade": "Grado Alimentare • Qualità Export • Gradi premium su richiesta",
          "minOrder": "100 Chilogrammi"
        }
      },
      "dv-spinach": {
        "name": "Spinaci Disidratati",
        "desc": "Foglie di spinaci freschi accuratamente lavate ed essiccate per salvaguardare il colore verde vivo, il sapore erbaceo e le virtù nutrizionali.",
        "details": {
          "applications": "• Fiocchi di spinacio\n• Granuli di spinacio\n• Polvere di spinacio\n• Spinaci tritati grossolanamente\n• Spinaci spezzati",
          "storage": "• Conservare in luogo fresco e asciutto, lontano da umidità e luce solare diretta."
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi di spinacio", "Granuli di spinacio", "Polvere di spinacio", "Spinaci tritati", "Spinaci spezzati"],
          "packaging": "Da 100 g a 25 kg • Imballaggi industriali personalizzati",
          "purity": "Colore verde caratteristico & aroma naturale preservati",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "dv-cabbage": {
        "name": "Cavolo Disidratato",
        "desc": "Cavolo bianco tagliato pulito ed essiccato per minestre istantanee, preparazioni per noodle, miscele di verdure e cucine industriali.",
        "details": {
          "applications": "• Zuppe istantanee & buste liofilizzate\n• Noodle, pasta & piatti pronti\n• Chutney & sottaceti\n• Miscele di verdure & condimenti\n• Insaporitori per snack\n• Salse & preparazioni al curry\n• Pasticceria salata & ripieni\n• Ristorazione collettiva & industria conserviera"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi", "Granuli", "Polvere", "Strisce/Fette", "Cubetti"],
          "packaging": "5 kg, 10 kg, 20 kg, 25 kg, 50 kg • Imballaggi personalizzati",
          "purity": "Pulito, tagliato ed essiccato • Gusto naturale preservato",
          "grade": "Grado Alimentare • Qualità Export • Forniture all'Ingrosso",
          "minOrder": "100 Chilogrammi"
        }
      },

      /* ==================== 7. FRUTTA DISIDRATATA ==================== */
      "df-banana": {
        "name": "Fette di Banana",
        "desc": "Fette di banana essiccata da frutti maturi, croccanti o morbide, ricche di dolcezza naturale per muesli, barrette e snack sani.",
        "details": {
          "applications": "• Cereali per la colazione\n• Granola & muesli\n• Mix di frutta secca & barrette\n• Pasticceria\n• Confetteria\n• Snack sfiziosi\n• Frullati\n• Dessert\n• Alimenti per bambini\n• Industria alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fette", "Chips", "Cubetti", "Pezzi", "Fiocchi", "Polvere"],
          "packaging": "Da 100 g a 25 kg • Imballaggi all'ingrosso su misura",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-mango": {
        "name": "Strisce di Mango",
        "desc": "Manghi maturati al sole tagliati in gustose strisce e delicatamente essiccati, con pieno sapore tropicale e ottima consistenza al morso.",
        "details": {
          "applications": "• Snack\n• Mix di frutta secca\n• Cereali\n• Prodotti da forno\n• Confetteria\n• Dessert\n• Frullati\n• Preparazioni di frutta\n• Industria alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi", "Pezzi", "Polvere", "Strisce/Fette", "Cubetti", "Chunks"],
          "packaging": "Da 100 g a 25 kg • Confezioni grandi",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-pineapple": {
        "name": "Fette di Ananas",
        "desc": "Pezzi di ananas essiccato agro-dolci da frutti tropicali maturi, aromatici e gustosi per prodotti da forno, muesli e snack.",
        "details": {
          "applications": "• Pasticceria\n• Confetteria\n• Cereali & muesli\n• Granola & mix di frutta secca\n• Dessert & snack\n• Bevande & miscele di frutta\n• Preparazioni allo yogurt\n• Industria alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi", "Chunks", "Polvere", "Fette", "Cubetti", "Pezzi"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-apple": {
        "name": "Fette di Mela",
        "desc": "Anelli e pezzi di mela essiccata da frutti freschi e croccanti, dal profumo fruttato tipico per tisane, muesli e snack salutari.",
        "details": {
          "applications": "• Cereali & granola\n• Panificazione e pasticceria\n• Confetteria\n• Mix di snack\n• Miscele di tisane\n• Dessert\n• Salse & preparazioni alla frutta\n• Industria alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi", "Chunks", "Polvere", "Fette", "Cubetti", "Pezzi"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-papaya": {
        "name": "Fette di Papaya",
        "desc": "Pezzi di papaya selezionata essiccati delicatamente, ricchi di fibre e dolcezza fruttata per barrette, panificati e snack.",
        "details": {
          "applications": "• Prodotti da forno\n• Dolciumi\n• Miscele di frutta secca\n• Cereali & granola\n• Snack energizzanti\n• Dessert\n• Bevande & lavorazioni alimentari"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi", "Chunks", "Polvere", "Fette", "Cubetti", "Pezzi"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-strawberry": {
        "name": "Fette di Fragola",
        "desc": "Fette di fragola liofilizzate o essiccate ad aria, dal colore rosso vivo e sapore fruttato per cioccolatini, cereali e tè aromatizzati.",
        "details": {
          "applications": "• Cereali & granola\n• Prodotti da forno & pasticceria\n• Cioccolato & praline\n• Dessert & gelati\n• Yogurt & smoothie\n• Mix di frutta secca\n• Bevande & cocktail"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi", "Metà", "Polvere", "Fette", "Cubetti", "Pezzi", "Spezzati"],
          "packaging": "Da 100 g a 25 kg • Confezioni grandi",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-guava": {
        "name": "Fette di Guava",
        "desc": "Pezzi di guava tropicale essiccata con piacevole profumo fruttato e concentrazione di nutrienti naturali per muesli, barrette e dolci.",
        "details": {
          "applications": "• Snack & spuntini\n• Miscele di frutta\n• Cereali & granola\n• Prodotti da forno & pasticceria\n• Bevande & dessert\n• Frullati\n• Industria alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi", "Chunks", "Polvere", "Fette", "Cubetti", "Pezzi"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-Orange": {
        "name": "Fette di Arancia",
        "desc": "Fette e rondelle di arancia essiccata con intenso aroma agrumato per bevande calde e fredde, decorazioni, pasticceria e spezie per vin brûlé.",
        "details": {
          "applications": "• Miscele di tè\n• Bevande & cocktail\n• Pasticceria\n• Confetteria\n• Dessert & cereali\n• Mix di snack\n• Guarnizione & decorazione piatti\n• Salse & condimenti"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fiocchi", "Rondelle (Wheels)", "Polvere", "Fette", "Scorze (Zest)", "Pezzi"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-Lemon": {
        "name": "Fette di Limone",
        "desc": "Rondelle e scorze di limone essiccato con vivace acidità agrumata e aroma fresco per tè, cocktail, marinature e pasticceria fine.",
        "details": {
          "applications": "• Miscele per tè & infusi\n• Bevande\n• Pasticceria & dessert\n• Dolciumi\n• Condimenti & salse\n• Marinature\n• Decorazione & guarnizione\n• Produzione alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fette", "Rondelle", "Pezzi", "Scorze", "Zeste", "Fiocchi", "Polvere"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-Watermelon": {
        "name": "Fette di Anguria",
        "desc": "Pezzi di anguria delicatamente essiccati con dolce sapore fruttato per snack estivi, muesli e prodotti da forno.",
        "details": {
          "applications": "• Snack alla frutta\n• Mix di frutta secca\n• Cereali & muesli\n• Granola\n• Pasticceria & dolciumi\n• Dessert\n• Bevande\n• Miscele di frutta"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fette", "Cubetti", "Pezzi", "Fiocchi", "Polvere"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-Jackfruit": {
        "name": "Fette di Jackfruit",
        "desc": "Pezzi di jackfruit tropicale essiccato dal sapore distintivo e piacevole consistenza al morso per snack e miscele esotiche.",
        "details": {
          "applications": "• Snack\n• Mix di frutta secca\n• Cereali & granola\n• Prodotti da forno & dolciumi\n• Dessert\n• Miscele di frutta\n• Bevande\n• Trasformazione alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fette", "Chunks", "Pezzi", "Cubetti", "Fiocchi", "Polvere"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-Amla": {
        "name": "Pezzi di Amla",
        "desc": "Pezzi essiccati di uva spina indiana ricchi di vitamina C naturale e tannini salutari, tradizionalmente versatili in nutrizione e benessere.",
        "details": {
          "applications": "• Prodotti erboristici\n• Alimenti funzionali\n• Snack salutari\n• Confetteria\n• Bevande & miscele per tisane\n• Preparazioni dietetiche\n• Miscele di frutta"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fette", "Pezzi", "Cubetti", "Fiocchi", "Spezzati", "Polvere"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-Coconut": {
        "name": "Cocco Disidratato",
        "desc": "Scaglie, fiocchi e chips da cocco fresco e maturo, dal ricco profumo di noce per pasticceria, cioccolato, curry e dessert.",
        "details": {
          "applications": "• Pasticceria & panificazione\n• Cioccolato & praline\n• Cereali & muesli\n• Dessert & gelati\n• Curry & salse\n• Snack sfiziosi\n• Industria alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Cocco rapè", "Fiocchi", "Chips", "Strisce", "Fette", "Cubetti", "Polvere"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-Kiwi": {
        "name": "Fette di Kiwi",
        "desc": "Fette di kiwi disidratate dal gusto fresco e acidulo e brillante colore verde per muesli, dessert, cioccolato e mix pregiati.",
        "details": {
          "applications": "• Cereali & granola\n• Mix di frutta secca\n• Prodotti da forno\n• Dolciumi & cioccolato\n• Dessert & gelati\n• Yogurt & smoothie\n• Snack"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Fette", "Cubetti", "Pezzi", "Chunks", "Fiocchi", "Polvere"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },
      "df-Pomegranate": {
        "name": "Arilli di Melograno (Chicchi)",
        "desc": "Chicchi di melograno delicatamente essiccati dal colore rosso rubino e gusto dolce-acidulo per cioccolato, muesli, insalate e infusi.",
        "details": {
          "applications": "• Cereali & granola\n• Mix di frutta secca & barrette\n• Pasticceria & panificazione\n• Dessert & gelati\n• Bevande & tisane\n• Snack\n• Produzione alimentare"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Arilli (Chicchi)", "Semi", "Pezzi", "Fiocchi", "Spezzati", "Polvere"],
          "packaging": "Da 100 g a 25 kg • Grandi confezioni",
          "purity": "Senza zuccheri aggiunti, senza solfiti, senza coloranti",
          "grade": "Grado Alimentare • Qualità Export • Grado Industriale",
          "minOrder": "100 Chilogrammi"
        }
      },

      /* ==================== 8. PRODOTTI PANCHGAVYA & GOMAY ==================== */
      "pg-ganesh": {
        "name": "Idolo di Ganesh in Gomay",
        "desc": "Statua di Ganesh creata a mano secondo la tradizione con puro sterco di mucca indigena (Gomay) e leganti vegetali naturali. Completamente biodegradabile ed ecologica per celebrazioni festive.",
        "details": {
          "applications": "• Ganesh Chaturthi\n• Puja domestiche & devozione\n• Decorazione per casa e ufficio\n• Ricorrenze festive\n• Doni spirituali\n• Celebrazioni ecologiche",
          "benefits": "• Favorisce festeggiamenti rispettosi della natura\n• Realizzato con materie prime 100% naturali\n• Tradizionale maestria artigianale indiana\n• Totalmente biodegradabile nell'acqua o nel suolo\n• Armoniosa alternativa alle statue in gesso inquinanti"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["2 pollici", "3 pollici", "7 pollici", "Dimensioni e design personalizzati"],
          "packaging": "Imballaggio protettivo antiurto • Scatole regalo • Confezioni multiple • Imballaggio per l'export",
          "purity": "Naturale • Ecologico • Fatto a mano",
          "grade": "Artigianato Tradizionale Sacro",
          "minOrder": "100 Unità"
        }
      },
      "pg-shreeyantra": {
        "name": "Shree Yantra in Gomay",
        "desc": "Sacro rilievo dello Shree Yantra, scolpito artigianalmente in Gomay ed essenze vegetali secondo le millenarie geometrie sacre dei templi vedici.",
        "details": {
          "applications": "• Stanze di preghiera & Puja\n• Arredamento domestico armonico\n• Uffici & ambienti di lavoro\n• Templi\n• Sale di meditazione e yoga\n• Regali spirituali di pregio",
          "benefits": "• Simbolismo spirituale autentico\n• Materiali puramente naturali ed ecologici\n• Ideale per meditazione e concentrazione\n• Raffinato dono culturale\n• Decorazione consapevole e sostenibile"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Formato standard", "Da parete", "Da tavolo con supporto", "Design personalizzati"],
          "packaging": "Imballaggio protettivo • Confezione regalo • Imballaggio per esportazione",
          "purity": "Naturale • Ecologico • Lavorato a mano",
          "grade": "Artigianato Tradizionale Sacro",
          "minOrder": "100 Unità"
        }
      },
      "pg-shubhlabh": {
        "name": "Shubh Labh in Gomay",
        "desc": "Set propiziatorio Shubh Labh per ingressi, porte e ambienti sacri, lavorato a mano in puro Gomay naturale per benedire dimore e attività commerciali.",
        "details": {
          "applications": "• Decorazione per porte e ingressi\n• Spazi di preghiera & Puja\n• Negozi & boutique commerciali\n• Uffici\n• Festività di Diwali\n• Doni benaugurali"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Set Shubh-Labh", "Da appendere alla parete", "Montaggio a porta", "Supporto da tavolo"],
          "packaging": "Confezione singola • Set regalo • Imballaggi all'ingrosso",
          "purity": "Naturale • Ecologico • Lavorato a mano",
          "grade": "Artigianato Tradizionale Sacro",
          "minOrder": "100 Set"
        }
      },
      "pg-mobilestand": {
        "name": "Supporto per Smartphone in Gomay",
        "desc": "Supporto da scrivania ecologico per telefoni cellulari, realizzato in Gomay pressato e resine vegetali. Unisce materiali tradizionali e praticità moderna.",
        "details": {
          "applications": "• Supporto per smartphone\n• Scrivanie da lavoro & home office\n• Postazioni d'ufficio\n• Comodini\n• Regalo aziendale sostenibile"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Supporto standard", "Design orizzontale", "Design verticale", "Modelli su misura"],
          "packaging": "Imballo protettivo • Scatola regalo • Forniture all'ingrosso",
          "purity": "Naturale • Ecologico • Lavorato a mano",
          "grade": "Artigianato Tradizionale",
          "minOrder": "100 Unità"
        }
      },
      "pg-antiradiation": {
        "name": "Placchetta Anti-Radiazioni in Gomay",
        "desc": "Placchetta compatta in Gomay formulata secondo principi ayurvedici per l'applicazione su smartphone e dispositivi elettronici contro l'inquinamento elettromagnetico.",
        "details": {
          "applications": "• Telefoni cellulari & smartphone\n• Computer portatili & tablet\n• Router Wi-Fi & monitor\n• Postazioni d'ufficio\n• Accessorio per il benessere quotidiano"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Circolare", "Quadrata", "Forme decorative", "Design personalizzati"],
          "packaging": "Bustina singola • Confezioni regalo • Grandi lotti",
          "purity": "Naturale • Ecologico • Lavorato a mano",
          "grade": "Artigianato Tradizionale",
          "minOrder": "500 Unità"
        }
      },
      "pg-dhoop": {
        "name": "Incenso Dhoop Panchgavya",
        "desc": "Incenso rituale tradizionale composto da erbe ayurvediche Panchgavya, resine naturali e legni aromatici per purificare gli ambienti durante la preghiera e la meditazione.",
        "details": {
          "applications": "• Puja quotidiana\n• Meditazione & yoga\n• Spazi di preghiera\n• Templi\n• Purificazione dell'aria negli ambienti\n• Cerimonie spirituali\n• Rituali sacri"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Bastoncini Dhoop", "Coni Dhoop", "Coppette Dhoop (Cups)", "Tavolette", "Formati personalizzati"],
          "packaging": "10 pz • 20 pz • 50 pz • 100 pz • 250 g • 500 g • Imballaggio per esportazione",
          "purity": "Naturale • Ecologico • Totalmente privo di carbone",
          "grade": "Qualità Rituale Sacra",
          "minOrder": "200 Confezioni"
        }
      },
      "pg-diya": {
        "name": "Diya (Lampada a Olio) in Panchgavya",
        "desc": "Lampade tradizionali a olio festive modellate a mano in Gomay e leganti naturali. Al termine dell'accensione bruciano completamente trasformandosi in pura cenere naturale per concimare la terra.",
        "details": {
          "applications": "• Festa di Diwali & Festival delle Luci\n• Puja & devozione quotidiana\n• Cerimonie religiose\n• Templi\n• Illuminazione serena degli spazi\n• Doni festivi tradizionali"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Diya singola", "Set di Diya", "Diya decorative", "Confezioni regalo festive"],
          "packaging": "Pezzi singoli • Confezioni da 2/4/6/12 • Scatole regalo • Imballaggi industriali",
          "purity": "Naturale • Ecologico • Totalmente compostabile",
          "grade": "Artigianato Tradizionale Sacro",
          "minOrder": "500 Unità"
        }
      },
      "pg-havansamagri": {
        "name": "Panchgavya Havan Samagri",
        "desc": "Autentica miscela rituale composta da erbe sacre, ingredienti Panchgavya, puro ghee e radici aromatiche per cerimonie del fuoco vedico (Homa e Yagna).",
        "details": {
          "applications": "• Havan\n• Yagna\n• Puja\n• Cerimonie religiose\n• Rituali nei templi\n• Cerimonie tradizionali",
          "benefits": "• Autentica ricetta vedica tradizionale\n• Erbe pure naturali selezionate a mano\n• Specificamente formulata per cerimonie del fuoco sacro"
        },
        "pricing": "Contatta Desk Commerciale",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvere", "Granulare", "Miscela di erbe", "Miscela tradizionale", "Formulazioni su richiesta"],
          "packaging": "Confezioni da 500 g • 1 kg • 5 kg • 25 kg all'ingrosso",
          "purity": "Naturale • Pura miscela rituale",
          "grade": "Qualità Rituale • Qualità da Esportazione",
          "minOrder": "200 Chilogrammi"
        }
      }
    }
  }
};
