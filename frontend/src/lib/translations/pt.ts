import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// Dicionário de tradução dos tópicos (Topic Translations Mapping in Portuguese)
const TOPIC_TRANSLATIONS_PT: Record<string, string> = {
  "All": "Todos",
  "Addiction": "Vício e Dependência",
  "ADHD": "TDAH",
  "Aggression": "Agressividade",
  "Agitation": "Agitação e Inquietação",
  "Alertness": "Alerta e Clareza Mental",
  "Allergies": "Alergias",
  "Anger": "Raiva e Ira",
  "Ankle Ache": "Dor no Tornozelo",
  "Anxiety": "Ansiedade",
  "Anxity": "Crises de Ansiedade",
  "Arguing": "Tendência a Conflitos e Discussões",
  "Attention": "Foco e Atenção",
  "Autism": "Apoio ao Autismo",
  "Back pain": "Dor nas Costas",
  "Balance": "Equilíbrio e Harmonia",
  "Behavioral patterns": "Padrões Comportamentais",
  "Bitterness": "Amargura e Ressentimento",
  "Bloating": "Inchaço e Gases",
  "Blood pressure": "Pressão Arterial",
  "Blood sugar": "Glicemia",
  "Body aches": "Dores no Corpo",
  "Body itching": "Coceira no Corpo",
  "Breathing difficulty": "Dificuldade para Respirar",
  "Calm": "Calma",
  "Calmness": "Serenidade e Paz",
  "Cold": "Resfriado",
  "Concentration": "Concentração",
  "Confidence": "Autoconfiança",
  "Confusion": "Confusão Mental",
  "Consultation": "Consulta Terapêutica",
  "Control": "Autocontrole",
  "Course": "Percurso Terapêutico",
  "Covid": "Recuperação Pós-Covid",
  "CP": "Paralisia Cerebral (PC)",
  "Crying": "Choro Frequente e Fragilidade",
  "Dementia": "Demência",
  "Depression": "Depressão",
  "Detachment": "Desapego e Serenidade",
  "Diabetes": "Diabetes",
  "Disinterested": "Desinteresse e Desânimo",
  "Disrespect": "Falta de Respeito",
  "Emergency": "Socorro de Emergência",
  "Emoions": "Emoções",
  "Emotion": "Emoção",
  "Emotional connection": "Conexão Emocional",
  "Emotional Imbalance": "Desequilíbrio Emocional",
  "Emotions": "Gestão das Emoções",
  "Enthusiastic": "Entusiasmo",
  "Epilepsy": "Epilepsia",
  "Exhaustion": "Esgotamento e Exaustão",
  "Extra marital affair": "Crise Conjugal",
  "Extreme stress": "Estresse Extremo",
  "Facial patches": "Manchas no Rosto",
  "Fear": "Medo",
  "Fears": "Fobias e Medos",
  "Fever": "Febre",
  "Food poisoning": "Intoxicação Alimentar",
  "Grateful": "Gratidão",
  "Guilt": "Culpa",
  "Hair loss": "Queda de Cabelo",
  "Hairfall": "Perda de Fios",
  "Happiness": "Felicidade e Alegria",
  "Headache": "Dor de Cabeça",
  "Hyper": "Hiperatividade",
  "Illusion": "Ilusões",
  "Impatient": "Impaciência",
  "Improve cource": "Melhora no Tratamento",
  "Insomnia": "Insônia",
  "Interactive": "Interatividade",
  "Kidney stone": "Cálculo Renal",
  "Knee arthritis": "Artrite no Joelho",
  "Knee operation": "Pós-operatório de Joelho",
  "Lack of motivation": "Falta de Motivação",
  "Loss of cartilage": "Desgaste de Cartilagem",
  "Low BP": "Pressão Baixa (Hipotensão)",
  "Low confidence": "Baixa Autoestima",
  "Maigrain": "Enxaqueca",
  "Medicine": "Medicina Natural",
  "Menopause": "Menopausa",
  "Mental issues": "Questões Mentais e Emocionais",
  "Migraine": "Enxaqueca",
  "Mouth burning sensation": "Queimação na Boca",
  "Mouth swollen": "Boca Inchada",
  "Negativity": "Negatividade",
  "Not Stepping": "Bloqueio de Ação",
  "OCD": "TOC (Transtorno Obsessivo-Compulsivo)",
  "Overtired": "Cansaço Extremo",
  "Pain": "Alívio da Dor",
  "Panic attacks": "Ataques de Pânico",
  "Past trauma": "Trauma Passado",
  "Patience": "Paciência",
  "Physical issues": "Desconfortos Físicos",
  "Positive": "Positividade e Vitalidade",
  "Quick response": "Alívio Rápido",
  "Regret": "Arrependimento",
  "Relationship issues": "Dificuldades de Relacionamento",
  "Relationship probelms": "Problemas Conjugais",
  "Remedies": "Remédios Naturais",
  "Remedy": "Remédio Floral",
  "Remedy result": "Resultado Terapêutico",
  "Rescue": "Socorro",
  "Rescue remedy": "Floral de Resgate (Rescue Remedy)",
  "Rude": "Rudez e Irritabilidade",
  "Running nose": "Coriza e Rinite",
  "Sadness": "Tristeza",
  "Screen addiction": "Vício em Telas e Celular",
  "Self doubt": "Autodúvida",
  "Severe grief": "Luto Profundo",
  "Shame": "Vergonha",
  "Shock": "Choque Emocional",
  "Shouting": "Gritos e Explosões de Raiva",
  "Sleep": "Sono Reparador",
  "Sleep disorder": "Distúrbios do Sono",
  "Sleep issue": "Dificuldade para Dormir",
  "Sleep issues": "Problemas de Sono",
  "Sneezing": "Espirros Frequentes",
  "Stomach pain": "Dor de Estômago",
  "Stress": "Alívio do Estresse",
  "Studies": "Estresse com Estudos e Provas",
  "Stuttering": "Gagueira",
  "Sulking": "Amuo e Ressentimento",
  "Surgery": "Apoio Cirúrgico",
  "Swelling, tiredness": "Inchaço e Fadiga",
  "Teeth removal": "Extração Dentária",
  "Throat congestion": "Congestão na Garganta",
  "Throat pain": "Dor de Garganta",
  "Thyroid": "Tireoide",
  "Trauma": "Superação de Traumas",
  "Travel anxiety": "Ansiedade em Viagens",
  "Trembling": "Tremores",
  "Urinary incontinence": "Incontinência Urinária",
  "Vomiting": "Náuseas e Vômitos",
  "Weakness": "Fraqueza e Astenia",
  "Weight loss": "Controle de Peso",
  "Worry": "Preocupação Excessiva"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "Início",
    "export": "Exportação",
    "therapy": "Terapia",
    "contact": "Contacto",
    "myBookings": "As Minhas Reservas",
    "admin": "Admin",
    "console": "Consola",
    "language": "Idioma",
    "selectLanguage": "Selecionar Idioma Sagrado",
    "subTitle": "Agricultura & Clínica da Aura",
    "searchPlaceholder": "Pesquisar idioma...",
    "toggleMenu": "Alternar menu de navegação",
    "adminTitle": "Painel de Controlo do Administrador"
  },
  "footer": {
    "desc": "Um ecossistema de elite e de alta vibração que une a cadeia de abastecimento agrícola empresarial e a distribuição global de especiarias a clínicas de bem-estar de biofrequência floral e som quântico de alto nível.",
    "agriTitle": "Divisão Agrícola",
    "wellnessTitle": "Divisão de Bem-Estar",
    "corpTitle": "Sede Corporativa",
    "agriLink1": "Especiarias de Elite & Joias Culinárias",
    "agriLink2": "Resina de Shilajit Purificada dos Himalaias",
    "agriLink3": "Extratos Puros de Aromaterapia Biológica",
    "agriLink4": "Certificação Fitossanitária Personalizada",
    "agriStatus": "● 100% Rastreabilidade Auditada",
    "wellnessLink1": "Florais de Bach",
    "wellnessLink2": "Terapia Rekkhanoho",
    "wellnessLink3": "Sintonizações Polifónicas de Quartzo a 432Hz",
    "wellnessLink4": "Agendar Sessão Privada de Residência",
    "corpOffice": "Gabinete de Comércio Global:",
    "corpSanctuary": "Santuário de Bem-Estar:",
    "rights": "Todos os direitos reservados. Entidade comercial registada.",
    "myBookings": "As Minhas Reservas",
    "badgeApeda": "CERTIFICADO APEDA",
    "badgeFssai": "EXPORTAÇÃO STANDARD FSSAI",
    "badgeUsda": "CONFORME USDA ORGANIC"
  },
  "home": {
    "heroTitle": "A Convergência do Comércio Global & da Cura Holística",
    "heroSubtitle": "Dharaaveda harmoniza cadeias de abastecimento agrícola de excelência com terapias energéticas regenerativas.",
    "ctaExports": "Explorar Exportações",
    "ctaTherapies": "Explorar Terapias",
    "aboutTitle": "Unindo as Riquezas da Terra & a Regeneração Individual",
    "aboutSubtitle": "A NOSSA FILOSOFIA DE DUPLA DIVISÃO",
    "aboutDesc1": "A Dharaaveda Global Exim dedica-se a fornecer produtos agrícolas indianos de qualidade superior aos mercados internacionais, promovendo simultaneamente um bem-estar holístico enraizado na natureza. Somos especialistas em especiarias de origem ética, vegetais desidratados, pós de frutas e vegetais, ervas, milhetos, arroz, ingredientes alimentares e produtos de valor acrescentado em total conformidade com os mais rigorosos padrões internacionais de qualidade.",
    "aboutDesc2": "A par da nossa operação de exportação global, a nossa Divisão de Bem-Estar Holístico oferece terapias de cura natural concebidas para apoiar o bem-estar físico, emocional e mental. Através da Terapia Floral de Bach, cura pelo som, meditação, cura energética, mindfulness e outras práticas holísticas, ajudamos as pessoas a restaurar o equilíbrio e a adotar uma vida mais saudável. Em conjunto, o nosso compromisso com a qualidade, a sustentabilidade e o bem-estar cria valor duradouro para comunidades em todo o mundo.",
    "showcaseTitle": "Explore as Nossas Divisões",
    "showcaseSubtitle": "Selecione uma área para entrar nos nossos espaços dedicados",

    "exportCardTitle": "Divisão de Exportação",
    "exportCardSubtitle": "Comércio Global Empresarial",
    "exportCardBadge": "CADEIA DE ABASTECIMENTO GLOBAL",
    "exportCardDesc": "A Dharaaveda Global Exim é um parceiro global de confiança para o fornecimento de produtos agrícolas, alimentares, de bem-estar e Panchgavya indianos de primeira linha. Colaboramos com agricultores certificados, produtores e cooperativas agrícolas para fornecer especiarias inteiras, misturas de especiarias, vegetais desidratados, vegetais frescos exóticos, ervas, pós de frutas e vegetais, milhetos, arroz, ingredientes alimentares, snacks comestíveis, produtos alimentares de valor acrescentado e artigos autênticos Panchgavya para mercados internacionais. Cada carregamento é adquirido de forma responsável, testado com garantia de qualidade por laboratórios acreditados NABL quando aplicável, e cumpre todas as exigências internacionais de segurança alimentar e conformidade de exportação — assegurando fiabilidade, rastreabilidade e excelência em toda a cadeia de abastecimento global.",

    "exportCardHighlight1": "Exportador Registado APEDA",
    "exportCardHighlight2": "Exportador Licenciado FSSAI",
    "exportCardHighlight3": "Conforme IEC & GST",
    "exportCardHighlight4": "Produtos Testados em Laboratórios NABL",
    "exportCardHighlight5": "Apoio Completo à Documentação de Exportação",
    "exportCardHighlight6": "Embalagens Personalizadas de Marca Própria (Private Label) & OEM",
    "exportCardHighlight7": "Logística Marítima, Aérea & Multimodal",
    "exportCardHighlight8": "Garantia de Qualidade Global",
    "exportCardHighlight9": "Abastecimento Sustentável e Ético",
    "exportCardHighlight10": "Soluções de Embalamento a Granel & a Retalho",

    "exportHighlight1": "Certificado APEDA & SGS",
    "exportHighlight2": "Abastecimento direto no produtor",
    "exportHighlight3": "Rotas marítimas e aéreas mundiais",
    "exportHighlight4": "Embalamento personalizado a granel",

    "exportCardBtn": "Ver Serviços de Exportação",
    "therapyCardTitle": "Divisão de Terapia",

    "therapyCardSubtitle": "Bem-Estar Restaurador & Holístico",

    "therapyCardBadge": "SINTONIZAÇÃO DO BIOCAMPO",

    "therapyCardDesc":
      "Reconecte-se com o equilíbrio interior, a serenidade emocional e um profundo sentido de bem-estar através de uma abordagem refinada e personalizada aos cuidados holísticos.",

    "therapyCardDesc2":
      "As nossas sessões de bem-estar conjugam com sensibilidade a sabedoria tradicional e práticas contemporâneas, proporcionando um espaço sereno e reservado para relaxamento, autoconhecimento, clareza emocional, reflexão consciente e renovação pessoal.",

    "therapySectionTitle": "As Nossas Terapias",

    "therapyHighlight1": "Terapia Floral de Bach",

    "therapyHighlight1Desc":
      "Consultas personalizadas com essências florais concebidas para promover o equilíbrio emocional, a autoconsciência e o bem-estar interior, de acordo com as necessidades individuais.",

    "therapyHighlight2": "Sessões de Bem-Estar Emocional",

    "therapyHighlight2Desc":
      "Sessões acolhedoras e personalizadas que abrem espaço para a reflexão emocional, maior autoconhecimento, relaxamento profundo e harmonia interior.",

    "therapyHighlight3": "Terapia de Bem-Estar Rekkhanho",

    "therapyHighlight3Desc":
      "Uma prática tradicional de bem-estar focada no relaxamento profundo, na consciência corporal plena e no cultivo do equilíbrio e da vitalidade.",

    "therapyCardBtn": "Explorar Serviços de Bem-Estar",
    "whyTitle": "Porquê Escolher a Dharaaveda",
    "whySubtitle": "Padrões intransigentes em logística e bem-estar",
    "whyTrustTitle": "Confiança Absoluta",
    "whyTrustDesc": "Transparência total, estrita conformidade fitossanitária e protocolos certificados de confidencialidade.",
    "whyQualityTitle": "Qualidade Védica",
    "whyQualityDesc": "Rastreabilidade direta da quinta ao porto e remédios biofrequenciais formulados à medida.",
    "whyExpertiseTitle": "Experiência Comprovada",
    "whyExpertiseDesc": "Gerações de legado agrícola combinadas com terapeutas energéticos credenciados.",
    "whyReachTitle": "Alcance Global",
    "whyReachDesc": "Rotas marítimas de carga fiáveis que abastecem importadores de referência em mais de 34 países.",
    "whyHolisticTitle": "Bem-Estar Holístico",
    "whyHolisticDesc": "Regeneração celular profunda em santuários de montanha puros e naturais.",
    "highlightsTitle": "Destaques em Evidência",
    "highlightsSubtitle": "Principais áreas de foco das nossas operações",
    "exportHighlightTitle": "Foco da Divisão de Exportação",
    "therapyHighlightTitle": "Foco da Divisão de Terapia",
    "highlightsExport1": "Produtos Agrícolas",
    "highlightsExport1Desc": "Bananas Cavendish colhidas à mão, mangas Alphonso e extratos biológicos de cana-de-açúcar.",
    "highlightsExport2": "Especiarias de Elite",
    "highlightsExport2Desc": "Cúrcuma de Salem, cardamomo aromático, malaguetas de Guntur e pimenta-preta de Malabar.",
    "highlightsExport3": "Produtos Desidratados",
    "highlightsExport3Desc": "Flocos de cebola a baixa temperatura, pós atomizados de tomate e beterraba.",
    "highlightsExport4": "Logística Global",
    "highlightsExport4Desc": "Selagem com barreira de vácuo personalizada, certificações SGS e desalfandegamento célere.",
    "highlightsTherapy1": "Terapia Floral de Bach",
    "highlightsTherapy1Desc": "Remédios líquidos personalizados selecionados para stress cognitivo e alívio neuronal.",
    "highlightsTherapy2": "Rekkhanoho",
    "highlightsTherapy2Desc": "Equilíbrio suave dos chakras no biocampo e restauração do campo energético cromático.",
    "highlightsTherapy3": "Bem-Estar Emocional",
    "highlightsTherapy3Desc": "Protocolos de recuperação do sistema nervoso concebidos para dissolver o cansaço acumulado.",
    "highlightsTherapy4": "Cura Energética",
    "highlightsTherapy4Desc": "Sintonizações sonoras com taças polifónicas de quartzo a 432Hz em câmaras livres de campos eletromagnéticos.",
    "statsTitle": "A Nossa Pegada Operacional",
    "statsSubtitle": "Medindo o nosso impacto global e os resultados clínicos de cura",
    "statCountries": "Países Abastecidos",
    "statProducts": "Categorias de Produtos",
    "statSessions": "Sessões Terapêuticas",
    "statSatisfaction": "Satisfação dos Clientes",
    "testimonialsTitle": "Vozes de Ressonância",
    "testimonialsSubtitle": "Testemunhos dos nossos parceiros comerciais e visitantes do santuário",
    "ctaTitle": "Inicie a Sua Jornada",
    "ctaSubtitle": "Ligue-se aos nossos departamentos especializados",
    "ctaExportBoxTitle": "Procura Soluções de Exportação?",
    "ctaExportBoxDesc": "Contacte a nossa equipa de comércio de mercadorias para contratos de contentores a granel, embalamento personalizado ou coordenação logística.",
    "ctaExportBoxBtn": "Falar com o Departamento de Exportação",
    "ctaTherapyBoxTitle": "Procura Cura Holística?",
    "ctaTherapyBoxDesc": "Agende uma consulta privada ou reserve uma estadia em villa no nosso santuário de montanha em Wayanad para harmonização do biocampo.",
    "ctaTherapyBoxBtn": "Solicitar Entrada no Santuário"
  },
  "export": {
    "division": "Divisão de Comércio Internacional",
    "heroTitle": "EXCELÊNCIA NA CADEIA DE ABASTECIMENTO GLOBAL",
    "heroDesc": "A Dharaaveda Global Exim é especializada na exportação de produtos agrícolas premium, ingredientes alimentares e produtos naturais de bem-estar para clientes em todo o mundo. A nossa rede integrada de aquisição, garantia de qualidade e logística garante entregas pontuais, rastreabilidade completa e total conformidade com os regulamentos de comércio internacional e segurança alimentar.",
    "apedaAuth": "Abastecimento Ético",
    "sgsPurity": "Logística Mundial",
    "cargoTransit": "TRÂNSITO DE CARGA GLOBAL",
    "cargoDesc": "Encaminhamento de Carga Marítima & Aérea",
    "secure": "SEGURO",
    "catalogue": "CATÁLOGO DINÂMICO",
    "selectGoods": "Selecionar Bens Agrícolas",
    "searchPlaceholder": "Pesquisar categorias ou produtos...",
    "noMatch": "Nenhuma categoria ou produto corresponde ao seu parâmetro.",
    "adjustSearch": "Tente ajustar o termo de pesquisa.",
    "freightNetworks": "Redes de Transporte Globais",
    "operationsTitle": "Operações Comerciais Assentes na Integridade",
    "sgsTitle": "Verificação SGS Completa",
    "sgsDesc": "Cada lote passa por cromatografia gasosa e testes de pureza analítica. A conformidade fitossanitária assegura desalfandegamentos portuários rápidos e sem complicações.",
    "isoTitle": "Padrão Recíproco ISO",
    "isoDesc": "Operamos sob rigorosas diretrizes internacionais de higiene. O embalamento a vácuo bloqueia a luz UV, mantendo a frescura intacta durante o transporte.",
    "originTitle": "Origem Direta de Wayanad",
    "originDesc": "As nossas plantações eliminam intermediários desnecessários, garantindo uma remuneração justa e direta aos pequenos agricultores védicos locais.",
    "fastTrack": "COTAÇÃO RÁPIDA",
    "speakArbitrage": "Fale com o nosso Departamento de Comércio de Mercadorias",
    "arbitrageDesc": "Necessita de níveis específicos de humidade, grandes tonelagens ou contratos de transporte em contentores marítimos? Ligue-se diretamente para tratamento comercial prioritário.",
    "cargoTimelines": "Prazos Típicos de Carga",
    "sgsClearance": "Aprovação de Análise SGS:",
    "sgsDays": "4-5 Dias Úteis",
    "packagingPrep": "Preparação de Embalagem Personalizada:",
    "packagingDays": "5-7 Dias Úteis",
    "portOfLoad": "Porto de Embarque FOB:",
    "portName": "Nhava Sheva, Mumbai",
    "secureTransit": "TRÂNSITO SEGURO",
    "readyStatus": "100% PRONTO",
    "qualityHighlights": "Destaques de Qualidade de Exportação",
    "keyBenefits": "Principais Vantagens",
    "shippingPacking": "Envio Global & Embalamento",
    "packageLabel": "Embalagem:",
    "capabilityLabel": "Capacidade:",
    "showcaseCategories": {
      "spices": {
        "badge": "Divisão de Especiarias & Condimentos",
        "title": "Especiarias de Elite & Condimentos Autênticos",
        "description": "Aromas de padrão védico, malaguetas picantes e pós culinários refinados moídos segundo as mais exigentes normas de segurança microbiológica. O abastecimento direto das explorações garante elevados teores de óleos essenciais e perfis de sabor intensos.",
        "highlights": [
          "Seleção de cúrcuma Curcumin Gold (>5%)",
          "Pimenta-preta de Tellicherry testada para piperina",
          "Malaguetas de Guntur sem corantes Sudan",
          "Moagem criogénica higiénica a baixa temperatura"
        ],
        "benefits": [
          "Elevada retenção de óleos essenciais voláteis",
          "Excelente estabilidade de aroma e sabor",
          "Processamento 100% biológico e sem aditivos",
          "Conformidade global com segurança contra aflatoxinas"
        ],
        "packaging": "Sacos de papel Kraft multicamadas de 25 kg com forro interior em polietileno, opções a vácuo.",
        "capability": "Envios consolidados de contentores LCL ou até 20 toneladas métricas por FCL.",
        "shippingInfo": "FOB Nhava Sheva (Mumbai) ou Porto de Mundra. Rotas aéreas prioritárias.",
        "features": [
          {
            "title": "Curcumin Gold",
            "desc": "Cúrcuma dourada em pó com níveis de curcumina ativa superiores a 5% para utilizações alimentares e de bem-estar."
          },
          {
            "title": "Pimenta de Malabar",
            "desc": "Grãos de pimenta-preta encorpados, afamados pelo seu calor pronunciado de piperina e complexas notas amadeiradas."
          },
          {
            "title": "Malagueta Crio-Moída",
            "desc": "Malagueta Guntur Sannam moída criogenicamente para evitar a perda de óleos essenciais pelo calor."
          },
          {
            "title": "Coentros Cítricos",
            "desc": "Sementes nobres de Malwa finamente moídas, ricas em notas aromáticas quentes e cítricas."
          }
        ]
      },
      "veg_powders": {
        "badge": "Departamento de Pós de Vegetais",
        "title": "Pós Puros de Vegetais Desidratados",
        "description": "A Riqueza da Natureza, Especialmente Preservada\n\nA Dharaaveda Global Exim disponibiliza uma linha premium de Pós de Vegetais Desidratados, obtidos a partir de vegetais frescos de horta cuidadosamente selecionados e processados com tecnologia de desidratação de ponta. Os nossos produtos mantêm a cor natural, o aroma, o sabor e as propriedades nutricionais, tornando-os ideais para a indústria alimentar e aplicações industriais.\n\nProcessados sob rigorosas condições higiénicas e respeitando as normas internacionais de qualidade, os nossos pós de vegetais são a escolha de confiança de indústrias alimentares, empresas nutracêuticas, fabricantes de temperos e exportadores em todo o mundo. Comprometemo-nos a fornecer qualidade consistente, fornecimento seguro e soluções de embalamento personalizadas.",
        "highlights": [
          "100% Natural & Qualidade Superior",
          "Processamento Higiénico",
          "Sem corantes ou conservantes artificiais",
          "Qualidade consistente para mercados de exportação",
          "Opções de embalamento a granel e a retalho",
          "Especificações personalizadas disponíveis sob consulta"
        ],
        "benefits": [
          "Rápida reconstituição em água",
          "Intensa concentração de sabores naturais",
          "Preserva vitaminas e fibras alimentares naturais",
          "Excelente retenção de pigmentos visuais originais"
        ],
        "packaging": "Tambores de fibra com saco interior duplo de polietileno (20 kg / 25 kg).",
        "capability": "12-15 toneladas métricas por FCL. Formulações de misturas à medida de especiarias e vegetais.",
        "shippingInfo": "Transporte marítimo em contentores frigoríficos de temperatura controlada para portos mundiais.",
        "features": [
          {
            "title": "Tomate Atomizado",
            "desc": "Pó solúvel de polpa de tomate vermelho rico em licopeno, oferecendo uma profundidade umami imediata."
          },
          {
            "title": "Beterraba Betalaína",
            "desc": "Pó de beterraba finamente moído para cores carmesim naturais intensas e riqueza em nitratos."
          },
          {
            "title": "Espinafre Clorofila",
            "desc": "Pó verde brilhante e solúvel de espinafre, retendo o ferro biodisponível e a clorofila natural."
          },
          {
            "title": "Alho Rico em Alicina",
            "desc": "Pó de alho aromático e picante obtido de dentes selecionados, com rápida dispersão e sabor genuíno."
          }
        ]
      },
      "fruit_powders": {
        "badge": "Departamento de Pós de Frutas",
        "title": "Pós de Frutas e Extratos Solúveis de Pomar",
        "description": "Pós de Frutas Premium para a Indústria Alimentar Global\n\nA Dharaaveda Global Exim oferece uma gama de excelência de Pós de Frutas Desidratadas, produzidos a partir de frutas de elevada qualidade colhidas com rigor e transformadas através de tecnologia avançada de desidratação. Os nossos pós preservam o sabor genuíno, aroma, cor viva e nutrientes das frutas frescas, constituindo o ingrediente de eleição para alimentos, bebidas, suplementos e confeitaria.\n\nProduzidos em rigorosas condições de higiene e em conformidade com as normas internacionais, os nossos produtos são apreciados pelos principais industriais e importadores mundiais.",
        "highlights": [
          "100% Natural & Qualidade Premium",
          "Processamento Higiénico",
          "Sem corantes, aromas ou conservantes artificiais",
          "Sabor e aroma naturais ricos e autênticos",
          "Produtos com padrão de excelência para exportação",
          "Opções de embalamento a granel e a retalho",
          "Especificações personalizadas disponíveis sob pedido"
        ],
        "benefits": [
          "Puro aroma de fruta e acidez equilibrada",
          "Alta retenção de vitamina C e princípios bioativos",
          "Perfeita solubilidade para laticínios e panificação",
          "Ingredientes limpos em conformidade com 'Clean Label'"
        ],
        "packaging": "Bolsas de folha de alumínio seladas a vácuo em caixas de cartão reforçadas.",
        "capability": "8-10 toneladas métricas por FCL. Suporte para embalamento de marca própria.",
        "shippingInfo": "Carga aérea expresso ou transporte marítimo em contentores com controlo de temperatura.",
        "features": [
          {
            "title": "Banana Cavendish",
            "desc": "Pó de banana verde e madura rico em amido resistente, ideal para misturas sem glúten."
          },
          {
            "title": "Manga Kesar",
            "desc": "Sólidos dourados de fruta que captam a fragrância doce e inconfundível das mangas indianas."
          },
          {
            "title": "Amla Ascórbica",
            "desc": "Pó de groselha-da-Índia de origem biológica com elevada concentração de vitamina C natural."
          },
          {
            "title": "Romã Antioxidante",
            "desc": "Pó de sumo de romã atomizado com abundante teor de polifenóis e tonalidade rosada natural."
          }
        ]
      },
      "moringa": {
        "badge": "Departamento Superfood Moringa",
        "title": "Produtos de Moringa Biológica de Qualidade Superior",
        "description": "Folhas, pós, chás e extratos de Moringa oleifera cultivados organicamente em plantações indianas de alto rendimento e sem pesticidas. Processados segundo protocolos de secagem à sombra para proteger os aminoácidos essenciais e nutrientes vitais.",
        "highlights": [
          "Culturas com certificação biológica USDA e APEDA",
          "Rigorosa secagem das folhas à sombra",
          "Padronizada para fitoquímicos e flavonoides",
          "Matéria foliar 99,9% limpa, sem qualquer areia"
        ],
        "benefits": [
          "Proteína vegetal completa com todos os 9 aminoácidos",
          "Valores extraordinários de ferro, cálcio e vitaminas",
          "Validade altamente estável com selagem a vácuo",
          "Ideal para suplementos alimentares e formulações cosméticas"
        ],
        "packaging": "Sacos com barreira de vácuo com saquetas de sílica, em caixas reforçadas.",
        "capability": "5-8 toneladas métricas por lote. Cortes de folha e formatos grossistas configuráveis.",
        "shippingInfo": "Contentores secos selados, frete aéreo prioritário para distribuidores globais de bem-estar.",
        "features": [
          {
            "title": "Pó de Folhas Bio",
            "desc": "Pó fino de folha de moringa de cor verde-esmeralda profunda e sabor fresco a erva."
          },
          {
            "title": "Folhas Secas Puras",
            "desc": "Folhas inteiras curadas à sombra, limpas mecanicamente para retirar caules, ramos e poeiras."
          },
          {
            "title": "Chá Herbal de Moringa",
            "desc": "Folhas de corte homogéneo preparadas para saquetas de chá, proporcionando uma infusão revigorante."
          },
          {
            "title": "Extrato Padronizado",
            "desc": "Extrato concentrado de folhas de moringa padronizado em bioflavonoides totais para formulações."
          }
        ]
      },
      "seeds": {
        "badge": "Departamento de Sementes Oleaginosas",
        "title": "Sementes Alimentares & Oleaginosas Selecionadas",
        "description": "A Dharaaveda Global Exim fornece sementes de qualidade premium para exportação, obtidas diretamente de explorações de confiança em toda a Índia. Cada lote é rigorosamente limpo, calibrado e embalado sob estritas normas de higiene, assegurando pureza, frescura e conformidade com as exigências internacionais e da APEDA.",
        "highlights": [
          "Qualidade de Exportação",
          "Elevada Pureza",
          "Processamento Higiénico",
          "Conforme APEDA",
          "Disponibilidade para Fornecimento a Granel"
        ],
        "benefits": [
          "Altas taxas de extração de óleos naturais",
          "Sementes impecavelmente limpas sem impurezas",
          "Dimensões e coloração homogéneas",
          "Embaladas para bloquear a humidade atmosférica"
        ],
        "packaging": "Sacos de polipropileno entrançado ou sacos de papel multicamadas (25 kg / 50 kg).",
        "capability": "18-22 toneladas métricas por contentor (FCL). Níveis de humidade sob medida.",
        "shippingInfo": "Navios diretos de linha regular, transporte a granel para padarias industriais e grossistas.",
        "features": [
          {
            "title": "Sementes de Linhaça",
            "desc": "As sementes de linhaça (Linum usitatissimum) são oleaginosas nobres ricas em Ómega-3 (ALA), fibras, proteínas e minerais."
          },
          {
            "title": "Sementes de Sésamo",
            "desc": "As sementes de sésamo (Sesamum indicum) são sementes densas em nutrientes, valorizadas pelo alto teor de óleo, gorduras saudáveis, cálcio e ferro."
          },
          {
            "title": "Sementes de Chia",
            "desc": "As sementes de chia (Salvia hispanica) são superalimentos ricos em ácidos gordos Ómega-3, fibras solúveis e proteínas vegetais."
          },
          {
            "title": "Sementes de Abóbora",
            "desc": "As sementes de abóbora (pepitas) são ricas em proteínas, gorduras boas, magnésio, zinco, ferro e antioxidantes protetores."
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "Departamento de Vegetais Desidratados",
        "title": "Catálogo de Vegetais Desidratados",
        "description": "Vegetais desidratados de qualidade superior provenientes de produtores indianos certificados, processados com precisão para salvaguardar o sabor natural, a cor e o aroma. Adequados para a indústria alimentar, HoReCa, grossistas e distribuidores internacionais.",
        "highlights": [
          "Origem 100% indiana de primeira escolha",
          "Preserva sabor natural, cor e aroma",
          "Formatos em flocos, granulado, pó, fatias e cubos",
          "Grau alimentar de exportação em conformidade com as especificações do cliente"
        ],
        "benefits": [
          "Longa durabilidade e armazenamento cómodo",
          "Ideal para processamento alimentar e restauração HoReCa",
          "Proteção contra a humidade com forro interior",
          "Embalagens personalizadas de marca própria e grandes lotes"
        ],
        "packaging": "Sacos de papel/poli de 5 kg, 10 kg, 20 kg, 25 kg e 50 kg, caixas HDPE e de cartão canelado.",
        "capability": "10-12 toneladas métricas por FCL. Cortes, formatos e embalagens para private label.",
        "shippingInfo": "Contentores normais para carga seca ou refrigerados para instalações de temperos industriais.",
        "features": [
          {
            "title": "Cebola & Alho Desidratados",
            "desc": "Disponíveis em flocos, picados, moídos, granulados e pó para sopas, caldos, molhos e temperos."
          },
          {
            "title": "Gengibre & Tomate Desidratados",
            "desc": "Fatiados e em pó para misturas de especiarias, bebidas, molhos, panificação e refeições prontas."
          },
          {
            "title": "Cenoura & Beterraba Desidratadas",
            "desc": "Naturalmente ricas em cor e nutrientes para sopas, batidos, papas infantis e bebidas funcionais."
          },
          {
            "title": "Espinafre & Couve Desidratados",
            "desc": "Vegetais de folha estáveis para noodles instantâneos, massas, chutneys e serviços de alimentação."
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "Departamento de Frutas Desidratadas",
        "title": "Frutas Desidratadas Maturadas ao Sol",
        "description": "Fatias e tiras selecionadas de frutas desidratadas de pomares biológicos colhidos à mão. Retêm os açúcares naturais da fruta, textura macia e vitaminas essenciais sem conservantes químicos.",
        "highlights": [
          "Zero adição de açúcar de cana ou edulcorantes",
          "Sem sulfitos e isento de corantes químicos",
          "Formatos de corte versáteis e humidade controlada",
          "Pomares com certificação livre de pesticidas"
        ],
        "benefits": [
          "Doçura natural e agradável sensação ao mastigar",
          "Excelente estabilidade em ambiente seco",
          "Ideal para snacks saudáveis e pastelaria",
          "Baixos resíduos e processamento em harmonia com etiqueta limpa"
        ],
        "packaging": "Bolsas laminadas BOPP com absorsores de oxigénio em caixas de cartão master.",
        "capability": "6-8 toneladas métricas por FCL. Cortes à medida sob especificação.",
        "shippingInfo": "Contentores secos de baixa humidade e frete aéreo com temperatura estável.",
        "features": [
          {
            "title": "Fatias de Alperce",
            "desc": "Fatias de alperce tenras e naturalmente doces, com sabor concentrado de fruta e cor vibrante."
          },
          {
            "title": "Pedaços de Figo",
            "desc": "Pedaços suculentos de figo seco ao sol com elevado teor de fibra solúvel e doçura caramelizada."
          },
          {
            "title": "Tiras de Manga",
            "desc": "Longas tiras de manga desidratada que guardam o aroma tropical e a intensa cor dourada."
          },
          {
            "title": "Chips de Papaia",
            "desc": "Fatias desidratadas de papaia conceituadas pela textura delicada e riqueza em micronutrientes."
          }
        ]
      }
    }
  },
  "myBookings": {
    "badge": "Livro Sagrado",
    "title": "As Minhas Reservas",
    "description":
      "Acompanhe as suas sessões terapêuticas de alta vibração agendadas e transfira ou partilhe os seus comprovativos de residência exclusivos.",
    "paid": "Pago",
    "viewSlip": "Ver Comprovativo",
    "noResidencies": "Nenhuma Residência Agendada",
    "noSessions":
      "Ainda não agendou nenhuma sessão terapêutica. Venha harmonizar o seu campo energético e afinar as suas biofrequências hoje mesmo.",
    "scheduleSession": "Agendar Sessão",
    "downloadReceipt": "Transferir Comprovativo em PDF",
    "shareReceipt": "Partilhar Comprovativo",
    "bookingReference": "Comprovativo de Referência de Reserva",
    "status": "Estado: Conta Confirmada e Regularizada",
    "bookingId": "ID da Reserva",
    "therapyType": "Tipo de Terapia",
    "date": "Data",
    "arrivalTime": "Hora de Chegada",
    "duration": "Duração",
    "customerEmail": "Email do Cliente",
    "transactionId": "ID da Transação",
    "amountPaid": "Valor Pago",
    "generating": "A gerar...",
    "downloadPdf": "Transferir Comprovativo (PDF)",
    "close": "Fechar",
    "receiptDownloaded": "Comprovativo transferido com sucesso.",
    "receiptDownloadFailed": "Falha ao gerar o comprovativo em PDF.",
    "receiptShared": "Comprovativo partilhado com sucesso.",
    "receiptShareFailed": "Falha ao partilhar o comprovativo.",
    "receiptGenerateFailed": "Falha ao gerar o comprovativo.",
    "receiptShareFailedFallback": "Falha ao partilhar o comprovativo.",
    "bachFlowerTherapy": "TERAPIA FLORAL DE BACH"
  },
  "booking": {
    "clinic": "DHARAAVEDA BEM-ESTAR",
    "sanctuary": "Santuário Vibracional",
    "desc": "Descubra sessões de bem-estar personalizadas concebidas para apoiar o relaxamento profundo, o equilíbrio emocional e a harmonia integral. Conheça as terapias disponíveis e submeta um pedido de reserva para falar com a nossa terapeuta.",

    "confidential": "A Sua Privacidade",
    "confidentialDesc": "Os dados da sua reserva serão tratados com o máximo cuidado e total confidencialidade.",
    "private": "Sessões Personalizadas",
    "privateDesc": "Explore as terapias de bem-estar disponíveis e escolha a sessão mais adequada às suas preferências.",
    "aligning": "A carregar...",
    "scheduler": "Agendamento de Sessões de Bem-Estar",
    "title": "Agende a Sua Terapia",
    "formDesc": "Escolha a terapia desejada, a data e a hora, e introduza os seus contactos para concluir o agendamento.",
    "successTitle": "Pedido de Reserva Recebido",
    "successDesc": "Obrigado, {name}. O seu pedido de reserva para {service} foi registado com sucesso.",
    "slipTitle": "Resumo do Agendamento da Sessão",
    "date": "Data da Sessão",
    "hour": "Duração da Sessão",
    "note": "A nossa equipa entrará em contacto consigo por telefone ou email caso sejam necessários esclarecimentos adicionais.",
    "anotherBtn": "Agendar Outra Sessão",
    "labelName": "Nome Completo *",
    "labelEmail": "Endereço de Email de Contacto *",
    "labelPhone": "Telefone Direto *",
    "labelService": "Serviço de Sintonização Terapêutica *",
    "labelDate": "Data de Chegada à Residência *",
    "labelTime": "Hora Preferida de Chegada *",
    "labelNotes": "Sintomas Energéticos, Fatores de Stress ou Preferências Alimentares",
    "placeholderName": "Introduza o seu nome completo",
    "placeholderEmail": "Introduza o seu endereço de email",
    "placeholderPhone": "Introduza o número de telefone",
    "placeholderNotes": "Partilhe eventuais sintomas relevantes, preferências ou pedidos especiais (opcional)",
    "errorFields": "Por favor, preencha todos os campos obrigatórios assinalados com *.",
    "submitting": "A enviar o seu pedido de agendamento...",
    "submit": "Prosseguir com a Reserva",
    "loadingModalities": "A carregar terapias disponíveis...",
    "pickSlot": "Selecione um horário...",
    "slot1": "08:00 - Sessão da Manhã",
    "slot2": "11:00 - Sessão do Fim da Manhã",
    "slot3": "14:30 - Sessão da Tarde",
    "slot4": "17:30 - Sessão do Fim da Tarde",

    "stepTherapy": "Terapia",
    "stepDate": "Data",
    "stepTime": "Hora",
    "stepDetails": "Detalhes",
    "stepPayment": "Pagamento",

    "selectTherapy": "Selecione a Sua Terapia no Santuário",
    "emotionalEnergy": "Elevação Emocional & Energética",
    "connectTherapist": "Para conhecer as ofertas atuais e sessões personalizadas de bem-estar, entre em contacto com os nossos terapeutas.",
    "session": "Sessão",
    "choose": "Escolher",

    "selectDate": "Selecionar Data da Sessão",
    "back": "Voltar",
    "selectTimeSlot": "Selecionar Horário Disponível",
    "selectedDate": "Data Selecionada",
    "change": "Alterar",
    "loadingSlots": "A consultar vagas da residência...",
    "booked": "Reservado",
    "selected": "Selecionado",
    "available": "Disponível",

    "enterDetails": "Introduzir Dados",
    "fullName": "Nome Completo *",
    "emailAddress": "Endereço de Email *",
    "mobileNumber": "Número de Telemóvel Direto *",
    "namePlaceholder": "ex.: João Silva",
    "otpPlaceholder": "Introduza o código OTP de 6 dígitos",
    "sendOtp": "Enviar OTP",
    "sendingOtp": "A enviar OTP...",
    "verifyOtp": "Verificar OTP",
    "verifyingOtp": "A verificar...",
    "resendOtp": "Reenviar OTP",
    "emailVerified": "Email verificado com sucesso",
    "notesLabel": "Sintomas, Notas ou Pedidos Especiais (Opcional)",
    "notesPlaceholder": "Mencione quaisquer preferências ou preocupações específicas...",
    "continueSummary": "Continuar para o Resumo",

    "healingSubtitle":
      "Um espaço de cura sereno onde as terapias naturais restauram o equilíbrio a partir do interior.",

    "sunriseDewIntake": "Acolhimento com o Orvalho da Manhã",
    "solarZenithSync": "Sincronização do Zénite Solar",
    "afternoonStarlight": "Luz Estelar da Tarde",
    "wayanadSunsetCalm": "Serenidade do Pôr do Sol de Wayanad",
    "dateNoLongerAvailable":
      "Esta data já não se encontra disponível. Por favor, selecione o dia de hoje ou uma data futura."
  },
  "contact": {
    "accessLines": "LINHAS DE CONTACTO DIRETO",
    "council": "Contacte o Conselho DharaAveda",
    "desc": "Quer pretenda organizar navios de carga para grandes remessas de especiarias ou planear estadias clínicas de cura personalizadas, os nossos consultores oferecem um acompanhamento corporativo irrepreensível.",
    "exportDesk": "DEPARTAMENTO DE LOGÍSTICA DE EXPORTAÇÃO",
    "cargoAffairs": "Comércio de Mercadorias & Frete Marítimo",
    "sanctuaryAdmissions": "ADMISSÕES EM VILLAS DO SANTUÁRIO",
    "healingReserves": "Reservas de Cura Holística",
    "responseRate": "O tempo médio de resposta dos nossos corretores de mercadorias é de 24 horas úteis.",
    "transmissionSealed": "Mensagem Selada",
    "transmissionDesc": "A sua mensagem, {name}, foi transmitida. Um coordenador do departamento competente entrará em contacto consigo muito em breve.",
    "sendAnother": "Enviar Outra Mensagem",
    "labelName": "Nome Completo *",
    "labelEmail": "Endereço de Email *",
    "labelPhone": "Telefone de Contacto Direto",
    "labelMessage": "As Suas Questões / Requisitos *",
    "placeholderName": "ex.: João Silva",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+91 9175462485",
    "placeholderMessage": "Descreva as suas necessidades de transporte de especiarias a granel, objetivos de terapia clínica ou dúvidas de agendamento...",
    "submit": "Enviar Mensagem",
    "transmitting": "A transmitir mensagem...",
    "errorFields": "Por favor, preencha todos os campos obrigatórios.",
    "addressLine1": "B 501 Springwood, perto do posto de combustível HP, Mharunji, Pune – 411057, Maharashtra, Índia",
    "addressLine2": "B 501 Springwood, perto do posto de combustível HP, Mharunji, Pune – 411057, Maharashtra, Índia",
    "otpSend": "Enviar OTP",
    "otpSending": "A enviar",
    "otpVerified": "Verificado",
    "otpHeading": "Verifique o seu endereço de email",
    "otpSentMessage": "Um código de verificação de 6 dígitos foi enviado para",
    "otpPlaceholder": "Introduzir OTP de 6 dígitos",
    "otpVerify": "Verificar OTP",
    "otpVerifying": "A verificar",
    "otpResend": "Reenviar OTP",
    "otpRequired": "Por favor, valide o seu endereço de email com o OTP antes de enviar o seu pedido.",
    "phonePlaceholder": "Introduzir número de telefone"
  },
  "testimonialTopics": {
    "backToWellness": "Voltar ao Bem-Estar",
    "sectionLabel": "Histórias de Pacientes",
    "pageTitle": "Descubra as Experiências dos Nossos Visitantes",
    "pageDescription":
      "Selecione um tema abaixo para consultar testemunhos e partilhas de visitantes sobre essa área específica.",
    "scrollHint": "← Deslize ou role para explorar todos os temas →",

    "topics": Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_PT[topic] || topic])
    )
  },
  "testimonials": {
    "back": "Voltar",
    "sectionLabel": "Testemunhos",
    "pageTitle": "Testemunhos de Pacientes",
    "pageDescription":
      "Descubra o que dizem as pessoas que vivenciaram as nossas terapias de bem-estar natural.",
    "storiesLabel": "Histórias de Pacientes",
    "storiesTitle": "Experiências Reais de Pacientes",
    "filterLabel": "Filtrar por Tema",
    "loading": "A carregar testemunhos...",
    "empty": "Não existem testemunhos disponíveis de momento.",
    "emptyTopic": "Não foram encontradas histórias de pacientes para este tema."
  },
  "product": {
    "extendedCatalogue": "CATÁLOGO ALARGADO",
    "premiumItems": "Artigos Premium",
    "viewProducts": "Ver Produtos",
    "titleCatalogue": "Catálogo",
    "modalCloseTitle": "Fechar Catálogo",
    "aboutProduct": "Sobre o Produto",
    "applications": "Aplicações",
    "keyFeatures": "Principais Características",
    "shelfLifeStorage": "Validade & Armazenamento",
    "storage": "Armazenamento",
    "availableCurcuminGrades": "Graus de Curcumina Disponíveis",
    "qualityTesting": "Testes Laboratoriais & Controlo de Qualidade",
    "benefitsHighCurcumin": "Vantagens da Cúrcuma de Elevada Concentração de Curcumina",
    "gradeApplications": "Grau de Qualidade & Aplicações",
    "benefits": "Vantagens",
    "metadataOrigin": "ORIGEM",
    "metadataPurity": "PUREZA",
    "metadataGrade": "GRAU",
    "metadataPackaging": "EMBALAMENTO",
    "availableCargo": "Lotes de Carga Disponíveis",
    "minOrder": "Encomenda Mínima",
    "pricingModel": "Modelo de Preço",
    "sendInquiry": "Enviar Pedido de Cotação",
    "close": "Fechar",
    "apedaCompliant": "Padrão de Carga de Exportação em Conformidade com a APEDA",
    "inquiryBadge": "CONSULTA COMERCIAL INT.",
    "inquiryRequestQuote": "Solicitar Cotação",
    "inquiryDirectAccess": "Acesso direto ao nosso Departamento de Exportação Agrícola para",
    "inquirySuccessTitle": "Pedido de Cotação Registado",
    "inquirySuccessDesc": "O seu pedido comercial foi iniciado. Um especialista de carga analisará as suas especificações no prazo de 24 horas úteis normais.",
    "inquiryCloseWindow": "Fechar Janela",
    "inquiryLabelName": "Nome Completo *",
    "inquiryLabelEmail": "Email Corporativo *",
    "inquiryLabelCompany": "Empresa / Organização",
    "inquiryLabelQuantity": "Quantidade Pretendida (ex.: Toneladas) *",
    "inquiryPlaceholderName": "ex.: Elena Rostova",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "ex.: Lusitana Spices Lda.",
    "inquiryPlaceholderQuantity": "ex.: 5 Toneladas Métricas",
    "inquiryMessageLabel": "Porto de Destino / Exigências Especiais de Embalamento",
    "inquiryPlaceholderMessage": "Indique requisitos especiais de selagem a vácuo, portos marítimos preferidos (ex.: Leixões, Sines, Roterdão) e certificados necessários...",
    "inquiryLoggingSpecs": "A registar especificações de carga...",
    "inquirySubmit": "Transmitir Consulta",
    "inquiryErrorFields": "Por favor, preencha todos os campos obrigatórios.",
    "more": "Mais",
    "less": "Menos",
    "availableForms": "FORMAS DISPONÍVEIS",
    "spicesIntroduction": "Na Dharaaveda Global Exim aliamos um abastecimento criterioso a um processamento controlado para garantir uma qualidade homogénea em cada envio. Os nossos produtos são trabalhados sob estritas normas de higiene e controlo de qualidade, com análises e documentação completas para satisfazer os requisitos de segurança alimentar e de exportação aplicáveis.\n\nDesde especiarias inteiras e ingredientes aromáticos até pós gastronómicos de moagem fina, dedicamo-nos a preservar o sabor natural, o aroma, a cor e a riqueza nutricional ao longo de todo o ciclo de processamento, embalamento e transporte.",
    "sendingOtp": "A enviar...",
    "verified": "Verificado ✓",
    "sendOtp": "Enviar OTP",
    "orderType": "TIPO DE ENCOMENDA",
    "sampleOrder": "Encomenda de Amostra",
    "actualOrder": "Encomenda Principal",
    "targetQuantity": "QUANTIDADE PRETENDIDA (KG)",
    "minimumQuantityPlaceholder": "Mínimo 1 kg",
    "phonePlaceholder": "Introduzir número de telefone",
    "emailVerificationOtp": "OTP de Verificação de Email",
    "otpPlaceholder": "Introduzir OTP de 6 dígitos",
    "verifyingOtp": "A verificar...",
    "verifyOtp": "Verificar OTP",
    "emailVerified": "Email verificado com sucesso"
  },
  "wellness": {
    "floatingCTAText": "Agendar uma Sessão",
    "heroBadge": "",
    "heroTitle": "ENCONTRE O SEU EQUILÍBRIO INTERIOR",
    "heroSubtitle": "Apoio suave para a mente, as emoções e o corpo",
    "heroDesc": "Descubra uma abordagem personalizada ao bem-estar emocional através dos Remédios Florais de Bach e da Terapia Rakkhenho.\n\nA Terapia Floral de Bach oferece uma via suave para refletir sobre padrões emocionais como o stress, a preocupação, o medo, o desânimo ou a falta de confiança. A Terapia Rakkhenho proporciona uma experiência relaxante concebida para incentivar a serenidade e o equilíbrio interior.\n\nFaça uma pausa. Respire. Reconecte-se consigo mesmo.",
    "heroExploreBtn": "Explorar as Nossas Terapias",

    "modalitiesBadge": "BEM-ESTAR PERSONALIZADO",
    "modalitiesTitle": "Os Nossos Serviços de Bem-Estar",
    "modalitiesDesc": "Explore os nossos serviços disponíveis e converse com a nossa equipa para selecionar a sessão mais adequada às suas necessidades.",
    "modalityNoServices": "Os serviços de bem-estar serão apresentados aqui assim que estiverem disponíveis.",
    "modalityTimelineTitle": "O Que Esperar Durante uma Sessão",
    "modalityRequestBtn": "Solicitar uma Sessão",
    "modalityResidence": "RESIDÊNCIA DE MODALIDADE",
    "bookingConsultation": "Marcar Consulta",
    "scheduleHealingSession": "Agendar Sessão de Cura",
    "requestAppointment": "Solicitar Marcação",
    "viewAllTestimonials": "Ver Todos os Testemunhos",
    "customizedSessionNote": "Para explorar ofertas vigentes e sessões personalizadas de bem-estar, fale diretamente com os nossos terapeutas.",

    "testimonialsBadge": "OPINIÕES DOS CLIENTES",
    "testimonialsTitle": "Experiências Partilhadas Pelos Nossos Visitantes",
    "testimonialsNoData": "Os testemunhos dos clientes serão apresentados aqui logo que disponíveis.",
    "ratingTitle": "Índice de Satisfação dos Clientes",
    "ratingSub": "Baseado em {count} testemunhos de clientes.",
    "writeReview": "Escrever uma Avaliação",

    "reviewsBadge": "AVALIAÇÕES DE CLIENTES",
    "reviewsTitle": "Avaliações & Comentários",
    "reviewsDesc": "Explore o feedback partilhado pelos nossos clientes nas redes sociais e noutros canais de avaliação.",
    "reviewsEmpty": "Ainda não foram carregadas avaliações das redes sociais.",
    "reviewsExpand": "Expandir Imagem",
    "badgeWhatsapp": "Avaliação do WhatsApp",
    "badgeInstagram": "Avaliação do Instagram",

    "aboutBadge": "FUNDADORA & TERAPEUTA DE BEM-ESTAR",
    "aboutPhilosophyTitle": "A Nossa Abordagem ao Bem-Estar",
    "aboutDefaultRole": "Fundadora & Terapeuta de Bem-Estar",
    "aboutDefaultText": "A Dra. Vikranti é uma terapeuta de bem-estar com profundo conhecimento de tradições ancestrais, Reiki e Terapia Floral de Bach.",
    "aboutDefaultPhilosophy": "A nossa abordagem centra-se na criação de um espaço acolhedor para relaxamento, reflexão e renovação pessoal.",

    "faqBadge": "PERGUNTAS FREQUENTES",
    "faqTitle": "Perguntas Frequentes sobre Bem-Estar",
    "faqDesc": "Encontre respostas para as dúvidas mais comuns sobre os nossos serviços de bem-estar, formatos de sessão e processo de reserva.",
    "faqItems": [
      {
        "question": "Como posso escolher entre a Terapia Rakkhenho e os Florais de Bach?",
        "answer": "Durante a sua consulta inicial, partilhe os seus objetivos e o tipo de apoio que procura. A nossa equipa explicará os serviços disponíveis e ajudará a escolher a opção mais indicada para si."
      },
      {
        "question": "As sessões realizam-se presencialmente ou online?",
        "answer": "A disponibilidade depende da terapia pretendida. Contacte a nossa equipa para confirmar se a sua sessão preferida pode ser agendada presencialmente ou à distância."
      },
      {
        "question": "As sessões de bem-estar podem ser combinadas com cuidados médicos convencionais?",
        "answer": "Os nossos serviços destinam-se a complementar o bem-estar pessoal e não substituem o aconselhamento, diagnóstico ou tratamento médico. Consulte sempre um profissional de saúde qualificado sobre preocupações clínicas."
      }
    ],

    "locationBadge": "A NOSSA LOCALIZAÇÃO",
    "locationTitle": "O Nosso Santuário de Bem-Estar",
    "locationDesc": "O nosso santuário situa-se em Wayanad, Kerala. Contacte a nossa equipa para detalhes de localização, direções e informações sobre sessões disponíveis.",
    "locationBanner": "Wayanad, Kerala, Índia",

    "visitorEcho": "Avaliação de Visitantes",
    "shareReview": "Partilhe a Sua Experiência",
    "feedbackGuideline": "A sua opinião ajuda-nos a aprimorar continuamente os nossos serviços. As avaliações são verificadas antes da publicação.",
    "labelResonanceRating": "A Sua Avaliação *",
    "labelSilhouette": "Selecionar Foto de Perfil (Opcional)",
    "placeholderReview": "Conte-nos a sua experiência...",
    "btnSubmitReview": "Submeter Avaliação",
    "btnDiscard": "Cancelar",
    "reviewSuccessTitle": "Avaliação Recebida",
    "reviewSuccessDesc": "Muito obrigado por partilhar a sua vivência. A sua avaliação foi registada e surgirá no website após revisão e aprovação.",
    "btnPerfect": "Concluído",
    "reviewTransmitting": "A submeter...",
    "reviewNameLabel": "Nome Completo *",
    "reviewCityLabel": "Cidade / País (Opcional)",
    "reviewAvatarLabel": "Ou introduza o URL de uma foto...",
    "reviewTitleDefault": "Visitante do Santuário",
    "reviewErrorName": "O nome completo é obrigatório",
    "reviewErrorContent": "O texto da avaliação é obrigatório",
    "reviewErrorRating": "A classificação deve situar-se entre 1 e 5 estrelas",
    "serviceBookBtn": "Marcar Consulta",
    "serviceScheduleBtn": "Agendar Sessão de Cura",
    "serviceRequestBtn": "Solicitar Marcação",

    "closeScheduler": "Fechar Agendador",
    "bookingLoading": "A carregar interface de reserva do santuário...",

    "footerCtaEyebrow": "Inicie a sua jornada de alinhamento",
    "footerCtaTitle": "Pronto para Restaurar o Seu Verdadeiro Ritmo Vibracional?",
    "footerCtaDesc": "Quer procure alívio emocional através dos Florais de Bach ou um alinhamento profundo com Usui Reiki, os nossos terapeutas mestres acompanham-no de volta à sua ressonância. As vagas nos nossos santuários de bosque são limitadas.",
    "footerCtaButton": "Agendar Sessão de Cura",

    "reviewModalEyebrow": "Eco dos Visitantes do Santuário",
    "reviewModalTitle": "Partilhe a Sua Avaliação do Santuário",
    "reviewModalDesc": "O seu testemunho ilumina a nossa comunidade e será aprovado pelo moderador do nosso santuário.",

    "reviewCityPlaceholder": "ex.: Lisboa, Portugal",
    "reviewMessagePlaceholder": "A sua mensagem de avaliação *",
    "reviewPhotoPlaceholder": "Ou introduza o URL da foto...",
    "reviewRatingSuffix": "Estrelas",

    "ratingSubtitle": "Com base em {count} testemunhos verificados de ressonância espiritual.",

    "aboutFounderName": "Dra. Vikranti",
    "aboutFounderRole": "Fundadora & Alquimista de Ressonância",
    "aboutFounderDescription": "Vikranti é uma terapeuta espiritual com raízes numa linhagem familiar de cura do biocampo e botânica adaptogénica. Tendo aprendido com mestres tradicionais nos Gates Ocidentais e com certificações em Usui Shiki Ryoho Reiki e na terapia clássica de Edward Bach, é a guardiã principal dos programas de restauração energética da DharaAveda.",
    "aboutPhilosophyQuote": "A cura sagrada habita o silêncio entre as ações. Não impomos o bem-estar; removemos as camadas de ruído cognitivo, sobrecarga sensorial e toxinas biológicas para que a sua força vital inata volte a fluir livremente.",

    "scrollLeftLabel": "Deslizar para a esquerda",
    "scrollRightLabel": "Deslizar para a direita",

    "expandedReviewImageLabel": "Ecrã de Testemunho Expandido",
    "closeImagePreviewLabel": "Fechar pré-visualização de imagem",
    "reviewMessageLabel": "Texto da Avaliação *"
  },
  "seo": {
    "homeTitle": "Fornecedor de Especiarias, Pós Desidratados, Produtos Panchgavya & Gomay Índia | Dharaaveda",
    "homeDesc": "A Dharaaveda Global Exim exporta especiarias indianas de padrão internacional, pós de fruta desidratada, moringa, composto Panchgavya, estátuas Gomay, diyas, havan samagri e dhoop para compradores B2B globais.",
    "exportTitle": "Fornecedor e Exportador de Pós de Frutas Desidratadas Índia | Atomizados & Liofilizados | Dharaaveda",
    "exportDesc": "A Dharaaveda Global Exim fornece pós de frutas desidratadas, ingredientes atomizados e liofilizados, pó de moringa, especiarias e produtos Panchgavya para indústrias mundiais de alimentos e bebidas.",
    "exportKeywords": "fornecedor pó de fruta Índia, exportador pó de fruta Índia, pó de fruta a granel, pó de fruta atomizado, pó de fruta liofilizado, fornecedor moringa Índia, exportador moringa, produtos Panchgavya, produtos Gomay, Havan Samagri, fornecedor especiarias Índia, exportador especiarias indianas",
    "wellnessTitle": "Santuário Quântico Restaurador & Terapias Holísticas | DharaAveda",
    "wellnessDesc": "Vivencie Usui Reiki, consultas com Florais de Bach e terapia sonora a 432Hz no nosso santuário de montanha em Wayanad, Kerala.",
    "bookingTitle": "Agende a Sua Residência de Sintonização | DharaAveda",
    "bookingDesc": "Reserve a sua sessão confidencial de acolhimento para alinhamento Reiki, consultas florais de Bach ou harmonização sonora profunda.",
    "contactTitle": "Contacte o Departamento de Exportação & Comércio | Dharaaveda Global Exim",
    "contactDesc": "Contacte a Dharaaveda Global Exim para encomendas de exportação a granel, embalamento personalizado e distribuição internacional."
  },
  "products": {
    "categories": {
      "spices": {
        "title": "Especiarias & Condimentos",
        "desc": "Especiarias Inteiras • Especiarias em Pó • Flocos • Granulados • Misturas Masala • Condimentos Personalizados • Fornecimento a Granel e para Exportação. Aromas de padrão védico, especiarias picantes e pós culinários requintados processados sob rigorosas normas de segurança microbiológica."
      },
      "veg_powders": {
        "title": "Pós de Vegetais Desidratados",
        "desc": "A Riqueza da Natureza, Especialmente Preservada\n\nA Dharaaveda Global Exim disponibiliza uma linha de excelência de Pós de Vegetais Desidratados, obtidos a partir de hortaliças frescas criteriosamente selecionadas através de moderna tecnologia de secagem. Os nossos produtos mantêm a cor, aroma, sabor e riqueza nutricional, perfeitos para a indústria alimentar e culinária profissional."
      },
      "fruit_powders": {
        "title": "Pós de Frutas Desidratadas",
        "desc": "Fornecedor e Exportador de Pós de Fruta da Índia | Pós Finos, Atomizados e Liofilizados\n\nA Dharaaveda Global Exim fornece pós de fruta seca, sólidos de fruta e preparados solúveis para as indústrias globais de alimentos, bebidas e suplementação nutricional."
      },
      "moringa": {
        "title": "Produtos de Moringa",
        "desc": "Fornecedor e Exportador de Produtos de Moringa da Índia\n\nA Dharaaveda Global Exim fornece pó de folhas de moringa, flocos, chás, sementes e óleo de sementes de moringa com padrão de exportação para clientes industriais B2B em todo o mundo."
      },
      "seeds": {
        "title": "Categoria de Sementes",
        "desc": "A Dharaaveda Global Exim fornece sementes de primeira qualidade para exportação obtidas diretamente de explorações agrícolas de confiança na Índia. Cada lote é rigorosamente limpo, calibrado e embalado sob estritas normas de higiene para assegurar pureza e conformidade com a APEDA."
      },
      "dehydrated_veg": {
        "title": "Vegetais Desidratados",
        "desc": "Vegetais desidratados de alta qualidade originários de fornecedores indianos certificados, processados com precisão para manter o sabor natural, cor e aroma. Ideais para a indústria alimentar, canal HoReCa e distribuidores internacionais."
      },
      "dehydrated_fruits": {
        "title": "Frutas Desidratadas",
        "desc": "A Dharaaveda Global Exim oferece frutas desidratadas rigorosamente selecionadas que preservam o sabor autêntico, aroma e cor viva, com vida útil prolongada para alimentos e bebidas."
      },
      "panchgavya": {
        "title": "Produtos Panchgavya & Gomay",
        "desc": "Fornecedor & Exportador de Produtos Panchgavya e Gomay da Índia\n\nA Dharaaveda Global Exim é um fabricante e exportador de referência de produtos tradicionais Panchgavya e Gomay, incluindo fertilizantes orgânicos, composto, estátuas de Ganesh em Gomay, Diyas, madeira sagrada para Havan, Havan Samagri, Dhoop e incensos para compradores internacionais."
      }
    },
    "items": {
      /* ==================== 1. ESPECIARIAS & CONDIMENTOS ==================== */
      "s-turmeric": {
        "name": "Cúrcuma em Pó",
        "desc": "A Dharaaveda Global Exim fornece cúrcuma indiana em pó de qualidade superior, com matéria-prima selecionada e teor ajustável de curcumina, perfeitamente adequada para usos alimentares, nutracêuticos e cosméticos, 100% biológica.",
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia (Proveniente das regiões nobres de cultivo de cúrcuma)",
          "availableForms": ["Pó Fino", "Dedos de Cúrcuma Inteiros", "Dedos de Cúrcuma Polidos", "Grânulos de Cúrcuma", "Granulometrias Personalizadas"],
          "packaging": "Sacos para uso alimentar de 25 kg e 50 kg • Sacos de PP com forro interior • Sacos de papel Kraft • Encomendas para marca própria e a granel",
          "purity": "100% Biológica e Testada em Laboratório com COA (Curcumina, Pesticidas, Metais Pesados, Aflatoxinas, Microbiologia, Humidade)",
          "grade": "Standard (Curcumina 3,5%+) • Premium Alto Teor de Curcumina (Curcumina 7%+)",
          "minOrder": "100 Quilogramas"
        },
        "details": {
          "about": "A nossa cúrcuma em pó é fabricada a partir de rizomas selecionados e processada sob condições higiénicas para salvaguardar a sua cor vibrante, aroma natural e propriedades bioativas.",
          "availableCurcuminGrades": "• Grau Standard: Curcumina 3,5%+\n• Grau Premium High-Curcumin: Curcumina 7%+\n(As especificações exatas são validadas através de Certificado de Análise/COA por lote)",
          "qualityTesting": "Para requisitos de exportação, o produto pode ser analisado para:\n• Teor de Curcumina\n• Resíduos de Pesticidas\n• Metais Pesados\n• Aflatoxinas\n• Parâmetros Microbiológicos\n• Humidade\nLotes testados com COA e documentação de conformidade são fornecidos conforme as especificações do comprador.",
          "benefitsHighCurcumin": "A cúrcuma contém naturalmente curcuminoides, sendo a curcumina o seu principal constituinte ativo. Concentrações mais altas oferecem uma fonte extremamente potente destes compostos bioativos.",
          "gradeApplications": "• Cúrcuma Standard (Curcumina 3,5%+): Indústria alimentar, especiarias, condimentos, molhos, snacks\n• Cúrcuma Premium High-Curcumin (Curcumina 7%+): Alimentos funcionais, fitoterapia e formulações nutracêuticas"
        }
      },
      "s-redchilli": {
        "name": "Malagueta Vermelha em Pó",
        "desc": "Malagueta vermelha Guntur Sannam em pó, com cor vermelha viva e níveis de picante personalizáveis para cozinhas e indústrias internacionais.",
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Região de Guntur, Índia",
          "availableForms": ["Pó Fino", "Moagem Média", "Moagem Grossa", "Granulometrias Personalizadas"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens a Granel e a Retalho Disponíveis",
          "purity": "Sem Aflatoxinas e Livre de Corantes Sudan",
          "grade": "Seleção Kashmiri Vermelho Vivo",
          "minOrder": "500 Quilogramas"
        }
      },
      "s-coriander": {
        "name": "Coentros em Pó",
        "desc": "O nosso pó de coentros é produzido a partir de sementes nobres de coentro, proporcionando um aroma rico, sabor autêntico e qualidade constante. Ideal para industriais alimentares e misturas.",
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Rajasthan & Madhya Pradesh, Índia",
          "availableForms": ["Pó Fino", "Pó Grosso", "Sementes de Coentro Inteiras"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas Disponíveis",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau de Exportação • Limpo a Máquina",
          "minOrder": "500 Quilogramas"
        }
      },
      "s-cumin": {
        "name": "Cominhos em Pó",
        "desc": "Finamente moído a partir de sementes selecionadas de cominhos, libertando um aroma quente e terroso com frescura natural. Indispensável para temperos, pratos preparados e molhos.",
        "details": {
          "applications": "• Indústria Alimentar\n• Misturas de Especiarias\n• Condimentos\n• Pratos Pré-Cozinhados\n• Molhos\n• Snacks"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Gujarat & Rajasthan, Índia",
          "availableForms": ["Pó Fino", "Moagem Média", "Granulometrias Personalizadas"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas Disponíveis",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "s-blackpepper": {
        "name": "Pimenta-Preta",
        "desc": "Grãos de pimenta-preta selecionados pelo aroma robusto, picante apurado e elevado teor de piperina. Perfeita para gastronomia, misturas de especiarias e exportação.",
        "details": {
          "applications": "• Indústria Alimentar\n• Misturas de Especiarias\n• Condimentos\n• Marinadas\n• Produtos Farmacêuticos\n• Nutracêuticos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Kerala & Karnataka, Índia",
          "availableForms": ["Grãos Inteiros", "Pimenta Britada", "Pimenta Moída", "Moagem Grossa"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens a Granel e a Retalho",
          "purity": "Testado em Laboratório NABL • Humidade Conforme Especificação do Comprador",
          "grade": "Grau de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "s-cardamom": {
        "name": "Cardamomo Verde",
        "desc": "Cardamomo verde nobre das famosas colinas de especiarias da Índia, com perfume envolvente e cor verde vibrante. Indicado para confeitaria, padaria, bebidas e chás.",
        "details": {
          "applications": "• Indústria Alimentar\n• Misturas de Especiarias\n• Pastelaria e Panificação\n• Confeitaria\n• Bebidas & Chás\n• Farmacêutica\n• Ayurveda"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Idukki, Kerala, Índia",
          "availableForms": ["Cardamomo Verde Inteiro", "Sementes de Cardamomo", "Cardamomo em Pó"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas Disponíveis",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Cardamomo Verde Bold Extra",
          "minOrder": "200 Quilogramas"
        }
      },
      "s-cloves": {
        "name": "Cravo-da-Índia",
        "desc": "Cravos aromáticos selecionados, reconhecidos pela sua fragrância penetrante, sabor forte e abundante teor de óleos essenciais naturais.",
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Kerala & Tamil Nadu, Índia",
          "availableForms": ["Cravo em Pó", "Pedaços de Cravo", "Cravos Inteiros"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens à Medida",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Cravos Inteiros Selecionados à Mão",
          "minOrder": "200 Quilogramas"
        }
      },
      "s-cinnamon": {
        "name": "Canela",
        "desc": "Canela de primeira colheita com aroma doce e amadeirado e sabor requintado, preparada com todo o rigor para pastelaria, bebidas, infusões e farmácia.",
        "details": {
          "applications": "• Indústria Alimentar\n• Panificação e Confeitaria\n• Pastelaria\n• Bebidas e Infusões\n• Misturas de Especiarias\n• Farmacêutica\n• Ayurveda"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Kerala & Tamil Nadu, Índia",
          "availableForms": ["Paus Inteiros", "Paus Quebrados", "Canela em Pó", "Aparas de Canela"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Paus de Grau Fino Tipo Alba",
          "minOrder": "500 Quilogramas"
        }
      },
      "s-nutmeg": {
        "name": "Noz-Moscada",
        "desc": "Noz-moscada selecionada com fragrância quente e sabor reconfortante, perfeita para pastelaria fina, licores, molhos bechamel e pratos salgados.",
        "details": {
          "applications": "• Indústria Alimentar\n• Panificação e Confeitaria\n• Bebidas\n• Misturas de Especiarias\n• Farmacêutica\n• Ayurveda"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Kerala, Índia",
          "availableForms": ["Noz-Moscada Inteira", "Noz-Moscada em Pó", "Noz-Moscada Britada"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Noz-Moscada Inteira Grau Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "s-staranise": {
        "name": "Anis-Estrelado",
        "desc": "Especiaria de formato estrelado inconfundível e perfil doce e anisado, meticulosamente limpa e selecionada para gastronomia e infusões.",
        "details": {
          "applications": "• Culinária\n• Misturas de Especiarias\n• Produtos Herbais\n• Bebidas\n• Indústria Farmacêutica"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Arunachal Pradesh & Nordeste da Índia",
          "availableForms": ["Inteiro", "Quebrado", "Em Pó"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Anis-Estrelado Inteiro Grau Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "s-fennel": {
        "name": "Sementes de Funcho",
        "desc": "Sementes doces de funcho com tonalidade verde fresca e sabor anisado agradável, tradicionalmente utilizadas em culinária, infusões digestivas e confeitaria.",
        "details": {
          "applications": "• Indústria Alimentar\n• Misturas de Especiarias\n• Panificação\n• Confeitaria\n• Bebidas\n• Produtos Herbais\n• Ayurveda"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Rajasthan & Gujarat, Índia",
          "availableForms": ["Sementes de Funcho Inteiras", "Funcho em Pó", "Funcho Triturado"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Sementes Verdes de Funcho Grau Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "s-mustard": {
        "name": "Sementes de Mostarda",
        "desc": "Sementes de mostarda de pungência característica e alto teor de óleo, cultivadas nas principais bacias agrícolas da Índia.",
        "details": {
          "applications": "• Indústria Alimentar\n• Misturas de Especiarias\n• Picles e Conservas\n• Condimentos\n• Extração de Óleo\n• Marinadas"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Rajasthan & Uttar Pradesh, Índia",
          "availableForms": ["Sementes de Mostarda Inteiras", "Mostarda em Pó", "Mostarda Triturada"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Sementes de Mostarda Inteiras Grau Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "s-bayleaves": {
        "name": "Folhas de Louro Indiano (Tejpatta)",
        "desc": "Folhas de louro indiano aromáticas com finas notas herbais e caneladas, ideais para caldos, caril, arrozes perfumados e marinadas.",
        "details": {
          "applications": "• Indústria Alimentar\n• Misturas de Especiarias\n• Sopas e Caldos\n• Caris e Ensopados\n• Pratos de Arroz\n• Condimentos\n• Produtos Herbais"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Uttarakhand & Himachal Pradesh, Índia",
          "availableForms": ["Folhas Inteiras", "Folhas Trituradas", "Louro em Pó"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalamento a Granel Personalizado",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "s-garammasala": {
        "name": "Garam Masala",
        "desc": "Mistura nobre e equilibrada de especiarias tostadas inteiras, com aroma rico e aquecedor que confere a profundidade autêntica da cozinha indiana.",
        "details": {
          "applications": "• Culinária\n• Caris e Ensopados\n• Molhos\n• Marinadas\n• Snacks\n• Pratos Prontos\n• Indústria Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Mistura Granulada", "Fórmulas à Medida"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Mistura de Especiarias Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "s-mixedspice": {
        "name": "Misturas de Especiarias (Blends)",
        "desc": "Misturas de especiarias desenvolvidas por encomenda para cadeias de restauração, marcas de retalho e distribuidores internacionais.",
        "details": {
          "applications": "• Indústria Alimentar\n• Misturas Prontas para Cozinhar\n• Condimentos\n• Marinadas\n• Snacks\n• Molhos\n• Hotelaria & Catering"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Mistura Grossa", "Receitas Personalizadas"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens a Granel, a Retalho e Marca Própria",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Mistura de Especiarias Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "s-kalamasala": {
        "name": "Kala Masala",
        "desc": "O Kala Masala Dharaaveda é uma mistura tradicional do Maharashtra com especiarias tostadas escuras, cor profunda e calor equilibrado, sem aditivos nem agentes de carga.",
        "details": {
          "applications": "• Caris e molhos do Maharashtra\n• Pratos de vegetais\n• Misal, Usal & Zunka\n• Especialidades de comida de rua\n• Pratos de arroz e Pulao\n• Pratos de lentilhas e leguminosas\n• Cozinhas profissionais de hotéis e restaurantes\n• Pratos pré-cozinhados e indústria de alimentos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia – Maharashtra",
          "availableForms": ["Pó Fino", "Moagem Média", "Granulometrias Personalizadas"],
          "packaging": "Embalagens de Retalho e a Granel: 20 g • 50 g • 100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 25 kg",
          "purity": "Mistura Autêntica Pura • Sem Cargas nem Adulterações",
          "grade": "Grau Alimentar Premium • Grau de Exportação • Grau Industrial",
          "minOrder": "200 Quilogramas"
        }
      },

      /* ==================== 2. PÓS DE VEGETAIS DESIDRATADOS ==================== */
      "vp-beetroot": {
        "name": "Pó de Beterraba",
        "desc": "Obtido a partir de beterrabas selecionadas, com cor carmesim viva e sabor doce e terroso, indicado para batidos, pastelaria, panificação e corantes naturais.",
        "details": {
          "applications": "• Alimentos Saudáveis\n• Bebidas e Sucos\n• Batidos e Smoothies\n• Pastelaria e Panificação\n• Indústria Alimentar\n• Nutracêuticos\n• Corante Alimentar Natural"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometrias Personalizadas"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-tomatopowder": {
        "name": "Pó de Tomate",
        "desc": "Produzido com tomates maduros de horta, desidratados e moídos finamente para guardar o aroma, sabor genuíno, frescura e licopeno antioxidante.",
        "details": {
          "applications": "• Sopas\n• Molhos e Refogados\n• Ketchup\n• Condimentos e Temperos\n• Snacks\n• Comida Instantânea\n• Refeições Prontas\n• Pastelaria e Panificação\n• Nutracêuticos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometrias Personalizadas"],
          "packaging": "1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Embalagens Personalizadas",
          "purity": "100% Puro Tomate em Pó – Sem corantes, aromas ou conservantes artificiais",
          "grade": "Grau Alimentar / Qualidade de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-potato": {
        "name": "Pó de Batata",
        "desc": "Pó fino e solúvel de batata, com textura aveludada, sabor neutro e grande capacidade de ligação para purés, cremes, massas e petiscos.",
        "details": {
          "applications": "• Indústria Alimentar\n• Sopas e Cremes\n• Molhos\n• Snacks\n• Panificação\n• Misturas Instantâneas\n• Pratos Pré-Cozinhados"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometrias Personalizadas"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-garlic": {
        "name": "Pó de Alho",
        "desc": "Dentes de alho selecionados processados de forma higiénica em pó fino, com aroma expressivo e dispersão rápida para temperos, molhos e marinadas.",
        "details": {
          "applications": "• Indústria Alimentar\n• Condimentos e Temperos\n• Misturas de Especiarias\n• Molhos\n• Snacks\n• Pratos Pré-Cozinhados\n• Panificação"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Pó Granulado", "Granulometrias Personalizadas"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-ginger": {
        "name": "Pó de Gengibre",
        "desc": "Aromático pó de gengibre obtido de rizomas frescos, com calor picante e frescura revigorante para chás, padaria, misturas de especiarias e bem-estar.",
        "details": {
          "applications": "• Indústria Alimentar\n• Bebidas e Chás\n• Pastelaria e Panificação\n• Misturas de Especiarias\n• Condimentos\n• Nutracêuticos\n• Ayurveda"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Pó Grosso", "Granulometrias Personalizadas"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-onion": {
        "name": "Pó de Cebola",
        "desc": "Pó de cebola suave e adocicado produzido a partir de cebolas rigorosamente calibradas, ideal para caldos, sopas, molhos e temperos de snacks.",
        "details": {
          "applications": "• Indústria Alimentar\n• Condimentos e Temperos\n• Misturas de Especiarias\n• Sopas e Caldos\n• Molhos\n• Snacks\n• Pratos Pré-Cozinhados"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Pó Grosso", "Granulometrias Personalizadas"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-spinach": {
        "name": "Pó de Espinafre",
        "desc": "Elaborado a partir de folhas frescas de espinafre desidratadas a baixa temperatura para preservar a clorofila, o ferro natural e as fibras dietéticas.",
        "details": {
          "applications": "• Nutracêuticos & Suplementos\n• Smoothies & Bebidas Funcionais\n• Sopas & Molhos\n• Panificação & Massas Frescas\n• Noodles & Refeições Prontas\n• Condimentos & Misturas"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometrias Personalizadas"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-carrot": {
        "name": "Pó de Cenoura",
        "desc": "Cenouras frescas moídas cuidadosamente num pó fino de tom alaranjado rico em beta-caroteno para papas infantis, cremes, batidos e pastelaria.",
        "details": {
          "applications": "• Suplementos & Nutracêuticos\n• Sopas & Molhos\n• Pastelaria & Panificação\n• Misturas Instantâneas\n• Alimentação Infantil\n• Smoothies & Bebidas Saudáveis\n• Massas, Noodles & Snacks"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometrias Personalizadas"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-cabbage": {
        "name": "Pó de Couve",
        "desc": "Pó fino obtido de couve fresca seleccionada para sopas instantâneas, caldos, condimentos para noodles e preparados de refeições pré-confecionadas.",
        "details": {
          "applications": "• Sopas & Molhos\n• Condimentos & Misturas de Especiarias\n• Preparados Instantâneos\n• Refeições Prontas a Comer\n• Panificação & Snacks Salgados\n• Noodles & Comida de Conveniência"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometrias sob Consulta"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-moringa": {
        "name": "Pó de Vagens de Moringa (Drumstick)",
        "desc": "Extraído de vagens frescas de moringa, delicadamente seco para preservar o perfil nutricional único em sopas, caldos e alimentos funcionais.",
        "details": {
          "applications": "• Sopas & Molhos\n• Condimentos & Misturas de Especiarias\n• Preparados Instantâneos\n• Refeições Prontas\n• Panificação & Snacks Salgados\n• Formulações de Alimentos Funcionais"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometrias sob Consulta"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-greenchilli": {
        "name": "Pó de Malagueta Verde",
        "desc": "Malaguetas verdes frescas desidratadas em pó fino, com picante vibrante e aromático e cor verde natural para marinadas, snacks e molhos.",
        "details": {
          "applications": "• Sopas & Molhos\n• Misturas de Condimentos\n• Preparados Instantâneos\n• Refeições Prontas\n• Snacks Salgados\n• Alimentos Congelados e Prontos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometrias sob Consulta"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-corianderleaf": {
        "name": "Pó de Folhas de Coentro",
        "desc": "Folhas frescas de coentros cuidadosamente secas e moídas em pó fino, preservando a fragrância herbal fresca e o verde vivo para molhos e caldos.",
        "details": {
          "applications": "• Sopas & Molhos\n• Misturas de Condimentos\n• Preparados Instantâneos\n• Pratos Prontos\n• Snacks Salgados\n• Marinadas & Molhos para Saladas"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometrias sob Consulta"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "vp-mintpowder": {
        "name": "Pó de Hortelã",
        "desc": "Feito a partir de folhas de hortelã secas ao ar, com aroma refrescante e sabor límpido, perfeito para infusões, bebidas, chutneys e temperos.",
        "details": {
          "applications": "• Temperos\n• Misturas de Especiarias\n• Bebidas e Cocktails\n• Chás Herbais\n• Chutneys\n• Molhos\n• Snacks\n• Formulações de Bem-Estar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Moagem Média", "Granulometrias sob Medida"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 10 kg • 20 kg • 25 kg • Embalagens Personalizadas",
          "purity": "100% Puro Pó de Hortelã – Sem Corantes nem Conservantes",
          "grade": "Grau Alimentar / Qualidade de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      /* ==================== 3. PÓS DE FRUTAS DESIDRATADAS ==================== */
      "fp-banana": {
        "name": "Pó de Banana",
        "desc": "O nosso pó de banana é produzido a partir de bananas maduras selecionadas, higienicamente processadas e secas a baixa temperatura para preservar a doçura natural, aroma e valor nutricional para panificação, alimentação infantil e batidos.",
        "details": {
          "applications": "• Suplementos Alimentares & Nutracêuticos\n• Alimentação Infantil & Papas para Bebé\n• Smoothies & Bebidas Funcionais\n• Panificação, Pastelaria & Confeitaria\n• Produtos Lácteos & Gelados\n• Misturas Alimentares Instantâneas\n• Cereais de Pequeno-Almoço\n• Indústria de Processamento Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometrias sob Consulta"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg • Embalagens Personalizadas Disponíveis",
          "purity": "Qualidade Premium de Exportação • Processamento Higiénico",
          "grade": "Grau Alimentar Premium",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-mango": {
        "name": "Pó de Manga",
        "desc": "Elaborado a partir de mangas indianas nobres de primeira escolha, com doce perfume tropical, tonalidade dourada viva e rico teor de açúcares naturais da fruta.",
        "details": {
          "applications": "• Misturas para Bebidas & Smoothies\n• Confeitaria, Pastelaria & Panificação\n• Produtos Lácteos & Gelados\n• Suplementos Alimentares\n• Sobremesas Instantâneas\n• Cereais de Pequeno-Almoço\n• Indústria Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Ratnagiri & Pomares do Sul da Índia",
          "availableForms": ["Pó Fino", "Granulometrias sob Consulta"],
          "packaging": "Bolsas de Alumínio Seladas a Vácuo em Caixas Master",
          "purity": "Atomizado a partir de 100% Polpa de Fruta Natural",
          "grade": "Grau Alimentar & Bebidas Classe A",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-pineapple": {
        "name": "Pó de Ananás",
        "desc": "Obtido por atomização de ananases maduros colhidos no ponto ideal, com sabor agridoce fresco, rico em vitamina C natural e bromelaína para sumos e doçaria.",
        "details": {
          "applications": "• Bebidas & Misturas para Batidos\n• Suplementos Alimentares & Nutracêuticos\n• Pastelaria & Panificação\n• Gelados & Derivados do Leite\n• Preparados Instantâneos\n• Sobremesas de Fruta\n• Cereais de Pequeno-Almoço\n• Indústria Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Kerala & Nordeste da Índia",
          "availableForms": ["Pó Fino Atomizado", "Pó Liofilizado (Sob Pedido)", "Granulometrias Personalizadas"],
          "packaging": "Sacos de Papel Kraft Multicamadas de 25 kg com Forro de Grau Alimentar • Bolsas de Alumínio a Vácuo para Exportação",
          "purity": "100% Puro Fruto em Pó • Sem Corantes • Sem Conservantes • Sem Açúcar Adicionado",
          "grade": "Qualidade Premium para Alimentos & Bebidas",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-papaya": {
        "name": "Pó de Papaia",
        "desc": "Pó de papaia desidratada obtido de frutos frescos maduros, preservando os seus aromas delicados, cor natural e enzimas digestivas como a papaína.",
        "details": {
          "applications": "• Formulações para Alimentos e Bebidas\n• Batidos, Smoothies & Bebidas de Saúde\n• Pastelaria & Confeitaria\n• Sobremesas e Misturas Instantâneas\n• Molhos, Vinagretes & Temperos\n• Nutracêuticos e Alimentos Funcionais\n• Aplicações Industriais"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometrias sob Consulta", "Embalamento a Granel e Marca Própria"],
          "packaging": "Bolsas de 100 g / 250 g / 500 g / 1 kg • Embalagens a Granel de 5 kg / 10 kg / 20 kg / 25 kg",
          "purity": "100% Puro Pó de Papaia • Sem Corantes nem Conservantes Artificiais",
          "grade": "Grau Alimentar / Grau de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-guava": {
        "name": "Pó de Goiaba",
        "desc": "Produzido a partir de goiabas frescas maduras, secas por atomização para conservar a fragrância tropical marcante, fibras dietéticas e abundância de vitamina C.",
        "details": {
          "applications": "• Bebidas & Batidos\n• Suplementos de Saúde & Nutracêuticos\n• Pastelaria & Confeitaria\n• Gelados & Laticínios\n• Preparados Instantâneos\n• Sobremesas de Frutas\n• Cereais de Pequeno-Almoço\n• Alimentos Funcionais"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia (Maharashtra & Andhra Pradesh)",
          "availableForms": ["Pó Fino Atomizado", "Liofilizado sob Consulta", "Granulometrias Personalizadas"],
          "packaging": "Sacos Kraft de 25 kg com Forro Interior de Polietileno • Bolsas a Vácuo em Folha de Alumínio",
          "purity": "100% Puro Pó de Goiaba • Sem Açúcar Adicionado nem Conservantes",
          "grade": "Qualidade Premium para Alimentos & Bebidas",
          "minOrder": "500 Quilogramas"
        }
      },
      "fp-pomegranate": {
        "name": "Pó de Romã",
        "desc": "Extraído de sumo puro de romãs frescas, com atraente tom rubi vivo e generosa concentração de polifenóis protetores, flavonoides e vitamina C.",
        "details": {
          "applications": "• Misturas para Bebidas & Smoothies\n• Suplementos Alimentares & Nutracêuticos\n• Confeitaria, Panificação & Pastelaria\n• Gelados & Iogurtes\n• Misturas Instantâneas\n• Sobremesas de Fruta\n• Cereais de Pequeno-Almoço\n• Indústria Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia (Maharashtra & Gujarat)",
          "availableForms": ["Pó Fino Atomizado", "Liofilizado sob Consulta", "Granulometrias Personalizadas"],
          "packaging": "Sacos Kraft de 25 kg com Forro de Polietileno Alimentar • Bolsas a Vácuo em Folha de Alumínio",
          "purity": "100% Puro Pó de Romã • Sem Corantes Artificiais nem Aditivos",
          "grade": "Qualidade Premium para Alimentos & Bebidas",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-amla": {
        "name": "Pó de Amla (Groselha-da-Índia)",
        "desc": "Pó desidratado premium de Amla fresca, uma das maiores fontes botânicas de vitamina C e taninos bioativos, venerada há milénios pela medicina tradicional indiana.",
        "details": {
          "applications": "• Bebidas de Saúde & Bem-Estar\n• Batidos Funcionais e Energéticos\n• Formulações Ayurvédicas & Fitoterapia\n• Produtos Nutracêuticos\n• Suplementos Dietéticos\n• Chás de Ervas & Bebidas Solúveis\n• Cosmética & Cuidados Capilares"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino de Amla", "Granulometrias Personalizadas", "Fornecimento a Granel e Marca Própria"],
          "packaging": "Bolsas de 100 g a 1 kg • Embalagens a granel de 5 kg a 25 kg • Sacos Kraft com forro alimentar interior",
          "purity": "100% Pó de Amla — isento de corantes, aromas e conservantes artificiais",
          "grade": "Grau Alimentar / Grau de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-strawberry": {
        "name": "Pó de Morango",
        "desc": "Morangos frescos cuidadosamente selecionados e desidratados em pó fino, com sedutora cor vermelha natural e sabor doce e frutado para sobremesas e gelados.",
        "details": {
          "applications": "• Smoothies, Batidos & Bebidas de Saúde\n• Misturas Instantâneas de Fruta\n• Pastelaria, Panificação & Confeitaria\n• Bolos, Biscoitos & Sobremesas\n• Gelados, Iogurtes & Sobremesas Lácteas\n• Chocolates & Recheios\n• Granola, Muesli & Cereais\n• Nutracêuticos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia (Pomares de Mahabaleshwar)",
          "availableForms": ["Pó Fino de Morango", "Granulometrias sob Consulta", "Fornecimento a Granel e Marca Própria"],
          "packaging": "Bolsas de 100 g a 1 kg • Embalagens de 5 kg a 25 kg • Sacos Kraft multicamadas com forro",
          "purity": "100% Pó de Morango — livre de aditivos artificiais e corantes",
          "grade": "Grau Alimentar / Grau de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-apple": {
        "name": "Pó de Maçã",
        "desc": "Produzido com maçãs frescas e estaladiças, secas para reter a pectina natural e a nota frutada subtil para cereais matinais, panificação e alimentos de bebé.",
        "details": {
          "applications": "• Batidos, Bebidas & Sumos de Saúde\n• Confeitaria, Pastelaria & Panificação\n• Sobremesas, Gelados & Iogurtes\n• Bebidas Solúveis Instantâneas\n• Cereais de Pequeno-Almoço, Granola & Muesli\n• Formulações Nutracêuticas & Alimentos Funcionais\n• Recheios de Fruta, Molhos & Caldas"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia (Himachal Pradesh & Caxemira)",
          "availableForms": ["Pó Fino de Maçã", "Granulometrias sob Consulta", "Fornecimento a Granel e Marca Própria"],
          "packaging": "Bolsas de 100 g a 1 kg • Sacos industriais de 5 kg a 25 kg • Sacos Kraft com forro interior",
          "purity": "100% Puro Pó de Maçã Natural",
          "grade": "Grau Alimentar / Grau de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-orange": {
        "name": "Pó de Laranja",
        "desc": "Pó de laranja desidratado a partir de laranjas maturadas ao sol, conferindo um sabor cítrico vivo, aroma natural brilhante e frescura a bebidas e confeitaria.",
        "details": {
          "applications": "• Smoothies, Batidos & Bebidas de Saúde\n• Pastelaria & Confeitaria\n• Misturas Instantâneas para Refrescos\n• Bolos, Biscoitos & Sobremesas\n• Gelados, Iogurtes & Derivados Lácteos\n• Molhos & Marinadas Cítricas\n• Misturas de Aromas & Temperos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia (Pomares de Nagpur)",
          "availableForms": ["Pó Fino de Laranja", "Granulometrias sob Consulta", "Fornecimento a Granel e Marca Própria"],
          "packaging": "Bolsas de 100 g a 1 kg • Embalagens industriais de 5 kg a 25 kg • Sacos Kraft com forro",
          "purity": "100% Pó de Laranja — isento de corantes sintéticos e conservantes",
          "grade": "Grau Alimentar / Grau de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-lemon": {
        "name": "Pó de Limão",
        "desc": "Elaborado com limões frescos, mantendo a acidez natural e os óleos essenciais da casca para limonadas, marinadas, pastilhas, confeitaria e caldas.",
        "details": {
          "applications": "• Bebidas Instantâneas, Sumos & Misturas\n• Limonadas & Bebidas de Bem-Estar\n• Sobremesas, Gelados & Iogurtes\n• Molhos, Vinagretes & Marinadas\n• Temperos e Misturas de Especiarias\n• Snacks & Salgados\n• Pastelaria & Panificação"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino de Limão", "Granulometrias sob Medida", "Fornecimento a Granel e Marca Própria"],
          "packaging": "Bolsas de 100 g a 1 kg • Embalagens de 5 kg a 25 kg • Sacos Kraft com forro interior",
          "purity": "100% Puro Pó de Limão — sem químicos ou aditivos",
          "grade": "Grau Alimentar / Grau de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-dragonfruit": {
        "name": "Pó de Fruta do Dragão (Pitaia)",
        "desc": "Pó de pitaia magenta viva de excelente impacto visual, rico em antioxidantes e fibras para taças de batido (smoothie bowls), sobremesas e bebidas contemporâneas.",
        "details": {
          "applications": "• Smoothies & Batidos\n• Bebidas Saudáveis\n• Produtos de Pastelaria\n• Sobremesas & Doces\n• Gelados Artesanais\n• Confeitaria\n• Formulações Nutracêuticas\n• Corante Alimentar Natural de Fruta"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Pó Liofilizado"],
          "packaging": "Embalagens de 1 kg • 5 kg • 10 kg • 25 kg com grau alimentar • Opções personalizadas para exportação",
          "purity": "100% Puro Pó de Pitaia – Sem Corantes nem Conservantes Artificiais",
          "grade": "Grau Alimentar / Qualidade de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-jackfruit": {
        "name": "Pó de Jaca",
        "desc": "Pó de jaca madura com aroma doce exótico e fibras saudáveis, amplamente procurado para sobremesas à base de plantas, gelados e pudins aromáticos.",
        "details": {
          "applications": "• Produtos de Panificação & Confeitaria\n• Batidos, Smoothies & Bebidas\n• Sobremesas, Gelados & Pudins\n• Misturas Nutritivas e de Saúde\n• Preparações Alimentares Rápidas"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia – colhido em regiões agrícolas reconhecidas",
          "availableForms": ["Pó Fino", "Pó Liofilizado"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg • Embalagens barreira contra a humidade para exportação",
          "purity": "100% Puro Pó de Jaca • Sem Corantes • Sem Conservantes • Sem Aromas Sintéticos",
          "grade": "Grau Alimentar • Grau de Exportação • Apropriado para Aplicações Industriais e B2B",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-chikoo": {
        "name": "Pó de Sapoti (Chikoo)",
        "desc": "Pó naturalmente doce extraído de sapotis frescos maduros, com sabor doce caramelizado característico para batidos de leite, sobremesas e confeitaria.",
        "details": {
          "applications": "• Smoothies & Batidos de Fruta\n• Batidos de Leite\n• Bebidas Naturais\n• Sobremesas & Pudins\n• Gelataria\n• Pastelaria & Panificação\n• Confeitaria\n• Misturas Nutricionais\n• Aromatizante Natural de Fruta"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia — processado em condições higiénicas rigorosas",
          "availableForms": ["Pó Fino", "Pó Liofilizado"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 25 kg • Embalamento a granel",
          "purity": "100% Puro Pó de Sapoti • Isento de Aromas Artificiais",
          "grade": "Grau Alimentar • Grau Premium • Qualidade de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-coconut": {
        "name": "Pó de Coco",
        "desc": "Produzido a partir de polpa de coco maduro, com textura sedosa, sabor rico e aroma generoso para caril, pastelaria, chocolates e sobremesas.",
        "details": {
          "applications": "• Panificação e Pastelaria\n• Confeitaria e Bombons\n• Doces Tradicionais\n• Sobremesas & Gelados\n• Chocolates & Recheios\n• Snacks Salgados\n• Caris e Molhos\n• Bebidas à Base de Coco\n• Misturas Instantâneas"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia – proveniente das melhores explorações de coqueiros",
          "availableForms": ["Pó Fino", "Granulometrias personalizadas de acordo com a exigência"],
          "packaging": "Sacos de 25 kg em PP alimentar com forro interior • Marca própria & formatos industriais a granel",
          "purity": "100% Coco • Sem Conservantes • Higienicamente Processado",
          "grade": "Grau Alimentar • Qualidade de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-fig": {
        "name": "Pó de Figo",
        "desc": "Moído a partir de figos secos maturados ao sol, oferecendo a sua riqueza em fibras alimentares e doçura aveludada a barras energéticas e pastelaria.",
        "details": {
          "applications": "• Smoothies & Batidos\n• Batidos com Leite\n• Produtos de Pastelaria\n• Confeitaria\n• Sobremesas\n• Bebidas Saudáveis\n• Misturas Nutricionais\n• Alimentos de Desmame e Infantis"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Pó Liofilizado"],
          "packaging": "Sacos de 25 kg em PP/HDPE com forro interior alimentar • Opções personalizadas",
          "purity": "100% Puro Pó de Figo • Sem Açúcar Adicionado • Sem Conservantes",
          "grade": "Grau Alimentar • Qualidade de Exportação • Apto para Indústria e Retalho",
          "minOrder": "100 Quilogramas"
        }
      },
      "fp-watermelon": {
        "name": "Pó de Melancia",
        "desc": "Pó 100% natural obtido a partir de melancias maduras sumarentas, fresco e hidratante para sumos, batidos, mocktails e formulações cosméticas de cuidado da pele.",
        "details": {
          "applications": "• Batidos & Smoothies\n• Bebidas Refrescantes\n• Misturas Solúveis para Sumos\n• Sobremesas\n• Panificação\n• Nutracêuticos\n• Aromas de Fruta\n• Cuidados Cosméticos e Dermatológicos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Pó Liofilizado"],
          "packaging": "Embalagens alimentares de 500 g a 25 kg • Embalamento adaptável ao cliente",
          "purity": "100% pó de melancia, sem corantes nem conservantes sintéticos (pureza ≥99%)",
          "grade": "Grau Alimentar • Qualidade de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },

      /* ==================== 4. PRODUTOS DE MORINGA ==================== */
      "m-leaf-powder": {
        "name": "Pó de Folhas de Moringa",
        "desc": "Pó fino obtido de folhas frescas de moringa colhidas e curadas à sombra. Altamente rico em proteínas vegetais, ferro e vitaminas para batidos e suplementos.",
        "details": {
          "applications": "• Smoothies & Bebidas de Saúde\n• Bebidas Nutricionais\n• Produtos Dietéticos e de Bem-Estar\n• Alimentos Funcionais\n• Sopas, Molhos & Temperos\n• Formulações Nutracêuticas & Fitoterapia"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Granulometria à Medida", "Pó a Granel"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg & 25 kg",
          "purity": "100% Puro Pó de Folha de Moringa",
          "grade": "Grau Alimentar / Grau de Exportação",
          "minOrder": "200 Quilogramas"
        }
      },
      "m-leaf-flakes": {
        "name": "Flocos de Folhas de Moringa",
        "desc": "Folhas de moringa desidratadas mantidas em formato de flocos, conservando a viva coloração verde-esmeralda e aroma vegetal suave.",
        "details": {
          "applications": "• Chás Herbais\n• Sopas\n• Condimentos\n• Preparações Culinárias\n• Alimentos Nutritivos\n• Misturas de Ingredientes"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos Secos", "Corte Personalizado"],
          "packaging": "De 100 g a 25 kg",
          "purity": "100% Pura Moringa",
          "grade": "Grau Alimentar / Grau de Exportação",
          "minOrder": "200 Quilogramas"
        }
      },
      "m-tea": {
        "name": "Chá de Moringa",
        "desc": "Folhas de moringa limpas e calibradas com corte uniforme para saquetas de chá, permitindo uma infusão revigorante e saudável.",
        "details": {
          "applications": "• Misturas de Infusões Herbais\n• Bebidas de Bem-Estar\n• Saquetas de Chá\n• Chá a Granel (Folha Solta)\n• Bebidas Funcionais"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Folhas Soltas", "Corte Fino", "Grau para Saquetas de Chá"],
          "packaging": "Bolsas de retalho, saquetas de chá & sacos grossistas",
          "purity": "100% Pura Moringa",
          "grade": "Grau Alimentar / Grau de Exportação",
          "minOrder": "200 Quilogramas"
        }
      },
      "m-seed-powder": {
        "name": "Pó de Sementes de Moringa",
        "desc": "Pó finamente triturado a partir de sementes limpas de moringa, vocacionado para suplementação nutracêutica, cosméticos e processos industriais.",
        "details": {
          "applications": "• Formulações Nutracêuticas\n• Alimentos Funcionais\n• Pesquisa & Ingredientes Especiais\n• Formulações Fitoterápicas"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó Fino", "Especificações Personalizadas"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% Pura Moringa",
          "grade": "Grau Alimentar / Industrial conforme a finalidade",
          "minOrder": "200 Quilogramas"
        }
      },
      "m-seeds": {
        "name": "Sementes de Moringa",
        "desc": "Sementes inteiras e limpas de moringa da Índia, selecionadas para sementeira agrícola, extração de óleo vegetal nobre e transformação alimentar.",
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Sementes Inteiras", "Sementes Limpas & Calibradas"],
          "packaging": "1 kg, 5 kg, 10 kg, 25 kg & embalamentos a granel",
          "purity": "100% Pura Moringa",
          "grade": "Grau de Exportação",
          "minOrder": "200 Quilogramas"
        }
      },
      "m-seed-oil": {
        "name": "Óleo de Sementes de Moringa (Óleo de Ben)",
        "desc": "Óleo extraído a frio de sementes nobres de moringa, conceituado pelo seu uso em cosmética requintada, séruns anti-idade e cuidados capilares intensivos.",
        "details": {
          "applications": "• Cosmética\n• Formulações para Cuidados da Pele\n• Produtos Capilares e Antiqueda\n• Cuidados Corporais\n• Misturas de Óleos Naturais"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Óleo Filtrado", "Graus Refinados conforme especificado"],
          "packaging": "100 ml, 250 ml, 500 ml, 1 L, 5 L & bidões industriais",
          "purity": "100% Puro Óleo de Moringa",
          "grade": "Grau Cosmético / Industrial",
          "minOrder": "200 Quilogramas"
        }
      },
      "m-leaf-extract": {
        "name": "Extrato de Folhas de Moringa",
        "desc": "Extrato concentrado padronizado em flavonoides e nutrientes essenciais de moringa para o desenvolvimento de cápsulas, suplementos e tónicos.",
        "details": {
          "applications": "• Nutracêuticos\n• Suplementos Alimentares\n• Alimentos Funcionais\n• Formulações Fitoterápicas\n• Bebidas de Bem-Estar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Extrato em Pó", "Extratos Padronizados sob Consulta"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% Pura Moringa",
          "grade": "Grau Alimentar / Nutracêutico",
          "minOrder": "200 Quilogramas"
        }
      },
      "m-capsules": {
        "name": "Cápsulas & Comprimidos de Moringa",
        "desc": "Suplementos de moringa de administração direta e prática, produzidos sob normas farmacêuticas para marcas de saúde, bem-estar e private label.",
        "details": {
          "applications": "• Suplementos Alimentares\n• Produtos de Bem-Estar\n• Marcas Privadas de Nutracêuticos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Cápsulas", "Comprimidos"],
          "packaging": "Frascos, potes, blisters e caixas",
          "purity": "100% Pura Moringa",
          "grade": "Grau de Suplemento Alimentar",
          "minOrder": "100 Quilogramas"
        }
      },

      /* ==================== 5. CATEGORIA DE SEMENTES ==================== */
      "sd-flax": {
        "name": "Sementes de Linhaça",
        "desc": "Sementes de linhaça (Linum usitatissimum), ricas em ácidos gordos Ómega-3 (ALA), fibras dietéticas solúveis, proteínas e minerais. Excelentes para padarias, granolas e prensagem de óleo a frio.",
        "details": {
          "applications": "• Panificação & Confeitaria\n• Cereais de Pequeno-Almoço & Granola\n• Alimentos de Saúde & Suplementos Nutricionais\n• Smoothies & Bebidas Funcionais\n• Extração de Óleo a Frio\n• Alimentação Animal & Avícola\n• Indústria de Processamento Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Sementes de Linhaça Inteiras", "Linhaça Castanha", "Linhaça Dourada", "Farinha de Linhaça", "Óleo de Linhaça Prensado a Frio"],
          "packaging": "Sacos de 25 kg em PP • Sacos de 50 kg em PP • Sacos Laminados HDPE • Sacos de Papel • Big Bags (500–1000 kg) • Embalagens de Exportação e Private Label",
          "purity": "• 99% – 99,99% • Humidade: Máximo 8%",
          "grade": "Limpeza Mecânica • Seleção Sortex • Qualidade de Exportação",
          "minOrder": "500 Quilogramas"
        }
      },
      "sd-pumpkin": {
        "name": "Sementes de Abóbora",
        "desc": "Sementes comestíveis de abóbora selecionadas (pepitas) ricas em zinco, magnésio, gorduras insaturadas saudáveis e proteínas, para snacks, saladas e padarias.",
        "details": {
          "applications": "• Snacks Saudáveis\n• Panificação & Confeitaria\n• Cereais de Pequeno-Almoço & Granola\n• Misturas de Frutos Secos & Barras Energéticas\n• Suplementos Nutracêuticos\n• Saladas & Decoração Culinária\n• Extração de Óleo\n• Indústria Alimentar",
          "keyFeatures": "• Ricas em Proteínas & Gorduras Saudáveis\n• Fonte Excelente de Magnésio & Zinco\n• Alta Pureza e Calibre Homogéneo\n• Processadas Higienicamente\n• Padrões de Qualidade de Exportação\n• Fornecimento a Granel com Embalagens Flexíveis"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Sementes de Abóbora Inteiras", "Pepitas Descascadas", "Sementes Cruas", "Sementes Tostadas"],
          "packaging": "Sacos Alimentares de 10 kg • Sacos de 25 kg em PP • Sacos de 50 kg em PP • Big Bags (500–1000 kg) • Marca Própria",
          "purity": "• 99% – 99,99% • Humidade: Máximo 8%",
          "grade": "Limpeza Mecânica • Seleção Sortex • Qualidade de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "sd-sesame": {
        "name": "Sementes de Sésamo",
        "desc": "Sementes nobres de sésamo com elevado teor em óleo vegetal límpido, ricas em cálcio, ferro e antioxidantes para tahini, panificação, halva e confeitaria.",
        "details": {
          "applications": "• Panificação & Confeitaria\n• Produção de Tahini & Pasta de Sésamo\n• Extração de Óleos Alimentares\n• Snacks & Barras Energéticas\n• Cereais & Granola\n• Misturas de Especiarias & Decoração\n• Alimentos Saudáveis & Nutracêuticos\n• Indústria Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Sésamo Branco Natural", "Sésamo Branco Descascado", "Sésamo Preto", "Sésamo Castanho", "Sésamo Tostado", "Óleo de Sésamo"],
          "packaging": "Sacos de 10 kg • Sacos em PP de 25 kg • Sacos em PP de 50 kg • Sacos Kraft • Big Bags (500–1000 kg)",
          "purity": "• 99% – 99,99% • Humidade: Máximo 8% • Impurezas: Máximo 1%",
          "grade": "Limpeza Mecânica • Seleção Sortex • Qualidade de Exportação",
          "minOrder": "500 Quilogramas"
        }
      },
      "sd-sunflower": {
        "name": "Sementes de Girassol",
        "desc": "Sementes comestíveis de girassol de primeira qualidade com sabor doce e suave a noz, ricas em vitamina E, óleos insaturados e proteínas vegetais.",
        "details": {
          "applications": "• Snacks Saudáveis\n• Panificação & Pastelaria\n• Cereais de Pequeno-Almoço & Granola\n• Misturas de Frutos Secos & Barras\n• Saladas & Toppings\n• Extração de Óleo Alimentar\n• Nutracêuticos & Alimentos de Saúde\n• Alimentação Animal & Aves",
          "keyFeatures": "• Ricas em Vitamina E & Gorduras Saudáveis\n• Alto Teor de Proteínas e Fibras\n• Calibre Homogéneo e Qualidade Estável\n• Processamento Higiénico\n• Qualidade de Exportação\n• Fornecimento a Granel com Embalamento À Medida"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Sementes de Girassol com Casca", "Pepitas de Girassol sem Casca", "Cruas", "Tostadas", "Salgadas", "Óleo de Girassol"],
          "packaging": "Sacos de 10 kg • Sacos em PP de 25 kg • Sacos de 50 kg • Sacos Kraft • Big Bags",
          "purity": "• 99% – 99,99% • Humidade: Máximo 8% • Impurezas: Máximo 1%",
          "grade": "Limpeza Mecânica • Seleção Sortex • Qualidade de Exportação",
          "minOrder": "500 Quilogramas"
        }
      },
      "sd-chia": {
        "name": "Sementes de Chia",
        "desc": "As sementes de chia (Salvia hispanica) são superalimentos densos em nutrientes, abundantes em Ómega-3 vegetal, fibras solúveis mucilaginosas, cálcio e proteínas.",
        "details": {
          "applications": "• Alimentos de Saúde & Superfoods\n• Smoothies & Bebidas Funcionais\n• Panificação & Confeitaria\n• Cereais & Granola\n• Barras Energéticas & Snacks\n• Pudins & Sobremesas\n• Suplementos Dietéticos\n• Indústria de Alimentos",
          "keyFeatures": "• Ricas em Ácidos Gordos Ómega-3\n• Excelente Fonte de Fibras Solúveis & Proteína\n• Altas em Cálcio, Magnésio & Antioxidantes\n• Naturalmente Isentas de Glúten\n• Processadas Higienicamente\n• Padrão Rigoroso de Exportação\n• Fornecimento a Granel com Opções Flexíveis"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Chia Preta Inteira", "Chia Branca Inteira", "Chia Biológica", "Farinha de Sementes de Chia", "Óleo de Chia"],
          "packaging": "Sacos de 10 kg • Sacos em PP de 25 kg • Sacos de 50 kg • Sacos Kraft • Big Bags",
          "purity": "• 99% – 99,99% • Humidade: Máximo 8% • Impurezas: Máximo 1%",
          "grade": "Limpeza Mecânica • Seleção Sortex • Qualidade de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "sd-watermelon": {
        "name": "Sementes de Melancia (Magaz)",
        "desc": "Sementes alimentares tradicionais de melancia (Magaz), descascadas ou inteiras, ricas em magnésio e proteínas para doces indianos, confeitaria e snacks nutritivos.",
        "details": {
          "applications": "• Snacks Saudáveis\n• Panificação & Confeitaria\n• Misturas de Frutos Secos & Barras\n• Cereais de Pequeno-Almoço\n• Saladas & Toppings\n• Doçaria Tradicional & Sobremesas\n• Suplementos Nutricionais\n• Indústria Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Sementes com Casca", "Sementes Descascadas (Magaz)", "Cruas", "Tostadas", "Salgadas", "Óleo de Sementes de Melancia"],
          "packaging": "Sacos de 10 kg • Sacos em PP de 25 kg • Sacos de 50 kg • Sacos Kraft • Big Bags",
          "purity": "• 99% – 99,99% • Humidade: Máximo 8% • Impurezas: Máximo 1%",
          "grade": "Limpeza Mecânica • Seleção Sortex • Qualidade de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "sd-basil": {
        "name": "Sementes de Manjericão (Sabja)",
        "desc": "Sementes de manjericão doce (Sabja Seeds) famosas pelo seu efeito refrescante do organismo e grande capacidade de gelatinização, ricas em ferro e fibras para bebidas e Falooda.",
        "details": {
          "applications": "• Bebidas Refrescantes & Funcionais\n• Falooda & Sobremesas Tradicionais\n• Smoothies & Bebidas Desintoxicantes\n• Cobertura para Gelados & Iogurtes\n• Panificação & Confeitaria\n• Suplementos Alimentares\n• Produtos para Controlo de Peso\n• Indústria Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Sementes Inteiras de Manjericão (Sabja)", "Sementes Pretas de Manjericão Doce", "Limpeza Mecânica", "Seleção Sortex", "Grau Biológico", "Pó de Sementes de Manjericão"],
          "packaging": "Sacos de 10 kg • Sacos em PP de 25 kg • Sacos de 50 kg • Sacos Kraft • Big Bags",
          "purity": "• 99% – 99,99% • Humidade: Máximo 8% • Impurezas: Máximo 1%",
          "grade": "Limpeza Mecânica • Seleção Sortex • Qualidade de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      /* ==================== 6. VEGETAIS DESIDRATADOS ==================== */
      "dv-onion": {
        "name": "Cebola Desidratada",
        "desc": "Produzida a partir de cebolas frescas cuidadosamente selecionadas. A desidratação preserva o aroma natural e assegura uma vida útil longa sem necessidade de refrigeração.",
        "details": {
          "applications": "• Ampla aplicação em pratos pré-preparados, sopas instantâneas, molhos, misturas de especiarias, snacks, restauração coletiva e produção alimentar industrial."
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia – das mais prestigiadas regiões de cultivo de cebola",
          "availableForms": ["Flocos de Cebola", "Cebola Picada", "Cebola Triturada Fina (Minced)", "Cebola Granulada", "Cebola em Pó"],
          "packaging": "Sacos de 5 kg, 10 kg, 20 kg e 25 kg de grau alimentar ou caixas com revestimento interior antihumidade",
          "purity": "100% Cebola Pura • Preserva sabor e aroma naturais",
          "grade": "Qualidade Alimentar de Exportação • Granulometrias personalizadas",
          "minOrder": "100 Quilogramas"
        }
      },
      "dv-garlic": {
        "name": "Alho Desidratado",
        "desc": "Elaborado a partir de dentes de alho limpos, fatiados e secos delicadamente. Preserva o aroma picante e a frescura com uma excelente estabilidade de armazenamento.",
        "details": {
          "applications": "• Processamento Alimentar\n• Misturas de Condimentos & Especiarias\n• Refeições Prontas & Pré-cozinhados\n• Sopas & Molhos\n• Snacks & Aperitivos\n• Noodles & Massas Instantâneas\n• Preparações de Carne & Aves\n• Marinadas & Conservas\n• Hotelaria & Restauração"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia (Gujarat, Madhya Pradesh & Rajastão)",
          "availableForms": ["Flocos de Alho", "Alho Picado (Minced)", "Alho Granulado", "Alho em Pó", "Alho Triturado Grosso (Kibbled)"],
          "packaging": "Sacos de polietileno de 10 kg • Caixas de cartão canelado de 20 kg • Sacos de papel/PEAD de 25 kg com forro • Marca Própria",
          "purity": "100% Alho Puro • Processamento higiénico controlado",
          "grade": "Qualidade Premium de Exportação • Grau A • Especificações padrão",
          "minOrder": "100 Quilogramas"
        }
      },
      "dv-ginger": {
        "name": "Gengibre Desidratado",
        "desc": "Gengibre delicadamente seco com picante quente e aroma encorpado para misturas de especiarias, pastelaria, infusões e pratos preparados.",
        "details": {
          "applications": "• Misturas de Especiarias & Masalas\n• Chás de Gengibre & Bebidas Quentes\n• Sopas, Molhos & Caris\n• Panificação & Confeitaria\n• Pratos Prontos & Refeições Instantâneas\n• Snacks Temperados\n• Fórmulas de Bem-Estar & Ervas Medicinais\n• Processamento Industrial de Alimentos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia – selecionado e processado com elevados padrões de higiene",
          "availableForms": ["Gengibre em Pó", "Flocos de Gengibre", "Gengibre Granulado", "Fatias de Gengibre", "Gengibre Picado"],
          "packaging": "1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Embalagens para Marca Própria",
          "purity": "Cor homogénea e sabor intenso • Baixo teor de humidade",
          "grade": "Qualidade de Exportação Premium • Grau Alimentar • Documentação analítica a pedido",
          "minOrder": "100 Quilogramas"
        }
      },
      "dv-tomato": {
        "name": "Tomate Desidratado",
        "desc": "Tomates amadurecidos ao sol, lavados, cortados e desidratados a baixa temperatura para preservar a cor viva, o sabor umami e as qualidades nutricionais.",
        "details": {
          "applications": "• Sopas, molhos, coberturas de pizza, massas, condimentos, refeições pré-confecionadas, snacks e preparações alimentares industriais.",
          "shelfLifeStorage": "• Validade: Tipicamente 12–18 meses em local fresco e seco em embalagem selada.\n• Conservação: Armazenar em local fresco, seco e ao abrigo da luz solar direta."
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos de Tomate", "Fatias de Tomate", "Tomate Granulado", "Tomate em Pó", "Pedaços de Tomate (Chunks)"],
          "packaging": "Sacos industriais de 10 kg / 20 kg / 25 kg ou caixas com revestimento interior • Embalagens personalizadas",
          "purity": "100% Tomate Puro • Preserva a cor e o sabor natural intenso",
          "grade": "Grau Alimentar / Qualidade de Exportação",
          "minOrder": "100 Quilogramas"
        }
      },
      "dv-carrot": {
        "name": "Cenoura Desidratada",
        "desc": "Cenouras suavemente secas com cor alaranjada viva, doçura natural e elevada riqueza em betacaroteno para sopas, massas instantâneas e nutrição infantil.",
        "details": {
          "applications": "• Sopas, Molhos & Ensopados\n• Refeições Prontas & Alimentos Instantâneos\n• Misturas de Vegetais & Condimentos\n• Massas & Noodles\n• Snacks Salgados\n• Produtos de Pastelaria\n• Alimentação Infantil & Misturas Nutricionais\n• Restauração & Processamento Industrial"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos de Cenoura", "Cenoura Granulada", "Cenoura em Pó", "Fatias de Cenoura", "Cenoura em Cubos (Dices)"],
          "packaging": "Desde 100 g até embalagens industriais de 25 kg • Embalagem personalizada de exportação",
          "purity": "Desidratação suave • Preserva a cor e o sabor naturais",
          "grade": "Qualidade Alimentar Premium • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "dv-beetroot": {
        "name": "Beterraba Desidratada",
        "desc": "Pedaços e flocos de beterraba limpos e secos delicadamente, perfeitos como ingrediente vegetal rico em nutrientes ou corante alimentar vermelho natural.",
        "details": {
          "applications": "• Produção de Alimentos & Bebidas\n• Sopas, Molhos & Purés\n• Panificação & Confeitaria\n• Smoothies & Bebidas Funcionais\n• Misturas Aromáticas & Corantes\n• Coloração Natural de Alimentos\n• Preparações Instantâneas\n• Snacks & Alimentos Funcionais"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia – processada sob rigorosas condições higiénicas",
          "availableForms": ["Flocos de Beterraba", "Beterraba em Pó", "Granulado", "Fatias", "Cubos"],
          "packaging": "Desde 100 g até 25 kg • Embalagem a granel para exportação: revestimento interior de grau alimentar com saco exterior em PP/PEAD",
          "purity": "Processamento higiénico controlado • Preserva a cor e o aroma",
          "grade": "Grau Alimentar • Qualidade de Exportação • Graus Premium a pedido",
          "minOrder": "100 Quilogramas"
        }
      },
      "dv-spinach": {
        "name": "Espinafre Desidratado",
        "desc": "Folhas de espinafre frescas, criteriosamente lavadas e secas a temperatura controlada para manter a tonalidade verde viva, o sabor e os valiosos nutrientes.",
        "details": {
          "applications": "• Flocos de Espinafre\n• Granulado de Espinafre\n• Espinafre em Pó\n• Espinafre Picado\n• Espinafre Moído Grosso",
          "storage": "• Conservar em local fresco e seco, protegido da humidade e da luz solar direta."
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos de Espinafre", "Espinafre Granulado", "Espinafre em Pó", "Espinafre Picado", "Espinafre Moído Grosso"],
          "packaging": "Desde 100 g até 25 kg • Embalagens a granel conforme especificações do cliente",
          "purity": "Coloração verde caraterística e aroma vegetal preservados",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "dv-cabbage": {
        "name": "Couve Desidratada",
        "desc": "Couve branca limpa, fatiada e desidratada para sopas instantâneas, noodles, misturas de legumes e serviços de restauração comercial.",
        "details": {
          "applications": "• Sopas Instantâneas & Sopas de Pacote\n• Massas, Noodles & Refeições Prontas\n• Chutneys & Conservas\n• Misturas de Vegetais & Condimentos\n• Temperos para Snacks\n• Molhos & Preparações de Caril\n• Pastelaria & Recheios Salgados\n• Cozinhas Centrais & Indústria Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos", "Granulado", "Pó", "Tiras/Fatias", "Cubos"],
          "packaging": "5 kg, 10 kg, 20 kg, 25 kg, 50 kg • Embalagens personalizadas",
          "purity": "Higienizada, cortada e desidratada • Sabor natural preservado",
          "grade": "Grau Alimentar • Qualidade de Exportação • Venda por Grosso",
          "minOrder": "100 Quilogramas"
        }
      },

      /* ==================== 7. FRUTAS DESIDRATADAS ==================== */
      "df-banana": {
        "name": "Fatias de Banana",
        "desc": "Fatias de banana desidratadas produzidas a partir de frutos totalmente amadurecidos, crocantes ou macias, ricas em doçura natural para cereais, barras e snacks.",
        "details": {
          "applications": "• Cereais de Pequeno-Almoço\n• Granola & Muesli\n• Misturas de Frutos Secos & Barras Energéticas\n• Produtos de Pastelaria\n• Confeitaria\n• Snacks Saudáveis\n• Smoothies\n• Sobremesas\n• Alimentação Infantil\n• Indústria Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Fatias", "Chips", "Cubos", "Pedaços", "Flocos", "Pó"],
          "packaging": "Desde 100 g até 25 kg • Embalagens industriais à medida",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-mango": {
        "name": "Tiras de Manga",
        "desc": "Mangas amadurecidas ao sol, cortadas em tiras aromáticas e delicadamente desidratadas, com sabor tropical autêntico e textura mastigável perfeita.",
        "details": {
          "applications": "• Snacks\n• Misturas de Frutos Secos\n• Cereais\n• Pastelaria & Panificação\n• Confeitaria\n• Sobremesas\n• Smoothies\n• Preparações de Fruta\n• Processamento Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos", "Pedaços", "Pó", "Tiras/Fatias", "Cubos", "Chunks"],
          "packaging": "Desde 100 g até 25 kg • Embalagens industriais",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-pineapple": {
        "name": "Fatias de Ananás",
        "desc": "Pedaços desidratados de ananás com sabor doce e agradavelmente acidulado, provenientes de frutos tropicais maduros, ideais para pastelaria, muesli e snacks.",
        "details": {
          "applications": "• Panificação & Pastelaria\n• Confeitaria\n• Cereais & Muesli\n• Granola & Misturas Energéticas\n• Sobremesas & Snacks\n• Bebidas & Chás de Frutas\n• Iogurtes & Laticínios\n• Processamento Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos", "Pedaços Grandes (Chunks)", "Pó", "Fatias", "Cubos", "Pedaços"],
          "packaging": "Desde 100 g até 25 kg • Embalagens industriais",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-apple": {
        "name": "Fatias de Maçã",
        "desc": "Rodelas e fatias de maçã desidratadas de pomares selecionados, com aroma frutado inconfundível para infusões de chá, mueslis e petiscos saudáveis.",
        "details": {
          "applications": "• Cereais & Granola\n• Pastelaria & Confeitaria\n• Doces & Chocolates\n• Misturas de Aperitivos\n• Chás & Tisanas\n• Sobremesas\n• Compotas & Purés de Fruta\n• Processamento Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos", "Chunks", "Pó", "Fatias", "Cubos", "Pedaços"],
          "packaging": "Desde 100 g até 25 kg • Embalagens a granel",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-papaya": {
        "name": "Fatias de Papaia",
        "desc": "Pedaços selecionados de papaia cuidadosamente desidratados, ricos em fibras e doçura natural de frutas para barras nutritivas, bolos e aperitivos.",
        "details": {
          "applications": "• Produtos de Pastelaria\n• Confeitaria\n• Misturas de Frutas\n• Cereais & Granola\n• Misturas com Frutos Secos\n• Sobremesas & Snacks\n• Bebidas & Indústria de Alimentos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos", "Chunks", "Pó", "Fatias", "Cubos", "Pedaços"],
          "packaging": "Desde 100 g até 25 kg • Embalagens a granel",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-strawberry": {
        "name": "Fatias de Morango",
        "desc": "Fatias de morango liofilizadas ou desidratadas a ar com cor vermelha cintilante e sabor requintado para chocolates finos, cereais e chás.",
        "details": {
          "applications": "• Cereais & Granola\n• Pastelaria & Panificação\n• Chocolates & Bombons\n• Sobremesas & Gelados\n• Iogurtes & Batidos\n• Misturas de Snacks\n• Aplicações em Bebidas"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos", "Metades", "Pó", "Fatias", "Cubos", "Pedaços", "Triturado"],
          "packaging": "Desde 100 g até 25 kg • Embalagens a granel",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-guava": {
        "name": "Fatias de Goiaba",
        "desc": "Pedaços de goiaba tropical desidratada com notas aromáticas agradáveis e densidade nutricional natural para mueslis, barras energéticas e sobremesas.",
        "details": {
          "applications": "• Snacks & Aperitivos\n• Misturas de Frutas Secas\n• Cereais & Granola\n• Pastelaria & Confeitaria\n• Bebidas & Sobremesas\n• Smoothies\n• Transformação Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos", "Chunks", "Pó", "Fatias", "Cubos", "Pedaços"],
          "packaging": "Desde 100 g até 25 kg • Embalagens industriais",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-Orange": {
        "name": "Fatias de Laranja",
        "desc": "Fatias e rodelas de laranja desidratadas com aroma cítrico intenso para bebidas frias ou quentes, decoração culinária, pastelaria e tisanas.",
        "details": {
          "applications": "• Misturas de Chás & Infusões\n• Bebidas & Cocktails\n• Produtos de Pastelaria\n• Confeitaria\n• Sobremesas & Cereais\n• Misturas de Frutos Secos\n• Decoração & Guarnição\n• Molhos & Condimentos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Flocos", "Rodelas (Wheels)", "Pó", "Fatias", "Casca/Raspa (Zest)", "Pedaços"],
          "packaging": "Desde 100 g até 25 kg • Embalagens a granel",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-Lemon": {
        "name": "Fatias de Limão",
        "desc": "Rodelas e cascas de limão desidratadas com acidez cítrica refrescante e aroma vivo para chás, coquetéis, marinadas e confeitaria requintada.",
        "details": {
          "applications": "• Chás & Tisanas de Ervas\n• Bebidas & Cocktails\n• Bolos & Sobremesas\n• Confeitaria\n• Molhos & Condimentos\n• Marinadas\n• Decoração & Guarnições\n• Produção de Alimentos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Fatias", "Rodelas", "Pedaços", "Raspas", "Casca", "Flocos", "Pó"],
          "packaging": "Desde 100 g até 25 kg • Embalagens a granel",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-Watermelon": {
        "name": "Fatias de Melancia",
        "desc": "Pedaços de melancia desidratados delicadamente com sabor doce e frutado para misturas de snacks estivais, granolas e doces finos.",
        "details": {
          "applications": "• Snacks de Fruta\n• Misturas de Frutos Secos\n• Cereais & Muesli\n• Granola\n• Confeitaria & Bolos\n• Sobremesas\n• Bebidas\n• Misturas de Frutas"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Fatias", "Cubos", "Pedaços", "Flocos", "Pó"],
          "packaging": "Desde 100 g até 25 kg • Embalagens a granel",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-Jackfruit": {
        "name": "Fatias de Jaca",
        "desc": "Pedaços de jaca tropical desidratados com sabor exótico característico e textura mastigável agradável para aperitivos originais e misturas gourmet.",
        "details": {
          "applications": "• Snacks Saudáveis\n• Misturas de Frutos Secos\n• Cereais & Granola\n• Pastelaria & Confeitaria\n• Sobremesas\n• Misturas de Fruta\n• Bebidas\n• Processamento Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Fatias", "Chunks", "Pedaços", "Cubos", "Flocos", "Pó"],
          "packaging": "Desde 100 g até 25 kg • Embalagens a granel",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-Amla": {
        "name": "Pedaços de Amla",
        "desc": "Pedaços desidratados de groselha indiana (Amla), naturalmente ricos em vitamina C e taninos antioxidantes, com ampla aplicação ayurvédica e alimentar.",
        "details": {
          "applications": "• Produtos Herbais\n• Alimentos Funcionais\n• Especialidades de Snacks\n• Confeitaria Tradicional\n• Bebidas & Tisanas\n• Formulações Dietéticas\n• Misturas de Fruta Seca"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Fatias", "Pedaços", "Cubos", "Flocos", "Triturado", "Pó"],
          "packaging": "Desde 100 g até 25 kg • Embalagens a granel",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-Coconut": {
        "name": "Coco Desidratado",
        "desc": "Coco ralado, flocos e chips crocantes elaborados a partir de cocos frescos e maduros, com aroma amendoado rico para pastelaria, chocolates e caris.",
        "details": {
          "applications": "• Panificação & Confeitaria\n• Chocolates & Bombons\n• Cereais & Muesli\n• Sobremesas & Gelados\n• Caris & Molhos Asiáticos\n• Snacks & Misturas Crocantes\n• Indústria Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Coco Ralado", "Flocos", "Chips", "Tiras", "Fatias", "Cubos", "Pó"],
          "packaging": "Desde 100 g até 25 kg • Embalagens industriais",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-Kiwi": {
        "name": "Fatias de Kiwi",
        "desc": "Fatias de kiwi secas refrescantes e levemente ácidas, com cor verde esmeralda para mueslis, sobremesas requintadas, chocolates e misturas de frutas.",
        "details": {
          "applications": "• Cereais & Granola\n• Misturas de Frutos Secos\n• Produtos de Pastelaria\n• Confeitaria & Chocolates\n• Sobremesas & Gelados\n• Iogurtes & Smoothies\n• Snacks"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Fatias", "Cubos", "Pedaços", "Chunks", "Flocos", "Pó"],
          "packaging": "Desde 100 g até 25 kg • Embalagens a granel",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },
      "df-Pomegranate": {
        "name": "Bagos de Romã (Arilos)",
        "desc": "Bagos de romã delicadamente secos com cor rubi brilhante e sabor agridoce sofisticado para chocolates, saladas, muesli e infusões.",
        "details": {
          "applications": "• Cereais & Granola\n• Misturas de Frutos Secos & Barras\n• Pastelaria Fina & Sobremesas\n• Gelados & Doces\n• Bebidas & Infusões\n• Aperitivos Gourmet\n• Produção Alimentar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Arilos (Bagos)", "Sementes", "Pedaços", "Flocos", "Triturado", "Pó"],
          "packaging": "Desde 100 g até 25 kg • Embalagens a granel",
          "purity": "Sem adição de açúcar, sem sulfitos, sem corantes artificiais",
          "grade": "Grau Alimentar • Qualidade de Exportação • Grau Industrial",
          "minOrder": "100 Quilogramas"
        }
      },

      /* ==================== 8. PRODUTOS PANCHGAVYA E GOMAY ==================== */
      "pg-ganesh": {
        "name": "Ídolo Ganesh em Gomay",
        "desc": "Estátua tradicional de Ganesh moldada à mão a partir de esterco de vaca puro (Gomay) e ligantes botânicos naturais. 100% biodegradável e sagrada.",
        "details": {
          "applications": "• Ganesh Chaturthi\n• Puja Doméstica & Devoção\n• Decoração de Escritório & Espaço de Trabalho\n• Ocasiões Festivas\n• Presentes Espirituais\n• Celebrações Ecológicas",
          "benefits": "• Apoia celebrações ambientalmente responsáveis\n• Elaborado com matérias-primas naturais\n• Artesanato tradicional genuíno\n• Totalmente biodegradável na água e na terra\n• Alternativa ecológica às figuras em gesso de Paris"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["2 polegadas", "3 polegadas", "7 polegadas", "Dimensões e designs personalizados"],
          "packaging": "Embalagem protetora • Caixas para presentes • Caixas industriais • Embalagem de exportação",
          "purity": "Natural • Ecológico • Feito à mão",
          "grade": "Artesanato Tradicional",
          "minOrder": "100 Unidades"
        }
      },
      "pg-shreeyantra": {
        "name": "Shree Yantra em Gomay",
        "desc": "Relevo sagrado de Shree Yantra, artisticamente esculpido com Gomay e materiais botânicos segundo as mais antigas tradições védicas dos templos indianos.",
        "details": {
          "applications": "• Salas de Puja & Altares\n• Decoração Residencial\n• Escritórios & Empresas\n• Templos\n• Espaços de Meditação\n• Presentes Espirituais",
          "benefits": "• Simbolismo espiritual tradicional e auspicioso\n• Matérias-primas botânicas puras\n• Ideal para foco, meditação e paz mental\n• Presente cultural refinado\n• Decoração amiga do ambiente"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Tamanho Padrão", "Formato de Parede", "Suporte de Mesa", "Designs Personalizados"],
          "packaging": "Embalagem protetora individual • Caixa de presente • Embalagem de exportação",
          "purity": "Natural • Ecológico • Feito à mão",
          "grade": "Artesanato Tradicional",
          "minOrder": "100 Unidades"
        }
      },
      "pg-shubhlabh": {
        "name": "Conjunto Shubh Labh em Gomay",
        "desc": "Conjunto auspicioso Shubh Labh para entrada residencial ou comercial e ocasiões festivas, trabalhado artesanalmente em Gomay natural.",
        "details": {
          "applications": "• Decoração da Porta de Entrada\n• Salas de Puja & Devoção\n• Lojas & Estabelecimentos Comerciais\n• Escritórios\n• Celebração do Diwali\n• Presentes Auspiciosos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Conjunto Shubh Labh", "Suspensão de Parede", "Fixação de Porta", "Peça de Mesa"],
          "packaging": "Embalagem individual • Conjuntos de presente • Embalagens a granel",
          "purity": "Natural • Ecológico • Feito à mão",
          "grade": "Artesanato Tradicional",
          "minOrder": "100 Conjuntos"
        }
      },
      "pg-mobilestand": {
        "name": "Suporte para Telemóvel em Gomay",
        "desc": "Suporte ecológico para smartphone de secretária, fabricado a partir de Gomay prensado e resinas naturais. Une a sabedoria dos materiais ancestrais à vida moderna.",
        "details": {
          "applications": "• Apoio para Telemóvel / Smartphone\n• Secretária & Escritório em Casa\n• Mesa de Trabalho\n• Mesa de Cabeceira\n• Presente Sustentável"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Suporte Padrão", "Design Horizontal", "Design Vertical", "Formatos Personalizados"],
          "packaging": "Embalagem protetora • Caixa para presentes • Transporte a granel",
          "purity": "Natural • Ecológico • Feito à mão",
          "grade": "Artesanato Tradicional",
          "minOrder": "100 Unidades"
        }
      },
      "pg-antiradiation": {
        "name": "Placa Antirradiação em Gomay",
        "desc": "Pequena placa compacta de Gomay para afixação em telemóveis e aparelhos eletrónicos, fabricada segundo os princípios ancestrais ayurvédicos.",
        "details": {
          "applications": "• Telemóveis / Smartphones\n• Computadores Portáteis\n• Routers & Monitores\n• Postos de Trabalho no Escritório\n• Acessório de Bem-Estar"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Redonda", "Quadrada", "Formatos Ornamentais", "Designs Personalizados"],
          "packaging": "Bolsa individual • Caixas de presente • Embalagens a granel",
          "purity": "Natural • Ecológico • Feito à mão",
          "grade": "Artesanato Tradicional",
          "minOrder": "500 Unidades"
        }
      },
      "pg-dhoop": {
        "name": "Incenso Dhoop de Panchgavya",
        "desc": "Incenso dhoop tradicional elaborado com misturas de ervas de Panchgavya, resinas aromáticas e madeiras sagradas para purificação e aromaterapia espiritual.",
        "details": {
          "applications": "• Puja\n• Meditação\n• Espaços de Oração\n• Templos\n• Purificação de Ambientes & Fragrância\n• Cerimónias Espirituais\n• Rituais Tradicionais"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Varetas de Dhoop", "Cones de Dhoop", "Copos de Dhoop (Cups)", "Comprimidos/Tabletes", "Formatos Personalizados"],
          "packaging": "10 unid. • 20 unid. • 50 unid. • 100 unid. • 250 g • 500 g • Embalagem para exportação",
          "purity": "Natural • Amigo do Ambiente • Sem Carvão",
          "grade": "Grau Ritual & Sagrado",
          "minOrder": "200 Embalagens"
        }
      },
      "pg-diya": {
        "name": "Diya de Panchgavya (Lâmpada de Óleo)",
        "desc": "Lâmpadas de óleo artesanais confecionadas com Gomay e aglutinantes vegetais. Ao arderem, transformam-se naturalmente em cinzas benéficas para as plantas.",
        "details": {
          "applications": "• Diwali & Festival das Luzes\n• Puja & Devoção\n• Cerimónias Religiosas\n• Templos\n• Iluminação Ambiente Aconchegante\n• Presentes Festivos"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Diya Individual", "Conjuntos de Diyas", "Diyas Decorativas", "Conjuntos de Oferta Festiva"],
          "packaging": "Embalagem individual • Conjuntos de 2/4/6/12 • Caixas de presente • Embalagem a granel",
          "purity": "Natural • Ecológica • 100% Compostável",
          "grade": "Artesanato Tradicional",
          "minOrder": "500 Unidades"
        }
      },
      "pg-havansamagri": {
        "name": "Havan Samagri de Panchgavya",
        "desc": "Mistura autêntica de oferendas rituais com ervas medicinais sagradas, componentes de Panchgavya, Ghee puro e raízes aromáticas para cerimónias de fogo védicas.",
        "details": {
          "applications": "• Havan\n• Yagna\n• Puja\n• Cerimónias Religiosas\n• Rituais de Templo\n• Tradições Védicas",
          "benefits": "• Receita védica autêntica e sagrada\n• Ervas medicinais botânicas puras rigorosamente selecionadas\n• Concebida especialmente para cerimónias de fogo sagrado"
        },
        "pricing": "Contactar Departamento Comercial",
        "spec": {
          "origin": "Índia",
          "availableForms": ["Pó", "Granulado", "Mistura Herbal", "Mistura Tradicional", "Receitas Personalizadas"],
          "packaging": "500 g • 1 kg • 5 kg • Embalagens a granel de 25 kg",
          "purity": "Natural • Mistura Ritual Pura",
          "grade": "Grau Ritual • Qualidade de Exportação",
          "minOrder": "200 Quilogramas"
        }
      }
    }
  }
};
