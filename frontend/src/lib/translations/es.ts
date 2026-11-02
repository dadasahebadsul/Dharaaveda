import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// Diccionario de traducción de temas (Topic Translations Mapping in Spanish)
const TOPIC_TRANSLATIONS_ES: Record<string, string> = {
  "All": "Todos",
  "Addiction": "Adicción",
  "ADHD": "TDAH",
  "Aggression": "Agresión",
  "Agitation": "Agitación",
  "Alertness": "Alerta y concentración",
  "Allergies": "Alergias",
  "Anger": "Ira",
  "Ankle Ache": "Dolor de tobillo",
  "Anxiety": "Ansiedad",
  "Anxity": "Ansiedad",
  "Arguing": "Discusiones continuas",
  "Attention": "Atención",
  "Autism": "Autismo",
  "Back pain": "Dolor de espalda",
  "Balance": "Equilibrio",
  "Behavioral patterns": "Patrones de conducta",
  "Bitterness": "Amargura",
  "Bloating": "Hinchazón abdominal",
  "Blood pressure": "Presión arterial",
  "Blood sugar": "Glucosa en sangre",
  "Body aches": "Dolores corporales",
  "Body itching": "Picazón corporal",
  "Breathing difficulty": "Dificultad respiratoria",
  "Calm": "Calma",
  "Calmness": "Tranquilidad",
  "Cold": "Resfriado",
  "Concentration": "Concentración",
  "Confidence": "Confianza",
  "Confusion": "Confusión",
  "Consultation": "Consulta",
  "Control": "Control",
  "Course": "Curso",
  "Covid": "Covid",
  "CP": "Parálisis cerebral (CP)",
  "Crying": "Llanto frecuente",
  "Dementia": "Demencia",
  "Depression": "Depresión",
  "Detachment": "Desapego",
  "Diabetes": "Diabetes",
  "Disinterested": "Falta de interés",
  "Disrespect": "Falta de respeto",
  "Emergency": "Emergencia",
  "Emoions": "Emociones",
  "Emotion": "Emoción",
  "Emotional connection": "Conexión emocional",
  "Emotional Imbalance": "Desequilibrio emocional",
  "Emotions": "Emociones",
  "Enthusiastic": "Entusiasmo",
  "Epilepsy": "Epilepsia",
  "Exhaustion": "Agotamiento",
  "Extra marital affair": "Crisis de pareja",
  "Extreme stress": "Estrés extremo",
  "Facial patches": "Manchas faciales",
  "Fear": "Miedo",
  "Fears": "Temores",
  "Fever": "Fiebre",
  "Food poisoning": "Intoxicación alimentaria",
  "Grateful": "Gratitud",
  "Guilt": "Culpa",
  "Hair loss": "Pérdida de cabello",
  "Hairfall": "Caída del cabello",
  "Happiness": "Felicidad",
  "Headache": "Dolor de cabeza",
  "Hyper": "Hiperactividad",
  "Illusion": "Ilusión",
  "Impatient": "Impaciencia",
  "Improve cource": "Mejora del curso",
  "Insomnia": "Insomnio",
  "Interactive": "Interactivo",
  "Kidney stone": "Cálculo renal",
  "Knee arthritis": "Artritis de rodilla",
  "Knee operation": "Operación de rodilla",
  "Lack of motivation": "Falta de motivación",
  "Loss of cartilage": "Desgaste de cartílago",
  "Low BP": "Hipotensión arterial",
  "Low confidence": "Baja autoestima",
  "Maigrain": "Migraña",
  "Medicine": "Medicina",
  "Menopause": "Menopausia",
  "Mental issues": "Problemas emocionales/mentales",
  "Migraine": "Migraña",
  "Mouth burning sensation": "Sensación de ardor bucal",
  "Mouth swollen": "Boca inflamada",
  "Negativity": "Negatividad",
  "Not Stepping": "Bloqueo para avanzar",
  "OCD": "TOC (Trastorno Obsesivo Compulsivo)",
  "Overtired": "Cansancio extremo",
  "Pain": "Dolor",
  "Panic attacks": "Ataques de pánico",
  "Past trauma": "Trauma del pasado",
  "Patience": "Paciencia",
  "Physical issues": "Problemas físicos",
  "Positive": "Positividad",
  "Quick response": "Respuesta rápida",
  "Regret": "Arrepentimiento",
  "Relationship issues": "Conflictos relacionales",
  "Relationship probelms": "Problemas de pareja",
  "Remedies": "Remedios",
  "Remedy": "Remedio",
  "Remedy result": "Resultado del remedio",
  "Rescue": "Rescate",
  "Rescue remedy": "Remedio de Rescate (Rescue Remedy)",
  "Rude": "Irritabilidad / Aspereza",
  "Running nose": "Goteo nasal",
  "Sadness": "Tristeza",
  "Screen addiction": "Adicción a las pantallas",
  "Self doubt": "Inseguridad / Duda de uno mismo",
  "Severe grief": "Duelo severo",
  "Shame": "Vergüenza",
  "Shock": "Shock traumático",
  "Shouting": "Gritos / Pérdida de control",
  "Sleep": "Sueño",
  "Sleep disorder": "Trastorno del sueño",
  "Sleep issue": "Problema para dormir",
  "Sleep issues": "Problemas de sueño",
  "Sneezing": "Estornudos",
  "Stomach pain": "Dolor de estómago",
  "Stress": "Estrés",
  "Studies": "Rendimiento académico",
  "Stuttering": "Tartamudez",
  "Sulking": "Resentimiento",
  "Surgery": "Cirugía",
  "Swelling, tiredness": "Hinchazón y fatiga",
  "Teeth removal": "Extracción dental",
  "Throat congestion": "Congestión de garganta",
  "Throat pain": "Dolor de garganta",
  "Thyroid": "Tiroides",
  "Trauma": "Trauma",
  "Travel anxiety": "Ansiedad al viajar",
  "Trembling": "Temblores",
  "Urinary incontinence": "Incontinencia urinaria",
  "Vomiting": "Vómitos",
  "Weakness": "Debilidad",
  "Weight loss": "Pérdida de peso",
  "Worry": "Preocupación constante"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "Inicio",
    "export": "Exportación",
    "therapy": "Terapia",
    "contact": "Contacto",
    "myBookings": "Mis Reservas",
    "admin": "Admin",
    "console": "Consola",
    "language": "Idioma",
    "selectLanguage": "Seleccionar Idioma",
    "subTitle": "Agricultura y Clínica del Aura",
    "searchPlaceholder": "Buscar idioma...",
    "toggleMenu": "Alternar menú de navegación",
    "adminTitle": "Panel de Control del Administrador"
  },
  "footer": {
    "desc": "Un ecosistema de élite y alta vibración que fusiona la cadena de suministro agrícola empresarial y la distribución global de especias con clínicas de bienestar holístico de biofrecuencia floral y sonido cuántico.",
    "agriTitle": "División Agrícola",
    "wellnessTitle": "División de Bienestar",
    "corpTitle": "Mesa Corporativa",
    "agriLink1": "Especias de Élite y Joyas Culinarias",
    "agriLink2": "Resina de Shilajit Purificada del Himalaya",
    "agriLink3": "Extractos Puros de Aromaterapia Orgánica",
    "agriLink4": "Certificación Fitosanitaria Personalizada",
    "agriStatus": "● 100% Auditado en Trazabilidad",
    "wellnessLink1": "Flores de Bach",
    "wellnessLink2": "Terapia Rekkhanoho",
    "wellnessLink3": "Sintonizaciones Polifónicas de Cuarzo a 432Hz",
    "wellnessLink4": "Programar Sesión de Residencia Privada",
    "corpOffice": "Oficina de Comercio Global:",
    "corpSanctuary": "Santuario de Bienestar:",
    "rights": "Todos los derechos reservados. Entidad Comercial Registrada.",
    "myBookings": "Mis Reservas",
    "badgeApeda": "CERTIFICADO APEDA",
    "badgeFssai": "EXPORTACIÓN ESTÁNDAR FSSAI",
    "badgeUsda": "Conforme a USDA ORGANIC"
  },
  "home": {
    "heroTitle": "La Convergencia del Comercio Global y la Sanación Holística",
    "heroSubtitle": "Dharaaveda armoniza cadenas de suministro agrícola premium con terapias energéticas restaurativas.",
    "ctaExports": "Explorar Exportaciones",
    "ctaTherapies": "Explorar Terapias",
    "aboutTitle": "Uniendo la Riqueza de la Tierra con la Recuperación Individual",
    "aboutSubtitle": "NUESTRA FILOSOFÍA DE DOBLE DIVISIÓN",
    "aboutDesc1": "Dharaaveda Global Exim se dedica a suministrar productos agrícolas indios de primera calidad a los mercados internacionales mientras promueve el bienestar holístico arraigado en la naturaleza. Nos especializamos en especias de origen ético, vegetales deshidratados, polvos de frutas y verduras, hierbas, mijos, arroz, ingredientes alimentarios y productos de valor agregado que cumplen con los estándares internacionales de calidad.",
    "aboutDesc2": "Junto con nuestro negocio de exportación global, nuestra División de Bienestar Holístico ofrece terapias curativas naturales diseñadas para apoyar el bienestar físico, emocional y mental. A través de la Terapia Floral de Bach, sanación con sonido, meditación, curación energética, mindfulness y otras prácticas holísticas, ayudamos a las personas a restablecer el equilibrio y adoptar una vida más saludable. Juntos, nuestro compromiso con la calidad, la sostenibilidad y el bienestar genera valor para comunidades de todo el mundo.",
    "showcaseTitle": "Explora Nuestras Divisiones",
    "showcaseSubtitle": "Selecciona un área para ingresar a nuestros espacios dedicados",

    "exportCardTitle": "División de Exportación",
    "exportCardSubtitle": "Comercio Global Empresarial",
    "exportCardBadge": "CADENA DE SUMINISTRO GLOBAL",
    "exportCardDesc": "Dharaaveda Global Exim es un socio confiable de abastecimiento global para productos agrícolas, alimentarios, de bienestar y Panchgavya indios de primera calidad. Colaboramos con agricultores certificados, fabricantes y grupos de productores para suministrar especias enteras, mezclas de especias, verduras deshidratadas, hortalizas exóticas frescas, hierbas, polvos de frutas y verduras, mijos, arroz, ingredientes alimentarios, snacks comestibles, alimentos con valor agregado y auténticos productos Panchgavya a los mercados internacionales. Cada envío se obtiene de manera responsable, con calidad garantizada mediante pruebas de laboratorio acreditadas por NABL cuando corresponde, y cumple con los requisitos internacionales de inocuidad alimentaria y exportación, brindando confiabilidad, trazabilidad y excelencia en toda la cadena de suministro global.",

    "exportCardHighlight1": "Exportador Registrado ante APEDA",
    "exportCardHighlight2": "Exportador con Licencia FSSAI",
    "exportCardHighlight3": "Conforme con IEC y GST",
    "exportCardHighlight4": "Productos Probados en Laboratorios NABL",
    "exportCardHighlight5": "Soporte de Documentación de Exportación",
    "exportCardHighlight6": "Marca Privada y Embalaje OEM Personalizado",
    "exportCardHighlight7": "Logística Marítima, Aérea y Multimodal",
    "exportCardHighlight8": "Garantía de Calidad Global",
    "exportCardHighlight9": "Abastecimiento Sostenible y Ético",
    "exportCardHighlight10": "Soluciones de Empaque a Granel y al Por Menor",

    "exportHighlight1": "Certificado por APEDA y SGS",
    "exportHighlight2": "Abastecimiento directo desde granjas",
    "exportHighlight3": "Rutas marítimas y aéreas globales",
    "exportHighlight4": "Empaque personalizado a granel",

    "exportCardBtn": "Ver Servicios de Exportación",
    "therapyCardTitle": "División de Terapia",

    "therapyCardSubtitle": "Bienestar Holístico y Restaurador",

    "therapyCardBadge": "SINTONIZACIÓN DEL BIOCAMPO",

    "therapyCardDesc":
      "Reconéctate con el equilibrio interior, la tranquilidad emocional y una profunda sensación de bienestar a través de un enfoque refinado y personalizado de bienestar holístico.",

    "therapyCardDesc2":
      "Nuestras sesiones de bienestar integran cuidadosamente la sabiduría tradicional y las prácticas de bienestar contemporáneas, creando un espacio tranquilo y privado para la relajación, el autoconocimiento, la claridad emocional, la reflexión consciente y la restauración personal.",

    "therapySectionTitle": "Nuestras Terapias",

    "therapyHighlight1": "Terapia Floral de Bach",

    "therapyHighlight1Desc":
      "Consultas personalizadas de esencias florales diseñadas para favorecer el equilibrio emocional, el autoconocimiento y el bienestar interior de acuerdo con las necesidades individuales.",

    "therapyHighlight2": "Sesiones de Bienestar Emocional",

    "therapyHighlight2Desc":
      "Sesiones personalizadas y de apoyo que generan un espacio para la reflexión emocional, una mayor autoconciencia, relajación y armonía interior.",

    "therapyHighlight3": "Terapia de Bienestar Rekkhanho",

    "therapyHighlight3Desc":
      "Una práctica tradicional de bienestar centrada en la relajación, la conciencia corporal plena y el cultivo de una mayor sensación de equilibrio y bienestar.",

    "therapyCardBtn": "Explorar Servicios de Bienestar",
    "whyTitle": "Por Qué Elegir Dharaaveda",
    "whySubtitle": "Estándares intransigentes en logística y bienestar",
    "whyTrustTitle": "Confianza Absoluta",
    "whyTrustDesc": "Total transparencia, estricto cumplimiento fitosanitario y protocolos certificados de confidencialidad.",
    "whyQualityTitle": "Calidad Védica",
    "whyQualityDesc": "Trazabilidad directa desde el campo hasta el puerto y remedios de biofrecuencia formulados a medida.",
    "whyExpertiseTitle": "Experiencia Comprobada",
    "whyExpertiseDesc": "Generaciones de legado agrícola combinadas con terapeutas energéticos certificados.",
    "whyReachTitle": "Alcance Global",
    "whyReachDesc": "Rutas de transporte marítimo y aéreo fiables que entregan a los principales importadores en más de 34 países.",
    "whyHolisticTitle": "Bienestar Holístico",
    "whyHolisticDesc": "Sanación celular profunda dentro de santuarios naturales en las montañas.",
    "highlightsTitle": "Aspectos Destacados",
    "highlightsSubtitle": "Áreas clave de enfoque en nuestras operaciones",
    "exportHighlightTitle": "Enfoque de la División de Exportación",
    "therapyHighlightTitle": "Enfoque de la División de Terapia",
    "highlightsExport1": "Productos Agrícolas",
    "highlightsExport1Desc": "Plátanos Cavendish cosechados a mano, mangos Alphonso y extractos orgánicos de caña de azúcar.",
    "highlightsExport2": "Especias de Élite",
    "highlightsExport2Desc": "Cúrcuma de Salem, cardamomo selecto, chiles de Guntur y pimienta negra de Malabar.",
    "highlightsExport3": "Productos Deshidratados",
    "highlightsExport3Desc": "Hojuelas de cebolla a baja temperatura, tomate atomizado y polvos de remolacha.",
    "highlightsExport4": "Logística Global",
    "highlightsExport4Desc": "Sellado al vacío con barrera especial, certificaciones SGS y despachos aduaneros portuarios.",
    "highlightsTherapy1": "Terapia Floral de Bach",
    "highlightsTherapy1Desc": "Remedios líquidos personalizados seleccionados para disolver el estrés cognitivo y liberar tensiones neuronales.",
    "highlightsTherapy2": "Rekkhanoho",
    "highlightsTherapy2Desc": "Equilibrio no invasivo de los chakras y restauración cromática del campo energético.",
    "highlightsTherapy3": "Bienestar Emocional",
    "highlightsTherapy3Desc": "Protocolos de recuperación del sistema nervioso diseñados para aliviar la fatiga de la vida moderna.",
    "highlightsTherapy4": "Sanación Energética",
    "highlightsTherapy4Desc": "Sintonizaciones polifónicas con cuencos de cuarzo a 432Hz en cámaras libres de interferencias electromagnéticas.",
    "statsTitle": "Nuestra Huella Operativa",
    "statsSubtitle": "Midiendo nuestro impacto global y éxito clínico",
    "statCountries": "Países Atendidos",
    "statProducts": "Categorías de Productos",
    "statSessions": "Sesiones Terapéuticas",
    "statSatisfaction": "Satisfacción del Cliente",
    "testimonialsTitle": "Voces de Resonancia",
    "testimonialsSubtitle": "Comentarios de nuestros socios comerciales y visitantes del santuario",
    "ctaTitle": "Comienza Tu Viaje",
    "ctaSubtitle": "Conéctate con nuestras áreas especializadas",
    "ctaExportBoxTitle": "¿Buscas Soluciones de Exportación?",
    "ctaExportBoxDesc": "Comunícate con nuestra mesa de arbitraje de commodities para contratos de contenedores a granel, empaque personalizado o logística aduanera.",
    "ctaExportBoxBtn": "Hablar con la Mesa de Exportación",
    "ctaTherapyBoxTitle": "¿Buscas Sanación Holística?",
    "ctaTherapyBoxDesc": "Programa una consulta privada o reserva una estancia en una villa de nuestro santuario de montaña en Wayanad para sintonizar tu biocampo.",
    "ctaTherapyBoxBtn": "Reservar Ingreso al Santuario"
  },
  "export": {
    "division": "División de Comercio Internacional",
    "heroTitle": "EXCELENCIA EN LA CADENA DE SUMINISTRO GLOBAL",
    "heroDesc": "Dharaaveda Global Exim se especializa en la exportación de productos agrícolas de primera calidad, ingredientes alimentarios y productos de bienestar natural a clientes de todo el mundo. Nuestra red integrada de abastecimiento, control de calidad y logística garantiza entregas puntuales, trazabilidad total y cumplimiento riguroso de las normativas de comercio internacional e inocuidad alimentaria.",
    "apedaAuth": "Abastecimiento Ético",
    "sgsPurity": "Logística Mundial",
    "cargoTransit": "TRÁNSITO GLOBAL DE CARGA",
    "cargoDesc": "Rutas de Carga Marítima y Aérea",
    "secure": "SEGURO",
    "catalogue": "CATÁLOGO DINÁMICO",
    "selectGoods": "Seleccionar Productos Agrícolas",
    "searchPlaceholder": "Buscar categorías o productos...",
    "noMatch": "Ninguna categoría o producto coincide con tu parámetro.",
    "adjustSearch": "Intenta ajustar los términos de búsqueda.",
    "freightNetworks": "Redes Globales de Carga",
    "operationsTitle": "Operaciones Comerciales Basadas en la Integridad",
    "sgsTitle": "Verificación Completa por SGS",
    "sgsDesc": "Cada lote rastreado se somete a cromatografía de gases y ensayos analíticos de pureza. El estricto cumplimiento fitosanitario garantiza un despacho aduanero portuario sin contratiempos.",
    "isoTitle": "Estándar Recíproco ISO",
    "isoDesc": "Operamos bajo rigurosas directrices internacionales de higiene. El envasado hermético al vacío bloquea los rayos UV, preservando la frescura intacta durante todo el trayecto.",
    "originTitle": "Origen Directo desde Wayanad",
    "originDesc": "Nuestras plantaciones de especias eliminan intermediarios innecesarios, asegurando la máxima retribución salarial justa directamente a los pequeños agricultores védicos locales.",
    "fastTrack": "COTIZACIÓN RÁPIDA",
    "speakArbitrage": "Habla con nuestra mesa de Commodities",
    "arbitrageDesc": "¿Requieres niveles específicos de humedad, grandes volúmenes en toneladas o contratos marítimos por contenedor completo (FCL)? Contáctanos directamente para atención comercial prioritaria.",
    "cargoTimelines": "Tiempos Estimados de Carga",
    "sgsClearance": "Aprobación de análisis SGS:",
    "sgsDays": "4-5 Días Hábiles",
    "packagingPrep": "Preparación de empaque personalizado:",
    "packagingDays": "5-7 Días Hábiles",
    "portOfLoad": "Puerto de carga FOB:",
    "portName": "Nhava Sheva, Mumbai",
    "secureTransit": "TRÁNSITO SEGURO",
    "readyStatus": "100% LISTO",
    "qualityHighlights": "Aspectos Destacados de Calidad de Exportación",
    "keyBenefits": "Beneficios Clave",
    "shippingPacking": "Empaque y Envío Global",
    "packageLabel": "Empaque:",
    "capabilityLabel": "Capacidad:",
    "showcaseCategories": {
      "spices": {
        "badge": "División de Especias y Condimentos",
        "title": "Especias de Élite y Condimentos Auténticos",
        "description": "Aromáticos de grado védico, chiles picantes y polvos culinarios complejos molidos bajo absolutos estándares de inocuidad microbiológica. El abastecimiento directo desde las granjas garantiza un alto contenido de aceites esenciales y perfiles de sabor intensos.",
        "highlights": [
          "Selección de cúrcuma Curcumin Gold (>5%)",
          "Pimienta negra de Tellicherry con piperina verificada",
          "Chiles de Guntur negativos para Sudán Red",
          "Molienda criogénica higiénica a baja temperatura"
        ],
        "benefits": [
          "Alta retención de aceites esenciales volátiles",
          "Estabilidad excepcional en aroma y sabor",
          "Procesamiento 100% orgánico, libre de aditivos",
          "Cumplimiento global seguro ante aflatoxinas"
        ],
        "packaging": "Sacos Kraft multicapa de 25 kg con revestimiento interior de polietileno, opciones selladas al vacío.",
        "capability": "Envíos consolidados en contenedores LCL o hasta 20 toneladas métricas por contenedor completo (FCL).",
        "shippingInfo": "FOB Nhava Sheva (Mumbai) o Puerto de Mundra. Enrutamiento prioritario por carga aérea.",
        "features": [
          {
            "title": "Curcumin Gold",
            "desc": "Cúrcuma dorada en polvo con niveles activos de curcumina superiores al 5% para aplicaciones alimentarias y clínicas."
          },
          {
            "title": "Pimienta de Malabar",
            "desc": "Granos de pimienta negra extragrandes apreciados por su intenso picor de piperina y complejas notas amaderadas."
          },
          {
            "title": "Chile Criomólido",
            "desc": "Chile en polvo Guntur Sannam molido bajo control criogénico para evitar la pérdida de aceites provocada por el calor."
          },
          {
            "title": "Cilantro Cítrico",
            "desc": "Semillas premium de Malwa molidas a malla fina, conservando fracciones volátiles cítricas y cálidas."
          }
        ]
      },
      "veg_powders": {
        "badge": "Mesa de Vegetales en Polvo",
        "title": "Polvos Puros de Vegetales Deshidratados",
        "description": "La Bondad de la Naturaleza, Preservada con Maestría\n\nDharaaveda Global Exim ofrece una gama premium de polvos de vegetales deshidratados fabricados a partir de vegetales frescos de granja cuidadosamente seleccionados mediante tecnología avanzada de deshidratación. Nuestros productos conservan su color, aroma, sabor y valor nutricional natural, haciéndolos ideales para una amplia gama de aplicaciones industriales y de procesamiento de alimentos.\n\nProcesados bajo estrictas condiciones higiénicas y cumpliendo con estándares internacionales de calidad, nuestros polvos vegetales cuentan con la confianza de fabricantes de alimentos, compañías nutracéuticas, productores de condimentos y exportadores en todo el mundo. Nos comprometemos a entregar calidad constante, suministro confiable y soluciones de empaque personalizadas para satisfacer las diversas necesidades de nuestros clientes globales.",
        "highlights": [
          "100% Natural y Calidad Premium",
          "Procesado Higiénicamente",
          "Sin Colorantes ni Conservantes Artificiales",
          "Calidad Homogénea para Mercados de Exportación",
          "Opciones de Empaque a Granel y al Por Menor",
          "Especificaciones Personalizadas Disponibles a Petición"
        ],
        "benefits": [
          "Rápida reconstitución en agua",
          "Intensa concentración de sabores orgánicos",
          "Conserva vitaminas y fibras naturales",
          "Excelente retención de pigmentos visuales naturales"
        ],
        "packaging": "Tambores de fibra con doble bolsa interior de polietileno (20 kg / 25 kg).",
        "capability": "12-15 Toneladas Métricas por FCL. Formulaciones personalizadas de mezclas de vegetales y especias.",
        "shippingInfo": "Tránsito marítimo en contenedores refrigerados con temperatura controlada a puertos globales.",
        "features": [
          {
            "title": "Tomate Atomizado (Spray-Dried)",
            "desc": "Pulpa de tomate soluble rica en licopeno que aporta de inmediato un profundo sabor umami salado."
          },
          {
            "title": "Remolacha con Betalaína",
            "desc": "Remolacha finamente molida que ofrece intensos tonos carmesí naturales y alta concentración de nitratos."
          },
          {
            "title": "Espinaca con Clorofila",
            "desc": "Polvo de espinaca soluble verde brillante que conserva el hierro dietético y la clorofila intactos."
          },
          {
            "title": "Ajo con Alicina",
            "desc": "Polvo de ajo potente molido a partir de dientes selectos, con rápida dispersión y sabor auténtico."
          }
        ]
      },
      "fruit_powders": {
        "badge": "Mesa de Frutas en Polvo",
        "title": "Polvos Frutales de Huerto y Solubles",
        "description": "Polvos de Frutas Premium para la Industria Alimentaria Global\n\nDharaaveda Global Exim ofrece una selecta gama de polvos de frutas deshidratadas obtenidos a partir de frutas seleccionadas de alta calidad mediante tecnología avanzada de deshidratación. Nuestros polvos de frutas conservan el sabor natural, el aroma, el color y las propiedades nutricionales de la fruta fresca, convirtiéndose en el ingrediente ideal para alimentos, bebidas, suplementos nutracéuticos y confitería.\n\nFabricados bajo estrictas condiciones de higiene y cumpliendo las normativas internacionales de calidad, nuestros productos son la elección preferida de procesadores de alimentos, fabricantes de bebidas, laboratorios de suplementos e importadores internacionales.",
        "highlights": [
          "100% Natural y Calidad Premium",
          "Procesado Higiénicamente",
          "Sin Colorantes, Sabores ni Conservantes Artificiales",
          "Sabor y Aroma Frutal Auténtico",
          "Productos con Estándar de Exportación",
          "Opciones de Empaque a Granel y Minorista",
          "Especificaciones a Medida Disponibles"
        ],
        "benefits": [
          "Puro aroma frutal y agradable acidez dulce",
          "Alta retención de Vitamina C y compuestos bioactivos",
          "Perfecta solubilidad y mezcla para lácteos y repostería",
          "Ingredientes conformes con el estándar Clean-Label"
        ],
        "packaging": "Bolsas de papel de aluminio selladas al vacío dentro de cajas de cartón corrugado máster.",
        "capability": "8-10 Toneladas Métricas por FCL. Soporte de empaque con marca propia.",
        "shippingInfo": "Carga aérea exprés o transporte marítimo en contenedores con monitoreo térmico.",
        "features": [
          {
            "title": "Plátano Cavendish",
            "desc": "Polvo de plátano verde y maduro rico en almidones resistentes, ideal para mezclas sin gluten."
          },
          {
            "title": "Mango Kesar",
            "desc": "Sólidos de fruta dorada que capturan el dulce aroma de los mangos indios cosechados a mano."
          },
          {
            "title": "Amla Ascórbica",
            "desc": "Grosella espinosa india orgánica con una altísima concentración de Vitamina C natural."
          },
          {
            "title": "Granada Antioxidante",
            "desc": "Polvo de jugo de granada atomizado que aporta abundantes polifenoles y atractivo color rosado."
          }
        ]
      },
      "moringa": {
        "badge": "Mesa de Superalimento Moringa",
        "title": "Productos Premium de Moringa Orgánica",
        "description": "Hojas, polvos, tés y extractos de Moringa oleifera cultivados orgánicamente en fincas indias de alto rendimiento sin pesticidas. Procesados bajo protocolos de secado a la sombra para proteger los aminoácidos esenciales.",
        "highlights": [
          "Cultivos orgánicos certificados por USDA y APEDA",
          "Curado estricto de hojas secadas a la sombra",
          "Estandarizado en fitoquímicos y flavonoides",
          "99.9% material foliar limpio, cero arena o impurezas"
        ],
        "benefits": [
          "Proteína vegetal completa con los 9 aminoácidos esenciales",
          "Elevado contenido de hierro, calcio y vitaminas",
          "Vida útil prolongada y estable en empaque al vacío",
          "Ideal para suplementos dietéticos y cosmética"
        ],
        "packaging": "Bolsas barrera al vacío con gel de sílice, embaladas en cajas reforzadas.",
        "capability": "5-8 Toneladas Métricas por lote. Cortes de hoja personalizables y sacos al por mayor.",
        "shippingInfo": "Contenedores secos sellados, envío aéreo prioritario a distribuidores globales de bienestar.",
        "features": [
          {
            "title": "Polvo de Hoja Orgánica",
            "desc": "Polvo de hoja de moringa finamente molido con intenso color esmeralda y notas herbáceas frescas."
          },
          {
            "title": "Hojas Limpias y Curadas",
            "desc": "Hojas enteras secadas a la sombra y seleccionadas mecánicamente para eliminar ramas, tallos y polvo."
          },
          {
            "title": "Té Herbal de Moringa",
            "desc": "Hojas cortadas uniformemente para bolsitas de té, ofreciendo una infusión herbal revitalizante."
          },
          {
            "title": "Extracto Estandarizado",
            "desc": "Extracto concentrado de hoja de moringa estandarizado en bioflavonoides totales para formulaciones clínicas."
          }
        ]
      },
      "seeds": {
        "badge": "Mesa de Semillas Oleaginosas",
        "title": "Semillas Alimentarias y Oleaginosas Seleccionadas",
        "description": "Dharaaveda Global Exim ofrece semillas premium con calidad de exportación obtenidas directamente de campos agrícolas de confianza en la India. Cada lote se limpia meticulosamente, se clasifica por selección óptica y se envasa bajo estrictos estándares de higiene, garantizando alta pureza, frescura y cumplimiento con las normativas internacionales de exportación de APEDA.",
        "highlights": [
          "Calidad de Exportación",
          "Alta Pureza",
          "Procesadas Higiénicamente",
          "Conformes con Normas APEDA",
          "Disponibilidad de Suministro a Granel"
        ],
        "benefits": [
          "Altos rendimientos de extracción de aceite natural",
          "Semillas impecablemente limpias sin impurezas",
          "Dimensiones y coloración homogénea en cada lote",
          "Empaque diseñado para bloquear la humedad ambiental"
        ],
        "packaging": "Sacos de polipropileno tejido o bolsas de papel multicapa (25 kg / 50 kg).",
        "capability": "18-22 Toneladas Métricas por contenedor (FCL). Especificaciones de humedad a medida.",
        "shippingInfo": "Líneas marítimas directas, transporte de carga a granel para panaderías industriales y distribuidores.",
        "features": [
          {
            "title": "Semillas de Lino (Linaza)",
            "desc": "Semillas de lino (Linum usitatissimum) valoradas por su alto contenido de Omega-3 (ALA), fibra dietética, proteínas y minerales esenciales."
          },
          {
            "title": "Semillas de Sésamo (Ajonjolí)",
            "desc": "Semillas de sésamo (Sesamum indicum) ricas en nutrientes, reconocidas por su alto porcentaje de aceite, grasas saludables, calcio y hierro."
          },
          {
            "title": "Semillas de Chía",
            "desc": "Semillas de chía (Salvia hispanica), superalimento denso en nutrientes, ricas en ácidos grasos Omega-3, fibra y proteína vegetal."
          },
          {
            "title": "Semillas de Calabaza",
            "desc": "Semillas de calabaza comestibles cargadas de proteínas, grasas saludables, magnesio, zinc, hierro y antioxidantes."
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "Mesa de Vegetales Deshidratados",
        "title": "Catálogo de Vegetales Deshidratados Premium",
        "description": "Vegetales deshidratados de primera calidad procedentes de proveedores indios de confianza, procesados con esmero para preservar su sabor, color y aroma naturales. Idóneos para fabricantes de alimentos, canal HoReCa, mayoristas y distribuidores internacionales.",
        "highlights": [
          "Origen 100% indio de abastecimiento premium",
          "Conserva sabor, color y aroma naturales",
          "Formatos: hojuelas, gránulos, polvo, rebanadas y cubos",
          "Grado alimentario con calidad de exportación según ficha técnica"
        ],
        "benefits": [
          "Larga vida útil y almacenamiento práctico a temperatura ambiente",
          "Ideal para procesamiento industrial y canal HoReCa",
          "Protección contra la humedad con bolsas interiores herméticas",
          "Empaque personalizado con marca privada o a granel"
        ],
        "packaging": "Bolsas de papel/polietileno de 5 kg, 10 kg, 20 kg, 25 kg y 50 kg aptas para uso alimentario, cajas de HDPE y cartón corrugado.",
        "capability": "10-12 Toneladas Métricas por FCL. Cortes, granulometrías y empaques personalizados.",
        "shippingInfo": "Contenedores secos estándar o unidades refrigeradas con destino a cocinas de condimentos industriales.",
        "features": [
          {
            "title": "Cebolla y Ajo Deshidratados",
            "desc": "Disponibles en hojuelas, picados, en polvo y gránulos para caldos, sopas instantáneas y mezclas sazonadoras."
          },
          {
            "title": "Jengibre y Tomate Deshidratados",
            "desc": "Rebanados limpios y polvos finos para curris, salsas, panadería y platillos listos para consumir."
          },
          {
            "title": "Zanahoria y Remolacha Deshidratadas",
            "desc": "Colores intensos y nutrientes naturales para batidos, sopas, alimentos infantiles y coloración alimentaria."
          },
          {
            "title": "Espinaca y Col Deshidratadas",
            "desc": "Hortalizas verdes estables en anaquel ideales para fideos instantáneos, pastas, salsas y servicios de comida."
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "Mesa de Frutas Deshidratadas",
        "title": "Frutas Deshidratadas Protegidas del Sol",
        "description": "Rebanadas y tiras de frutas deshidratadas de calidad superior elaboradas a partir de huertos orgánicos cosechados a mano. Conservan los azúcares naturales de fructosa, textura masticable y vitaminas vitales sin conservantes químicos.",
        "highlights": [
          "Sin azúcares añadidos ni edulcorantes artificiales",
          "Libres de sulfitos y colorantes químicos",
          "Formatos de corte flexibles y porcentajes de humedad ajustables",
          "Huertos certificados libres de pesticidas"
        ],
        "benefits": [
          "Dulzura natural y textura masticable placentera",
          "Excelente estabilidad de conservación en seco",
          "Ideal para snacks saludables y productos de panadería",
          "Procesamiento limpio con etiqueta transparente (Clean-Label)"
        ],
        "packaging": "Bolsas laminadas BOPP con absorbedores de oxígeno interiores y cajas máster de cartón.",
        "capability": "6-8 Toneladas Métricas por FCL. Tamaños de corte adaptados al cliente.",
        "shippingInfo": "Contenedores secos de baja humedad y transporte aéreo a temperatura controlada.",
        "features": [
          {
            "title": "Rebanadas de Albaricoque (Damasco)",
            "desc": "Rebanadas tiernas y naturalmente dulces conservadas con sabor concentrado y tono brillante."
          },
          {
            "title": "Trozos de Higo",
            "desc": "Trozos carnosos secados con abundante fibra soluble y notas dulces acarameladas."
          },
          {
            "title": "Tiras de Mango",
            "desc": "Tiras largas de mango deshidratado que encierran el aroma tropical y un dorado resplandeciente."
          },
          {
            "title": "Chips de Papaya",
            "desc": "Rebanadas de papaya deshidratada valoradas por su textura crujiente y riqueza en micronutrientes."
          }
        ]
      }
    }
  },
  myBookings: {
    badge: "Libro de Registro Sagrado",
    title: "Mis Reservas",
    description: "Realiza el seguimiento de tus sesiones programadas de terapia de alta vibración y descarga o comparte tus recibos de residencia.",
    paid: "Pagado",
    viewSlip: "Ver Comprobante",
    noResidencies: "No hay residencias programadas",
    noSessions: "Aún no has programado ninguna sesión de terapia. Permítenos alinear tu campo energético y sintonizar tus biofrecuencias hoy.",
    scheduleSession: "Programar Sesión",
    downloadReceipt: "Descargar Recibo en PDF",
    shareReceipt: "Compartir Recibo",
    bookingReference: "Comprobante de Referencia de Reserva",
    status: "Estado: Cuenta con Pago Confirmado",
    bookingId: "ID de Reserva",
    therapyType: "Tipo de Terapia",
    date: "Fecha",
    arrivalTime: "Hora de Llegada",
    duration: "Duración",
    customerEmail: "Correo Electrónico del Cliente",
    transactionId: "ID de Transacción",
    amountPaid: "Monto Pagado",
    generating: "Generando...",
    downloadPdf: "Descargar Recibo (PDF)",
    close: "Cerrar",
    receiptDownloaded: "Recibo descargado con éxito.",
    receiptDownloadFailed: "Error al generar el recibo en PDF.",
    receiptShared: "Recibo compartido con éxito.",
    receiptShareFailed: "Error al compartir el recibo.",
    receiptGenerateFailed: "Error al generar el comprobante.",
    receiptShareFailedFallback: "No se pudo compartir el comprobante.",
    bachFlowerTherapy: "TERAPIA FLORAL DE BACH",
  },
  "booking": {
    "clinic": "DHARAAVEDA WELLNESS",
    "sanctuary": "Santuario Vibracional",
    "desc": "Descubre sesiones de bienestar personalizadas diseñadas para promover la relajación, el equilibrio emocional y el bienestar integral. Explora nuestras terapias disponibles y envía una solicitud de reserva para coordinar con nuestro terapeuta.",

    "confidential": "Tu Privacidad",
    "confidentialDesc": "Los detalles de tu reserva serán tratados con total confidencialidad y cuidado.",
    "private": "Sesiones Personalizadas",
    "privateDesc": "Explora las terapias de bienestar disponibles y elige la sesión que mejor se adapte a tus preferencias.",
    "aligning": "Cargando...",
    "scheduler": "Reserva de Sesiones de Bienestar",
    "title": "Programa Tu Terapia",
    "formDesc": "Elige tu terapia preferida, fecha y hora, y luego ingresa tus datos de contacto para enviar tu reserva.",
    "successTitle": "Solicitud de Reserva Recibida",
    "successDesc": "Gracias, {name}. Hemos recibido tu solicitud de reserva para {service}.",
    "slipTitle": "Resumen de Reserva de la Sesión",
    "date": "Fecha de la Sesión",
    "hour": "Duración de la Sesión",
    "note": "Nuestro equipo se pondrá en contacto contigo por teléfono o correo electrónico si se requiere algún detalle adicional.",
    "anotherBtn": "Reservar Otra Sesión",
    "labelName": "Tu Nombre Completo *",
    "labelEmail": "Correo Electrónico de Contacto *",
    "labelPhone": "Teléfono Directo *",
    "labelService": "Servicio de Sintonización Terapéutica *",
    "labelDate": "Fecha de Ingreso a la Residencia *",
    "labelTime": "Hora de Llegada Preferida *",
    "labelNotes": "Síntomas energéticos, detonantes de estrés o preferencias alimentarias",
    "placeholderName": "Ingresa tu nombre completo",
    "placeholderEmail": "Ingresa tu correo electrónico",
    "placeholderPhone": "Ingresa tu número de teléfono",
    "placeholderNotes": "Comparte cualquier síntoma relevante, preferencia o solicitud especial (opcional)",
    "errorFields": "Por favor completa todos los campos requeridos marcados con *.",
    "submitting": "Enviando tu solicitud de reserva...",
    "submit": "Continuar con la Reserva",
    "loadingModalities": "Cargando terapias disponibles...",
    "pickSlot": "Selecciona un horario...",
    "slot1": "08:00 AM - Sesión Matutina",
    "slot2": "11:00 AM - Sesión de Media Mañana",
    "slot3": "02:30 PM - Sesión de Tarde",
    "slot4": "05:30 PM - Sesión del Atardecer",

    "stepTherapy": "Terapia",
    "stepDate": "Fecha",
    "stepTime": "Hora",
    "stepDetails": "Detalles",
    "stepPayment": "Pago",

    "selectTherapy": "Selecciona Tu Terapia en el Santuario",
    "emotionalEnergy": "Elevación Emocional y Energética",
    "connectTherapist": "Para explorar ofertas vigentes y sesiones de bienestar personalizadas, comunícate con nuestro terapeuta.",
    "session": "Sesión",
    "choose": "Elegir",

    "selectDate": "Seleccionar Fecha de la Sesión",
    "back": "Atrás",
    "selectTimeSlot": "Seleccionar Horario Disponible",
    "selectedDate": "Fecha Seleccionada",
    "change": "Cambiar",
    "loadingSlots": "Consultando horarios disponibles...",
    "booked": "Reservado",
    "selected": "Seleccionado",
    "available": "Disponible",

    "enterDetails": "Ingresar Datos",
    "fullName": "Tu Nombre Completo *",
    "emailAddress": "Correo Electrónico *",
    "mobileNumber": "Número Móvil Directo *",
    "namePlaceholder": "ej. Heinrich Müller",
    "otpPlaceholder": "Ingresa el código OTP de 6 dígitos",
    "sendOtp": "Enviar OTP",
    "sendingOtp": "Enviando OTP...",
    "verifyOtp": "Verificar OTP",
    "verifyingOtp": "Verificando...",
    "resendOtp": "Reenviar OTP",
    "emailVerified": "Correo electrónico verificado con éxito",
    "notesLabel": "Síntomas, notas o peticiones especiales (Opcional)",
    "notesPlaceholder": "Menciona cualquier preferencia o inquietud específica...",
    "continueSummary": "Continuar al Resumen",

    healingSubtitle: "Un espacio terapéutico refinado donde las terapias naturales restauran el equilibrio desde el interior.",
    sunriseDewIntake: "Sintonización al Rocío del Amanecer",
    solarZenithSync: "Sincronía del Cenit Solar",
    afternoonStarlight: "Luz Estelar de la Tarde",
    wayanadSunsetCalm: "Calma del Atardecer en Wayanad",
    dateNoLongerAvailable: "Esta fecha ya no está disponible. Por favor selecciona el día de hoy o una fecha posterior.",
  },
  "contact": {
    "accessLines": "LÍNEAS DE ACCESO DIRECTO",
    "council": "Comunícate con el Consejo de DharaAveda",
    "desc": "Ya sea para coordinar buques de carga para operaciones de especias a granel o para planificar ingresos a terapias clínicas personalizadas, nuestros representantes brindan atención corporativa de primer nivel.",
    "exportDesk": "MESA DE LOGÍSTICA DE EXPORTACIÓN",
    "cargoAffairs": "Asuntos de Commodities y Carga Marítima",
    "sanctuaryAdmissions": "ADMISIONES DE VILLAS EN EL SANTUARIO",
    "healingReserves": "Reservas de Sanación Holística",
    "responseRate": "El tiempo de respuesta promedio de nuestros especialistas en contratos es de 24 horas hábiles.",
    "transmissionSealed": "Mensaje Enviado con Éxito",
    "transmissionDesc": "Tu mensaje, {name}, ha sido procesado. Un asesor del área correspondiente se pondrá en contacto contigo a la brevedad.",
    "sendAnother": "Enviar Otro Mensaje",
    "labelName": "Tu Nombre Completo *",
    "labelEmail": "Correo Electrónico *",
    "labelPhone": "Teléfono de Contacto Directo",
    "labelMessage": "Tus Consultas / Requerimientos *",
    "placeholderName": "ej. Heinrich Müller",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+91 9175462485",
    "placeholderMessage": "Describe tus requerimientos de carga de especias a granel, propósitos de terapia clínica o consultas de programación...",
    "submit": "Enviar Mensaje",
    "transmitting": "Transmitiendo Mensaje...",
    "errorFields": "Por favor completa todos los campos obligatorios.",
    "addressLine1": "B 501 Springwood, cerca de la gasolinera HP, Mharunji, Pune – 411057, Maharashtra, India",
    "addressLine2": "B 501 Springwood, cerca de la gasolinera HP, Mharunji, Pune – 411057, Maharashtra, India",
    "otpSend": "Enviar OTP",
    "otpSending": "Enviando",
    "otpVerified": "Verificado",
    "otpHeading": "Verifica tu dirección de correo electrónico",
    "otpSentMessage": "Se ha enviado un código de verificación de 6 dígitos a",
    "otpPlaceholder": "Ingresa el OTP de 6 dígitos",
    "otpVerify": "Verificar OTP",
    "otpVerifying": "Verificando",
    "otpResend": "Reenviar OTP",
    "otpRequired": "Por favor verifica tu correo electrónico con el código OTP antes de enviar tu consulta.",
    phonePlaceholder: "Ingresa tu número de teléfono",
  },
  testimonialTopics: {
    backToWellness: "Volver a Bienestar",
    sectionLabel: "Historias de Pacientes",
    pageTitle: "Explora las Experiencias de Pacientes",
    pageDescription: "Selecciona un tema para explorar testimonios y vivencias de pacientes relacionadas con esa área.",
    scrollHint: "← Desliza o desplázate para ver todos los temas →",
    topics: Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_ES[topic] || topic])
    ),
  },
  testimonials: {
    back: "Atrás",
    sectionLabel: "Testimonios",
    pageTitle: "Testimonios de Pacientes",
    pageDescription: "Escucha a personas que han experimentado nuestras terapias de bienestar.",
    storiesLabel: "Historias Reales",
    storiesTitle: "Experiencias Auténticas de Pacientes",
    filterLabel: "Filtrar por Tema",
    loading: "Cargando testimonios...",
    empty: "No hay testimonios disponibles por el momento.",
    emptyTopic: "No se encontraron testimonios para este tema.",
  },
  "product": {
    "extendedCatalogue": "CATÁLOGO EXTENDIDO",
    "premiumItems": "Productos Premium",
    "viewProducts": "Ver Productos",
    "titleCatalogue": "Catálogo",
    "modalCloseTitle": "Cerrar Catálogo",
    "aboutProduct": "Acerca del Producto",
    "applications": "Aplicaciones",
    "keyFeatures": "Características Clave",
    "shelfLifeStorage": "Vida Útil y Almacenamiento",
    "storage": "Almacenamiento",
    "availableCurcuminGrades": "Grados de Curcumina Disponibles",
    "qualityTesting": "Control de Calidad y Ensayos de Laboratorio",
    "benefitsHighCurcumin": "Beneficios de la Cúrcuma Alta en Curcumina",
    "gradeApplications": "Grados y Aplicaciones",
    "benefits": "Beneficios",
    "metadataOrigin": "ORIGEN",
    "metadataPurity": "PUREZA",
    "metadataGrade": "GRADO",
    "metadataPackaging": "EMPAQUE",
    "availableCargo": "Lotes de Carga Disponibles",
    "minOrder": "Pedido Mínimo",
    "pricingModel": "Modelo de Precios",
    "sendInquiry": "Enviar Consulta / Cotización",
    "close": "Cerrar",
    "apedaCompliant": "Estándar de Carga de Exportación Conforme a APEDA",
    "inquiryBadge": "CONSULTA DE COMERCIO INTERNACIONAL",
    "inquiryRequestQuote": "Solicitar Cotización",
    "inquiryDirectAccess": "Acceso directo a nuestra Mesa de Exportación Agrícola para",
    "inquirySuccessTitle": "Solicitud de Cotización Registrada",
    "inquirySuccessDesc": "Tu solicitud ha sido ingresada en nuestra mesa comercial. Un especialista revisará las especificaciones de tu carga dentro de las próximas 24 horas hábiles.",
    "inquiryCloseWindow": "Cerrar Ventana",
    "inquiryLabelName": "Nombre Completo *",
    "inquiryLabelEmail": "Correo Corporativo *",
    "inquiryLabelCompany": "Empresa / Organización",
    "inquiryLabelQuantity": "Cantidad Estimada (ej. Toneladas) *",
    "inquiryPlaceholderName": "ej. Elena Rostova",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "ej. Hanseatic Spices GmbH",
    "inquiryPlaceholderQuantity": "ej. 5 Toneladas Métricas",
    "inquiryMessageLabel": "Puerto de Destino / Requisitos de Empaque",
    "inquiryPlaceholderMessage": "Menciona solicitudes específicas de sellado al vacío, puertos de llegada preferidos (ej. Rotterdam, Hamburgo) y requerimientos de certificados fitosanitarios...",
    "inquiryLoggingSpecs": "Registrando especificaciones...",
    "inquirySubmit": "Enviar Consulta",
    "inquiryErrorFields": "Por favor completa todos los campos obligatorios.",
    "more": "Más",
    "less": "Menos",
    "availableForms": "FORMAS DISPONIBLES",
    "spicesIntroduction": "En Dharaaveda Global Exim, combinamos un riguroso abastecimiento con un procesamiento controlado para ofrecer una calidad uniforme en cada embarque. Nuestros productos se procesan bajo rigurosas prácticas de higiene y control de calidad, con las pruebas y documentación pertinentes para satisfacer los requisitos aplicables de exportación e inocuidad alimentaria.\n\nDesde especias enteras e ingredientes aromáticos hasta polvos culinarios de molienda fina, nos enfocamos en preservar el sabor natural, el aroma, el color y el valor nutricional durante el procesamiento, envasado y transporte.",
    sendingOtp: "Enviando...",
    verified: "Verificado ✓",
    sendOtp: "Enviar OTP",
    orderType: "TIPO DE PEDIDO",
    sampleOrder: "Pedido de Muestra",
    actualOrder: "Pedido Comercial",
    targetQuantity: "CANTIDAD OBJETIVO (KG)",
    minimumQuantityPlaceholder: "Mínimo 1 kg",
    phonePlaceholder: "Ingresa tu número de teléfono",
    emailVerificationOtp: "OTP de Verificación de Correo",
    otpPlaceholder: "Ingresa el OTP de 6 dígitos",
    verifyingOtp: "Verificando...",
    verifyOtp: "Verificar OTP",
    emailVerified: "Correo electrónico verificado con éxito",
  },
  "wellness": {
    "floatingCTAText": "Reservar Sesión",
    "heroBadge": "",
    "heroTitle": "ENCUENTRA TU EQUILIBRIO INTERIOR",
    "heroSubtitle": "Apoyo suave para la mente, las emociones y el cuerpo",
    "heroDesc": "Descubre un enfoque personalizado para el bienestar emocional a través de los Remedios Florales de Bach y la Terapia Rakkhenho.\n\nLa Terapia Floral de Bach ofrece una vía gentil para procesar patrones emocionales como el estrés, la preocupación, los temores, el agobio o la falta de confianza. La Terapia Rakkhenho proporciona una experiencia relajante diseñada para fomentar la calma y la armonía interior.\n\nHaz una pausa. Respira. Reconéctate contigo mismo.",
    "heroExploreBtn": "Explora Nuestras Terapias",

    "modalitiesBadge": "BIENESTAR PERSONALIZADO",
    "modalitiesTitle": "Nuestros Servicios de Bienestar",
    "modalitiesDesc": "Explora nuestros servicios disponibles y comenta tus preferencias con nuestro equipo para encontrar la sesión que mejor se adapte a tus necesidades.",
    "modalityNoServices": "Los servicios de bienestar aparecerán aquí cuando estén disponibles.",
    "modalityTimelineTitle": "Qué Esperar Durante una Sesión",
    "modalityRequestBtn": "Solicitar una Sesión",
    "modalityResidence": "RESIDENCIA DE MODALIDADES",
    "bookingConsultation": "Reservar Consulta",
    "scheduleHealingSession": "Programar Sesión de Sanación",
    "requestAppointment": "Solicitar Cita",
    "viewAllTestimonials": "Ver Todos los Testimonios",
    "customizedSessionNote": "Para conocer las ofertas vigentes y sesiones de bienestar personalizadas, comunícate con nuestro terapeuta.",

    "testimonialsBadge": "OPINIONES DE CLIENTES",
    "testimonialsTitle": "Experiencias Compartidas por Nuestros Visitantes",
    "testimonialsNoData": "Los testimonios aparecerán aquí cuando estén disponibles.",
    "ratingTitle": "Calificación de Satisfacción",
    "ratingSub": "Basado en {count} testimonios de clientes.",
    "writeReview": "Escribir una Opinión",

    "reviewsBadge": "RESEÑAS DE CLIENTES",
    "reviewsTitle": "Reseñas y Comentarios",
    "reviewsDesc": "Explora las opiniones compartidas por nuestros clientes en redes sociales y otros canales de reseña.",
    "reviewsEmpty": "Aún no se han publicado capturas de pantalla de reseñas.",
    "reviewsExpand": "Ampliar Imagen",
    "badgeWhatsapp": "Reseña de WhatsApp",
    "badgeInstagram": "Reseña de Instagram",

    "aboutBadge": "FUNDADORA Y TERAPEUTA DE BIENESTAR",
    "aboutPhilosophyTitle": "Nuestro Enfoque hacia el Bienestar",
    "aboutDefaultRole": "Fundadora y Terapeuta de Bienestar",
    "aboutDefaultText": "Vikranti es una terapeuta de bienestar con profundos conocimientos en prácticas tradicionales de sanación, Reiki y Terapia Floral de Bach.",
    "aboutDefaultPhilosophy": "Nuestro enfoque se centra en crear un espacio propicio para la relajación, la introspección y el equilibrio personal.",

    "faqBadge": "PREGUNTAS FRECUENTES",
    "faqTitle": "Preguntas Frecuentes de Bienestar",
    "faqDesc": "Encuentra respuestas a preguntas comunes sobre nuestras terapias, formatos de sesión y el proceso de reserva.",
    "faqItems": [
      {
        "question": "¿Cómo elijo entre la Terapia Rakkhenho y la Terapia Floral de Bach?",
        "answer": "Durante tu consulta inicial, comparte tus objetivos y el tipo de apoyo que estás buscando. Nuestro equipo te explicará las modalidades disponibles y te ayudará a determinar cuál se adapta mejor a tus preferencias."
      },
      {
        "question": "¿Las sesiones se realizan de manera presencial o en línea?",
        "answer": "La disponibilidad depende del servicio. Por favor, contacta a nuestro equipo para confirmar si tu sesión preferida puede coordinarse de forma presencial u online."
      },
      {
        "question": "¿Pueden combinarse las sesiones de bienestar con la medicina convencional?",
        "answer": "Nuestros servicios de bienestar están concebidos como un complemento para la armonía personal y no reemplazan el diagnóstico, consejo o tratamiento médico profesional. Consulta siempre a un profesional de la salud cualificado ante cualquier inquietud médica."
      }
    ],

    "locationBadge": "NUESTRA UBICACIÓN",
    "locationTitle": "Nuestra Sede de Bienestar",
    "locationDesc": "Nuestro santuario de bienestar se encuentra en Wayanad, Kerala. Contacta a nuestro equipo para obtener detalles de ubicación, indicaciones y disponibilidad de sesiones.",
    "locationBanner": "Wayanad, Kerala, India",

    "visitorEcho": "Reseña del Visitante",
    "shareReview": "Comparte Tu Experiencia",
    "feedbackGuideline": "Comparte tu testimonio para ayudarnos a seguir mejorando. Las reseñas pueden ser revisadas antes de su publicación.",
    "labelResonanceRating": "Tu Calificación *",
    "labelSilhouette": "Seleccionar Foto de Perfil (Opcional)",
    "placeholderReview": "Cuéntanos sobre tu experiencia...",
    "btnSubmitReview": "Enviar Reseña",
    "btnDiscard": "Descartar",
    "reviewSuccessTitle": "Reseña Recibida",
    "reviewSuccessDesc": "Gracias por compartir tu experiencia. Tu comentario ha sido recibido y podrá publicarse tras su moderación.",
    "btnPerfect": "Listo",
    "reviewTransmitting": "Enviando...",
    "reviewNameLabel": "Nombre Completo *",
    "reviewCityLabel": "Ciudad / País (Opcional)",
    "reviewAvatarLabel": "O ingresa la URL de una foto...",
    "reviewTitleDefault": "Visitante del Santuario",
    "reviewErrorName": "El nombre completo es obligatorio",
    "reviewErrorContent": "El mensaje de la reseña es obligatorio",
    "reviewErrorRating": "La calificación debe ser de entre 1 y 5 estrellas",
    "serviceBookBtn": "Reservar Consulta",
    "serviceScheduleBtn": "Programar Sesión de Sanación",
    "serviceRequestBtn": "Solicitar Cita",

    "closeScheduler": "Cerrar Programador",
    "bookingLoading": "Cargando interfaz de reservas del santuario...",

    "footerCtaEyebrow": "Inicia tu camino hacia la armonía",
    "footerCtaTitle": "¿Listo para Restaurar Tu Verdadera Frecuencia Vibracional?",
    "footerCtaDesc": "Ya sea que busques apoyo emocional con flores de Bach o una profunda alineación de Reiki Usui, nuestros terapeutas están aquí para guiarte. Las plazas dentro de nuestro santuario de montaña son limitadas.",
    "footerCtaButton": "Programar Sesión de Sanación",

    "reviewModalEyebrow": "Eco de los Visitantes del Santuario",
    "reviewModalTitle": "Comparte Tu Reseña del Santuario",
    "reviewModalDesc": "Tu opinión orienta nuestra labor comunitaria y es verificada por el moderador del santuario.",

    "reviewCityPlaceholder": "ej. Madrid, España",
    "reviewMessagePlaceholder": "Mensaje de la reseña*",
    "reviewPhotoPlaceholder": "O introduce la URL de una imagen...",
    "reviewRatingSuffix": "Estrellas",

    "ratingSubtitle": "Basado en {count} testimonios de resonancia verificados.",

    "aboutFounderName": "Dra. Vikranti",
    "aboutFounderRole": "Fundadora y Alquimista de Resonancia",
    "aboutFounderDescription": "Vikranti es una terapeuta espiritual consagrada con un profundo linaje familiar en sanación del biocampo y botánica adaptógena. Formada con maestros tradicionales de los Ghats occidentales y certificada en Usui Shiki Ryoho Reiki y Terapia Floral clásica de Edward Bach, lidera con maestría los programas de restauración energética de DharaAveda.",
    "aboutPhilosophyQuote": "La sanación sagrada es el espacio sereno entre cada acción. No imponemos el bienestar; retiramos las capas de ruido cognitivo, saturación sensorial y desgaste biológico para que tu fuerza vital fluya sin obstáculos.",

    "scrollLeftLabel": "Desplazar a la izquierda",
    "scrollRightLabel": "Desplazar a la derecha",

    "expandedReviewImageLabel": "Pantalla Ampliada de Testimonio",
    "closeImagePreviewLabel": "Cerrar vista previa",
    "reviewMessageLabel": "Mensaje de la Reseña *",
  },
  "seo": {
    "homeTitle": "Proveedor de Especias, Polvos Deshidratados y Productos Panchgavya en India | Dharaaveda",
    "homeDesc": "Dharaaveda Global Exim suministra especias indias de exportación, frutas deshidratadas en polvo, productos de moringa, compost Panchgavya, ídolos de Gomay, diyas, inciensos y havan samagri para compradores B2B en EAU, EE. UU., Reino Unido, Singapur y Malasia.",
    "exportTitle": "Proveedor y Exportador de Polvos de Frutas Deshidratadas en India | Atomizados y Liofilizados | Dharaaveda",
    "exportDesc": "Dharaaveda Global Exim suministra polvos de frutas deshidratadas, polvos finos atomizados y liofilizados, polvo de moringa, especias y productos Panchgavya y Gomay para industrias globales de alimentos, bebidas y sector B2B.",
    "exportKeywords": "proveedor de frutas en polvo deshidratadas India, exportador de polvos de frutas India, frutas en polvo a granel, polvo de fruta atomizado, fruta liofilizada en polvo, proveedor de moringa India, exportador de moringa India, productos Panchgavya EAU, exportador de productos Gomay EE. UU., Havan Samagri India EE. UU., Diyas de estiércol de vaca, conos Gomay, incienso natural India, proveedor de especias India, exportador de especias indias, especias a granel",
    "wellnessTitle": "Santuario y Terapias Cuánticas Restaurativas | DharaAveda",
    "wellnessDesc": "Experimenta Reiki Usui, consultas de flores de Bach y terapia de sonido a 432Hz en nuestro santuario de Wayanad, Kerala.",
    "bookingTitle": "Programa Tu Sesión de Sintonización | DharaAveda",
    "bookingDesc": "Reserva tu sesión confidencial para alineación de Reiki, consulta floral de Bach o sanación profunda con sonido.",
    "contactTitle": "Contacto con Mesa de Comercio y Exportación | Dharaaveda Global Exim",
    "contactDesc": "Contacta a Dharaaveda Global Exim para pedidos de exportación a granel, empaque a medida y distribución internacional en EAU, EE. UU., Reino Unido, Singapur y Malasia."
  },
  "products": {
    "categories": {
      "spices": {
        "title": "Especias y Condimentos",
        "desc": "Especias Enteras • Especias en Polvo • Hojuelas • Gránulos • Mezclas de Masala • Sazonadores Personalizados • Suministro a Granel y Exportación. Aromáticos de grado védico, chiles picantes y polvos culinarios complejos molidos bajo estrictas normas de inocuidad microbiológica."
      },
      "veg_powders": {
        "title": "Polvos de Vegetales Deshidratados",
        "desc": "La Bondad de la Naturaleza, Preservada con Maestría\n\nDharaaveda Global Exim ofrece una gama premium de polvos de vegetales deshidratados fabricados a partir de hortalizas frescas de granja mediante tecnología avanzada de deshidratación. Nuestros productos conservan su color, aroma, sabor y valor nutricional natural, haciéndolos ideales para la industria alimentaria."
      },
      "fruit_powders": {
        "title": "Polvos de Frutas Deshidratadas",
        "desc": "Proveedor y Exportador de Polvos de Frutas Deshidratadas en India | Finos, Atomizados y Liofilizados\n\nDharaaveda Global Exim suministra polvos de frutas deshidratadas, polvos finos atomizados y liofilizados, e ingredientes para batidos destinados a la industria global de alimentos, bebidas y nutrición."
      },
      "moringa": {
        "title": "Productos de Moringa",
        "desc": "Proveedor y Exportador de Productos de Moringa en India\n\nDharaaveda Global Exim suministra polvo de hoja de moringa con calidad de exportación, hojuelas, té, semillas, polvo de semilla y aceite de semilla de moringa para compradores B2B en industrias de alimentos, bebidas, suplementos y cuidado personal."
      },
      "seeds": {
        "title": "Categoría de Semillas",
        "desc": "Dharaaveda Global Exim ofrece semillas de primera calidad para exportación, procedentes directamente de campos agrícolas de confianza en la India. Cada lote se limpia, clasifica y envasa rigurosamente bajo altos estándares de higiene y normativas de APEDA."
      },
      "dehydrated_veg": {
        "title": "Vegetales Deshidratados",
        "desc": "Vegetales deshidratados de calidad premium procedentes de productores indios de confianza, procesados minuciosamente para conservar su sabor, color y aroma naturales. Ideales para fabricantes de alimentos, canal HoReCa, mayoristas y distribuidores."
      },
      "dehydrated_fruits": {
        "title": "Frutas Deshidratadas",
        "desc": "Dharaaveda Global Exim ofrece frutas deshidratadas seleccionadas, procesadas para mantener su sabor, aroma, color y practicidad, con una extendida vida útil para el sector de alimentos y bebidas."
      },
      "panchgavya": {
        "title": "Productos Panchgavya y Gomay",
        "desc": "Proveedor y Exportador de Productos Panchgavya y Gomay en India | EAU • EE. UU. • Reino Unido • Singapur • Malasia\n\nDharaaveda Global Exim es un fabricante y exportador líder de productos tradicionales Panchgavya y Gomay, que incluyen abono orgánico, bioenzimas, fertilizantes orgánicos, compost Panchgavya, ídolos de Gomay, diyas, leños para fuego sagrado, Havan Samagri, copas de sahumerio, incienso natural Dhoop, barritas de incienso de estiércol vacuno y conos de Sambrani. Envíos de calidad exportación y empaque a medida para compradores internacionales."
      }
    },
    "items": {
      /* ==================== 1. SPICES & SEASONINGS ==================== */
      "s-turmeric": {
        "name": "Cúrcuma en Polvo (Turmeric Powder)",
        "desc": "Dharaaveda Global Exim ofrece cúrcuma india en polvo de calidad superior, elaborada con materia prima cuidadosamente seleccionada y con opciones según el contenido de curcumina, apta para alimentos, nutracéuticos, bienestar y aplicaciones industriales, 100% orgánica.",
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India (Cultivada en regiones reconocidas por su cúrcuma premium)",
          "availableForms": ["Polvo Fino", "Dedos de Cúrcuma Enteros", "Dedos Pulidos", "Gránulos de Cúrcuma", "Mallas Personalizadas"],
          "packaging": "Sacos aptos para alimentos de 25 kg y 50 kg • Sacos de PP con forro interior • Sacos de papel Kraft • Marca blanca y envíos a granel",
          "purity": "100% Orgánica y Probada en Laboratorio con COA (Curcumina, Pesticidas, Metales Pesados, Aflatoxinas, Microbiología, Humedad)",
          "grade": "Estándar (Curcumina 3.5%+) • Premium Alto en Curcumina (Curcumina 7%+)",
          "minOrder": "100 Kilogramos"
        },
        "details": {
          "about": "Nuestra cúrcuma en polvo se elabora a partir de rizomas seleccionados y se procesa en condiciones higiénicas para retener su color vivo, aroma y propiedades características.",
          "availableCurcuminGrades": "• Grado Estándar: Curcumina 3.5%+\n• Grado Premium Alto en Curcumina: Curcumina 7%+\n(La especificación exacta se confirma mediante análisis de laboratorio/COA por lote)",
          "qualityTesting": "Para requisitos de exportación, el producto puede certificarse en:\n• Contenido de Curcumina\n• Residuos de Plaguicidas\n• Metales Pesados\n• Aflatoxinas\n• Parámetros Microbiológicos\n• Humedad\n• Otras normas según el país de destino\nSe suministran lotes con COA y documentación completa según las especificaciones del cliente.",
          "benefitsHighCurcumin": "La cúrcuma contiene naturalmente curcuminoides, siendo la curcumina su compuesto bioactivo fundamental. Una mayor concentración de curcumina proporciona una fuente más potente de estos nutrientes.",
          "gradeApplications": "• Cúrcuma Estándar (Curcumina 3.5%+): Productos alimentarios, mezclas de especias, aderezos, salsas y snacks\n• Cúrcuma Premium (Curcumina 7%+): Alimentos funcionales y formulaciones nutracéuticas"
        }
      },
      "s-redchilli": {
        "name": "Chile Rojo en Polvo (Red Chilli Powder)",
        "desc": "Chile rojo en polvo Guntur Sannam que proporciona un color rojo intenso y niveles de picante adaptables para la cocina internacional.",
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Región de Guntur, India",
          "availableForms": ["Polvo Fino", "Molienda Media", "Molienda Gruesa", "Mallas a Medida"],
          "packaging": "Sacos de papel Kraft multicapa de 25 kg • Empaque minorista y a granel disponible",
          "purity": "Negativo para Aflatoxinas y Colorante Sudán Red",
          "grade": "Selección Kashmiri Rojo Brillante",
          "minOrder": "500 Kilogramos"
        }
      },
      "s-coriander": {
        "name": "Cilantro / Cilandro en Polvo (Coriander Powder)",
        "desc": "Elaborado a partir de semillas de cilantro de primera calidad, aportando un aroma agradable, sabor auténtico y calidad constante. Procesado con estricta higiene, ideal para fabricantes de alimentos y mezclas sazonadoras.",
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Rajasthan y Madhya Pradesh, India",
          "availableForms": ["Polvo Fino", "Polvo Grueso", "Semillas Enteras de Cilantro"],
          "packaging": "Sacos de papel Kraft multicapa de 25 kg • Empaque personalizado disponible",
          "purity": "Calidad Premium de Exportación • Higiénicamente Procesado",
          "grade": "Grado Exportación • Limpieza Mecánica",
          "minOrder": "500 Kilogramos"
        }
      },
      "s-cumin": {
        "name": "Comino en Polvo (Cumin Powder)",
        "desc": "Molido finamente a partir de semillas seleccionadas de comino premium, ofreciendo un aroma terroso profundo, calidez y frescura natural. Ampliamente demandado para sazonadores, procesado de alimentos y exportación.",
        "details": {
          "applications": "• Procesamiento de Alimentos\n• Mezclas de Especias\n• Sazonadores y Condimentos\n• Alimentos Listos para Comer\n• Salsas\n• Snacks"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Gujarat y Rajasthan, India",
          "availableForms": ["Polvo Fino", "Molienda Media", "Mallas Personalizadas"],
          "packaging": "Sacos Kraft multicapa de 25 kg • Empaque minorista y a granel",
          "purity": "Calidad Premium de Exportación • Procesamiento Higiénico",
          "grade": "Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "s-blackpepper": {
        "name": "Pimienta Negra (Black Pepper)",
        "desc": "Nuestra pimienta negra procede de granos seleccionados reconocidos por su aroma penetrante, pungencia intensa y rico perfil de sabor. Ideal para gastronomía, mezclas de especias, industria farmacéutica y nutracéutica.",
        "details": {
          "applications": "• Procesamiento de Alimentos\n• Mezclas de Especias\n• Sazonadores\n• Marinadas\n• Industria Farmacéutica\n• Suplementos Nutracéuticos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Kerala y Karnataka, India",
          "availableForms": ["Pimienta Negra Entera", "Pimienta Quebrada", "Pimienta Molida", "Molienda Gruesa"],
          "packaging": "Sacos Kraft de 25 kg • Empaques a granel y al por menor",
          "purity": "Probado en Laboratorio NABL • Humedad según especificación",
          "grade": "Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "s-cardamom": {
        "name": "Cardamomo Verde (Cardamom)",
        "desc": "Cardamomo verde premium de las regiones más prestigiosas de la India, con aroma exquisito, sabor inconfundible y color verde natural vibrante. Apto para repostería, confitería, bebidas, infusiones y formulaciones ayurvédicas.",
        "details": {
          "applications": "• Industria Alimentaria\n• Mezclas de Especias\n• Panadería y Repostería\n• Confitería\n• Bebidas y Tés\n• Farmacéutica\n• Ayurveda"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Idukki, Kerala, India",
          "availableForms": ["Cardamomo Verde Entero", "Semillas de Cardamomo", "Cardamomo en Polvo"],
          "packaging": "Sacos Kraft multicapa de 25 kg • Empaque minorista y mayorista disponible",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Cardamomo Verde Bold (Extra Grande)",
          "minOrder": "200 Kilogramos"
        }
      },
      "s-cloves": {
        "name": "Clavos de Olor (Cloves)",
        "desc": "Clavos de olor seleccionados por su intenso aroma, sabor concentrado y elevado contenido de eugenol natural. Procesados higiénicamente y con calidad asegurada para gastronomía, medicina y exportación.",
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Kerala y Tamil Nadu, India",
          "availableForms": ["Clavo en Polvo", "Clavo en Trozos", "Clavos Enteros"],
          "packaging": "Sacos Kraft multicapa de 25 kg • Empaque personalizado",
          "purity": "Calidad Premium de Exportación • Higiénicamente Procesado",
          "grade": "Clavos Enteros Seleccionados a Mano",
          "minOrder": "200 Kilogramos"
        }
      },
      "s-cinnamon": {
        "name": "Canela (Cinnamon)",
        "desc": "Canela premium obtenida de zonas de cultivo selectas, con aroma naturalmente dulce, sabor suave y calidad superior. Excelente para panadería, bebidas, confitería, farmacia y comercio internacional.",
        "details": {
          "applications": "• Procesamiento de Alimentos\n• Panadería\n• Confitería\n• Bebidas\n• Mezclas de Especias\n• Farmacéutica\n• Ayurveda"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Kerala y Tamil Nadu, India",
          "availableForms": ["Ramas Enteras (Quills)", "Ramas Quebradas", "Canela en Polvo", "Chips de Canela"],
          "packaging": "Sacos Kraft multicapa de 25 kg • Empaque personalizado",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Ramas Finas Grado Alba",
          "minOrder": "500 Kilogramos"
        }
      },
      "s-nutmeg": {
        "name": "Nuez Moscada (Nutmeg)",
        "desc": "Nuez moscada premium seleccionada por su aroma rico, sabor cálido y frescura natural. Apta para repostería, bebidas, confitería y formulaciones de bienestar.",
        "details": {
          "applications": "• Procesamiento Alimentario\n• Panadería y Repostería\n• Confitería\n• Bebidas\n• Mezclas de Especias\n• Farmacéutica\n• Ayurveda"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Kerala, India",
          "availableForms": ["Nuez Moscada Entera", "Nuez Moscada en Polvo", "Nuez Moscada Quebrada"],
          "packaging": "Sacos Kraft multicapa de 25 kg • Empaque a medida",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Nuez Moscada Entera Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "s-staranise": {
        "name": "Anís Estrellado (Star Anise)",
        "desc": "Especia aromática premium de inconfundible forma estrellada y sabor dulce similar al regaliz. Cuidadosamente recolectada y secada para garantizar frescura y calidad óptima.",
        "details": {
          "applications": "• Gastronomía\n• Mezclas de Especias\n• Productos Herbales\n• Bebidas y Licores\n• Industria Farmacéutica"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Arunachal Pradesh y Noreste de la India",
          "availableForms": ["Entero", "Quebrado", "Polvo"],
          "packaging": "Sacos Kraft de 25 kg • Empaque personalizado disponible",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Anís Estrellado Entero Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "s-fennel": {
        "name": "Semillas de Hinojo (Fennel Seeds)",
        "desc": "Semillas de hinojo seleccionadas de las mejores regiones de la India, con aroma dulce natural, sabor refrescante y color verde característico.",
        "details": {
          "applications": "• Procesamiento de Alimentos\n• Mezclas de Especias\n• Panadería y Confitería\n• Infusiones y Bebidas\n• Productos Herbales\n• Ayurveda"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Rajasthan y Gujarat, India",
          "availableForms": ["Semillas Enteras de Hinojo", "Hinojo en Polvo", "Hinojo Triturado"],
          "packaging": "Sacos Kraft de 25 kg • Empaque minorista y a granel",
          "purity": "Calidad Premium de Exportación • Higiénicamente Procesado",
          "grade": "Semillas de Hinojo Verde Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "s-mustard": {
        "name": "Semillas de Mostaza (Mustard Seeds)",
        "desc": "Semillas de mostaza selectas de la India, con penetrante aroma, pungencia natural y calidad superior garantizada.",
        "details": {
          "applications": "• Industria Alimentaria\n• Mezclas de Especias\n• Encurtidos\n• Condimentos y Salsas\n• Extracción de Aceite\n• Sazonadores"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Rajasthan y Uttar Pradesh, India",
          "availableForms": ["Semillas de Mostaza Enteras", "Mostaza en Polvo", "Mostaza Triturada"],
          "packaging": "Sacos Kraft de 25 kg • Empaque personalizado",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Semillas de Mostaza Enteras Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "s-bayleaves": {
        "name": "Hojas de Laurel (Bay Leaves)",
        "desc": "Hojas de laurel con aroma distintivo, suave sabor terroso y frescura natural. Ideales para caldos, arroces, curris y mezclas de especias.",
        "details": {
          "applications": "• Procesamiento de Alimentos\n• Mezclas de Especias\n• Sopas y Caldos\n• Curris y Guisados\n• Platos de Arroz / Biryani\n• Sazonadores\n• Productos Herbales"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Uttarakhand y Himachal Pradesh, India",
          "availableForms": ["Hojas Enteras de Laurel", "Hojas Trituradas", "Laurel en Polvo"],
          "packaging": "Sacos Kraft de 25 kg • Empaque a granel",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "s-garammasala": {
        "name": "Garam Masala",
        "desc": "Mezcla tradicional formulada con especias enteras seleccionadas para aportar un aroma enriquecido, sabor equilibrado y autenticidad india culinaria.",
        "details": {
          "applications": "• Cocina Diaria\n• Curris\n• Guisados y Salsas\n• Marinadas\n• Snacks\n• Comidas Preparadas\n• Industria Alimentaria"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Molienda Gruesa", "Mezclas Personalizadas"],
          "packaging": "Sacos Kraft de 25 kg • Empaque minorista y a granel",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Mezcla de Especias Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "s-mixedspice": {
        "name": "Mezclas de Especias Personalizadas (Mixed Spice Blends)",
        "desc": "Mezclas sazonadoras diseñadas para fabricantes de alimentos, restaurantes y marcas comerciales, con aroma homogéneo y máxima frescura.",
        "details": {
          "applications": "• Procesamiento de Alimentos\n• Mezclas Listas para Cocinar\n• Sazonadores\n• Marinadas\n• Snacks\n• Salsas\n• Gastronomía y Hostelería"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Molienda Gruesa", "Mezclas Personalizadas"],
          "packaging": "Sacos Kraft de 25 kg • Marca privada disponible",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Mezcla de Especias Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "s-kalamasala": {
        "name": "Kala Masala (Masala Negro Tradicional)",
        "desc": "Auténtica mezcla tradicional de Maharashtra elaborada con especias enteras tostadas a fuego lento, sin rellenos ni adulterantes, proporcionando un color oscuro profundo y aroma ahumado característico.",
        "details": {
          "applications": "• Curris y guisos tradicionales de Maharashtra\n• Preparaciones de verduras\n• Misal, usal y zunka\n• Vada pav y comida callejera\n• Arroces y pulao\n• Legumbres y dhal\n• Cocinas de hoteles y restaurantes\n• Alimentos listos para cocinar\n• Fabricación de condimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Maharashtra, India",
          "availableForms": ["Polvo Fino", "Molienda Media", "Mallas Personalizadas"],
          "packaging": "Empaque minorista y a granel: 20 g • 50 g • 100 g • 200 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg",
          "purity": "Pura Mezcla Auténtica • Sin Rellenos ni Adulteraciones",
          "grade": "Grado Alimentario Premium • Grado Exportación • Comercial/Industrial",
          "minOrder": "200 Kilogramos"
        }
      },

      /* ==================== 2. DEHYDRATED VEGETABLE POWDERS ==================== */
      "vp-beetroot": {
        "name": "Remolacha en Polvo (Beetroot Powder)",
        "desc": "Elaborado a partir de remolachas selectas, ofreciendo un vibrante color carmesí natural, sabor dulce característico y alto contenido de nutrientes. Ideal para bebidas, repostería y formulaciones nutracéuticas.",
        "details": {
          "applications": "• Alimentos Saludables\n• Bebidas e Infusiones\n• Batidos y Smoothies\n• Repostería\n• Procesamiento de Alimentos\n• Nutracéuticos\n• Colorante Alimentario Natural"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Mallas Personalizadas"],
          "packaging": "Sacos Kraft de 25 kg • Empaque minorista y a granel",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-tomatopowder": {
        "name": "Tomate en Polvo (Tomato Powder)",
        "desc": "Tomate deshidratado en polvo de alta solubilidad elaborado con tomates maduros seleccionados. Conserva intacto el aroma, sabor umami natural y licopeno.",
        "details": {
          "applications": "• Sopas y Cremas\n• Salsas\n• Kétchup\n• Sazonadores\n• Snacks\n• Comidas Instantáneas\n• Guisos\n• Productos de Panadería\n• Formulación Nutracéutica\n• Industria de Alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Mallas Personalizadas"],
          "packaging": "1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a medida",
          "purity": "100% Puro Tomate - Sin colorantes, sabores ni conservantes artificiales.",
          "grade": "Grado Alimentario / Calidad de Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-potato": {
        "name": "Patata / Papa en Polvo (Potato Powder)",
        "desc": "Elaborado con patatas selectas, con textura suave, sabor natural y excelente capacidad ligante para sopas, purés, aperitivos y panadería.",
        "details": {
          "applications": "• Industria Alimentaria\n• Sopas\n• Salsas\n• Snacks y Aperitivos\n• Panadería\n• Mezclas Instantáneas\n• Comidas Preparadas"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Mallas Personalizadas"],
          "packaging": "Sacos Kraft de 25 kg • Empaque minorista y mayorista",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-garlic": {
        "name": "Ajo en Polvo (Garlic Powder)",
        "desc": "Ajo puro en polvo con intenso aroma, sabor penetrante y excelente solubilidad para sazonadores, embutidos, aderezos y snacks.",
        "details": {
          "applications": "• Procesamiento Alimentario\n• Sazonadores\n• Mezclas de Especias\n• Salsas\n• Snacks\n• Comidas Listas para Servir\n• Panadería Salada"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Polvo Grueso", "Mallas a Medida"],
          "packaging": "Sacos Kraft de 25 kg • Empaque personalizado",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-ginger": {
        "name": "Jengibre en Polvo (Ginger Powder)",
        "desc": "Jengibre seco en polvo elaborado a partir de rizomas limpios de primera calidad, con aroma picante y calidez natural para gastronomía, tés e industria farmacéutica.",
        "details": {
          "applications": "• Industria Alimentaria\n• Bebidas e Infusiones\n• Panadería y Galletas\n• Mezclas de Especias\n• Sazonadores\n• Nutracéuticos\n• Ayurveda"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Polvo Grueso", "Mallas a Medida"],
          "packaging": "Sacos Kraft de 25 kg • Empaque personalizado",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-onion": {
        "name": "Cebolla en Polvo (Onion Powder)",
        "desc": "Cebolla en polvo de sabor dulce y punzante equilibrado, idónea para sopas, salsas, sazonadores y productos horneados.",
        "details": {
          "applications": "• Procesamiento de Alimentos\n• Sazonadores\n• Mezclas de Especias\n• Sopas\n• Salsas\n• Snacks\n• Comidas Listas para Servir"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Polvo Grueso", "Mallas a Medida"],
          "packaging": "Sacos Kraft de 25 kg • Empaque personalizado",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-spinach": {
        "name": "Espinaca en Polvo (Spinach Powder)",
        "desc": "Hojas frescas de espinaca suavemente deshidratadas y micronizadas para retener su color verde intenso, clorofila, hierro y fibra dietética.",
        "details": {
          "applications": "• Nutracéuticos y Suplementos\n• Batidos Verdes y Bebidas Funcionales\n• Sopas y Salsas\n• Panadería y Pastelería\n• Pastas, Fideos y Comidas Preparadas\n• Sazonadores y Mezclas de Especias\n• Alimentos Instantáneos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Mallas Personalizadas"],
          "packaging": "Sacos Kraft de 25 kg • Empaque minorista y mayorista",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-carrot": {
        "name": "Zanahoria en Polvo (Carrot Powder)",
        "desc": "Zanahorias frescas deshidratadas y molidas finamente para preservar su dulzura natural, betacaroteno y micronutrientes.",
        "details": {
          "applications": "• Suplementos y Nutracéuticos\n• Sopas y Salsas\n• Panadería y Galletas\n• Mezclas Instantáneas\n• Formulaciones de Alimentos Infantiles\n• Batidos Saludables\n• Pastas y Snacks\n• Sazonadores"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Mallas a Medida"],
          "packaging": "Sacos Kraft de 25 kg • Empaque minorista y a granel",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-cabbage": {
        "name": "Col en Polvo (Cabbage Powder)",
        "desc": "Col blanca deshidratada y procesada a malla fina para conservar su sabor y propiedades nutricionales en aplicaciones de caldos, pastas y alimentos preparados.",
        "details": {
          "applications": "• Sopas y Caldos\n• Mezclas de Especias y Sazonadores\n• Alimentos Instantáneos\n• Comidas Listas para Cocinar\n• Panadería y Galletas Saladas\n• Snacks\n• Formulaciones Nutracéuticas\n• Pastas y Fideos Rápidos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Mallas a Medida bajo Pedido"],
          "packaging": "Sacos Kraft de 25 kg • Empaque personalizado",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-moringa": {
        "name": "Vaina de Moringa en Polvo (Drumstick Pod Powder)",
        "desc": "Polvo elaborado a partir de vainas tiernas de moringa cuidadosamente deshidratadas para preservar su sabor y rica densidad mineral.",
        "details": {
          "applications": "• Sopas y Guisados\n• Sazonadores\n• Mezclas Instantáneas\n• Alimentos Preparados\n• Galletas y Panadería\n• Snacks Saludables\n• Alimentos Funcionales"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Mallas Personalizadas"],
          "packaging": "Sacos Kraft de 25 kg • Empaque personalizado",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-greenchilli": {
        "name": "Chile Verde en Polvo (Green Chilli Powder)",
        "desc": "Chile verde fresco deshidratado y pulverizado para retener su picante fresco, aroma herbal y color verde natural sin colorantes.",
        "details": {
          "applications": "• Sopas y Salsas\n• Sazonadores y Especias\n• Mezclas Instantáneas\n• Comidas Preparadas\n• Snacks Salados\n• Alimentos Congelados"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Mallas Personalizadas"],
          "packaging": "Sacos Kraft de 25 kg • Empaque minorista y a granel",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-corianderleaf": {
        "name": "Hojas de Cilantro en Polvo (Coriander Leaf Powder)",
        "desc": "Hojas de cilantro frescas deshidratadas y molidas con esmero para preservar su aroma herbal fresco y color verde brillante.",
        "details": {
          "applications": "• Sopas y Cremas\n• Sazonadores\n• Mezclas Instantáneas\n• Snacks Salados\n• Marinadas y Vinagretas\n• Industria de Alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Mallas Personalizadas"],
          "packaging": "Sacos Kraft de 25 kg • Empaque personalizado",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "vp-mintpowder": {
        "name": "Menta en Polvo (Mint Powder)",
        "desc": "Hojas de menta seleccionadas deshidratadas naturalmente para mantener su característico frescor aromático y propiedades saludables.",
        "details": {
          "applications": "• Sazonador Culinario\n• Mezclas de Especias\n• Bebidas y Tés Herbales\n• Chutneys y Salsas\n• Snacks\n• Repostería\n• Nutracéuticos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Molienda Media", "Mallas a Medida"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 10 kg • 20 kg • 25 kg • Empaque a medida",
          "purity": "100% Pura Menta en Polvo - Sin colorantes, conservantes ni aromas artificiales.",
          "grade": "Grado Alimentario / Calidad de Exportación",
          "minOrder": "100 Kilogramos"
        }
      },

      /* ==================== 3. DEHYDRATED FRUIT POWDERS ==================== */
      "fp-banana": {
        "name": "Plátano en Polvo (Banana Powder)",
        "desc": "Elaborado a partir de plátanos maduros seleccionados, deshidratados suavemente y molidos finamente para conservar su dulzura natural, aroma y valor nutricional. Ampliamente utilizado en alimentos, bebidas, repostería, nutracéutica y nutrición infantil.",
        "details": {
          "applications": "• Suplementos y Nutracéuticos\n• Alimentos Infantiles y Papillas\n• Batidos y Bebidas Funcionales\n• Panadería y Repostería\n• Productos Lácteos y Helados\n• Mezclas Instantáneas\n• Cereales de Desayuno\n• Industria de Alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Mallas Personalizadas bajo Pedido"],
          "packaging": "Sacos Kraft multicapa de 25 kg • Empaque minorista y a granel",
          "purity": "Calidad Premium de Exportación • Procesado Higiénicamente",
          "grade": "Grado Alimentario Premium",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-mango": {
        "name": "Mango en Polvo (Mango Powder)",
        "desc": "Elaborado a partir de mangos maduros de primera calidad, deshidratados suavemente y molidos para retener su dulzura natural, aroma tropical, color radiante y riqueza vitamínica. Ideal para bebidas, helados y repostería.",
        "details": {
          "applications": "• Mezclas para Bebidas y Batidos\n• Panadería y Pastelería\n• Lácteos y Helados\n• Suplementos y Nutracéuticos\n• Postres y Alimentos Preparados\n• Cereales de Desayuno\n• Industria de Procesamiento de Alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Huertos de Ratnagiri y Sur de la India",
          "availableForms": ["Polvo Fino", "Mallas a Medida"],
          "packaging": "Bolsas de aluminio al vacío dentro de cajas máster",
          "purity": "Atomizado a partir de 100% pulpa de fruta orgánica",
          "grade": "Grado A para Alimentos y Bebidas",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-pineapple": {
        "name": "Piña en Polvo (Pineapple Powder)",
        "desc": "Piña atomizada (spray-dried) a partir de piñas maduras selectas para preservar su sabor tropical, aroma frutal, color dorado y bromelina natural. Ampliamente demandada en bebidas, repostería y suplementos.",
        "details": {
          "applications": "• Mezclas de Bebidas y Batidos\n• Suplementos y Nutracéuticos\n• Panadería y Confitería\n• Lácteos y Heladería\n• Mezclas Instantáneas\n• Postres Frutales\n• Cereales de Desayuno\n• Industria Alimentaria"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "Kerala y Noreste de la India",
          "availableForms": ["Polvo Fino Atomizado (Spray-Dried)", "Polvo Liofilizado (Freeze-Dried)", "Mallas a Medida"],
          "packaging": "Sacos Kraft de 25 kg con bolsa de polietileno de grado alimentario • Envasado al vacío en aluminio para exportación • Empaque minorista disponible.",
          "purity": "100% Pura Fruta de Piña • Sin colorantes artificiales • Sin conservantes • Sin azúcar añadida",
          "grade": "Grado Premium para Alimentos y Bebidas",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-papaya": {
        "name": "Papaya en Polvo (Papaya Powder)",
        "desc": "Polvo de papaya deshidratada de primera calidad obtenido a partir de fruta madura seleccionada. Se procesa con máxima higiene para mantener su color, sabor dulce y enzimas digestivas naturales (papaína).",
        "details": {
          "applications": "• Formulaciones de Alimentos y Bebidas\n• Batidos, Licuados y Bebidas Saludables\n• Panadería y Confitería\n• Postres y Mezclas Instantáneas\n• Salsas, Aderezos y Mezclas Sazonadoras\n• Nutracéuticos y Alimentos Funcionales\n• Industria de Ingredientes Alimentarios"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Granulometría personalizada bajo pedido", "Empaque a granel / marca blanca"],
          "packaging": "• Bolsas doypack de 100 g / 250 g / 500 g / 1 kg • Sacos a granel de 5 kg / 10 kg / 20 kg / 25 kg • Bolsas laminadas aptas para alimentos",
          "purity": "100% Pura Papaya en Polvo • Sin colorantes ni conservantes artificiales",
          "grade": "Grado Alimentario / Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-guava": {
        "name": "Guayaba en Polvo (Guava Powder)",
        "desc": "Elaborado a partir de guayabas maduras seleccionadas, atomizadas para preservar su aroma tropical dulce, color natural y alta concentración de Vitamina C y fibra dietética.",
        "details": {
          "applications": "• Bebidas y Batidos\n• Suplementos y Nutracéuticos\n• Panadería y Pastelería\n• Lácteos y Helados\n• Postres Frutales\n• Cereales de Desayuno\n• Alimentos Funcionales"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India (Maharashtra y Andhra Pradesh)",
          "availableForms": ["Polvo Fino Atomizado", "Polvo Liofilizado bajo Pedido", "Mallas a Medida"],
          "packaging": "Sacos Kraft de 25 kg con forro alimentario • Bolsas de aluminio al vacío para exportación • Empaque minorista disponible",
          "purity": "100% Pura Guayaba en Polvo • Sin aditivos • Sin azúcar añadida",
          "grade": "Grado Premium para Alimentos y Bebidas",
          "minOrder": "500 Kilogramos"
        }
      },
      "fp-pomegranate": {
        "name": "Granada en Polvo (Pomegranate Powder)",
        "desc": "Elaborado a partir de granadas maduras atomizadas para preservar su color rubí característico, sabor afrutado y alta concentración de polifenoles y antioxidantes naturales.",
        "details": {
          "applications": "• Bebidas y Mezclas para Batidos\n• Nutracéuticos y Salud Celular\n• Panadería y Confitería\n• Helados y Yogures\n• Mezclas Instantáneas\n• Cereales y Barras Energéticas\n• Industria de Procesamiento de Alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India (Maharashtra y Gujarat)",
          "availableForms": ["Polvo Fino Atomizado", "Polvo Liofilizado bajo Pedido", "Mallas a Medida"],
          "packaging": "Sacos Kraft de 25 kg con bolsa de grado alimentario • Empaque al vacío en aluminio",
          "purity": "100% Pura Fruta de Granada • Sin colorantes ni conservantes",
          "grade": "Grado Premium para Alimentos y Bebidas",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-amla": {
        "name": "Amla en Polvo (Indian Gooseberry Powder)",
        "desc": "Polvo de Amla pura deshidratada (grosella espinosa india) de calidad superior. Conserva su característico sabor ácido-astringente y su excepcional contenido de Vitamina C natural y taninos antioxidantes.",
        "details": {
          "applications": "• Bebidas de Salud y Bienestar\n• Batidos Verdes y Mezclas Funcionales\n• Formulaciones Ayurvédicas y Herbales\n• Nutracéuticos y Suplementos Dietéticos\n• Tés e Infusiones\n• Cosmética y Cuidado Capilar"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino de Amla", "Granulometría a medida", "Suministro a granel y marca blanca"],
          "packaging": "Bolsas de 100 g / 250 g / 500 g / 1 kg • Sacos de 5 kg / 10 kg / 20 kg / 25 kg • Sacos Kraft con bolsa interior",
          "purity": "100% Polvo de Amla — Libre de colorantes, sabores y conservantes artificiales",
          "grade": "Grado Alimentario / Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-strawberry": {
        "name": "Fresa en Polvo (Strawberry Powder)",
        "desc": "Polvo de fresa deshidratada de máxima calidad obtenido de fresas frescas cosechadas a mano. Retiene el sabor aromático, color rojo apetecible y la frescura natural de la fruta.",
        "details": {
          "applications": "• Batidos, Licuados y Bebidas Saludables\n• Mezclas de Bebidas Instantáneas\n• Pastelería y Confitería\n• Helados, Yogures y Lácteos\n• Chocolatería y Postres\n• Barras de Cereales y Granola\n• Rellenos Frutales y Salsas\n• Formulaciones Nutracéuticas"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India (Huertos de Mahabaleshwar)",
          "availableForms": ["Polvo Fino de Fresa", "Granulometría a medida", "Marca privada disponible"],
          "packaging": "Doypack de 100 g a 1 kg • Sacos a granel de 5 kg a 25 kg • Bolsas laminadas aptas para alimentos",
          "purity": "100% Pura Fresa — Libre de colorantes, saborizantes y conservantes",
          "grade": "Grado Alimentario / Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-apple": {
        "name": "Manzana en Polvo (Apple Powder)",
        "desc": "Manzana pura deshidratada y micropulverizada a partir de manzanas frescas selectas. Aporta el sabor frutal natural, aroma dulce y fibra soluble (pectina) para aplicaciones culinarias y de salud.",
        "details": {
          "applications": "• Batidos y Bebidas\n• Panadería, Bizcochos y Repostería\n• Postres, Helados y Yogures\n• Cereales y Granola\n• Alimentos Infantiles\n• Nutracéuticos\n• Rellenos y Compotas"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India (Himachal Pradesh y Cachemira)",
          "availableForms": ["Polvo Fino de Manzana", "Granulometría personalizada", "Suministro a granel"],
          "packaging": "Bolsas de 100 g / 250 g / 500 g / 1 kg • Sacos de 5 kg / 10 kg / 20 kg / 25 kg",
          "purity": "100% Pura Fruta de Manzana",
          "grade": "Grado Alimentario / Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-orange": {
        "name": "Naranja en Polvo (Orange Powder)",
        "desc": "Polvo de naranja natural obtenido de naranjas selectas, reteniendo su inconfundible aroma cítrico, acidez dulce y frescura característica. Apto para bebidas, panadería y suplementos.",
        "details": {
          "applications": "• Batidos y Bebidas Refrescantes\n• Panadería, Tartas y Confitería\n• Bebidas Instantáneas en Polvo\n• Helados y Yogures\n• Salsas y Vinagretas Cítricas\n• Sazonadores y Glaseados\n• Alimentos Funcionales"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India (Huertos de Nagpur)",
          "availableForms": ["Polvo Fino de Naranja", "Granulometría personalizada", "Marca privada"],
          "packaging": "Bolsas de 100 g a 1 kg • Sacos de 5 kg a 25 kg • Sacos Kraft con barrera hermética",
          "purity": "100% Naranja en Polvo — Sin aditivos sintéticos",
          "grade": "Grado Alimentario / Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-lemon": {
        "name": "Limón en Polvo (Lemon Powder)",
        "desc": "Limón deshidratado en polvo de gran pureza elaborado con limones frescos. Aporta un perfil cítrico limpio, pungencia ácida refrescante y alta solubilidad para alimentos y bebidas.",
        "details": {
          "applications": "• Bebidas Instantáneas y Limonadas\n• Bebidas de Bienestar e Infusiones\n• Postres, Helados y Mousses\n• Salsas, Aderezos y Marinadas\n• Mezclas de Especias y Sazonadores Salados\n• Snacks y Panadería"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino de Limón", "Granulometría a medida", "Empaque comercial"],
          "packaging": "Bolsas de 100 g a 1 kg • Sacos máster de 5 kg a 25 kg",
          "purity": "100% Puro Limón en Polvo — Sin colorantes ni conservantes",
          "grade": "Grado Alimentario / Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-dragonfruit": {
        "name": "Pitahaya / Fruta del Dragón en Polvo (Dragon Fruit Powder)",
        "desc": "Polvo natural de pitahaya obtenido a partir de frutas maduras mediante deshidratación controlada para preservar su color fucsia resplandeciente, antioxidantes y delicada dulzura.",
        "details": {
          "applications": "• Smoothies y Bowls\n• Bebidas y Cócteles\n• Repostería y Glaseados\n• Postres y Heladería\n• Confitería\n• Nutracéuticos\n• Colorante Alimentario Natural Rosa/Fucsia"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Polvo Liofilizado"],
          "packaging": "Empaques alimentarios de 1 kg • 5 kg • 10 kg • 25 kg • Empaque personalizado para exportación",
          "purity": "100% Pura Fruta de Pitahaya — Sin colorantes ni conservantes artificiales",
          "grade": "Grado Alimentario / Calidad de Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-jackfruit": {
        "name": "Yaca en Polvo (Jackfruit Powder)",
        "desc": "Polvo de yaca natural elaborado con frutos maduros seleccionados. Se lava, procesa y seca para conservar su aroma dulce tropical, textura y bondades nutricionales.",
        "details": {
          "applications": "• Panadería y Repostería\n• Batidos y Bebidas Exóticas\n• Postres, Helados y Flanes\n• Mezclas Nutricionales\n• Preparaciones Instantáneas"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India (Regiones productoras selectas)",
          "availableForms": ["Polvo Fino", "Polvo Liofilizado"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg • Empaque resistente a la humedad para exportación",
          "purity": "100% Pura Yaca • Sin aromas ni conservantes añadidos",
          "grade": "Grado Alimentario • Grado Exportación • Apto para B2B e industria",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-chikoo": {
        "name": "Chikoo / Zapote en Polvo (Chikoo / Sapota Powder)",
        "desc": "Polvo de zapote chico (chikoo) madurado naturalmente. Retiene la dulzura acaramelada, notas malteadas y micronutrientes característicos de esta apreciada fruta tropical.",
        "details": {
          "applications": "• Batidos y Malteadas\n• Bebidas Lácteas\n• Postres Tradicionales\n• Helados\n• Panadería y Pastelería\n• Mezclas de Nutrición\n• Saborizante Natural"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Polvo Liofilizado"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 25 kg • Empaque a granel",
          "purity": "100% Puro Chikoo en Polvo • Libre de aditivos sintéticos",
          "grade": "Grado Alimentario • Grado Premium • Calidad de Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-coconut": {
        "name": "Coco en Polvo (Coconut Powder)",
        "desc": "Polvo de coco premium procesado a partir de cocos maduros seleccionados, conservando su textura sedosa, aroma exquisito, grasas saludables (MCT) y sabor auténtico.",
        "details": {
          "applications": "• Pastelería y Panadería\n• Confitería y Bombones\n• Dulces y Postres\n• Chocolates\n• Curris y Platos Tradicionales\n• Bebidas de Leche de Coco\n• Mezclas Instantáneas"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Granulometría personalizable según requerimiento"],
          "packaging": "Sacos de PP de 25 kg con bolsa interior • Marca blanca y empaque minorista disponible",
          "purity": "100% Coco • Sin colorantes ni conservantes añadidos",
          "grade": "Grado Alimentario • Calidad de Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-fig": {
        "name": "Higo en Polvo (Fig Powder)",
        "desc": "Polvo de higo elaborado con higos secados naturalmente. Ofrece la riqueza de fibra soluble, dulzura delicada y nutrientes minerales del higo en una presentación en polvo muy versátil.",
        "details": {
          "applications": "• Batidos y Smoothies\n• Malteadas y Bebidas de Avena\n• Panadería Integral y Galletas\n• Confitería\n• Postres\n• Bebidas Saludables\n• Alimentos Infantiles y Papillas"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Polvo Liofilizado"],
          "packaging": "Sacos de 25 kg aptos para alimentos con forro interior • Empaque a medida",
          "purity": "100% Puro Higo en Polvo • Sin azúcares añadidos • Sin colorantes ni conservantes",
          "grade": "Grado Alimentario • Calidad de Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "fp-watermelon": {
        "name": "Sandía en Polvo (Watermelon Powder)",
        "desc": "Sandía 100% natural deshidratada bajo temperaturas controladas para salvaguardar su frescura, color rosado natural, citrulina y dulzura frutal característica.",
        "details": {
          "applications": "• Batidos y Bebidas Deportivas\n• Mezclas Instantáneas para Bebidas\n• Postres y Sorbetes\n• Repostería\n• Formulaciones Nutracéuticas\n• Cosmética y Cuidado de la Piel"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Polvo Liofilizado"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque personalizado",
          "purity": "100% Sandía en Polvo, libre de aditivos artificiales • Pureza típica: ≥99%",
          "grade": "Grado Alimentario • Calidad de Exportación",
          "minOrder": "100 Kilogramos"
        }
      },

      /* ==================== 4. MORINGA PRODUCTS ==================== */
      "m-leaf-powder": {
        "name": "Polvo de Hoja de Moringa (Moringa Leaf Powder)",
        "desc": "Polvo micronizado de hojas seleccionadas de Moringa oleifera. Ideal para aplicaciones en nutrición, bebidas funcionales, bienestar y herbolaria.",
        "details": {
          "applications": "• Batidos y Bebidas Verdes\n• Bebidas Nutricionales\n• Suplementos Dietéticos y Bienestar\n• Alimentos Funcionales\n• Caldos, Cremas y Sazonadores\n• Nutracéuticos\n• Formulaciones Herbales"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Malla Personalizada", "Polvo a Granel"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg y 25 kg",
          "purity": "100% Polvo Puro de Hoja de Moringa",
          "grade": "Grado Alimentario / Grado Exportación",
          "minOrder": "200 Kilogramos"
        }
      },
      "m-leaf-flakes": {
        "name": "Hojuelas de Hoja de Moringa (Moringa Leaf Flakes)",
        "desc": "Hojas de moringa cuidadosamente deshidratadas y trituradas en hojuelas manteniendo su color verde vivo y fresco aroma herbal.",
        "details": {
          "applications": "• Tés e Infusiones Herbales\n• Sopas y Caldos\n• Sazonadores Culinarios\n• Preparaciones Alimenticias\n• Productos Nutricionales\n• Mezclas Nutracéuticas"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Hojuelas Secas", "Corte a Medida"],
          "packaging": "100 g a 25 kg",
          "purity": "100% Pura Moringa",
          "grade": "Grado Alimentario / Grado Exportación",
          "minOrder": "200 Kilogramos"
        }
      },
      "m-tea": {
        "name": "Té de Moringa (Moringa Tea)",
        "desc": "Hojas seleccionadas y cortadas para infusión herbal pura o como base para mezclas de té bienestar de alta calidad.",
        "details": {
          "applications": "• Mezclas de Té Herbal\n• Bebidas de Bienestar\n• Bolsitas de Té (Pyramid / Standard)\n• Té a Granel en Hebra\n• Bebidas Funcionales Listas para Beber"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Hojas Sueltas", "Corte para Bolsitas (Cut & Sifted)", "Grado Pirámide"],
          "packaging": "Bolsas para venta minorista, bolsitas de té y sacos a granel",
          "purity": "100% Pura Moringa",
          "grade": "Grado Alimentario / Grado Exportación",
          "minOrder": "200 Kilogramos"
        }
      },
      "m-seed-powder": {
        "name": "Polvo de Semilla de Moringa (Moringa Seed Powder)",
        "desc": "Polvo fino obtenido de semillas seleccionadas de moringa, apto para aplicaciones nutracéuticas, cosméticas y de purificación según requerimientos del comprador.",
        "details": {
          "applications": "• Formulaciones Nutracéuticas\n• Alimentos Funcionales\n• Investigación y Desarrollo de Ingredientes\n• Formulaciones Herbales Tradicionales"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo Fino", "Especificaciones a Medida"],
          "packaging": "1 kg, 5 kg, 10 kg y 25 kg",
          "purity": "100% Pura Moringa",
          "grade": "Grado Alimentario / Industrial según aplicación",
          "minOrder": "200 Kilogramos"
        }
      },
      "m-seeds": {
        "name": "Semillas de Moringa (Moringa Seeds)",
        "desc": "Semillas de moringa enteras, limpiadas y clasificadas procedentes de la India, ideales para siembra, extracción de aceite o aplicaciones industriales.",
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Semillas Enteras", "Semillas Limpias y Calibradas"],
          "packaging": "1 kg, 5 kg, 10 kg, 25 kg y empaque mayorista personalizado",
          "purity": "100% Pura Moringa",
          "grade": "Grado Exportación",
          "minOrder": "200 Kilogramos"
        }
      },
      "m-seed-oil": {
        "name": "Aceite de Semilla de Moringa (Moringa Seed Oil / Ben Oil)",
        "desc": "Aceite prensado en frío de semillas de moringa, con excepcional estabilidad oxidativa, rico en ácido oleico y muy apreciado en cosmética de alta gama.",
        "details": {
          "applications": "• Cosmética Facial y Corporal\n• Cuidado de la Piel y Antienvejecimiento\n• Tratamientos Capilares y Sérums\n• Jabones Artesanales y Aceites de Masaje\n• Formulaciones de Aceites Botánicos Puros"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Aceite Filtrado Prensado en Frío", "Grados Refinados según Especificación"],
          "packaging": "100 ml, 250 ml, 500 ml, 1 L, 5 L y tambores a granel",
          "purity": "100% Puro Aceite de Moringa",
          "grade": "Grado Cosmético / Grado Industrial",
          "minOrder": "200 Kilogramos"
        }
      },
      "m-leaf-extract": {
        "name": "Extracto de Hoja de Moringa (Moringa Leaf Extract)",
        "desc": "Extracto concentrado de hoja de moringa estandarizado para su uso en cápsulas, comprimidos y alimentos funcionales.",
        "details": {
          "applications": "• Nutracéuticos\n• Suplementos Dietéticos\n• Alimentos Funcionales\n• Fórmulas Botánicas\n• Concentrados para Bebidas"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Extracto en Polvo", "Especificaciones Estandarizadas a Medida"],
          "packaging": "1 kg, 5 kg, 10 kg y 25 kg",
          "purity": "100% Pura Moringa",
          "grade": "Grado Nutracéutico / Grado Alimentario",
          "minOrder": "200 Kilogramos"
        }
      },
      "m-capsules": {
        "name": "Cápsulas y Comprimidos de Moringa (Moringa Capsules / Tablets)",
        "desc": "Suplementos dietéticos de moringa elaborados conforme a normativas de buenas prácticas de manufactura (GMP) para marcas comerciales.",
        "details": {
          "applications": "• Suplementos Dietéticos\n• Productos de Bienestar Diario\n• Marcas Propias de Nutracéuticos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Cápsulas Vegetales", "Comprimidos"],
          "packaging": "Frascos, botes y cajas blíster",
          "purity": "100% Pura Moringa",
          "grade": "Grado Suplemento Dietético",
          "minOrder": "100 Kilogramos"
        }
      },

      /* ==================== 5. SEEDS CATEGORY ==================== */
      "sd-flax": {
        "name": "Semillas de Lino / Linaza (Flax Seeds)",
        "desc": "Semillas de lino (Linum usitatissimum) valoradas por su sobresaliente aporte nutricional de ácidos grasos Omega-3 (ALA), fibra dietética soluble e insoluble, proteínas vegetales y lignanos. Cuidadosamente limpiadas con tecnología óptica Sortex para cumplir con los estándares de pureza internacionales.",
        "details": {
          "applications": "• Panadería y Repostería Saludable\n• Cereales de Desayuno y Granola\n• Suplementos Nutricionales y Batidos\n• Prensado en Frío de Aceite de Linaza\n• Piensos y Nutrición Animal\n• Procesamiento de Alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Semillas de Lino Enteras", "Linaza Marrón", "Linaza Dorada", "Harina/Polvo de Linaza", "Aceite Prensado en Frío"],
          "packaging": "Sacos de PP de 25 kg y 50 kg • Sacos de papel Kraft aptos para alimentos • Big Bags (500-1000 kg) • Empaque minorista disponible",
          "purity": "• 99% a 99.99% • Humedad: Máximo 8%",
          "grade": "Limpieza Mecánica • Selección Óptica Sortex • Calidad de Exportación",
          "minOrder": "500 Kilogramos"
        }
      },
      "sd-pumpkin": {
        "name": "Semillas de Calabaza (Pumpkin Seeds / Pepitas)",
        "desc": "Pepitas de calabaza comestibles de primera selección, ricas en magnesio, zinc, grasas monoinsaturadas y proteínas vegetales. Limpias, calibradas y listas para su consumo directo, tostado o incorporación en productos horneados.",
        "details": {
          "applications": "• Snacks Saludables y Frutos Secos\n• Panadería y Bollería Fina\n• Granolas y Barritas Energéticas\n• Topping para Ensaladas y Sopas\n• Nutracéuticos\n• Prensado de Aceite de Calabaza\n• Industria Alimentaria",
          "keyFeatures": "• Ricas en Proteínas y Grasas Saludables\n• Fuente Óptima de Magnesio y Zinc\n• Calibre Uniforme y Alta Pureza\n• Procesadas Higiénicamente\n• Estándar de Calidad de Exportación\n• Suministro a Granel con Empaque a Medida"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Semillas con Cáscara", "Pepitas Peladas (Kernels GWS / Shine Skin)", "Crudas", "Tostadas"],
          "packaging": "Bolsas de 10 kg y 25 kg • Sacos de PP de 50 kg • Big Bags • Empaque al por menor",
          "purity": "• 99% a 99.99% • Humedad: Máximo 8%",
          "grade": "Sortex Cleaned • Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "sd-sesame": {
        "name": "Semillas de Sésamo / Ajonjolí (Sesame Seeds)",
        "desc": "Semillas de sésamo (Sesamum indicum) reconocidas por su elevado rendimiento de aceite, sabor tostado exquisito, calcio, hierro y antioxidantes naturales (sesamol). Limpiadas por clasificación óptica para satisfacer las especificaciones más exigentes de tahini, panadería y exportación.",
        "details": {
          "applications": "• Panadería, Bagels y Hamburguesas\n• Elaboración de Tahini y Halva\n• Extracción de Aceite Comestible\n• Snacks y Barritas de Sésamo\n• Mezclas de Especias (Zaatar, Furikake)\n• Cocina Asiática y Fusión\n• Alimentos Saludables"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Sésamo Blanco Natural", "Sésamo Blanco Pelado (Hulled)", "Sésamo Negro", "Sésamo Marrón", "Sésamo Tostado", "Aceite de Sésamo"],
          "packaging": "Sacos de 10 kg, 25 kg y 50 kg • Bolsas laminadas HDPE • Sacos Kraft • Big Bags",
          "purity": "• 99% a 99.99% • Humedad: Máx. 8% • Impurezas: Máx. 1%",
          "grade": "Sortex Cleaned • Calidad de Exportación",
          "minOrder": "500 Kilogramos"
        }
      },
      "sd-sunflower": {
        "name": "Semillas de Girasol (Sunflower Seeds)",
        "desc": "Pipetones y pepitas de girasol (Helianthus annuus) seleccionados por su exquisito sabor a fruto seco y alto contenido de Vitamina E, grasas insaturadas cardiosaludables y proteínas.",
        "details": {
          "applications": "• Snacks Saludables\n• Panadería Integral y Repostería\n• Muesli, Granola y Cereales\n• Barritas Nutricionales\n• Ensaladas y Platos Gourmet\n• Extracción de Aceite de Girasol\n• Alimentación de Aves y Mascotas",
          "keyFeatures": "• Ricas en Vitamina E y Grasas Saludables\n• Alto Contenido de Proteína y Fibra\n• Tamaño Homogéneo y Calidad Superior\n• Procesadas Bajo Estricta Higiene\n• Cumplimiento con Normas Internacionales de Exportación"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Semillas con Cáscara", "Pepitas Peladas (Kernels)", "Crudas", "Tostadas", "Tostadas Saladas", "Aceite de Girasol"],
          "packaging": "Sacos de 10 kg, 25 kg y 50 kg • Bolsas Kraft • Big Bags",
          "purity": "• 99% a 99.99% • Humedad: Máx. 8% • Impurezas: Máx. 1%",
          "grade": "Sortex Cleaned • Grado Exportación",
          "minOrder": "500 Kilogramos"
        }
      },
      "sd-chia": {
        "name": "Semillas de Chía (Chia Seeds)",
        "desc": "Semillas de chía (Salvia hispanica) de altísima densidad nutricional, ricas en ácidos grasos Omega-3, fibra soluble mucilaginosa, calcio, fósforo y antioxidantes. Producto natural sin gluten, limpio y libre de impurezas.",
        "details": {
          "applications": "• Superalimentos y Batidos\n• Bebidas con Chía y Zumos Funcionales\n• Panadería Sin Gluten\n• Granolas y Cereales\n• Barritas Energéticas\n• Púdines y Postres Saludables\n• Suplementos Dietéticos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Chía Negra Entera", "Chía Blanca Entera", "Chía Orgánica", "Harina/Polvo de Chía", "Aceite de Chía"],
          "packaging": "Bolsas de 10 kg y 25 kg • Sacos Kraft • Big Bags • Empaque minorista disponible",
          "purity": "• 99% a 99.99% • Humedad: Máx. 8% • Impurezas: Máx. 1%",
          "grade": "Sortex Cleaned • Calidad de Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "sd-watermelon": {
        "name": "Semillas de Sandía (Watermelon Seeds)",
        "desc": "Pepitas de sandía (Citrullus lanatus) comestibles, altamente nutritivas y reconocidas por su elevado contenido proteico, minerales esenciales (magnesio, hierro) y grasas buenas. Muy demandadas en repostería tradicional, aperitivos y confitería.",
        "details": {
          "applications": "• Snacks Saludables y Aperitivos Tostados\n• Panadería y Confitería\n• Barritas Energéticas y Mezclas de Frutos Secos\n• Cereales y Muesli\n• Topping de Ensaladas\n• Dulces Tradicionales Indios (Mithai)\n• Suplementos y Nutrición Deportiva"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Con Cáscara", "Pepitas Peladas (Kernels)", "Crudas", "Tostadas", "Saladas", "Aceite de Semilla de Sandía"],
          "packaging": "Sacos de 10 kg, 25 kg y 50 kg • Sacos Kraft • Big Bags",
          "purity": "• 99% a 99.99% • Humedad: Máx. 8% • Impurezas: Máx. 1%",
          "grade": "Sortex Cleaned • Calidad de Exportación",
          "minOrder": "100 Kilogramos"
        }
      },
      "sd-basil": {
        "name": "Semillas de Albahaca / Sabja (Basil Seeds / Sabja)",
        "desc": "Semillas de albahaca dulce (Ocimum basilicum), popularmente conocidas como semillas de Sabja. Apreciadas por sus propiedades refrescantes ayurvédicas, fibra gelatinosa hidrofílica, hierro y antioxidantes. Utilizadas en bebidas, postres y control de peso.",
        "details": {
          "applications": "• Bebidas Funcionales y Refrescantes\n• Falooda y Postres Tradicionales\n• Batidos Detox\n• Cobertura para Helados y Yogures\n• Panadería Saludable\n• Suplementos de Fibra y Control de Peso\n• Industria de Alimentos y Bebidas"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Semillas de Albahaca Enteras (Sabja)", "Semillas Negras Limpias", "Limpieza Mecánica", "Sortex Cleaned", "Orgánicas", "Polvo de Semilla de Albahaca"],
          "packaging": "Sacos de 10 kg y 25 kg • Sacos de papel Kraft • Empaque al por menor disponible",
          "purity": "• 99% a 99.99% • Humedad: Máx. 8% • Impurezas: Máx. 1%",
          "grade": "Sortex Cleaned • Grado Exportación",
          "minOrder": "100 Kilogramos"
        }
      },

      /* ==================== 6. DEHYDRATED VEGETABLES ==================== */
      "dv-onion": {
        "name": "Cebolla Deshidratada (Dehydrated Onion)",
        "desc": "Cebolla deshidratada de calidad premium elaborada a partir de cebollas frescas cuidadosamente seleccionadas. La deshidratación retiene el sabor y aroma característicos de la cebolla, proporcionando una larga vida útil y facilidad de almacenamiento.",
        "details": {
          "applications": "• Utilizada ampliamente en la industria de procesamiento de alimentos, comidas instantáneas, sopas, salsas, caldos, mezclas sazonadoras, snacks, comidas preparadas, mezclas de especias, hoteles, restaurantes y fabricación industrial de alimentos."
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – procedente de reconocidas regiones de cultivo de cebolla",
          "availableForms": ["Hojuelas de Cebolla Deshidratada", "Cebolla Picada (Chopped)", "Cebolla Minced", "Gránulos de Cebolla", "Cebolla en Polvo"],
          "packaging": "Envases de 5 kg, 10 kg, 20 kg y 25 kg aptos para uso alimentario o embalaje a granel personalizado con forro interior antihumedad",
          "purity": "100% Pura Cebolla • Mantiene su sabor y aroma natural",
          "grade": "Grado alimentario, calidad de exportación • Cortes y especificaciones a medida",
          "minOrder": "100 Kilogramos"
        }
      },
      "dv-garlic": {
        "name": "Ajo Deshidratado (Dehydrated Garlic)",
        "desc": "El ajo deshidratado se produce a partir de dientes de ajo frescos y seleccionados que se limpian, cortan, secan y procesan en condiciones higiénicas. Conserva el aroma característico, sabor y beneficios nutricionales del ajo fresco con una prolongada estabilidad en almacén.",
        "details": {
          "applications": "• Industria de Alimentos Procesados\n• Mezclas de Especias y Sazonadores\n• Comidas Listas para Servir y Listas para Cocinar\n• Sopas, Cremas y Salsas\n• Snacks y Aperitivos Salados\n• Fideos y Pastas Instantáneas\n• Productos Cárnicos y Embutidos\n• Encurtidos y Marinadas\n• Servicios de Restauración y Catering"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India (Abastecimiento de Gujarat, Madhya Pradesh y Rajasthan)",
          "availableForms": ["Hojuelas de Ajo (Flakes)", "Ajo Minced", "Gránulos de Ajo", "Ajo en Polvo", "Ajo Picado (Chopped)", "Ajo Kibbled"],
          "packaging": "Bolsas de polietileno de 10 kg • Cajas de cartón corrugado de 20 kg • Sacos de HDPE de 25 kg • Sacos de papel Kraft con forro interior • Marca privada y empaque a granel",
          "purity": "100% Puro Ajo • Procesado Higiénicamente",
          "grade": "Grado Exportación Premium • Grado A • Grado Estándar • Especificaciones Personalizadas",
          "minOrder": "100 Kilogramos"
        }
      },
      "dv-ginger": {
        "name": "Jengibre Deshidratado (Dehydrated Ginger)",
        "desc": "Jengibre deshidratado de primera calidad obtenido a partir de rizomas frescos seleccionados. Higiénicamente procesado y secado para preservar su aroma natural, pungencia cálida, color y propiedades digestivas.",
        "details": {
          "applications": "• Mezclas de especias y fabricación de masalas\n• Tés de jengibre y bebidas instantáneas\n• Sopas, salsas y guisos\n• Repostería, galletas y confitería\n• Alimentos listos para consumir\n• Sazonadores y snacks\n• Fórmulas herbales y de bienestar\n• Industria alimentaria e ingredientes"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India — procedente de regiones selectas y procesado con estricta higiene",
          "availableForms": ["Jengibre en Polvo", "Hojuelas de Jengibre", "Gránulos de Jengibre", "Rebanadas de Jengibre", "Cortes / Trozos de Jengibre"],
          "packaging": "1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Empaque personalizado con marca privada disponible",
          "purity": "Color, aroma y sabor homogéneos • Producto deshidratado de baja humedad",
          "grade": "Grado Exportación Premium • Grado Alimentario • Certificados y análisis de laboratorio disponibles",
          "minOrder": "100 Kilogramos"
        }
      },
      "dv-tomato": {
        "name": "Tomate Deshidratado (Dehydrated Tomato)",
        "desc": "Tomates de calidad superior cuidadosamente seleccionados, lavados, cortados y deshidratados en condiciones controladas para preservar su color rojo natural, sabor umami, aroma y licopeno.",
        "details": {
          "applications": "• Empleado en sopas, salsas, caldos, comidas instantáneas, toppings de pizza, pastas, sazonadores, platos preparados, aperitivos y mezclas de especias.",
          "shelfLifeStorage": "• Vida útil: Generalmente de 12 a 18 meses almacenado en lugar fresco, seco y en empaque hermético.\n• Almacenamiento: Conservar alejado de la luz solar directa y la humedad."
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Hojuelas de Tomate", "Rebanadas de Tomate", "Gránulos de Tomate", "Tomate en Polvo", "Trozos de Tomate"],
          "packaging": "Sacos o cajas máster de 10 kg / 20 kg / 25 kg con forro interior apto para alimentos • Empaque a medida",
          "purity": "100% Puro Tomate • Conserva color, sabor, aroma y nutrientes naturales",
          "grade": "Grado Alimentario / Grado Exportación (Especificaciones adaptables al comprador)",
          "minOrder": "100 Kilogramos"
        }
      },
      "dv-carrot": {
        "name": "Zanahoria Deshidratada (Dehydrated Carrot)",
        "desc": "Elaborada a partir de zanahorias frescas y seleccionadas que se lavan, clasifican, cortan y deshidratan suavemente para eliminar el agua preservando su color anaranjado natural, dulzura y betacaroteno.",
        "details": {
          "applications": "• Sopas, cremas y caldos\n• Alimentos instantáneos y listos para servir\n• Mezclas de especias y sazonadores\n• Fideos, pastas y platos preparados\n• Snacks y panadería salada\n• Alimentos infantiles y papillas\n• Industria de alimentos y catering"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Hojuelas de Zanahoria", "Gránulos de Zanahoria", "Zanahoria en Polvo", "Rebanadas de Zanahoria", "Cubos de Zanahoria (Dices)"],
          "packaging": "Empaque de 100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, y sacos a granel de 20-25 kg • Empaque para exportación",
          "purity": "Deshidratada Suavemente • Conserva Color y Sabor Natural",
          "grade": "Grado Alimentario Premium • Grado Estándar • Grado Industrial • Especificaciones Personalizables",
          "minOrder": "100 Kilogramos"
        }
      },
      "dv-beetroot": {
        "name": "Remolacha Deshidratada (Dehydrated Beetroot)",
        "desc": "Elaborada a partir de remolacha fresca de primera calidad, lavada, rebanada y deshidratada en condiciones higiénicas para retener su intenso color rubí, sabor terroso dulce y nitratos bioactivos.",
        "details": {
          "applications": "• Industria de Alimentos y Bebidas\n• Sopas, Cremas y Caldos\n• Panadería y Pastelería\n• Batidos, Jugos y Bebidas Saludables\n• Mezclas de Sazonadores\n• Colorante Alimentario Natural Rojo/Púrpura\n• Comidas Instantáneas y Snacks\n• Formulaciones Nutracéuticas"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India — abastecimiento de regiones agrícolas selectas procesadas bajo control higiénico",
          "availableForms": ["Hojuelas de Remolacha", "Remolacha en Polvo", "Gránulos de Remolacha", "Rebanadas de Remolacha", "Cubos de Remolacha (Dices)"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Sacos para exportación con bolsa interior de polietileno",
          "purity": "Procesamiento Higiénico Controlado • Retiene Color y Aroma Natural",
          "grade": "Grado Alimentario • Grado Exportación • Grado Premium disponible bajo pedido",
          "minOrder": "100 Kilogramos"
        }
      },
      "dv-spinach": {
        "name": "Espinaca Deshidratada (Dehydrated Spinach)",
        "desc": "Espinaca fresca rigurosamente lavada, clasificada y deshidratada para eliminar el contenido hídrico preservando su color verde vivo, sabor vegetal, hierro y clorofila.",
        "details": {
          "applications": "• Hojuelas de Espinaca\n• Gránulos de Espinaca\n• Espinaca en Polvo\n• Espinaca Picada (Chopped)\n• Espinaca Triturada (Crushed)",
          "storage": "• Almacenar en lugar fresco y seco, protegido de la luz solar directa y la humedad."
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India — procedente de cultivos selectos procesados con higiene estricta",
          "availableForms": ["Hojuelas de Espinaca", "Gránulos de Espinaca", "Espinaca en Polvo", "Espinaca Picada", "Espinaca Triturada"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Empaque a granel a medida del comprador",
          "purity": "Color Verde Intenso y Sabor Natural Preservado",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "dv-cabbage": {
        "name": "Col / Repollo Deshidratado (Dehydrated Cabbage)",
        "desc": "Elaborado con col blanca fresca y de calidad, lavada, cortada y secada para otorgar una gran estabilidad de almacenamiento y practicidad culinaria sin necesidad de refrigeración.",
        "details": {
          "applications": "• Sopas instantáneas y mezclas deshidratadas\n• Fideos, pastas y comidas preparadas\n• Encurtidos y conservas\n• Mezclas de especias y sazonadores\n• Caldos y bases para guisos\n• Snacks deshidratados\n• Panadería salada\n• Restauración y procesamiento industrial"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – procesado higiénicamente a partir de col selecta",
          "availableForms": ["Hojuelas", "Gránulos", "Polvo", "Tiras / Rebanadas", "Cubos"],
          "packaging": "5 kg, 10 kg, 20 kg, 25 kg, 50 kg • Empaque personalizado disponible",
          "purity": "Limpio, Cortado y Deshidratado • Preserva Sabor y Color Natural",
          "grade": "Grado Alimentario • Grado Exportación • Grado Premium • Especificaciones a Medida",
          "minOrder": "100 Kilogramos"
        }
      },

      /* ==================== 7. DEHYDRATED FRUITS ==================== */
      "df-banana": {
        "name": "Rebanadas de Plátano Deshidratado (Banana Slices)",
        "desc": "Preparado a partir de plátanos maduros seleccionados y deshidratados suavemente para reducir la humedad mientras se conserva el aroma dulce natural, sabor, color y micronutrientes.",
        "details": {
          "applications": "• Cereales de desayuno\n• Granola y muesli\n• Mezclas de frutos secos (Trail mixes)\n• Productos de panadería y repostería\n• Confitería y chocolates\n• Snacks saludables\n• Batidos\n• Postres\n• Alimentos infantiles\n• Procesamiento de alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – cultivado en zonas plataneras de excelencia.",
          "availableForms": ["Rebanadas", "Chips", "Cubos (Dices)", "Trozos", "Hojuelas", "Polvo"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a granel",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-mango": {
        "name": "Rebanadas de Mango Deshidratado (Mango Slices)",
        "desc": "Elaborado a partir de mangos maduros seleccionados para crear un ingrediente estable y delicioso que conserva el inconfundible aroma tropical, color dorado y textura masticable.",
        "details": {
          "applications": "• Snacks y tentempiés\n• Mezclas de frutos secos\n• Cereales y granolas\n• Panadería y pastelería\n• Confitería\n• Postres y helados\n• Batidos y smoothies\n• Bebidas de frutas\n• Preparados e ingredientes frutales\n• Procesamiento de alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – cosechado en plantaciones de renombre.",
          "availableForms": ["Hojuelas", "Tiras", "Trozos", "Polvo", "Rebanadas", "Cubos", "Trozos Gruesos (Chunks)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a medida",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-pineapple": {
        "name": "Rebanadas de Piña Deshidratada (Pineapple Slices)",
        "desc": "Procesado a partir de piñas maduras bajo deshidratación térmica controlada para ofrecer un ingrediente frutal con sabor agridulce equilibrado y aroma tropical intacto.",
        "details": {
          "applications": "• Panadería y pastelería\n• Confitería\n• Cereales y muesli\n• Granola\n• Mezclas de frutos secos\n• Postres y tartas\n• Snacks\n• Bebidas\n• Mezclas de frutas\n• Yogures y lácteos\n• Industria alimentaria"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – procedente de plantaciones selectas de piña.",
          "availableForms": ["Hojuelas", "Trozos Gruesos (Chunks)", "Polvo", "Rebanadas", "Cubos", "Trozos Medianos"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a granel",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-apple": {
        "name": "Rebanadas de Manzana Deshidratada (Apple Slices)",
        "desc": "Elaboradas con manzanas frescas limpias y calibradas, deshidratadas con esmero para brindar un snack crujiente y sabroso con notas frutales auténticas.",
        "details": {
          "applications": "• Cereales y muesli\n• Granola\n• Panadería y repostería\n• Confitería\n• Mezclas de frutos secos\n• Mezclas para tés e infusiones\n• Postres\n• Compotas y rellenos frutales\n• Salsas\n• Industria alimentaria"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – obtenido de huertos de manzanas seleccionados.",
          "availableForms": ["Hojuelas", "Trozos", "Polvo", "Rebanadas", "Cubos", "Trozos Medianos"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque personalizado",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-papaya": {
        "name": "Rebanadas de Papaya Deshidratada (Papaya Slices)",
        "desc": "Papaya madura seleccionada deshidratada suavemente para otorgar una textura masticable agradable y un perfil dulce natural ideal para mezclas de cereales y aperitivos.",
        "details": {
          "applications": "• Panadería y repostería\n• Confitería\n• Mezclas de frutas deshidratadas\n• Cereales y muesli\n• Granola\n• Mezclas de frutos secos\n• Postres\n• Snacks saludables\n• Bebidas\n• Fabricación de alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – abastecimiento de regiones productoras líderes de papaya.",
          "availableForms": ["Hojuelas", "Trozos", "Polvo", "Rebanadas", "Cubos (Dices)", "Tiras", "Cubitos pequeños"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a granel",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-strawberry": {
        "name": "Rebanadas de Fresa Deshidratada (Strawberry Slices)",
        "desc": "Fresas maduras seleccionadas y secadas cuidadosamente para obtener un ingrediente frutal de intenso color rojo y sabor dulce-ácido placentero.",
        "details": {
          "applications": "• Cereales y muesli\n• Granola\n• Panadería y repostería\n• Confitería\n• Chocolates y bombones\n• Postres y tartas\n• Yogures y lácteos\n• Helados\n• Batidos y smoothies\n• Aperitivos y snacks\n• Bebidas e infusiones"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – procedente de huertos de fresas selectos.",
          "availableForms": ["Hojuelas", "Mitades (Halves)", "Polvo", "Rebanadas", "Cubos", "Trozos", "Trituradas"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque personalizado",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-guava": {
        "name": "Rebanadas de Guayaba Deshidratada (Guava Slices)",
        "desc": "Guayaba madura deshidratada cuidadosamente para crear un ingrediente estable en anaquel con su inconfundible fragancia tropical, fibra y textura carnosa.",
        "details": {
          "applications": "• Snacks saludables\n• Mezclas de frutas secas\n• Cereales y muesli\n• Granola\n• Panadería\n• Confitería\n• Bebidas e infusiones\n• Postres\n• Batidos\n• Industria de alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – cultivada en regiones reconocidas por su guayaba premium.",
          "availableForms": ["Hojuelas", "Trozos Gruesos", "Polvo", "Rebanadas", "Cubos", "Trozos"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a granel",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-Orange": {
        "name": "Rodajas de Naranja Deshidratada (Orange Slices)",
        "desc": "Rodajas enteras de naranja deshidratadas cuidadosamente para conservar la cáscara aromática, pulpa cítrica y apariencia brillante. Ideales para cócteles, tés y decoración gourmet.",
        "details": {
          "applications": "• Tés e infusiones\n• Bebidas y coctelería gourmet\n• Panadería y pastelería\n• Confitería y chocolates\n• Postres\n• Cereales y muesli\n• Mezclas de aperitivos\n• Decoración y guarnición de platillos\n• Salsas cítricas\n• Sazonadores"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – cosechada en huertos cítricos selectos.",
          "availableForms": ["Hojuelas", "Ruedas / Rodajas Enteras (Wheels)", "Polvo", "Rebanadas", "Ralladura (Zest)", "Trozos", "Cáscara (Peel)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque personalizado",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-Lemon": {
        "name": "Rodajas de Limón Deshidratado (Lemon Slices)",
        "desc": "Rodajas de limón seleccionadas y deshidratadas para brindar un toque cítrico aromático y punzante en tés, bebidas, marinadas y alta gastronomía.",
        "details": {
          "applications": "• Infusiones, tés y tisanas\n• Bebidas y coctelería\n• Panadería y repostería\n• Confitería\n• Sazonadores y mezclas botánicas\n• Salsas y vinagretas\n• Marinadas para pescados y carnes\n• Postres y glaseados\n• Guarnición gastronómica\n• Fabricación de alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – cultivado en zonas productoras de limón de calidad.",
          "availableForms": ["Rebanadas", "Ruedas Enteras", "Trozos", "Ralladura (Zest)", "Cáscara", "Hojuelas", "Polvo"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a medida",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-Watermelon": {
        "name": "Rebanadas de Sandía Deshidratada (Watermelon Slices)",
        "desc": "Sandía natural deshidratada bajo control térmico para ofrecer un bocado frutal dulce y ligero apto para snacks y aplicaciones de confitería.",
        "details": {
          "applications": "• Snacks de frutas saludables\n• Mezclas de frutos secos\n• Cereales y muesli\n• Granola\n• Confitería\n• Panadería\n• Postres\n• Bebidas\n• Mezclas frutales\n• Procesamiento de alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – procedente de cosechas selectas de sandía.",
          "availableForms": ["Rebanadas", "Cubos (Dices)", "Cuadraditos", "Trozos", "Hojuelas", "Polvo"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a granel",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-Jackfruit": {
        "name": "Rebanadas de Yaca Deshidratada (Jackfruit Slices)",
        "desc": "Yaca madura deshidratada cuidadosamente para proporcionar un snack exótico con su textura fibrosa masticable y dulce aroma tropical.",
        "details": {
          "applications": "• Snacks y tentempiés\n• Mezclas de frutos secos\n• Cereales y granolas\n• Panadería\n• Confitería\n• Postres\n• Mezclas frutales\n• Bebidas\n• Industria alimentaria"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – seleccionada en huertos tradicionales de yaca.",
          "availableForms": ["Rebanadas", "Trozos Gruesos (Chunks)", "Trozos", "Cubos", "Hojuelas", "Triturada", "Polvo"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a granel",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-Amla": {
        "name": "Rebanadas de Amla Deshidratada (Amla Slices)",
        "desc": "Amla (grosella espinosa india) secada con esmero para suministrar un snack botánico tradicional con sabor ácido-astringente característico y abundante Vitamina C.",
        "details": {
          "applications": "• Productos herbales y ayurvédicos\n• Alimentos funcionales\n• Snacks saludables\n• Confitería medicinal\n• Bebidas e infusiones\n• Mezclas de té de bienestar\n• Preparados alimentarios dietéticos\n• Procesamiento de alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – recolectada en zonas de cultivo de amla pura.",
          "availableForms": ["Rebanadas", "Trozos", "Cubos", "Hojuelas", "Triturada", "Polvo"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a granel",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-Coconut": {
        "name": "Coco Deshidratado (Dehydrated Coconut)",
        "desc": "Coco maduro deshidratado procesado bajo condiciones controladas para reducir la humedad preservando su aroma dulce natural, contenido graso insaturado y sabor placentero.",
        "details": {
          "applications": "• Panadería y pastelería\n• Confitería y bombonería\n• Chocolates y barras de cereal\n• Cereales y granola\n• Postres y helados\n• Curris y gastronomía asiática\n• Snacks saludables\n• Industria alimentaria"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – procedente de plantaciones costeras de coco selectas.",
          "availableForms": ["Coco Desecado (Desiccated)", "Hojuelas (Flakes)", "Chips de Coco", "Tiras (Shreds)", "Rebanadas", "Cubos", "Polvo"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a granel",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-Kiwi": {
        "name": "Rebanadas de Kiwi Deshidratado (Kiwi Slices)",
        "desc": "Kiwi maduro deshidratado para brindar un bocado verde brillante con equilibrio dulce-ácido placentero y textura masticable.",
        "details": {
          "applications": "• Cereales y muesli\n• Granola\n• Mezclas de frutos secos\n• Panadería y repostería\n• Confitería\n• Postres y tartas\n• Yogures y helados\n• Batidos\n• Snacks saludables\n• Industria alimentaria"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – cultivado en valles de clima templado.",
          "availableForms": ["Rebanadas", "Cubos (Dices)", "Trozos", "Trozos Gruesos", "Hojuelas", "Triturado", "Polvo"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a granel",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },
      "df-Pomegranate": {
        "name": "Arilos de Granada Deshidratada (Pomegranate Arils)",
        "desc": "Granos (arilos) de granada madura deshidratados cuidadosamente para ofrecer un fruto seco con sabor agridulce concentrado y abundante carga antioxidante.",
        "details": {
          "applications": "• Cereales y muesli\n• Granola\n• Mezclas de frutos secos\n• Panadería y pastelería\n• Confitería y chocolates\n• Postres gourmet\n• Bebidas y cócteles\n• Mezclas para tés\n• Snacks saludables\n• Industria de alimentos"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India – procedente de huertos de granada selectos.",
          "availableForms": ["Arilos Enteros", "Semillas", "Trozos", "Hojuelas", "Triturada", "Polvo"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Empaque a granel",
          "purity": "Sin azúcares añadidos, sulfitos ni colorantes",
          "grade": "Grado Alimentario • Grado Exportación • Grado Industrial/Comercial",
          "minOrder": "100 Kilogramos"
        }
      },

      /* ==================== 8. PANCHGAVYA & GOMAY PRODUCTS ==================== */
      "pg-ganesh": {
        "name": "Ídolo de Ganesh en Gomay (Gomay Ganesh)",
        "desc": "El ídolo de Gomay Ganesh es una escultura elaborada artesanalmente utilizando estiércol de vaca autóctona sagrada (Gomay) y materiales botánicos naturales. Fusiona la artesanía tradicional india con un enfoque ecológico y sostenible para celebraciones festivas.",
        "details": {
          "applications": "• Festival de Ganesh Chaturthi\n• Adoración y puja en el hogar\n• Decoración para oficinas y áreas de trabajo\n• Celebraciones festivas\n• Regalos espirituales\n• Eventos ecológicos sostenibles",
          "benefits": "• Favorece celebraciones festivas con conciencia ecológica\n• Elaborado enteramente con materiales naturales y biodegradables\n• Producto artesanal tradicional de devoción\n• Ideal para obsequios y altares\n• Diseñado como alternativa sostenible a las figuras de yeso o plástico"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["2 Pulgadas", "3 Pulgadas", "7 Pulgadas", "Formatos y Diseños Personalizados"],
          "packaging": "Empaque individual protector • Cajas de regalo • Empaque a granel • Empaque de exportación",
          "purity": "Natural • Ecológico • Hecho a Mano",
          "grade": "Grado Tradicional",
          "minOrder": "100 Unidades"
        }
      },
      "pg-shreeyantra": {
        "name": "Gomay Shree Yantra",
        "desc": "El Gomay Shree Yantra es un objeto sagrado tradicional elaborado a partir de Gomay puro y aglutinantes vegetales, inspirado en la geometría sagrada y la espiritualidad védica.",
        "details": {
          "applications": "• Altares de oración y salas de puja\n• Decoración del hogar\n• Oficinas y centros de negocios\n• Templos y ashrams\n• Espacios de meditación y yoga\n• Regalos espirituales significativos",
          "benefits": "• Decoración espiritual tradicional y de alta vibración\n• Artesanía en materiales naturales biodegradables\n• Apto para armonizar espacios de meditación\n• Excelente opción para obsequios culturales\n• Elección decorativa respetuosa con el medio ambiente"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Tamaño Estándar", "Formato de Pared", "Formato de Mesa", "Diseños a Medida"],
          "packaging": "Empaque individual protector • Caja de regalo • Empaque a granel • Exportación",
          "purity": "Natural • Ecológico • Hecho a Mano",
          "grade": "Grado Tradicional",
          "minOrder": "100 Unidades"
        }
      },
      "pg-shubhlabh": {
        "name": "Gomay Shubh Labh",
        "desc": "Adornos tradicionales elaborados con Gomay que representan los símbolos sagrados de prosperidad y bienestar en la cultura india. Hechos a mano con devoción y materias primas ecológicas.",
        "details": {
          "applications": "• Decoración de la entrada principal del hogar\n• Salas de oración\n• Tiendas y comercios\n• Despachos y oficinas\n• Decoración de Diwali\n• Obsequios festivos",
          "benefits": "• Decoración auspiciosa tradicional\n• Ideal para ocasiones festivas y de prosperidad\n• Artesanía de origen natural\n• Adecuado para obsequios corporativos y personales\n• Alternativa decorativa biodegradable"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Set Shubh Labh", "Para Colgar en Pared", "Para Puertas", "Para Mesa", "Diseños Personalizados"],
          "packaging": "Empaque individual • Empaque de regalo • Sets completos • Empaque a granel",
          "purity": "Natural • Ecológico • Hecho a Mano",
          "grade": "Grado Tradicional",
          "minOrder": "100 Sets"
        }
      },
      "pg-mobilestand": {
        "name": "Soporte para Móvil en Gomay (Gomay Mobile Stand)",
        "desc": "Accesorio utilitario y ecológico elaborado a mano con Gomay y elementos naturales. Une la artesanía ancestral con la practicidad de la vida tecnológica moderna.",
        "details": {
          "applications": "• Soporte para teléfonos móviles y smartphones\n• Uso en el hogar\n• Escritorios de oficina\n• Decoración de estaciones de trabajo\n• Mesas de estudio\n• Regalos sostenibles y originales",
          "benefits": "• Producto práctico y funcional para el día a día\n• Artesanía basada en materiales orgánicos\n• Diseño tradicional y distintivo\n• Apto para entornos de oficina y hogar\n• Obsequio respetuoso con el medio ambiente"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Soporte Estándar", "Diseño Horizontal", "Diseño Vertical", "Formas Personalizadas"],
          "packaging": "Empaque individual protector • Caja de regalo • Empaque a granel • Exportación",
          "purity": "Natural • Ecológico • Hecho a Mano",
          "grade": "Grado Artesanal Tradicional",
          "minOrder": "100 Unidades"
        }
      },
      "pg-antiradiation": {
        "name": "Chip Anti-Radiación en Gomay (Gomay Anti-Radiation Chip)",
        "desc": "Pequeño accesorio natural elaborado con Gomay concebido para colocarse junto a dispositivos electrónicos (móviles, routers, portátiles) como complemento de estilo de vida ecológico y tradicional.",
        "details": {
          "applications": "• Teléfonos móviles\n• Computadoras portátiles\n• Estaciones de trabajo\n• Entornos del hogar y oficina\n• Obsequios conscientes",
          "benefits": "• Compacto, ligero y fácil de ubicar\n• Producto tradicional a base de Gomay natural\n• Accesorio de estilo de vida consciente\n• Concepto de producto respetuoso con la naturaleza\n• Excelente para regalar"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Redondo", "Cuadrado", "Formas Decorativas", "Diseños a Medida"],
          "packaging": "Bolsa individual • Caja individual • Empaque de regalo • Empaque a granel para exportación",
          "purity": "Natural • Ecológico • Hecho a Mano",
          "grade": "Grado Tradicional",
          "minOrder": "500 Unidades"
        }
      },
      "pg-dhoop": {
        "name": "Incienso Panchgavya Dhoop (Panchgavya Dhoop)",
        "desc": "Incienso tradicional aromático preparado a partir de ingredientes puros de Panchgavya, hierbas botánicas y resinas naturales. Inspirado en las prácticas védicas ancestrales para purificar el ambiente durante la oración y la meditación.",
        "details": {
          "applications": "• Oración y rituales de puja\n• Meditación y sesiones de yoga\n• Espacios de introspección\n• Templos y santuarios\n• Aromatización natural del hogar\n• Ceremonias espirituales\n• Rituales tradicionales",
          "benefits": "• Experiencia aromática pura y relajante\n• Ideal para espacios sagrados y de calma mental\n• Práctico y fácil de encender\n• Producto 100% natural sin sustancias químicas dañinas\n• Excelente para celebraciones y obsequios espirituales"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Varillas de Dhoop (Sticks)", "Conos de Dhoop", "Copas de Dhoop", "Pastillas de Dhoop", "Formatos a Medida"],
          "packaging": "10 uds • 20 uds • 50 uds • 100 uds • 250 g • 500 g • Empaque a granel para exportación",
          "purity": "Natural • Ecológico",
          "grade": "Grado Ritual y Meditativo",
          "minOrder": "200 Paquetes"
        }
      },
      "pg-diya": {
        "name": "Lámpara de Aceite Panchgavya (Panchgavya Diya)",
        "desc": "Diya tradicional moldeada a mano a partir de estiércol vacuno sagrado y componentes naturales de Panchgavya. Apta para iluminar festivales, oraciones, ceremonias religiosas y altares de devoción.",
        "details": {
          "applications": "• Fiesta de las Luces (Diwali)\n• Ritos de adoración y puja\n• Ceremonias religiosas\n• Templos y altares\n• Decoración del hogar\n• Regalos de festivales",
          "benefits": "• Idónea para celebraciones tradicionales y festivas\n• Hecha con materias primas naturales y biodegradables\n• Opción ecológica que nutre la tierra tras su uso\n• Perfecta para obsequiar en festividades\n• Decoración auténtica y significativa"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Diya Individual", "Set de Diyas", "Diyas Decorativas", "Sets de Regalo para Festivales", "Diseños Personalizados"],
          "packaging": "Pack individual • Sets de 2/4/6/12 • Cajas de regalo • Empaque a granel • Empaque festivo",
          "purity": "Natural • Ecológico • Hecho a Mano",
          "grade": "Grado Tradicional",
          "minOrder": "500 Unidades"
        }
      },
      "pg-havansamagri": {
        "name": "Panchgavya Havan Samagri",
        "desc": "Mezcla tradicional sagrada para rituales de fuego sagrado (Havan, Yagna y Homa), elaborada con ingredientes botánicos selectos, hierbas aromáticas, maderas sagradas y derivados puros de Panchgavya.",
        "details": {
          "applications": "• Havan y ceremonias de fuego\n• Yagna y rituales védicos\n• Celebraciones de puja\n• Ceremonias religiosas y consagración\n• Uso en templos\n• Ritos tradicionales",
          "benefits": "• Auténtica formulación ritual tradicional\n• Ingredientes botánicos naturales seleccionados\n• Especialmente preparada para ceremonias de fuego sagrado"
        },
        "pricing": "Contactar a la Mesa Comercial",
        "spec": {
          "origin": "India",
          "availableForms": ["Polvo", "Gránulos", "Mezcla Herbal Gruesa", "Mezcla Tradicional de Havan", "Formulaciones Personalizadas"],
          "packaging": "500 g • 1 kg • 5 kg • Sacos de 25 kg a granel",
          "purity": "Natural • Pura Mezcla Ritual Sagrada",
          "grade": "Grado Ritual • Grado Exportación",
          "minOrder": "200 Kilogramos"
        }
      }
    }
  }
};
