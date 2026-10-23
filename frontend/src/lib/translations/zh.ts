import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// 见证主题中文翻译字典 (Topic Translations Mapping in Simplified Chinese)
const TOPIC_TRANSLATIONS_ZH: Record<string, string> = {
  "All": "全部",
  "Addiction": "成瘾戒断",
  "ADHD": "注意力缺陷多动（ADHD）",
  "Aggression": "攻击性情绪",
  "Agitation": "烦躁不安",
  "Alertness": "警觉敏锐与清醒",
  "Allergies": "过敏体质",
  "Anger": "愤怒易怒",
  "Ankle Ache": "脚踝酸痛",
  "Anxiety": "焦虑症",
  "Anxity": "焦虑不安",
  "Arguing": "好争辩好争执",
  "Attention": "专注力",
  "Autism": "自闭谱系调理",
  "Back pain": "背痛腰酸",
  "Balance": "身心平衡",
  "Behavioral patterns": "行为模式重塑",
  "Bitterness": "怨恨苦涩",
  "Bloating": "腹胀胀气",
  "Blood pressure": "血压调节",
  "Blood sugar": "血糖稳定",
  "Body aches": "全身酸痛",
  "Body itching": "身体瘙痒",
  "Breathing difficulty": "呼吸困难不畅",
  "Calm": "心平气和",
  "Calmness": "平静安详",
  "Cold": "感冒风寒",
  "Concentration": "注意力集中",
  "Confidence": "自信心树立",
  "Confusion": "迷茫困惑",
  "Consultation": "专业咨询",
  "Control": "自控力提升",
  "Course": "疗程规划",
  "Covid": "新冠康复",
  "CP": "脑瘫康复辅助（CP）",
  "Crying": "爱哭脆弱",
  "Dementia": "认知障碍认知症",
  "Depression": "抑郁情绪",
  "Detachment": "超脱释然",
  "Diabetes": "糖尿病调护",
  "Disinterested": "缺乏兴趣缺乏动力",
  "Disrespect": "叛逆不敬",
  "Emergency": "应急急救",
  "Emoions": "情绪疏导",
  "Emotion": "情绪管理",
  "Emotional connection": "情感连接",
  "Emotional Imbalance": "情绪失衡",
  "Emotions": "情绪状态",
  "Enthusiastic": "重燃热情",
  "Epilepsy": "癫痫身心安抚",
  "Exhaustion": "身心力竭精疲力竭",
  "Extra marital affair": "婚姻情感危机",
  "Extreme stress": "极端重压",
  "Facial patches": "面部斑点与暗沉",
  "Fear": "恐惧胆怯",
  "Fears": "各类恐惧症",
  "Fever": "发烧体热",
  "Food poisoning": "食物中毒调理",
  "Grateful": "感恩之心",
  "Guilt": "内疚自责",
  "Hair loss": "脱发脱落",
  "Hairfall": "掉发脱发",
  "Happiness": "幸福快乐感",
  "Headache": "偏头痛头痛",
  "Hyper": "过度亢奋多动",
  "Illusion": "幻觉幻念",
  "Impatient": "急躁不耐烦",
  "Improve cource": "疗程成效进展",
  "Insomnia": "失眠障碍",
  "Interactive": "互动交流",
  "Kidney stone": "肾结石辅助调理",
  "Knee arthritis": "膝关节炎",
  "Knee operation": "膝关节术后复健",
  "Lack of motivation": "缺乏动力惰性",
  "Loss of cartilage": "软骨磨损",
  "Low BP": "低血压改善",
  "Low confidence": "缺乏自信自卑",
  "Maigrain": "偏头痛",
  "Medicine": "辅助调理",
  "Menopause": "更年期综合症",
  "Mental issues": "心理情绪困扰",
  "Migraine": "偏头痛调理",
  "Mouth burning sensation": "口腔灼热感",
  "Mouth swollen": "口腔肿胀",
  "Negativity": "负面消极心态",
  "Not Stepping": "行动停滞退缩",
  "OCD": "强迫症（OCD）",
  "Overtired": "过度疲劳劳累",
  "Pain": "疼痛缓解",
  "Panic attacks": "惊恐发作",
  "Past trauma": "过往心理创伤",
  "Patience": "耐心修养",
  "Physical issues": "躯体不适症状",
  "Positive": "积极正向能量",
  "Quick response": "快速显效",
  "Regret": "懊悔遗憾",
  "Relationship issues": "人际与伴侣关系困扰",
  "Relationship probelms": "亲密关系难题",
  "Remedies": "自然调理方案",
  "Remedy": "自然疗法配方",
  "Remedy result": "调理见效反馈",
  "Rescue": "紧急平复",
  "Rescue remedy": "急救花精（Rescue Remedy）",
  "Rude": "烦躁暴躁粗鲁",
  "Running nose": "流涕鼻敏感",
  "Sadness": "悲伤难过",
  "Screen addiction": "电子屏幕沉迷",
  "Self doubt": "自我怀疑不确定",
  "Severe grief": "极度悲恸丧亲之痛",
  "Shame": "羞耻感惭愧",
  "Shock": "精神震颤休克",
  "Shouting": "情绪失控大喊",
  "Sleep": "睡眠改善",
  "Sleep disorder": "睡眠节律障碍",
  "Sleep issue": "入睡困难",
  "Sleep issues": "各类睡眠问题",
  "Sneezing": "喷嚏不止",
  "Stomach pain": "胃痛胃部痉挛",
  "Stress": "压力舒缓",
  "Studies": "学业考试压力",
  "Stuttering": "口吃语言障碍",
  "Sulking": "生闷气赌气",
  "Surgery": "手术前后舒缓",
  "Swelling, tiredness": "身体水肿与疲惫",
  "Teeth removal": "拔牙后恐惧与舒缓",
  "Throat congestion": "咽喉肿痛痰阻",
  "Throat pain": "喉咙疼痛",
  "Thyroid": "甲状腺身心平衡",
  "Trauma": "创伤后应激舒缓",
  "Travel anxiety": "旅行焦虑晕车",
  "Trembling": "身体发抖颤抖",
  "Urinary incontinence": "尿失禁辅助调理",
  "Vomiting": "恶心呕吐反胃",
  "Weakness": "体虚乏力虚弱",
  "Weight loss": "体重调理瘦身",
  "Worry": "过度担忧忧虑"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "首页",
    "export": "出口贸易",
    "therapy": "疗愈中心",
    "contact": "联系我们",
    "myBookings": "我的预约",
    "admin": "管理后台",
    "console": "控制台",
    "language": "语言",
    "selectLanguage": "选择神圣语言",
    "subTitle": "农业与光环疗愈中心",
    "searchPlaceholder": "搜索语言...",
    "toggleMenu": "切换导航菜单",
    "adminTitle": "管理员控制面板"
  },
  "footer": {
    "desc": "融合农业供应链、全球香料出口与量子音疗、花精生物频段疗愈的尊贵高频生态系统。",
    "agriTitle": "农业事业部",
    "wellnessTitle": "疗愈养生事业部",
    "corpTitle": "企业事务中心",
    "agriLink1": "优质香料与烹饪精选",
    "agriLink2": "喜马拉雅纯净喜来芝树脂",
    "agriLink3": "天然有机芳疗提取物",
    "agriLink4": "定制植物检疫认证",
    "agriStatus": "● 100% 全程溯源审计",
    "wellnessLink1": "巴赫花精",
    "wellnessLink2": "Rekkhanoho 能量疗法",
    "wellnessLink3": "432Hz 石英多音调波共振",
    "wellnessLink4": "预约专属私享疗程",
    "corpOffice": "全球贸易办事处：",
    "corpSanctuary": "静修疗愈圣地：",
    "rights": "版权所有。法定注册商业实体。",
    "myBookings": "我的预约",
    "badgeApeda": "APEDA 认证出口商",
    "badgeFssai": "FSSAI 出口质量标准",
    "badgeUsda": "符合 USDA 有机认证"
  },
  "home": {
    "heroTitle": "全球商贸与整体疗愈的和谐汇聚",
    "heroSubtitle": "Dharaaveda 完美融合高品质农业供应链与前沿能量再生疗愈。",
    "ctaExports": "探索出口业务",
    "ctaTherapies": "探索疗愈服务",
    "aboutTitle": "凝聚大地恩赐，唤醒生命潜能",
    "aboutSubtitle": "我们的双核事业理念",
    "aboutDesc1": "Dharaaveda Global Exim 致力于向国际市场供应印度优质农产品，同时倡导源于自然的整体健康理念。我们专注于合规采购的天然香料、脱水蔬菜、果蔬粉、天然草本、小米杂粮、大米、食品原料及高附加值产品，严格恪守国际食品安全与出口准则。",
    "aboutDesc2": "依托遍布全球的出口业务，我们的整体健康事业部提供旨在恢复身心与情绪平衡的自然疗法。通过巴赫花精疗法、声音疗愈、冥想、能量共振与正念实践，我们帮助人们重获内心安宁，拥抱健康生活。品质、可持续性与关怀的融合，为全球社群创造持久价值。",
    "showcaseTitle": "探索我们的核心业务",
    "showcaseSubtitle": "点击进入专属业务空间",

    "exportCardTitle": "出口事业部",
    "exportCardSubtitle": "全球企业级贸易方案",
    "exportCardBadge": "全球供应链",
    "exportCardDesc": "Dharaaveda Global Exim 是值得信赖的全球采购合作伙伴，专注于提供印度高品质农产品、食品配料、养生滋补品及正统牛源生态制品（Panchgavya）。我们与经认证的农户、生产商及农业合作社深度合作，向海外市场出口原粒香料、研磨复合香料、脱水蔬菜、新鲜果蔬、草本原料、果蔬粉、谷物大米及正统环保制品。每批货物均经过严谨采购、NABL 认可实验室严格质检，完全符合国际食品安全标准与出口法规，确保全程可溯、稳定可靠与卓越品质。",

    "exportCardHighlight1": "APEDA 注册出口商",
    "exportCardHighlight2": "FSSAI 许可出口企业",
    "exportCardHighlight3": "符合 IEC & GST 规范",
    "exportCardHighlight4": "NABL 认可实验室检测",
    "exportCardHighlight5": "全程出口报关与清关支持",
    "exportCardHighlight6": "白标定制与 OEM 贴牌包装",
    "exportCardHighlight7": "海运、空运及多式联运网络",
    "exportCardHighlight8": "国际级质量保障体系",
    "exportCardHighlight9": "可持续道德采购标准",
    "exportCardHighlight10": "散装大宗与零售包装方案",

    "exportHighlight1": "APEDA & SGS 联合权威认证",
    "exportHighlight2": "产地农场直采无中间商",
    "exportHighlight3": "全球海空货运航线网络",
    "exportHighlight4": "按需定制工业散装包装",

    "exportCardBtn": "查看出口服务详情",
    "therapyCardTitle": "疗愈事业部",

    "therapyCardSubtitle": "身心焕活与整体健康",

    "therapyCardBadge": "生物能量场调频",

    "therapyCardDesc":
      "通过个性化、温和关照的自我呵护，找回内心的平衡、情绪的轻盈与深刻的安宁感。",

    "therapyCardDesc2":
      "我们的健康疗程融合传统古老智慧与当代身心调适理念，为您打造宁静、私密且安全的专属空间，助力身心深度放松、自我觉察、情绪梳理与生命活力的全面焕新。",

    "therapySectionTitle": "我们的疗愈项目",

    "therapyHighlight1": "巴赫花精疗法",

    "therapyHighlight1Desc":
      "量身定制的花精咨询方案，调和内在情绪状态，培养觉知，带来全面平复与身心平衡。",

    "therapyHighlight2": "情绪平衡身心咨询",

    "therapyHighlight2Desc":
      "深度关怀对话疗愈，专注于情绪觉察、自我探索、压力释放与内在平静的找回。",

    "therapyHighlight3": "Rekkhanho 能量健康疗愈",

    "therapyHighlight3Desc":
      "温和深邃的传统能量调理疗法，舒缓紧绷神经，平衡身心节律，重焕天然生机与活力。",

    "therapyCardBtn": "探索健康疗程",
    "whyTitle": "为什么选择 Dharaaveda",
    "whySubtitle": "在跨国物流与身心健康领域坚守至高标准",
    "whyTrustTitle": "绝对信赖",
    "whyTrustDesc": "透明化流程、严格的植物检疫标准与受保护的保密协议。",
    "whyQualityTitle": "吠陀品质",
    "whyQualityDesc": "从生态农场到港口装运全程可追溯，定制级高频自然配方。",
    "whyExpertiseTitle": "深厚沉淀",
    "whyExpertiseDesc": "数代相传的农业种植经验与资深认证能量疗愈师团队强强联合。",
    "whyReachTitle": "全球网络",
    "whyReachDesc": "成熟畅通的货运航线，服务覆盖全球 34 个以上国家的专业买家。",
    "whyHolisticTitle": "身心养生",
    "whyHolisticDesc": "隐匿于清净山林的自然静修疗愈空间，带来深层细胞级休养。",
    "highlightsTitle": "核心优势与特色",
    "highlightsSubtitle": "两大事业部的核心业务支柱",
    "exportHighlightTitle": "出口事业部亮点",
    "therapyHighlightTitle": "疗愈事业部亮点",
    "highlightsExport1": "优质农产品",
    "highlightsExport1Desc": "精选卡文迪许香蕉、阿方索芒果及天然有机甘蔗提取物。",
    "highlightsExport2": "上等天然香料",
    "highlightsExport2Desc": "塞勒姆高姜黄素姜黄、绿小豆蔻、贡土尔辣椒与马拉巴尔黑胡椒。",
    "highlightsExport3": "脱水蔬果制品",
    "highlightsExport3Desc": "低温脱水洋葱粒、超细喷雾干燥番茄粉及天然甜菜根粉。",
    "highlightsExport4": "全球货运物流",
    "highlightsExport4Desc": "工业级真空充氮包装、SGS 验货认证与快速出口清关协同。",
    "highlightsTherapy1": "巴赫花精疗愈",
    "highlightsTherapy1Desc": "针对思维疲劳与神经系统紧绷定制个性化口服花精配方。",
    "highlightsTherapy2": "Rekkhanoho",
    "highlightsTherapy2Desc": "温和生物场脉轮平复与色光能量共振，释放深层压力。",
    "highlightsTherapy3": "情绪压力疏导",
    "highlightsTherapy3Desc": "神经系统调适方案，有效缓解慢性倦怠、焦虑与精神耗竭。",
    "highlightsTherapy4": "量子声音共鸣",
    "highlightsTherapy4Desc": "在电磁屏蔽疗愈室内使用 432Hz 石英水晶钵进行多音调波深度调频。",
    "statsTitle": "业务版图与影响力",
    "statsSubtitle": "用事实与数据印证全球物流履约与身心疗愈成果",
    "statCountries": "出口覆盖国家",
    "statProducts": "产品品类系列",
    "statSessions": "已交付疗程",
    "statSatisfaction": "客户满意度",
    "testimonialsTitle": "共鸣之声",
    "testimonialsSubtitle": "倾听全球贸易伙伴与静修客户的真实回响",
    "ctaTitle": "开启您的合作之旅",
    "ctaSubtitle": "即刻对接我们的专属业务团队",
    "ctaExportBoxTitle": "寻求大宗农产品出口采购？",
    "ctaExportBoxDesc": "联系大宗商品交易中心，获取整柜货运（FCL）、规格定制或物流方案报价。",
    "ctaExportBoxBtn": "对接出口贸易团队",
    "ctaTherapyBoxTitle": "寻求专业身心疗愈？",
    "ctaTherapyBoxDesc": "预约私享咨询或预订瓦亚纳德静修别墅，体验身心生物能量场全面调理。",
    "ctaTherapyBoxBtn": "申请静修疗程预约"
  },
  "export": {
    "division": "国际贸易事业部",
    "heroTitle": "全球农业供应链的卓越标准",
    "heroDesc": "Dharaaveda Global Exim 专注于向全球客户出口优质农产品、食品配料与天然养生滋补品。我们集成了直接产地采购、精密质检与全球物流网络，确保每批货物具备可靠的交期、完整的溯源记录，并完全符合国际商贸与食品安全规范。",
    "apedaAuth": "合规道德采购",
    "sgsPurity": "全球货运网络",
    "cargoTransit": "全球货运专线",
    "cargoDesc": "定制海运大宗集装箱与特快空运物流方案",
    "secure": "全流程安全可控",
    "catalogue": "实时产品目录",
    "selectGoods": "选择农产品类别",
    "searchPlaceholder": "搜索类别或产品名称...",
    "noMatch": "未找到匹配您搜索条件的产品或品类。",
    "adjustSearch": "请尝试调整关键词或筛选条件。",
    "freightNetworks": "全球航运物流网络",
    "operationsTitle": "建立在严谨与信义之上的贸易运营",
    "sgsTitle": "SGS 全面质检认证",
    "sgsDesc": "每批货物均进行气相色谱分析与纯度检测。标准植物检疫证书确保货物在目的港顺利、合规通关。",
    "isoTitle": "互认 ISO 国际标准体系",
    "isoDesc": "严格执行食品级卫生防护规程。工业级防潮遮光真空包装，确保远洋航运期间依然锁住原始鲜度与浓郁香气。",
    "originTitle": "瓦亚纳德产地直供",
    "originDesc": "深入种植基地直采，省去中间溢价环节，切实保障印度当地吠陀种植小农获得公平收益。",
    "fastTrack": "特快贸易询价",
    "speakArbitrage": "直接联系我们的大宗商品交易代表",
    "arbitrageDesc": "需要特定的水分含量指标、定制目数、大宗吨位还是整柜合约？即刻联系我们的外贸专家获取优先服务。",
    "cargoTimelines": "常规发运与交割周期",
    "sgsClearance": "SGS 质检验收周期：",
    "sgsDays": "4-5 个工作日",
    "packagingPrep": "定制工业包装准备：",
    "packagingDays": "5-7 个工作日",
    "portOfLoad": "FOB 始发港：",
    "portName": "印度孟买港（Nhava Sheva）",
    "secureTransit": "安全航运保障",
    "readyStatus": "100% 具备出口资质",
    "qualityHighlights": "出口级质量核心规范",
    "keyBenefits": "产品核心价值与优势",
    "shippingPacking": "全球运输与专业包装",
    "packageLabel": "包装形式：",
    "capabilityLabel": "供货能力：",
    "showcaseCategories": {
      "spices": {
        "badge": "香料与调味品事业部",
        "title": "甄选天然香料与经典调味品",
        "description": "遵循传统吠陀天然纯度标准，严格控制微生物与农残指标。源头基地直采，保留高活性挥发油与馥郁醇厚的天然风味。",
        "highlights": [
          "金黄高姜黄素姜黄（姜黄素 >5%）",
          "特利切里黑胡椒（高胡椒碱含量检测）",
          "贡土尔辣椒（严格检测确保无苏丹红色素）",
          "低温超微粉碎工艺，完整锁住精油香气"
        ],
        "benefits": [
          "天然挥发性芳香精油留存率极高",
          "优异的烹饪风味与色泽耐储稳定性",
          "100% 纯净无任何人工添加剂",
          "完全符合国际黄曲霉毒素严苛限值"
        ],
        "packaging": "25kg 多层牛皮纸复合袋带内层食品级聚乙烯内衬，支持真空与充氮包装。",
        "capability": "支持拼箱（LCL）快速发运，整柜（FCL）每柜可达 20 公吨。",
        "shippingInfo": "FOB 孟买港（Nhava Sheva）或蒙德拉港（Mundra），支持优先特快空运。",
        "features": [
          {
            "title": "高姜黄素姜黄粉",
            "desc": "高活性姜黄素含量（>5%）的金黄姜黄粉，广泛适用于高端调味品、功能性健康食品与营养补充剂。"
          },
          {
            "title": "马拉巴尔原粒黑胡椒",
            "desc": "颗粒饱满的高密度黑胡椒粒，富含天然胡椒碱，辛辣层次鲜明，伴有温润木质香气。"
          },
          {
            "title": "低温冷冻研磨辣椒粉",
            "desc": "采用贡土尔桑纳姆（Guntur Sannam）辣椒经冷冻低温研磨，杜绝热量挥发破坏辣椒精油与鲜红成色。"
          },
          {
            "title": "清香型芫荽籽粉",
            "desc": "精选马尔瓦高香芫荽籽精细研磨，带有清新柑橘香气与温润坚果芳香。"
          }
        ]
      },
      "veg_powders": {
        "badge": "纯天然脱水果蔬粉事业部",
        "title": "高纯度脱水蔬菜粉系列",
        "description": "凝聚大自然精华，精湛脱水工艺\n\nDharaaveda Global Exim 提供优质高纯度脱水蔬菜粉，精选上等新鲜蔬菜，采用先进干燥技术脱水加工而成。我们的产品完美保留了新鲜蔬菜的天然色泽、原有风味、香气与核心营养价值，是食品加工与工业配方的理想原料。\n\n在严苛的卫生监控下加工，完全遵循国际出口质量标准。我们的脱水蔬菜粉深受全球食品制造商、保健品企业、调味品公司及进出口商的长期信赖。我们保障稳定一致的高品质、充沛的供应链现货与个性化包装方案。",
        "highlights": [
          "100% 纯天然上乘品质",
          "符合严苛国际卫生加工标准",
          "无任何人工色素、香精或防腐剂",
          "品质高度稳定，专为国际出口市场定制",
          "灵活提供大宗批发与定制小包装",
          "可根据买家技术指标要求定制规格"
        ],
        "benefits": [
          "极快的冷温水复水与分散性能",
          "原生态蔬菜风味的高度浓缩",
          "最大限度保留天然维生素与水溶性膳食纤维",
          "植物内源天然色素的高稳定性"
        ],
        "packaging": "食品级纸板圆桶配双层高阻隔食品级 PE 内衬袋（20kg / 25kg 装）。",
        "capability": "每个 20 尺整柜（FCL）装载量 12-15 公吨。支持复合香辛料与脱水粉定制复配。",
        "shippingInfo": "温控恒温集装箱远洋海运直达全球各大港口。",
        "features": [
          {
            "title": "喷雾干燥高活性番茄粉",
            "desc": "精选熟透红番茄提炼，富含天然番茄红素，复水迅速，为酱汁提供纯正鲜美 Umami 风味。"
          },
          {
            "title": "富甜菜苷甜菜根粉",
            "desc": "超微研磨甜菜根粉，呈现纯正天然深紫红色，富含有机硝酸盐，是天然着色剂与运动营养补充剂优选。"
          },
          {
            "title": "高叶绿素脱水菠菜粉",
            "desc": "色泽翠绿易溶的菠菜精粉，富含高生物利用度植物铁质与活性叶绿素。"
          },
          {
            "title": "富大蒜素精制大蒜粉",
            "desc": "精选新鲜蒜瓣精细加工，大蒜素活性高，辛香醇厚，分散迅速，广泛用于风味涂层与复合调味料。"
          }
        ]
      },
      "fruit_powders": {
        "badge": "高纯度纯天然果粉事业部",
        "title": "天然喷雾干燥与热风脱水果粉系列",
        "description": "专为全球食品工业量身定制的优质果粉\n\nDharaaveda Global Exim 供应高端脱水果粉系列，精选热带优质熟成果实，采用先进干燥萃取技术加工。我们的果粉保留了新鲜水果的醇香滋味、鲜亮天然色泽与核心营养成分，是乳制品、固体饮料、即食代餐、糖果烘焙及膳食营养补充剂的绝佳配料。\n\n全过程在严密的食品级卫生规范下完成，严格遵循国际进出口法规要求。",
        "highlights": [
          "100% 纯天然高等级鲜果原料",
          "全程规范卫生杀菌加工",
          "无合成色素、人工香精及化学防腐剂",
          "浓郁清甜的水果天然风味与香气",
          "符合欧美与亚洲多国严苛检验检疫标准",
          "提供工业散装吨袋与精装定制规格",
          "支持理化指标与目数按需定制"
        ],
        "benefits": [
          "纯正新鲜水果香气与原生风味",
          "维生素 C 及多酚类抗氧化物质高保留率",
          "在烘焙、冲调与乳品配方中具备良好溶解度",
          "完美契合全球天然“清洁标签”（Clean Label）配方要求"
        ],
        "packaging": "高阻隔铝箔真空密封袋置于加厚瓦楞纸箱（内配干燥剂）。",
        "capability": "每个 20 尺整柜（FCL）装载量 8-10 公吨。支持自有品牌 OEM 贴牌包装。",
        "shippingInfo": "特快国际航空货运或温控恒温海运冷藏柜发运。",
        "features": [
          {
            "title": "卡文迪许香蕉精粉",
            "desc": "精选成熟与青绿香蕉精细制成，富含抗性淀粉，是无麸质烘焙、婴儿辅食及能量棒的优质基底。"
          },
          {
            "title": "凯萨尔芒果原粉",
            "desc": "源自印度名种 Kesar 芒果，金黄诱人，完整重现手工鲜摘芒果的清甜芳香。"
          },
          {
            "title": "高维C有机余甘子粉（Amla）",
            "desc": "精选印度有机野生余甘子果实研磨，富含极高含量的天然水溶性维生素 C 与鞣花单宁。"
          },
          {
            "title": "富多酚红石榴原果粉",
            "desc": "采用高浓缩红石榴鲜汁喷雾干燥精制，多酚与花青素含量极高，呈现自然粉红光泽。"
          }
        ]
      },
      "moringa": {
        "badge": "辣木超级食品事业部",
        "title": "出口级有机辣木超级食品全系列",
        "description": "精选天然无农残高产种植园辣木（Moringa oleifera）新鲜嫩叶，加工为辣木精粉、全叶切片、原味养生茶及高浓缩提取物。采用标准化避光阴干工艺，最大限度避免高温破坏其核心必需氨基酸与热敏性活性营养。",
        "highlights": [
          "持有 USDA 与 APEDA 权威有机种植认证",
          "规范控温无尘阴干工艺，锁住翠绿活性成分",
          "标准化植物化学物质与类黄酮纯度检测",
          "99.9% 高纯净叶材，完全无砂石杂质残留"
        ],
        "benefits": [
          "植物完全蛋白质，含有人体所需的全部 9 种必需氨基酸",
          "天然铁质、钙质、维生素 A/C/E 与多酚含量极佳",
          "真空避光包装带来出色的货架期稳定性",
          "广泛应用于绿色代餐、草本胶囊、固体饮料及天然护肤品"
        ],
        "packaging": "食品级铝箔真空密封高阻隔包装配吸湿剂，外置五层加厚牛皮纸箱。",
        "capability": "每批次现货能力 5-8 公吨。提供不同粗细切叶与目数定制。",
        "shippingInfo": "密封防潮干货集装箱海运，或优先特快空运直达各大健康食品进口商。",
        "features": [
          {
            "title": "有机微粉化辣木叶粉",
            "desc": "深邃翡翠绿色的超细辣木鲜叶精粉，口感清爽如绿茶，水溶性与悬浮性极佳。"
          },
          {
            "title": "全选干辣木嫩叶",
            "desc": "自然控温避光干燥的全叶，经过机械风选彻底去除老茎与杂质，保留整叶天然形态。"
          },
          {
            "title": "草本辣木切叶茶",
            "desc": "均匀切碎分级的叶片，适用于自动化三角茶包机包装，汤色清亮，口感甘润。"
          },
          {
            "title": "标准化辣木叶浓缩提取物",
            "desc": "经水提浓缩精制，标准化生物类黄酮与多酚含量，专供功能性保健品压片与软胶囊填充。"
          }
        ]
      },
      "seeds": {
        "badge": "精选食用与油料种子事业部",
        "title": "出口级精选食用与高含油量种子",
        "description": "Dharaaveda Global Exim 直接从全印度可信赖的核心种植产区直采上乘食用与油用种子。每批货物均经过多重机械除杂、色选（Sortex）与规范食品级杀菌包装，具备极高纯度、饱满外观与卓越新鲜度，完全符合 APEDA 出口严格要求。",
        "highlights": [
          "严格符合出口级物理与理化规格",
          "高达 99% - 99.99% 超高纯度",
          "严格按照食品级卫生流程分拣包装",
          "全程符合 APEDA 及进口国检疫法规",
          "常备大宗现货能力，支持长期供货协议"
        ],
        "benefits": [
          "极高的天然冷榨出油率",
          "经多级精细色选，无碎石、空壳或外源异物",
          "颗粒粒径均匀一致，色泽光洁鲜艳",
          "多层防潮密闭包装，耐受跨洋海运温湿变化"
        ],
        "packaging": "25kg / 50kg 高强度聚丙烯编织袋（PP Bags）或多层牛皮纸复合袋（带防潮内膜）。",
        "capability": "整柜（FCL）装载量每柜 18-22 公吨。支持按照买家约定水分指标烘干。",
        "shippingInfo": "定期班轮直达，为工业烘焙、冷榨油厂及大宗贸易商提供低成本班轮海运。",
        "features": [
          {
            "title": "高纯度亚麻籽（Flax Seeds）",
            "desc": "富含植物源 Omega-3（ALA α-亚麻酸）、水溶性膳食纤维、蛋白质及木脂素，广泛用于健康烘焙与冷榨油原料。"
          },
          {
            "title": "脱皮与原粒芝麻（Sesame Seeds）",
            "desc": "精选高含油量芝麻籽，富含优质植物油、钙质、铁质与天然芝麻素，适用于芝麻酱、中东塔希尼酱与糕点点缀。"
          },
          {
            "title": "优质奇亚籽（Chia Seeds）",
            "desc": "营养密集的黑白奇亚籽超级食品，富含水溶性膨胀纤维、植物蛋白与微量元素，是布丁、能量棒与代餐饮料的热门原料。"
          },
          {
            "title": "精选南瓜子仁（Pumpkin Seeds）",
            "desc": "颗粒饱满无壳南瓜子仁（Pepitas），富含有机锌、镁、植物蛋白与不饱和脂肪酸，口感爽脆香浓。"
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "工业级脱水蔬菜事业部",
        "title": "脱水蔬菜全品类大宗现货目录",
        "description": "来自印度权威认证合作基地的优质脱水蔬菜，采用温和控温脱水工艺精制，完整锁住新鲜蔬菜的原生辣味、鲜香、自然色泽与营养成分。深度服务于全球调味品厂、方便食品、冷冻预制菜、跨国餐饮供应链及大宗食材分销商。",
        "highlights": [
          "100% 印度核心原产地直接采购",
          "高度保留新鲜蔬菜的天然风味与香气",
          "提供薄片、细粒、碎丁、颗粒及超微粉全规格",
          "根据国际买家要求量身定制特定理化等级"
        ],
        "benefits": [
          "常温超长保质期，极大降低冷链仓储与长途运输成本",
          "方便食品工业、汤料厂及 HoReCa 餐饮的黄金配料",
          "双层高阻隔内衬防潮密封包装，杜绝回潮结块",
          "支持工业散装大包装及买家自有品牌（Private Label）定制"
        ],
        "packaging": "5kg、10kg、20kg、25kg、50kg 防潮复合袋、加厚纸箱或高密度桶装。",
        "capability": "每个 20 尺整柜（FCL）装载量 10-12 公吨。支持定制切片规格与贴牌代工。",
        "shippingInfo": "标准通用干货箱运输；对于高温航线可配备海运温控恒温集装箱。",
        "features": [
          {
            "title": "脱水洋葱与大蒜系列",
            "desc": "常备葱片、蒜片、粗粒、细碎颗粒及超细精粉，是脱水快餐汤包、调味酱汁及烧烤腌料的通用基料。"
          },
          {
            "title": "脱水老姜与番茄切片及颗粒",
            "desc": "脱水干姜片与番茄碎丁，广泛用于复合调味茶饮、西式酱汁、调味面条料包及速食汤料。"
          },
          {
            "title": "脱水胡萝卜粒与甜菜根丁",
            "desc": "色泽鲜艳夺目、复水形态极佳，富含胡萝卜素与甜菜色素，适合冲调饮品与速冻预制菜配伍。"
          },
          {
            "title": "脱水菠菜叶与甘蓝卷心菜碎",
            "desc": "长效常温耐储的深绿脱水蔬菜碎，复水回鲜快，是方便面蔬菜包与即食调理包的关键配料。"
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "纯天然脱水水果事业部",
        "title": "天然阳光干燥与低温脱水水果片系列",
        "description": "精选自天然生态果园手工鲜摘熟果。采用温和热风低温脱水，完美锁住水果内源糖分、柔韧果肉纤维与鲜活维生素，全程杜绝使用有害化学防腐剂与人工合成硫化工艺。",
        "highlights": [
          "绝无外源添加蔗糖或人工高果糖浆",
          "无二氧化硫漂白熏蒸，无合成色素",
          "灵活定制水分软硬度与片/丁/条切分规格",
          "果源基地均通过权威无农残专项抽检"
        ],
        "benefits": [
          "天然浓郁的果香与柔韧怡人的咀嚼口感",
          "常温干燥密闭条件下具备出色的货架期",
          "健康儿童零食、高端烘焙及麦片配料的首选",
          "低化学残留，完全符合全球清洁标签（Clean Label）标准"
        ],
        "packaging": "高阻隔 BOPP 铝箔复合袋内置脱氧剂，外配加厚瓦楞原纸外箱。",
        "capability": "每个 20 尺整柜（FCL）装载量 6-8 公吨。支持按照客户规格定制尺寸。",
        "shippingInfo": "采用低湿度干燥货柜海运，或优先特快恒温航空货运直达。",
        "features": [
          {
            "title": "原切天然杏干片",
            "desc": "柔韧清甜的无硫杏片，保留天然果酸与醇厚杏香，富含类胡萝卜素与矿物质。"
          },
          {
            "title": "软糯无花果干块",
            "desc": "高膳食纤维、天然带有焦糖蜜香的风味无花果粒，籽粒爽脆，口感丰盈。"
          },
          {
            "title": "原味热带芒果干条",
            "desc": "由熟成阿方索与凯萨尔芒果原切长条脱水制成，色泽金黄诱人，浓郁热带风味经久不散。"
          },
          {
            "title": "自然木瓜脆片与果脯块",
            "desc": "脱水木瓜片因富含木瓜蛋白酶、肉质柔嫩爽口且极易咀嚼而备受休闲零食厂商青睐。"
          }
        ]
      }
    }
  },
  "myBookings": {
    "badge": "神圣预约档案",
    "title": "我的预约记录",
    "description":
      "实时追踪您预约的高频身心疗程，并下载或分享您的专属静修凭证。",
    "paid": "已支付",
    "viewSlip": "查看凭证",
    "noResidencies": "暂无预约记录",
    "noSessions":
      "您当前尚未预约任何疗程。即刻开启身心能量场平衡之旅，调谐您的自然生物频率。",
    "scheduleSession": "即刻预约疗程",
    "downloadReceipt": "下载 PDF 电子收据",
    "shareReceipt": "分享预约收据",
    "bookingReference": "预约确认单与收据",
    "status": "状态：账户已确认并付清",
    "bookingId": "预约编号",
    "therapyType": "疗愈项目类型",
    "date": "预约日期",
    "arrivalTime": "建议到达时间",
    "duration": "疗程时长",
    "customerEmail": "客户电子邮箱",
    "transactionId": "交易凭单编号",
    "amountPaid": "已付金额",
    "generating": "正在生成中...",
    "downloadPdf": "下载电子收据（PDF）",
    "close": "关闭",
    "receiptDownloaded": "预约收据已成功下载。",
    "receiptDownloadFailed": "生成 PDF 收据失败，请重试。",
    "receiptShared": "预约收据已成功分享。",
    "receiptShareFailed": "分享预约收据失败。",
    "receiptGenerateFailed": "生成预约凭证失败。",
    "receiptShareFailedFallback": "未能成功分享预约凭证。",
    "bachFlowerTherapy": "巴赫花精疗法"
  },
  "booking": {
    "clinic": "DHARAAVEDA 疗愈中心",
    "sanctuary": "神圣共振静修圣地",
    "desc": "体验专属定制的身心疗程，深度放松神经、平衡内在情绪，唤醒整体健康。浏览我们的精选疗法并提交预约申请。",

    "confidential": "隐私保障",
    "confidentialDesc": "您的所有预约信息均受到极为严密的保密与周全呵护。",
    "private": "量身定制疗程",
    "privateDesc": "探索我们多元的疗愈项目，选择契合您个人需求的专属体验。",
    "aligning": "正在同步加载中...",
    "scheduler": "专属健康疗程预约排期系统",
    "title": "预约疗愈服务",
    "formDesc": "选择您期望的疗愈项目、预约日期与时间段，并填写您的联络方式以完成预约请求。",
    "successTitle": "预约申请已成功提交",
    "successDesc": "感谢您，{name}。您预约的 {service} 服务已成功录入系统。",
    "slipTitle": "预约确认单摘要",
    "date": "预约日期",
    "hour": "疗程时长",
    "note": "如有进一步需要确认的细节，我们的疗愈顾问将通过电话或邮件与您取得联系。",
    "anotherBtn": "预约其他疗程",
    "labelName": "姓名全称 *",
    "labelEmail": "电子邮箱 *",
    "labelPhone": "联系电话 *",
    "labelService": "疗愈项目选择 *",
    "labelDate": "期望预约日期 *",
    "labelTime": "期望时间段 *",
    "labelNotes": "身心症状感受、主要压力来源或饮食禁忌偏好",
    "placeholderName": "请输入您的姓名全称",
    "placeholderEmail": "请输入您的电子邮箱地址",
    "placeholderPhone": "请输入您的手机联络电话",
    "placeholderNotes": "欢迎分享任何具体的身心感受、需求或特殊注意事项（选填）",
    "errorFields": "请完整填写所有带有 * 标记的必填项。",
    "submitting": "正在提交预约申请...",
    "submit": "确认并提交预约",
    "loadingModalities": "正在加载可用疗程列表...",
    "pickSlot": "请选择可用时间段...",
    "slot1": "08:00 - 清晨身心调频",
    "slot2": "11:00 - 午前能量充盈",
    "slot3": "14:30 - 午后深度安抚",
    "slot4": "17:30 - 傍晚静心冥想",

    "stepTherapy": "疗程选择",
    "stepDate": "选择日期",
    "stepTime": "预约时段",
    "stepDetails": "个人信息",
    "stepPayment": "支付确认",

    "selectTherapy": "请选择您所需要的疗愈项目",
    "emotionalEnergy": "情绪调频与能量升维",
    "connectTherapist": "如需了解当前专属定制方案与个性化疗愈规划，欢迎随时与我们的疗愈导师沟通。",
    "session": "疗程",
    "choose": "选择",

    "selectDate": "选择预约日期",
    "back": "返回上一步",
    "selectTimeSlot": "选择可用时间段",
    "selectedDate": "已选日期",
    "change": "更改",
    "loadingSlots": "正在查询当日可用空闲时段...",
    "booked": "已约满",
    "selected": "已选择",
    "available": "可预约",

    "enterDetails": "请填写您的联络信息",
    "fullName": "姓名全称 *",
    "emailAddress": "电子邮箱 *",
    "mobileNumber": "手机号码 *",
    "namePlaceholder": "例如：张明",
    "otpPlaceholder": "请输入 6 位验证码",
    "sendOtp": "发送验证码",
    "sendingOtp": "正在发送...",
    "verifyOtp": "验证验证码",
    "verifyingOtp": "正在验证...",
    "resendOtp": "重新发送验证码",
    "emailVerified": "邮箱验证成功",
    "notesLabel": "身心感受、健康诉求或个性化备注（选填）",
    "notesPlaceholder": "请描述您的个人身体状态、情绪感受或任何特殊需求...",
    "continueSummary": "继续前往预约摘要",

    "healingSubtitle":
      "神圣的疗愈净土，借助自然疗法重获身心与生命的和谐。",

    "sunriseDewIntake": "晨曦甘露迎接仪式",
    "solarZenithSync": "正午天日能量同步",
    "afternoonStarlight": "午后星辉静心时段",
    "wayanadSunsetCalm": "瓦亚纳德落日安神冥想",
    "dateNoLongerAvailable":
      "该日期已不可选。请选择今天或未来的有效日期。"
  },
  "contact": {
    "accessLines": "直接沟通热线",
    "council": "联系 DharaAveda 核心顾问团队",
    "desc": "无论是安排跨国大宗香料整船海运订舱，还是预订定制的身心自然疗程，我们的专属顾问随时为您提供无缝协助。",
    "exportDesk": "出口与货运物流热线",
    "cargoAffairs": "大宗商品贸易与远洋航运事务",
    "sanctuaryAdmissions": "静修圣地服务台",
    "healingReserves": "整体疗愈与静修入驻预约",
    "responseRate": "我们的航运与外贸专员将在 24 个工作小时内快速响应。",
    "transmissionSealed": "信息已安全送达",
    "transmissionDesc": "尊敬的 {name}，您的留言已成功转交给相应事业部负责人，我们将尽快与您取得联系。",
    "sendAnother": "发送另一条留言",
    "labelName": "姓名全称 *",
    "labelEmail": "电子邮箱 *",
    "labelPhone": "联系电话",
    "labelMessage": "业务需求 / 规格说明 *",
    "placeholderName": "例如：李伟",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+91 9175462485",
    "placeholderMessage": "请详细描述您在大宗香料采购、出口包装规格或疗愈预约方面的具体诉求...",
    "submit": "发送留言",
    "transmitting": "正在传送信息...",
    "errorFields": "请完整填写所有必填字段。",
    "addressLine1": "B 501 Springwood, Near HP Petrol Pump, Mharunji, Pune – 411057, Maharashtra, India",
    "addressLine2": "B 501 Springwood, Near HP Petrol Pump, Mharunji, Pune – 411057, Maharashtra, India",
    "otpSend": "发送验证码",
    "otpSending": "发送中",
    "otpVerified": "已验证",
    "otpHeading": "电子邮箱安全验证",
    "otpSentMessage": "6 位数字验证码已发送至邮箱：",
    "otpPlaceholder": "请输入 6 位验证码",
    "otpVerify": "验证",
    "otpVerifying": "验证中...",
    "otpResend": "重新发送验证码",
    "otpRequired": "在提交表单前，请先通过邮箱验证码完成身份验证。",
    "phonePlaceholder": "请输入联系电话"
  },
  "testimonialTopics": {
    "backToWellness": "返回疗愈养生页面",
    "sectionLabel": "真实见证",
    "pageTitle": "倾听宾客与客户的心声",
    "pageDescription":
      "请在下方选择不同疗愈主题，查看来自世界各地客人的真实分享与身心体验。",
    "scrollHint": "← 左右滑动以探索所有主题类别 →",

    "topics": Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_ZH[topic] || topic])
    )
  },
  "testimonials": {
    "back": "返回",
    "sectionLabel": "客户心声",
    "pageTitle": "静修宾客真实见证",
    "pageDescription":
      "了解客人们在接受自然能量疗愈与花精调理后的深刻蜕变与真实体验。",
    "storiesLabel": "真实经历",
    "storiesTitle": "来自客人的真挚分享",
    "filterLabel": "按疗愈主题筛选",
    "loading": "正在加载见证内容...",
    "empty": "当前暂无相关见证分享。",
    "emptyTopic": "该主题类别下暂未录入见证记录。"
  },
  "product": {
    "extendedCatalogue": "大宗出口产品总览",
    "premiumItems": "优质出口单品",
    "viewProducts": "查看产品详情",
    "titleCatalogue": "产品目录",
    "modalCloseTitle": "关闭产品视窗",
    "aboutProduct": "产品简介",
    "applications": "主要应用领域",
    "keyFeatures": "核心特色与技术参数",
    "shelfLifeStorage": "保质期与仓储要求",
    "storage": "仓储条件",
    "availableCurcuminGrades": "可选姜黄素活性规格",
    "qualityTesting": "实验室质检与合规认证",
    "benefitsHighCurcumin": "高姜黄素的核心价值与优势",
    "gradeApplications": "产品等级与行业应用",
    "benefits": "主要产品优势",
    "metadataOrigin": "原产地",
    "metadataPurity": "纯度指标",
    "metadataGrade": "品质等级",
    "metadataPackaging": "包装规格",
    "availableCargo": "可选供货形态",
    "minOrder": "最小起订量（MOQ）",
    "pricingModel": "报价模式",
    "sendInquiry": "发送大宗采购询价",
    "close": "关闭",
    "apedaCompliant": "完全符合 APEDA 印度出口货物标准",
    "inquiryBadge": "国际大宗采购询价",
    "inquiryRequestQuote": "申请定制大宗报价",
    "inquiryDirectAccess": "直接连线农产品出口商务代表：",
    "inquirySuccessTitle": "询价申请已成功记录",
    "inquirySuccessDesc": "我们已生成专属商业询价工单。资深大宗商品交易专员将在 24 个工作小时内向您提供详细报价方案。",
    "inquiryCloseWindow": "关闭窗口",
    "inquiryLabelName": "姓名全称 *",
    "inquiryLabelEmail": "企业电子邮箱 *",
    "inquiryLabelCompany": "公司 / 机构名称",
    "inquiryLabelQuantity": "目标采购数量（如公吨）*",
    "inquiryPlaceholderName": "例如：张立",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "例如：华贸国际食品贸易有限公司",
    "inquiryPlaceholderQuantity": "例如：5 公吨",
    "inquiryMessageLabel": "目标卸货港口 / 特殊包装及理化要求",
    "inquiryPlaceholderMessage": "请说明是否需要充氮真空包装、目标港口（如青岛港、上海港、鹿特丹港）以及所需植物检疫证书...",
    "inquiryLoggingSpecs": "正在记录货物技术要求...",
    "inquirySubmit": "提交采购询价",
    "inquiryErrorFields": "请完整填写所有必填字段。",
    "more": "展开更多",
    "less": "收起",
    "availableForms": "可选产品形态",
    "spicesIntroduction": "在 Dharaaveda Global Exim，我们将严格的产地采购标准与精密的生产工艺相结合，确保发往全球的每一批货物都具备稳定卓越的品质。所有产品均在严格的卫生与质量管控下加工，附带完备的实验室检测报告与清关合规文件，充分满足国际食品安全与检验检疫法规。\n\n从天然整粒香辛料到超微细研磨粉末，我们全流程悉心呵护，在加工、包装及运输的每个环节最大化锁定天然色泽、醇香风味与丰富营养成分。",
    "sendingOtp": "正在发送中...",
    "verified": "已验证 ✓",
    "sendOtp": "发送验证码",
    "orderType": "订单类型",
    "sampleOrder": "样品打样订单",
    "actualOrder": "大宗正式订单",
    "targetQuantity": "目标订购数量（KG）",
    "minimumQuantityPlaceholder": "起订量 1 千克",
    "phonePlaceholder": "请输入联系电话",
    "emailVerificationOtp": "邮箱验证码",
    "otpPlaceholder": "请输入 6 位验证码",
    "verifyingOtp": "正在验证中...",
    "verifyOtp": "验证验证码",
    "emailVerified": "邮箱已成功验证"
  },
  "wellness": {
    "floatingCTAText": "预约疗程",
    "heroBadge": "",
    "heroTitle": "重焕内在平衡与身心和谐",
    "heroSubtitle": "给予心智、灵魂与肉体的温和关照",
    "heroDesc": "通过巴赫花精疗法与 Rakkhenho 深度放松疗程，探索个性化的情绪养生之道。\n\n巴赫花精疗法提供了一种温和的方式，深入梳理压力、担忧、恐惧、倦怠或自我怀疑等复杂情绪。Rakkhenho 能量调理则带来深层放松体验，促进内心宁静与身体自然平衡。\n\n请驻足片刻，深呼吸，与内在最真实的自己重新联结。",
    "heroExploreBtn": "探索我们的疗程",

    "modalitiesBadge": "专属身心疗愈",
    "modalitiesTitle": "我们的身心健康服务",
    "modalitiesDesc": "探索我们精心设计的疗愈方案，并与专业导师团队沟通，定制契合您个性化需求的调理旅程。",
    "modalityNoServices": "健康服务项目一旦开放排期，将在此实时呈现。",
    "modalityTimelineTitle": "疗程体验流程",
    "modalityRequestBtn": "申请预约疗程",
    "modalityResidence": "静修入驻疗程",
    "bookingConsultation": "预约专业咨询",
    "scheduleHealingSession": "安排身心疗愈排期",
    "requestAppointment": "申请专属预约",
    "viewAllTestimonials": "查看全部客户见证",
    "customizedSessionNote": "如需了解当前特别疗程或定制专属养生方案，欢迎随时联系我们的疗愈顾问。",

    "testimonialsBadge": "宾客心声",
    "testimonialsTitle": "来自客人的真实体验",
    "testimonialsNoData": "客人见证分享将在核实后在此展示。",
    "ratingTitle": "客户综合满意度评价",
    "ratingSub": "基于 {count} 条真实的客户评价。",
    "writeReview": "撰写您的真实评价",

    "reviewsBadge": "真实反馈",
    "reviewsTitle": "客户评价与回响",
    "reviewsDesc": "浏览客人在社交媒体及各评价平台上分享的真实体验与自发反馈。",
    "reviewsEmpty": "暂未上传任何公开评价。",
    "reviewsExpand": "放大查看图片",
    "badgeWhatsapp": "WhatsApp 真实留言",
    "badgeInstagram": "Instagram 真实分享",

    "aboutBadge": "创始人兼首席疗愈导师",
    "aboutPhilosophyTitle": "我们的整体健康哲学",
    "aboutDefaultRole": "创始人兼首席疗愈导师",
    "aboutDefaultText": "Vikranti 是一位经验深厚的疗愈导师，在传统东方养生、灵气疗法及巴赫花精系统方面拥有渊博的造诣。",
    "aboutDefaultPhilosophy": "我们的理念是为您打造一个充满支持与安全的专属空间，专注于身心深层放松、自我探索与生命能量的全面蜕变。",

    "faqBadge": "常见问题解答",
    "faqTitle": "身心养生常见问答",
    "faqDesc": "为您解答关于我们的疗愈理念、服务形式、排期预约及具体体验的常见问题。",
    "faqItems": [
      {
        "question": "我该如何在 Rakkhenho 疗法与巴赫花精疗法之间做出选择？",
        "answer": "在初次咨询沟通中，您可以畅所欲言地分享您的个人感受、当前困扰与健康诉求。我们的专业导师将为您详细介绍不同疗法的原理，协助您选择最适合当前状态的方案。"
      },
      {
        "question": "疗愈服务是线下到访还是支持线上远程进行？",
        "answer": "具体形式取决于您所选择的疗愈类型。请与我们的服务团队沟通，确认您心仪的项目是否支持远程线上咨询或必须亲临静修中心进行。"
      },
      {
        "question": "身心疗程可以替代常规现代医学治疗吗？",
        "answer": "我们的整体身心疗法属于纯粹的自然补充与辅助调理，绝不替代正规执业医师的医学诊断、临床治疗或药物处方。如有明确的临床疾病，请务必咨询专业医疗机构与医生。"
      }
    ],

    "locationBadge": "静修圣地位置",
    "locationTitle": "我们的自然疗愈静修中心",
    "locationDesc": "我们的静修圣地坐落于印度喀拉拉邦宁静秀美的瓦亚纳德（Wayanad）。如需了解详细交通路线、地理位置及参访指引，欢迎随时垂询。",
    "locationBanner": "印度 喀拉拉邦 瓦亚纳德",

    "visitorEcho": "访客回音壁",
    "shareReview": "分享您的疗愈体会",
    "feedbackGuideline": "您的每一条宝贵反馈都将帮助我们不断完善服务。所有见证分享将在简要审核后正式发布呈现。",
    "labelResonanceRating": "您的评分 *",
    "labelSilhouette": "选择头像图标（选填）",
    "placeholderReview": "请与大家分享您的真实疗愈体会与收获...",
    "btnSubmitReview": "提交评价",
    "btnDiscard": "取消",
    "reviewSuccessTitle": "评价提交成功",
    "reviewSuccessDesc": "由衷感谢您的真挚分享。您的见证将在简短审核后公开显示在平台上。",
    "btnPerfect": "完成",
    "reviewTransmitting": "正在提交中...",
    "reviewNameLabel": "姓名全称 *",
    "reviewCityLabel": "所在城市 / 国家（选填）",
    "reviewAvatarLabel": "或者粘贴您的个人头像图片网址...",
    "reviewTitleDefault": "健康静修访客",
    "reviewErrorName": "请填写您的姓名全称",
    "reviewErrorContent": "评价内容不可为空",
    "reviewErrorRating": "请选择 1 到 5 星的评分",
    "serviceBookBtn": "预约咨询",
    "serviceScheduleBtn": "安排疗程排期",
    "serviceRequestBtn": "申请预约",

    "closeScheduler": "关闭预约窗口",
    "bookingLoading": "正在启动预约系统...",

    "footerCtaEyebrow": "开启内在同频共振之旅",
    "footerCtaTitle": "准备好重拾属于您的生命节律了吗？",
    "footerCtaDesc": "无论您是渴望通过巴赫花精平复纷繁思绪，还是希望通过深度灵气调理重焕生机，我们的资深导师都将陪伴您找回身心最初的纯净与安宁。山林静修席位有限，敬请提前预约。",
    "footerCtaButton": "安排身心疗愈排期",

    "reviewModalEyebrow": "静修共鸣回响",
    "reviewModalTitle": "撰写并分享您的真实感悟",
    "reviewModalDesc": "您的真诚分享将照亮更多寻求身心平静之人的前行之路。我们将在后台妥善审核。",

    "reviewCityPlaceholder": "例如：中国 上海",
    "reviewMessagePlaceholder": "在此撰写您的详细感悟与体会 *",
    "reviewPhotoPlaceholder": "或输入您的图片链接...",
    "reviewRatingSuffix": "星",

    "ratingSubtitle": "基于 {count} 条经核实的真实共鸣见证。",

    "aboutFounderName": "Vikranti 导师",
    "aboutFounderRole": "创始人兼首席能量导师",
    "aboutFounderDescription": "Vikranti 导师出身于世代相传的东方草本与生物场疗愈世家。承袭西高止山脉隐世智者的自然智慧，并获得臼井灵气（Usui Shiki Ryoho）高级导师及英国爱德华·巴赫经典花精体系专业认证，全面掌舵 DharaAveda 的身心焕活项目。",
    "aboutPhilosophyQuote": "真正的疗愈，悄然发生在我们呼吸转换的宁静刹那。我们从不强加所谓的健康，而是温柔拂去笼罩在身心之上的感官超载、紧绷压力与负面淤堵，让原本属于您的生命之光自然流淌。",

    "scrollLeftLabel": "向左滚动",
    "scrollRightLabel": "向右滚动",

    "expandedReviewImageLabel": "放大查看评价图片",
    "closeImagePreviewLabel": "关闭图片预览",
    "reviewMessageLabel": "评价感悟详情 *"
  },
  "seo": {
    "homeTitle": "印度优质香料、脱水果蔬粉、Panchgavya 环保牛源制品源头出口商 | Dharaaveda",
    "homeDesc": "Dharaaveda Global Exim 是面向全球 B2B 采购商的印度优质天然香料、脱水果粉、有机辣木叶粉、Panchgavya 堆肥、Gomay 象神神像、Diya 油灯、Havan Samagri 祭祀香料与纯天然熏香源头出口企业。",
    "exportTitle": "印度脱水果蔬粉出口商与源头供应商 | 喷雾干燥与冻干原粉 | Dharaaveda",
    "exportDesc": "Dharaaveda Global Exim 为全球食品工业、代餐、烘焙与保健品市场供应优质热带脱水果蔬粉、喷雾干燥超细原粉、冻干原料、有机辣木超级食品、纯正印度天然香料及传统 Panchgavya 环保制品。",
    "exportKeywords": "印度果粉供应商, 果蔬粉出口商, 喷雾干燥果粉, 冻干果蔬粉, 印度辣木供应商, 辣木叶粉出口, Panchgavya 制品, Gomay 生态制品, Havan Samagri 祭祀香料, 印度香料源头供应商, 印度天然香料大宗出口",
    "wellnessTitle": "量子能量焕活与自然身心整体疗愈静修圣地 | DharaAveda",
    "wellnessDesc": "亲临位于印度喀拉拉邦瓦亚纳德的静修圣地，体验正统臼井灵气能量调频、定制巴赫花精咨询及 432Hz 石英水晶钵多音调波共鸣音疗。",
    "bookingTitle": "预约您的专属身心静修疗程 | DharaAveda",
    "bookingDesc": "在线提交灵气调频、巴赫花精定制配方咨询或量子声音共鸣疗愈的保密预约申请。",
    "contactTitle": "联系出口商贸与物流办事处 | Dharaaveda Global Exim",
    "contactDesc": "即刻联络 Dharaaveda Global Exim 国际商务团队，咨询大宗农产品出口订单、私标定制包装及全球清关运输方案。"
  },
  "products": {
    "categories": {
      "spices": {
        "title": "天然香料与经典调味品",
        "desc": "整粒原香料 • 精磨香辛料粉 • 薄片 • 颗粒 • 复合马萨拉（Masala） • 定制复合调味料 • 大宗散装与跨国出口供应。符合吠陀传统纯净标准，原味浓郁辛香，严格遵循国际微生物安全规范。"
      },
      "veg_powders": {
        "title": "纯天然脱水蔬菜粉系列",
        "desc": "凝聚大自然精华，精湛脱水工艺\n\nDharaaveda Global Exim 提供优质高纯度脱水蔬菜粉，精选上等新鲜蔬菜，采用先进干燥技术脱水加工而成。我们的产品完美保留了新鲜蔬菜的天然色泽、原有风味、香气与核心营养价值，是食品加工与工业配方的理想原料。"
      },
      "fruit_powders": {
        "title": "脱水果粉与速溶固体饮料原料",
        "desc": "印度果粉出口商与源头供应商 | 超细原粉、喷雾干燥原粉及冻干果粉\n\nDharaaveda Global Exim 向全球食品、饮料及膳食补充剂行业大宗供应高纯度脱水果粉、水果固体可溶物及复合代餐基粉。"
      },
      "moringa": {
        "title": "有机辣木超级食品系列",
        "desc": "印度有机辣木产品专业供应商与出口商\n\nDharaaveda Global Exim 为全球 B2B 买家大宗提供高纯度出口级辣木叶精粉、阴干叶片、辣木养生茶、高活性辣木籽及冷榨辣木籽油。"
      },
      "seeds": {
        "title": "精选食用与高含油量种子",
        "desc": "Dharaaveda Global Exim 直接从全印度可信赖的核心种植产区直采上乘食用与油用种子。每批货物均经过多重机械除杂、色选（Sortex）与规范食品级杀菌包装，具备极高纯度、饱满外观与卓越新鲜度，完全符合 APEDA 出口严格要求。"
      },
      "dehydrated_veg": {
        "title": "工业级脱水蔬菜大宗系列",
        "desc": "精选自印度原产地的上乘脱水蔬菜，经过精细控温加工，高度保留天然原味、诱人色泽与特征香气。适用于工业食品加工、大型餐饮连锁、即食调料包及海外分销商。"
      },
      "dehydrated_fruits": {
        "title": "纯天然脱水水果片系列",
        "desc": "Dharaaveda Global Exim 提供严选脱水热带水果片，完整锁住鲜果原生态香气、酸甜风味与水溶性维生素，耐储性好，是休闲零食与食品配方的极佳原料。"
      },
      "panchgavya": {
        "title": "正统 Panchgavya 与生态牛源（Gomay）制品",
        "desc": "印度 Panchgavya 与生态牛制品制造与出口商\n\nDharaaveda Global Exim 致力于向全球进口商提供正统印式五生元素生物有机肥、堆肥营养剂、纯手工牛粪象神神像、环保 Diya 油灯、Havan 火祭木段、传统祭祀香料（Havan Samagri）、天然环保无烟香锥（Dhoop Batti）及纯正草本熏香。"
      }
    },
    "items": {
      /* ==================== 1. 天然香料与复合调味品 ==================== */
      "s-turmeric": {
        "name": "高纯度姜黄粉",
        "desc": "Dharaaveda Global Exim 供应印度特级姜黄粉，原料严格遴选，姜黄素含量可根据食品制造、保健品提纯及天然护肤品需求量身定制，100% 天然有机纯正。",
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度（产自传统核心优质姜黄种植基地）",
          "availableForms": ["超微细粉", "整根姜黄指", "打磨抛光姜黄指", "姜黄粗粒", "定制目数规格"],
          "packaging": "25kg / 50kg 食品级编织袋 • PE 防潮内膜袋 • 多层牛皮纸复合袋 • 散装吨袋与自有品牌包装",
          "purity": "100% 纯天然，提供每批次实验室质检合格分析证书（COA）",
          "grade": "标准级（姜黄素含量 3.5%+） • 特级高姜黄素级（姜黄素含量 7%+）",
          "minOrder": "100 千克"
        },
        "details": {
          "about": "我们的姜黄粉精选高品质成熟姜黄根茎，在严格的食品级卫生环境下脱水精磨，完整锁住金黄色泽、特征性天然辛香与活性成分。",
          "availableCurcuminGrades": "• 标准等级：姜黄素含量 3.5%+\n• 特级高含量级：姜黄素含量 7%+\n（所有批次均经过严格第三方化验并附具 COA 质检报告）",
          "qualityTesting": "根据国际出口准则，每批次可提供检测：\n• 姜黄素活性含量\n• 农药残留限量\n• 重金属合规检测\n• 黄曲霉毒素测试\n• 微生物总数及致病菌\n• 水分及挥发物指标\n根据买家要求提供全套合规质检报告与清关单据。",
          "benefitsHighCurcumin": "姜黄天然富含姜黄素类化合物，其中姜黄素是核心生物活性物质。更高的姜黄素比例代表着更强劲的植物营养素浓度与天然抗氧化表现。",
          "gradeApplications": "• 标准姜黄粉（姜黄素 3.5%+）：通用食品调味、咖喱配方、酱料及膨化零食\n• 特级高姜黄素粉（姜黄素 7%+）：功能性食品、膳食补充剂与天然草本提取"
        }
      },
      "s-redchilli": {
        "name": "特级红辣椒粉",
        "desc": "产自贡土尔（Guntur Sannam）的纯正红辣椒粉，天然鲜红色泽纯正，辣度指标可根据国际买家需求精准调配。",
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 贡土尔产区",
          "availableForms": ["超细辣椒粉", "中等细度粉", "粗粒研磨粉", "定制细度目数"],
          "packaging": "25kg 多层复合牛皮纸袋 • 支持散装及定制零售贴牌包装",
          "purity": "严格检验确保绝不含黄曲霉毒素及苏丹红非法色素",
          "grade": "克什米尔艳红精选等级",
          "minOrder": "500 千克"
        }
      },
      "s-coriander": {
        "name": "特选芫荽粉（香菜籽粉）",
        "desc": "由精选高香芫荽籽研磨而成，散发温润芳香，口感甘醇，批次品质稳定可靠。食品加工与香辛料调配的优选原料。",
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 拉贾斯坦邦与中央邦",
          "availableForms": ["超微细粉", "粗颗粒研磨粉", "全粒芫荽籽"],
          "packaging": "25kg 多层牛皮纸复合袋 • 支持个性化定制规格包装",
          "purity": "出口级特选品质 • 严谨卫生生产加工",
          "grade": "机械精细色选 • 出口合格标准",
          "minOrder": "500 千克"
        }
      },
      "s-cumin": {
        "name": "纯正孜然粉",
        "desc": "精选优质孜然籽细致研磨，香气温润醇厚，带有天然草本香气。复合调味料与即食预制菜必不可少的核心辛香料。",
        "details": {
          "applications": "• 食品加工工业\n• 复合香料配方\n• 烤肉与风味调味料\n• 即食预制菜肴\n• 调味酱汁\n• 咸味休闲食品"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 古吉拉特邦与拉贾斯坦邦",
          "availableForms": ["超微细粉", "中度研磨粉", "按需定制目数"],
          "packaging": "25kg 多层牛皮纸防潮袋 • 支持量身定制包装",
          "purity": "出口特级品质 • 全程清洁卫生标准",
          "grade": "国际出口等级",
          "minOrder": "100 千克"
        }
      },
      "s-blackpepper": {
        "name": "马拉巴尔黑胡椒",
        "desc": "精挑细选的高密度黑胡椒粒，香气馥郁，辛辣浓烈，富含高天然胡椒碱。广受海外食品工业与高端餐饮推崇。",
        "details": {
          "applications": "• 食品制造工业\n• 复合香辛料配方\n• 调味品与腌料\n• 肉制品腌制配料\n• 现代医药原料\n• 天然保健营养品"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 喀拉拉邦与卡纳塔克邦",
          "availableForms": ["全粒黑胡椒", "碎胡椒粒", "精磨细黑胡椒粉", "粗颗粒黑胡椒"],
          "packaging": "25kg 多层牛皮纸防潮袋 • 支持定制规格包装",
          "purity": "经 NABL 权威实验室检测 • 水分严格符合买家标准",
          "grade": "国际优质出口等级",
          "minOrder": "100 千克"
        }
      },
      "s-cardamom": {
        "name": "高等级绿小豆蔻",
        "desc": "源自印度南部著名高山种植园的特级绿豆蔻，颗粒饱满苍翠，芳香透彻。高端烘焙、风味茶饮与香料配方不可或缺的珍品。",
        "details": {
          "applications": "• 食品加工工业\n• 传统复合调味香料\n• 西式糕点与烘焙\n• 高端糖果制造\n• 茶饮与特色咖啡\n• 天然药用原料\n• 阿育吠陀传统应用"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 喀拉拉邦伊杜基（Idukki）产区",
          "availableForms": ["整粒饱满绿豆蔻", "豆蔻籽仁", "纯豆蔻精粉"],
          "packaging": "25kg 多层复合防潮牛皮纸袋 • 支持定制规格包装",
          "purity": "出口特级品质 • 严格卫生分选流程",
          "grade": "Extra Bold 特级饱满大粒绿豆蔻",
          "minOrder": "200 千克"
        }
      },
      "s-cloves": {
        "name": "优质干丁香",
        "desc": "手工采收的精选芳香丁香，花蕾饱满，富含天然丁香油酚，辛香温暖，风味纯正。",
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 喀拉拉邦与泰米尔纳德邦",
          "availableForms": ["纯丁香精粉", "丁香碎粒", "带头整粒丁香"],
          "packaging": "25kg 多层牛皮纸复合袋 • 依客户要求定制包装",
          "purity": "出口特级品质 • 洁净卫生处理流程",
          "grade": "手工精选特级整粒丁香",
          "minOrder": "200 千克"
        }
      },
      "s-cinnamon": {
        "name": "纯正天然肉桂",
        "desc": "香气甜润悠长、带有高雅木质香的天然肉桂，悉心加工分级，广泛用于烘焙、糕点制造及风味饮品配制。",
        "details": {
          "applications": "• 食品制造工业\n• 西式糕点与面包烘焙\n• 糖果与巧克力\n• 养生冲饮与花果茶\n• 复合香辛料配方\n• 医药健康品\n• 阿育吠陀传统配方"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 喀拉拉邦与泰米尔纳德邦",
          "availableForms": ["整根卷筒肉桂棒", "碎肉桂块", "精磨肉桂粉", "花草茶专用切段"],
          "packaging": "25kg 多层牛皮纸复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 洁净卫生流程",
          "grade": "Alba 特级薄皮肉桂卷棒",
          "minOrder": "500 千克"
        }
      },
      "s-nutmeg": {
        "name": "精选肉豆蔻",
        "desc": "香气温润浓烈的整粒肉豆蔻，风味独特，是精细西点、浓汤酱汁及肉类调味的经典之选。",
        "details": {
          "applications": "• 现代食品工业\n• 烘焙与高级面点\n• 糖果工业\n• 冲调饮品\n• 复合香料配方\n• 医药提取\n• 阿育吠陀草本"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 喀拉拉邦",
          "availableForms": ["整粒去壳肉豆蔻", "超细肉豆蔻粉", "肉豆蔻粗碎"],
          "packaging": "25kg 多层牛皮纸复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 规范卫生处理",
          "grade": "国际出口整粒肉豆蔻等级",
          "minOrder": "100 千克"
        }
      },
      "s-staranise": {
        "name": "天然八角茴香（大茴香）",
        "desc": "形态规整优美的八角星状茴香，带有天然浓郁甘甜的茴香脑香气，经过精心筛选与除杂，颗粒饱满完整。",
        "details": {
          "applications": "• 餐饮烹饪调味\n• 复合香辛料配方\n• 草本健康产品\n• 冲调酒水与软饮\n• 医药原料提取"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 东北部与阿鲁纳恰尔邦",
          "availableForms": ["整朵八角", "碎八角", "精磨八角粉"],
          "packaging": "25kg 多层牛皮纸复合防潮袋 • 支持定制规格包装",
          "purity": "出口特级品质 • 严格卫生质检",
          "grade": "出口级完整饱满八角",
          "minOrder": "100 千克"
        }
      },
      "s-fennel": {
        "name": "甜小茴香籽",
        "desc": "颗粒翠绿、甘香怡人的精选小茴香籽，口感清新清凉，广泛应用于各类烘焙、糖果、调料及草本茶饮。",
        "details": {
          "applications": "• 食品加工工业\n• 复合辛香料配方\n• 烘焙制品与甜点\n• 糖果工业\n• 花草茶与清口含片\n• 天然草本提取\n• 阿育吠陀健康应用"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 拉贾斯坦邦与古吉拉特邦",
          "availableForms": ["原粒小茴香籽", "精细小茴香粉", "小茴香粗粒"],
          "packaging": "25kg 多层牛皮纸复合袋 • 支持定制包装方案",
          "purity": "出口特级品质 • 严格卫生管理",
          "grade": "出口级翠绿精选小茴香籽",
          "minOrder": "100 千克"
        }
      },
      "s-mustard": {
        "name": "精选芥菜籽（黄/黑芥末籽）",
        "desc": "辛辣开胃、富含高天然植物油脂的芥菜籽，产自印度传统肥沃农产区，出油率高，风味鲜明突出。",
        "details": {
          "applications": "• 食品制造工业\n• 复合调味香料配方\n• 泡菜与风味腌酱\n• 烹饪调味基料\n• 优质油脂压榨\n• 肉制品风味腌料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 拉贾斯坦邦与北方邦",
          "availableForms": ["整粒芥菜籽", "芥末精粉", "脱皮粗芥末粒"],
          "packaging": "25kg 多层牛皮纸复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 严格卫生加工",
          "grade": "出口级整粒精选芥菜籽",
          "minOrder": "100 千克"
        }
      },
      "s-bayleaves": {
        "name": "印度月桂叶（肉桂叶 Tejpatta）",
        "desc": "天然芳香的印度肉桂月桂叶，带有鲜明甘草与肉桂混合香气，是高汤、咖喱炖菜、风味饭及调味酱的理想增香食材。",
        "details": {
          "applications": "• 食品工业配料\n• 复合香辛料配方\n• 浓汤与高汤调制\n• 咖喱与慢炖菜肴\n• 香米饭制作\n• 复合调味料\n• 草本养生茶"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 北阿坎德邦与喜马偕尔邦",
          "availableForms": ["整片干叶", "切碎干燥叶", "精磨月桂粉"],
          "packaging": "25kg 多层牛皮纸复合袋 • 支持大宗批发规格包装",
          "purity": "出口特级品质 • 洁净卫生分拣",
          "grade": "国际出口等级",
          "minOrder": "100 千克"
        }
      },
      "s-garammasala": {
        "name": "经典印式综合香料（Garam Masala）",
        "desc": "传承经典吠陀配方，选用珍贵整粒香料经精准烘焙后精磨复配而成，香气温暖醇厚，层次丰富，为菜肴赋予地道印度风味。",
        "details": {
          "applications": "• 专业烹饪与高端餐饮\n• 咖喱与肉类炖菜\n• 调味酱汁调配\n• 肉类腌料配方\n• 咸味休闲食品\n• 即食预制菜肴\n• 食品工业生产"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "颗粒状调味粉", "按客户配方定制"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持定制规格包装",
          "purity": "出口特级品质 • 洁净卫生操作",
          "grade": "特级纯香料复配等级",
          "minOrder": "100 千克"
        }
      },
      "s-mixedspice": {
        "name": "定制复合调味香料粉（Blends）",
        "desc": "根据全球餐饮连锁、工业食品制造及品牌买家需求专业调配的定制复合香辛料配方，确保风味高度一致与持久保质期。",
        "details": {
          "applications": "• 工业食品加工\n• 方便调味料包\n• 撒粉与外裹粉\n• 肉禽类专用腌料\n• 膨化休闲零食\n• 调味酱与沙拉汁\n• 连锁餐饮与中央厨房"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超细复合粉末", "粗颗粒复配粉", "专属定制配方"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 大宗吨袋或品牌贴牌包装",
          "purity": "出口特级品质 • 严格卫生管理",
          "grade": "特级工业复合香料等级",
          "minOrder": "100 千克"
        }
      },
      "s-kalamasala": {
        "name": "传统黑香料（Kala Masala）",
        "desc": "Dharaaveda Kala Masala 是马哈拉施特拉邦传统古法调味香料，选用深层烘焙香料秘制而成，色泽深黑，风味深邃醇美，温和辛香，绝无外源添加剂或廉价填充料。",
        "details": {
          "applications": "• 马哈拉施特拉特色咖喱与炖菜\n• 蔬菜炖煮与豆类烹饪\n• 经典 Misal、Usal 与 Zunka 菜式\n• 传统街头小吃调味\n• 印度香饭与 Pulao\n• 扁豆与各类豆类料理\n• 酒店与高端餐馆专业厨房\n• 方便食品与罐头食品加工"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 马哈拉施特拉邦",
          "availableForms": ["超微细粉", "中细度研磨", "定制细度规格"],
          "packaging": "零售与大宗批发包装：20g • 50g • 100g • 250g • 500g • 1kg • 5kg • 10kg • 25kg",
          "purity": "正统古法纯香料配方 • 绝无廉价填充物或人工添加剂",
          "grade": "特级食品级 • 出口标准 • 工业加工等级",
          "minOrder": "200 千克"
        }
      },

      /* ==================== 2. 纯天然脱水蔬菜粉 ==================== */
      "vp-beetroot": {
        "name": "天然红甜菜根粉",
        "desc": "精选成熟红甜菜根精细加工而成，呈现诱人深紫红色，带有天然泥土清甜风味。天然色素调配、代餐冲饮及健康烘焙的理想选择。",
        "details": {
          "applications": "• 健康功能食品\n• 果汁冲饮与代餐饮品\n• 冰沙与果昔\n• 面包烘焙与西点\n• 工业食品加工\n• 营养保健补充剂\n• 纯天然食品着色剂"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "定制细度目数"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持定制规格包装",
          "purity": "出口特级品质 • 洁净卫生流程",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "vp-tomatopowder": {
        "name": "喷雾干燥高活性番茄粉",
        "desc": "采用阳光自然成熟的新鲜番茄经先进低温浓缩与喷雾干燥精制而成，完整保留纯正酸甜风味、天然鲜红色泽与丰富番茄红素。",
        "details": {
          "applications": "• 浓汤与速食汤料\n• 意大利面酱与披萨酱\n• 番茄沙司与番茄酱调配\n• 膨化零食撒粉调料\n• 休闲零食调味\n• 即食调理包\n• 预制方便菜肴\n• 烘焙面点与饼干\n• 膳食营养品"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超细易溶粉末", "定制颗粒目数"],
          "packaging": "1kg • 5kg • 10kg • 20kg • 25kg • 支持个性化定制包装",
          "purity": "100% 纯天然番茄原粉 – 无任何人工合成添加物",
          "grade": "食品级 / 国际出口品质",
          "minOrder": "100 千克"
        }
      },
      "vp-potato": {
        "name": "精制脱水马铃薯粉",
        "desc": "颗粒均匀、水溶性优良的精制土豆粉，风味纯净中性，具备良好的水结合与增稠赋形性能，适用于浓汤、土豆泥、面团及膨化休闲食品。",
        "details": {
          "applications": "• 食品制造工业\n• 浓汤与奶油浓汤\n• 调味酱料增稠\n• 膨化咸味零食\n• 烘焙面团调制\n• 即冲型速食汤料\n• 方便预制菜"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "定制细度目数"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 洁净卫生流程",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "vp-garlic": {
        "name": "脱水大蒜精粉",
        "desc": "精选饱满新鲜大蒜瓣在卫生环境下脱水超微粉碎，蒜香浓郁辛香，易分散溶解，广泛用于复合调味料、预制肉料及烘焙撒粉。",
        "details": {
          "applications": "• 现代食品工业\n• 调味品与风味撒粉\n• 复合香辛料配方\n• 酱料调配与烧烤酱\n• 休闲膨化食品\n• 即食调理菜肴\n• 大蒜风味面包与烘焙"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超细粉末", "颗粒粉", "定制目数规格"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 严格卫生管理",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "vp-ginger": {
        "name": "纯脱水老姜粉",
        "desc": "由新鲜成熟生姜根茎精细研磨而成的高纯生姜粉，辛辣芳香扑鼻，广泛用于养生茶饮、姜汁烘焙、调味撒粉及天然健康调养。",
        "details": {
          "applications": "• 食品制造工业\n• 姜味饮料与养生冲饮\n• 姜饼烘焙与西式糕点\n• 复合香料配方\n• 调味料与腌料\n• 膳食营养品\n• 阿育吠陀传统配方"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "粗颗粒研磨粉", "定制细度目数"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 规范卫生处理",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "vp-onion": {
        "name": "脱水洋葱精粉",
        "desc": "选用新鲜白洋葱与黄洋葱脱水精细研磨，带有天然洋葱甜润与辛香底味，是调味酱、即食浓汤料包及休闲零食的黄金风味基底。",
        "details": {
          "applications": "• 现代食品工业\n• 调味品与风味增鲜粉\n• 复合香辛料配方\n• 即食浓汤与高汤料包\n• 调味酱与沙拉调料\n• 咸味休闲食品\n• 即食方便食品"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "粗研磨洋葱粉", "定制细度目数"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 洁净卫生流程",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "vp-spinach": {
        "name": "纯天然脱水菠菜粉",
        "desc": "新鲜菠菜嫩叶经温和低温热风脱水超微细磨而成，最大化保护天然叶绿素、植物铁质及水溶性膳食纤维，是绿色面条、果昔及烘焙面团的天然色香来源。",
        "details": {
          "applications": "• 膳食营养品与保健品\n• 绿原汁果昔与功能冲饮\n• 浓汤与西式调味汁\n• 绿色烘焙与菠菜手擀面\n• 方便面脱水料包与预制菜\n• 复合调味料与撒粉"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "按需定制目数"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 规范卫生处理",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "vp-carrot": {
        "name": "脱水胡萝卜原粉",
        "desc": "新鲜多汁红胡萝卜经精心脱水研磨而成的超细粉末，富含天然 β-胡萝卜素与多糖，色泽鲜亮，是婴幼儿辅食、营养面点及浓汤的理想天然原料。",
        "details": {
          "applications": "• 营养补充品与健康配方\n• 浓汤与调味酱料\n• 烘焙面点与甜点调色\n• 即冲型速食汤料\n• 婴幼儿辅食配方\n• 果蔬奶昔与健康饮料\n• 营养面条、通心粉与零食"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "定制细度目数"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 洁净卫生流程",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "vp-cabbage": {
        "name": "脱水卷心菜粉（甘蓝粉）",
        "desc": "由新鲜白甘蓝脱水精细研磨而成，风味清淡微甘，广泛用于速食浓汤料包、风味泡面蔬菜粉、膨化小吃及即食预制料理。",
        "details": {
          "applications": "• 浓汤与速食料包\n• 复合风味调味料\n• 即食调味冲饮\n• 方便食品工业\n• 烘焙与咸味零食\n• 方便面蔬菜配料包"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "按需定制细度"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 洁净卫生流程",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "vp-moringa": {
        "name": "辣木豆荚粉（鼓槌豆荚粉）",
        "desc": "由印度特产新鲜辣木鼓槌肉质豆荚经温和脱水精细研磨制成，完整保留丰富的植物矿物质与膳食纤维，是功能食品与养生浓汤的天然配方原料。",
        "details": {
          "applications": "• 浓汤与风味酱汁\n• 复合香料配方\n• 即冲型营养粉\n• 方便食品制造\n• 烘焙与咸味零食\n• 功能性健康食品配方"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "按需定制细度"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 洁净卫生流程",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "vp-greenchilli": {
        "name": "脱水青辣椒粉",
        "desc": "精选新鲜鲜辣青辣椒低温脱水制成的超细粉末，保持了鲜亮的原生翠绿色泽与独特的草本清辛辣味，是肉类腌制、烧烤调料及蘸酱的上选。",
        "details": {
          "applications": "• 浓汤与风味佐料\n• 复合香辣调味粉\n• 即冲型速食料包\n• 即食预制食品\n• 咸味休闲食品\n• 速冻及调理菜肴"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "按需定制细度"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 洁净卫生流程",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "vp-corianderleaf": {
        "name": "脱水芫荽叶粉（香菜叶粉）",
        "desc": "选用新鲜青翠的芫荽嫩叶低温柔和烘干并超细粉碎，释放出浓郁清爽的天然草本芳香与诱人绿色，是冷拌汁、蘸酱与复合调料的优选原料。",
        "details": {
          "applications": "• 浓汤与调味酱料\n• 复合风味调味粉\n• 即食调料包\n• 方便料理菜肴\n• 咸味零食撒粉\n• 沙拉酱与肉类腌料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "按需定制细度"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 洁净卫生流程",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "vp-mintpowder": {
        "name": "纯脱水薄荷叶粉",
        "desc": "精选上等新鲜薄荷嫩叶脱水制成，散发清凉醒神的气息与爽快薄荷风味，广泛用于清凉饮料、花草茶饮、酸辣蘸酱（Chutney）及健康膳食产品。",
        "details": {
          "applications": "• 调味料与蘸料\n• 复合香辛料配方\n• 清凉饮料与汽水\n• 花草茶与草本冲饮\n• 传统印度酸辣酱（Chutney）\n• 风味酱汁调配\n• 咸味休闲食品\n• 养生健康配方"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "中度研磨粉", "按需定制目数"],
          "packaging": "100g • 250g • 500g • 1kg • 10kg • 20kg • 25kg • 支持个性化定制包装",
          "purity": "100% 纯天然薄荷叶精粉 – 绝无任何人工添加物",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "100 千克"
        }
      },
      /* ==================== 3. 纯天然脱水果粉 ==================== */
      "fp-banana": {
        "name": "天然香蕉原粉",
        "desc": "精选阳光自然成熟香蕉，温和低温脱水精制而成，完整保留果实自然清甜、馥郁芳香与丰富水溶性营养，广泛用于烘焙、婴幼儿米粉辅食及能量奶昔。",
        "details": {
          "applications": "• 营养补充品与功能食品\n• 婴幼儿辅食与米粉配方\n• 能量果昔与功能性饮品\n• 西式糕点、烘焙面点与糖果\n• 乳制品调味与冰淇淋\n• 固体即溶饮品料包\n• 早餐燕麦片配料\n• 工业食品加工制造"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "按需定制目数"],
          "packaging": "25kg 多层牛皮纸防潮复合袋 • 支持个性化定制包装",
          "purity": "出口特级品质 • 严格卫生管理",
          "grade": "特级食品级",
          "minOrder": "100 千克"
        }
      },
      "fp-mango": {
        "name": "熟成芒果原粉",
        "desc": "精选享誉盛名的印度熟成芒果果肉精制，散发浓郁热带果香与天然金黄色泽，天然果糖与多酚丰富，是甜点与高档饮品的极佳原料。",
        "details": {
          "applications": "• 调味饮品与果昔冲调\n• 西点烘焙与糖果制造\n• 乳品调味与手工冰淇淋\n• 膳食营养补充剂\n• 即食果冻布丁\n• 谷物早餐配料\n• 食品工业加工"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度南部果园及拉特纳吉里产区",
          "availableForms": ["超细喷雾干燥粉", "按需定制目数规格"],
          "packaging": "加厚五层纸箱内置高阻隔铝箔真空密封袋",
          "purity": "100% 纯天然成熟芒果原浆喷雾干燥精制",
          "grade": "食品与饮料 A 级特选",
          "minOrder": "100 千克"
        }
      },
      "fp-pineapple": {
        "name": "纯菠萝原粉（凤梨粉）",
        "desc": "精选成熟多汁凤梨喷雾干燥精制，富含天然维生素 C 与菠萝蛋白酶，带有明快酸甜的热带风味，适用于冲饮、馅料及烘焙调香。",
        "details": {
          "applications": "• 冲饮果汁与水果冰沙\n• 膳食营养补充剂\n• 烘焙糕点与果味糖果\n• 冰淇淋与乳制品调味\n• 固体速溶果味粉\n• 果味布丁与甜点\n• 谷物代餐早餐"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 喀拉拉邦与东北部",
          "availableForms": ["喷雾干燥超细粉末", "支持按需冻干工艺", "定制细度目数"],
          "packaging": "25kg 多层食品级牛皮纸袋 • 出口专用高阻隔铝箔真空袋",
          "purity": "100% 纯天然果粉 • 无合成色素 • 无外源添加糖分",
          "grade": "高等级食品与饮品配料级",
          "minOrder": "100 千克"
        }
      },
      "fp-papaya": {
        "name": "熟成木瓜原粉",
        "desc": "选用充分成熟的热带木瓜精制，天然富含木瓜蛋白酶及多种抗氧化维生素，广泛应用于养生健康饮品、膳食补充品及烘焙调味。",
        "details": {
          "applications": "• 食品与饮料专用配料\n• 果昔、代餐奶昔与健康饮品\n• 烘焙面点与西点甜品\n• 速溶果味冲饮料包\n• 复合风味酱料与沙拉汁\n• 营养保健与功能性食品"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "定制细度目数", "支持大宗散装及品牌贴牌包装"],
          "packaging": "100g / 250g / 500g / 1kg 精装袋 • 5kg / 10kg / 25kg 工业散装",
          "purity": "100% 纯天然木瓜精粉 • 绝无化学防腐剂",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "100 千克"
        }
      },
      "fp-guava": {
        "name": "热带番石榴原粉（芭乐粉）",
        "desc": "由新鲜成熟番石榴喷雾干燥精制而成，维生素 C 与果胶膳食纤维含量出众，散发浓郁优雅的热带果香，溶解性极佳。",
        "details": {
          "applications": "• 果汁饮品与果昔冲饮\n• 营养补充品与保健食品\n• 西式烘焙与糖果点心\n• 冰淇淋与乳饮料调香\n• 即溶固体饮料\n• 果味布丁甜点\n• 谷物即食代餐"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度（马哈拉施特拉邦与安得拉邦）",
          "availableForms": ["喷雾干燥超细粉末", "支持订制冻干粉", "定制细度目数"],
          "packaging": "25kg 多层牛皮纸复合袋配 PE 密封内胆 • 铝箔真空阻隔袋",
          "purity": "100% 纯天然番石榴粉 • 无外源添加糖",
          "grade": "特级食品与饮料加工级",
          "minOrder": "500 千克"
        }
      },
      "fp-pomegranate": {
        "name": "高多酚红石榴原粉",
        "desc": "精选成熟红石榴纯果汁喷雾干燥精制，色泽呈天然宝石红，富含珍贵石榴多酚、鞣花酸及抗氧化维生素 C，水溶透明度高。",
        "details": {
          "applications": "• 果昔、冲饮果汁与软饮\n• 膳食营养补充剂\n• 西点烘焙与天然调色\n• 手工冰淇淋与酸奶\n• 固体果汁速溶包\n• 果味布丁果冻\n• 现代食品工业"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度（马哈拉施特拉邦与古吉拉特邦）",
          "availableForms": ["喷雾干燥超细粉末", "按需提供冻干粉", "定制目数规格"],
          "packaging": "25kg 多层牛皮纸复合袋配食品级聚乙烯内胆 • 高阻隔铝箔真空袋",
          "purity": "100% 纯天然红石榴果粉 • 绝不添加合成色素与香精",
          "grade": "特级食品与健康饮品原料级",
          "minOrder": "100 千克"
        }
      },
      "fp-amla": {
        "name": "有机余甘子果粉（Amla 印度醋栗粉）",
        "desc": "采收自印度原生态种植园新鲜余甘子精制，是自然界维 C 含量最高的天然超级果实之一，在阿育吠陀草本养生中备受尊崇。",
        "details": {
          "applications": "• 提神养生冲饮与健康能量饮品\n• 营养果昔与功能性鲜榨原汁\n• 草本调理与传统阿育吠陀配方\n• 营养补充品与抗氧化保健品\n• 片剂与胶囊膳食补充剂\n• 养生花草茶拼配\n• 天然护发与草本护肤原料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超细余甘子精粉", "定制细度目数", "支持大宗现货与私标定制"],
          "packaging": "100g 至 1kg 零售规格 • 5kg 至 25kg 工业防潮牛皮纸桶及纸袋",
          "purity": "100% 纯天然余甘子原粉 – 绝无任何人工添加物",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "100 千克"
        }
      },
      "fp-strawberry": {
        "name": "纯草莓果原粉",
        "desc": "温和低温脱水精制，完整锁住草莓甜美果香与迷人自然红润色泽，广泛应用于高端冰淇淋、巧克力、烘焙及乳品调味。",
        "details": {
          "applications": "• 果昔、奶昔与果味饮品\n• 固体速溶风味冲剂\n• 西式糕点与烘焙裱花\n• 蛋糕、曲奇与西式甜点\n• 冰淇淋与果味酸奶\n• 巧克力夹心与果味涂层\n• 麦片坚果碎早餐脆片\n• 营养保健配料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度（马哈巴莱什瓦尔高山果园）",
          "availableForms": ["超微细草莓果粉", "定制粒径目数", "大宗供应与品牌代工"],
          "packaging": "100g 至 1kg 铝箔包装 • 5kg 至 25kg 工业大包装（带内膜复合纸袋）",
          "purity": "100% 纯天然草莓原粉 – 无任何人工合成色素或香精",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "100 千克"
        }
      },
      "fp-apple": {
        "name": "天然苹果原粉",
        "desc": "选用爽脆多汁新鲜苹果加工而成，果香柔和宜人，天然富含苹果果胶与水溶性膳食纤维，是烘焙膨松、代餐麦片及酱料的优选原料。",
        "details": {
          "applications": "• 冰沙、果昔与营养冲调饮品\n• 面包烘焙与西式点心\n• 甜点、果味冰淇淋与酸奶\n• 即冲型速溶果茶饮\n• 早餐燕麦片、谷物棒与格兰诺拉\n• 功能性健康代餐配料\n• 果酱、果馅与调味酱汁"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度（喜马偕尔邦与克什米尔优质产区）",
          "availableForms": ["超细苹果原粉", "定制细度目数", "大宗原料批发与品牌贴牌代工"],
          "packaging": "100g 至 1kg 包装 • 5kg 至 25kg 工业纸袋配防潮内衬",
          "purity": "100% 纯天然苹果全粉",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "100 千克"
        }
      },
      "fp-orange": {
        "name": "天然甜橙原粉",
        "desc": "采用阳光甜橙精细萃取脱水精磨而成，散发清新明亮的天然柑橘果香，为冲调饮料、果味预混粉及西点带来清爽风味。",
        "details": {
          "applications": "• 果昔、乳清蛋白奶昔与维 C 饮料\n• 烘焙点心与柑橘风味糖果\n• 固体果汁速溶冲剂\n• 蛋糕、饼干及西式甜品\n• 冰淇淋、酸奶及乳制品\n• 复合酱汁与沙拉调味汁\n• 复合香料配方与风味撒粉"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度（那格浦尔 Nagpur 著名甜橙种植园）",
          "availableForms": ["超细甜橙原粉", "定制细度目数", "大宗供应与品牌贴牌包装"],
          "packaging": "100g 至 1kg 小包装 • 5kg 至 25kg 工业防潮复合牛皮纸袋",
          "purity": "100% 纯天然甜橙粉 – 无人工合成色素与防腐剂",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "100 千克"
        }
      },
      "fp-lemon": {
        "name": "纯脱水柠檬原粉",
        "desc": "精选新鲜柠檬提炼制成，保留了原生活性柠檬酸与天然果皮精油香气，广泛用于冲调柠檬水、西点烘焙及肉类调味腌制。",
        "details": {
          "applications": "• 速溶固体果汁、冲剂与复合调饮\n• 柠檬水与电解质活力饮品\n• 冰淇淋、慕斯甜点与风味酸奶\n• 调味汁、海鲜佐料与肉类腌料\n• 复合调味香辛料与风味撒粉\n• 咸味休闲食品调香\n• 面包烘焙与西式柠檬派"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超细柠檬原粉", "定制颗粒细度", "大宗批量与品牌贴牌代工"],
          "packaging": "100g 至 1kg 精装 • 5kg 至 25kg 工业级防潮多层纸袋",
          "purity": "100% 纯天然柠檬原粉 – 无任何化学添加剂",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "100 千克"
        }
      },
      "fp-dragonfruit": {
        "name": "红心火龙果粉（红皮红肉 Pitaya）",
        "desc": "深红洋红色泽极为鲜艳夺目的红心火龙果精粉，富含甜菜红素与花青素抗氧化物，是高颜值果昔碗、特色网红饮品与天然食品着色的首选。",
        "details": {
          "applications": "• 能量果昔与巴西莓碗（Smoothie Bowls）\n• 调配健康冲饮\n• 活力运动饮品\n• 西点烘焙调色\n• 创意甜品与果冻\n• 手工果味冰淇淋\n• 纯天然植物食品着色剂"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["喷雾干燥超细粉", "高活性冻干原粉"],
          "packaging": "食品级密封袋 1kg • 5kg • 10kg • 25kg • 出口标准包装",
          "purity": "100% 纯天然红心火龙果原粉 – 绝无合成添加剂",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "100 千克"
        }
      },
      "fp-jackfruit": {
        "name": "熟成菠萝蜜果粉",
        "desc": "精选热带熟成菠萝蜜果肉低温精研而成，散发独具特色的甘甜热带果香与丰富可溶性果胶，适用于植物基纯素甜点、果昔与特调布丁。",
        "details": {
          "applications": "• 烘焙糕点与果味糖果\n• 果昔、风味奶昔与代餐饮料\n• 甜品、冰淇淋与果味布丁\n• 营养保健食品配方\n• 即冲型速溶冲调原料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 原生态热带果园直采",
          "availableForms": ["超微细粉", "高品质冻干粉"],
          "packaging": "500g • 1kg • 5kg • 25kg • 工业级高阻隔出口防潮包装",
          "purity": "100% 纯天然菠萝蜜原粉 • 无合成色素或人造香精",
          "grade": "食品级 • 出口标准 • 专供 B2B 工业采购",
          "minOrder": "100 千克"
        }
      },
      "fp-chikoo": {
        "name": "人心果原粉（Sapodilla / Chikoo）",
        "desc": "由自然熟成的人心果精细脱水磨粉而成，天然带有浓郁醇美的太妃焦糖蜜甜风味，是调味奶昔、冰淇淋与特调甜点的秘密调味珍品。",
        "details": {
          "applications": "• 水果冰沙与果昔\n• 特调奶昔与焦糖风味冲饮\n• 调制果味饮料\n• 西式甜点调味\n• 意式风味冰淇淋\n• 烘焙糕点配料\n• 糖果工业\n• 天然营养复合配方\n• 纯天然果味赋香"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "冻干粉末"],
          "packaging": "500g • 1kg • 5kg • 10kg • 25kg • 工业大宗散装",
          "purity": "100% 纯天然人心果原粉 • 绝无人工合成香料",
          "grade": "特级食品级 • 优质出口品质",
          "minOrder": "100 千克"
        }
      },
      "fp-coconut": {
        "name": "纯椰肉原粉（椰子粉）",
        "desc": "精选成熟饱满白椰肉原浆脱水精磨而成，散发纯正浓郁的椰奶醇香与丝滑乳脂口感，广泛用于烘焙西点、南洋咖喱、糖果及速溶椰汁冲调。",
        "details": {
          "applications": "• 面包烘焙与西式糕点\n• 糖果工业制造\n• 夹心巧克力与果仁糖\n• 西式布丁与甜品\n• 咸味休闲食品\n• 东南亚咖喱与椰浆浓汤\n• 即冲型速溶椰子饮品\n• 复合固体速溶原料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超细纯椰子粉", "根据买家技术参数定制颗粒度"],
          "packaging": "25kg 食品级 PP 编织袋配防潮内胆 • 支持贴牌私标及大宗包装",
          "purity": "100% 纯天然椰肉提取 • 绝无化学防腐剂 • 规范卫生处理",
          "grade": "食品级 • 国际出口品质",
          "minOrder": "100 千克"
        }
      },
      "fp-fig": {
        "name": "天然无花果脱水泥粉",
        "desc": "由精选原粒无花果温和干燥细磨而成，富含水溶性多糖与膳食纤维，带有优雅焦糖果香，适用于能量棒、谷物杂粮及代餐奶昔。",
        "details": {
          "applications": "• 营养果昔与冰沙\n• 风味牛奶与冲调乳饮\n• 烘焙面包与果仁饼干\n• 糖果配料\n• 甜点与果泥配料\n• 养生健康冲调饮品\n• 综合营养配方粉\n• 婴幼儿辅食原料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "冻干细粉"],
          "packaging": "25kg PP/HDPE 防潮编织复合袋配密封内胆 • 定制工业包装",
          "purity": "100% 纯天然无花果全粉 • 无外源添加糖 • 绝无防腐剂",
          "grade": "食品级 • 出口品质 • 专供工业与商业采购",
          "minOrder": "100 千克"
        }
      },
      "fp-watermelon": {
        "name": "纯天然西瓜原粉",
        "desc": "采用成熟无籽鲜甜西瓜原汁浓缩精制而成，100% 纯天然，清甜多汁风味突出，富含番茄红素与瓜氨酸，广泛用于夏季调饮、特调鸡尾酒及天然护肤品。",
        "details": {
          "applications": "• 水果果昔与冰沙调饮\n• 即冲型风味果汁冲剂\n• 固体果汁速溶包\n• 甜品果冻与雪芭冰品\n• 果味烘焙配料\n• 膳食营养与运动补充配方\n• 天然护肤与化妆品配方"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "冻干原粉"],
          "packaging": "500g 至 25kg 食品级规格 • 提供定制选项",
          "purity": "100% 纯天然西瓜全粉，无色素与防腐剂（纯度 ≥99%）",
          "grade": "食品级 • 国际出口等级",
          "minOrder": "100 千克"
        }
      },

      /* ==================== 4. 辣木超级食品系列 ==================== */
      "m-leaf-powder": {
        "name": "有机微粉化辣木叶精粉",
        "desc": "采收无污染种植园新鲜嫩叶，经避光控温阴干后超微粉碎制成。深翡翠绿色，富含植物完全蛋白、高生物利用度铁质、钙质及多种维生素，是绿色代餐与超级食品配方的黄金基底。",
        "details": {
          "applications": "• 绿色超级果昔与活力冲饮\n• 营养蛋白代餐饮料\n• 养生膳食补充品与胶囊填充\n• 功能性健康食品\n• 养生浓汤与即冲青汁\n• 草本草药复配配方"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超细微粉", "定制细度目数", "工业大宗规格"],
          "packaging": "100g, 250g, 500g, 1kg, 5kg, 10kg, 20kg & 25kg 阻隔防潮袋",
          "purity": "100% 纯天然有机辣木鲜叶精粉",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "200 千克"
        }
      },
      "m-leaf-flakes": {
        "name": "阴干辣木叶片（辣木叶碎）",
        "desc": "温和避光干燥的整叶碎片，完美锁住明快翠绿的原生叶色与自然草本清香，用于草本袋泡茶拼配、浓汤配料与风味烹饪佐料。",
        "details": {
          "applications": "• 草本养生花草茶拼配\n• 西式清汤与浓汤配料\n• 烹饪风味调味料\n• 料理点缀与拌饭佐料\n• 复合超级食品混合碎"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["天然干燥全叶碎片", "定制切叶规格"],
          "packaging": "100g 至 25kg 防潮复合袋",
          "purity": "100% 纯净辣木叶原料",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "200 千克"
        }
      },
      "m-tea": {
        "name": "纯辣木养生茶（精细切叶）",
        "desc": "精选成熟辣木嫩叶，采用专用自动化切叶设备均匀分级，专为三角立体茶包与散装泡茶设计，茶汤清亮，甘醇易饮，回味悠长。",
        "details": {
          "applications": "• 草本茶包拼配基底\n• 养生健康冲调茶饮\n• 单杯袋泡茶\n• 散装养生花草茶\n• 功能性健康草本饮料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["原叶切段", "超细切叶", "标准茶包专用目数"],
          "packaging": "零售小袋、独立滤挂茶包及工业散装大袋",
          "purity": "100% 纯正天然辣木叶",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "200 千克"
        }
      },
      "m-seed-powder": {
        "name": "高活性辣木籽精细粉",
        "desc": "由精选脱壳净化辣木籽仁超细研磨精制而成，富含高品质植物油脂成分与植物活性肽，广泛用于前沿膳食补充剂与天然个护配方研发。",
        "details": {
          "applications": "• 营养保健食品配方研发\n• 功能性健康食品\n• 高端特种营养配料\n• 草本草药复配制剂"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["超微细粉", "按需定制理化规格"],
          "packaging": "1kg, 5kg, 10kg & 25kg 密闭工业包装",
          "purity": "100% 纯正辣木籽仁",
          "grade": "依据最终应用提供食品级或工业精细级",
          "minOrder": "200 千克"
        }
      },
      "m-seeds": {
        "name": "精选优质辣木种子",
        "desc": "经多道除杂与机械色选的印度优质辣木种子，颗粒饱满黑润，发芽率高，出油率优异，专供大宗农业繁育、冷榨出油及保健原料加工。",
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["原粒带壳种子", "机选脱杂优质籽"],
          "packaging": "1kg, 5kg, 10kg, 25kg 及大宗散装编织袋",
          "purity": "100% 纯正辣木种子",
          "grade": "国际出口标准级",
          "minOrder": "200 千克"
        }
      },
      "m-seed-oil": {
        "name": "冷榨辣木籽精油（本油 Ben Oil）",
        "desc": "采用印度传统冷榨工艺从辣木籽中轻柔萃取的金黄植物油，富含极高含量的山嵛酸与单不饱和油酸，氧化稳定性极强，被誉为抗衰护肤与奢华美发界的黄金植物油。",
        "details": {
          "applications": "• 高端天然化妆品\n• 抗老除皱面部护理精油\n• 奢华滋养护发素与发膜\n• 全身 SPA 身体按摩基底油\n• 天然复合植物精油配方"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["一次精滤原油", "按客户技术指标定制精制油"],
          "packaging": "100ml, 250ml, 500ml, 1L, 5L 瓶装及工业镀锌钢桶",
          "purity": "100% 纯天然冷榨辣木籽原油",
          "grade": "化妆品级 / 精细工业级",
          "minOrder": "200 千克"
        }
      },
      "m-leaf-extract": {
        "name": "标准化辣木叶浓缩提取物",
        "desc": "采用现代生物水提浓缩技术从辣木鲜叶中萃取，严格标准化总黄酮与多酚有效成分含量，专供功能性保健品压片、口服液及胶囊配方使用。",
        "details": {
          "applications": "• 营养保健与膳食补充品\n• 胶囊与硬片剂填充料\n• 功能性健康食品\n• 草本草药复配配方\n• 现代固体饮料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["高水溶性粉末提取物", "标准化活性成分提取物"],
          "packaging": "1kg, 5kg, 10kg & 25kg 密封纸板圆桶",
          "purity": "100% 纯正辣木鲜叶提取",
          "grade": "食品级 / 医药保健原料级",
          "minOrder": "200 千克"
        }
      },
      "m-capsules": {
        "name": "辣木膳食营养片剂与素食胶囊",
        "desc": "采用符合国际良好生产规范（GMP）精制而成的即用型辣木营养补充剂成品，支持海外健康品牌客户与跨境分销商进行自有品牌（Private Label）贴牌定制与包装定制。",
        "details": {
          "applications": "• 膳食营养补充剂成品\n• 养生健康产品\n• 自有品牌（Private Label）贴牌定制"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["植物素食胶囊", "加压成型片剂"],
          "packaging": "药用塑料瓶装、铝箔泡罩板装（Blister）及大宗散装外箱",
          "purity": "100% 纯正辣木核心成分",
          "grade": "膳食补充剂成品级",
          "minOrder": "100 千克"
        }
      },

      /* ==================== 5. 精选食用与高含油量种子 ==================== */
      "sd-flax": {
        "name": "精选高纯度亚麻籽",
        "desc": "优质亚麻籽（Linum usitatissimum），富含植物源 Omega-3 脂肪酸（ALA α-亚麻酸）、水溶性木质素与膳食纤维，是烘焙面包、营养麦片及冷榨亚麻籽油厂的核心原料。",
        "details": {
          "applications": "• 面包烘焙与西式糕点\n• 早餐燕麦谷物片与格兰诺拉\n• 健康养生食品与营养品\n• 冰沙与功能冲饮配料\n• 冷榨亚麻籽油原料压榨\n• 禽畜高端配方饲料\n• 工业食品制造"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["整粒原亚麻籽", "褐色亚麻籽", "金黄亚麻籽", "脱脂亚麻籽粉", "冷榨亚麻籽油"],
          "packaging": "25kg PP 编织袋 • 50kg PP 编织袋 • HDPE 复合袋 • 牛皮纸复合袋 • 吨袋（500–1000kg） • 出口专用包装",
          "purity": "• 99% – 99.99% 超高纯度 • 水分：最高 8%",
          "grade": "机械精选 • 色选机（Sortex）分拣 • 国际出口品质",
          "minOrder": "500 千克"
        }
      },
      "sd-pumpkin": {
        "name": "精选南瓜子仁（Pepitas）",
        "desc": "饱满翠绿的天然无壳食用南瓜子仁（Pepitas），富含有机锌、镁、优质植物单不饱和脂肪酸与植物蛋白，是健康的休闲零食与高档烘焙配料。",
        "details": {
          "applications": "• 健康休闲坚果零食\n• 面包烘焙与高级西点\n• 早餐谷物麦片与杂粮脆\n• 坚果能量棒与混合坚果包\n• 膳食营养补充剂\n• 蔬菜沙拉与料理点缀\n• 优质冷榨食用油压榨\n• 食品加工工业",
          "keyFeatures": "• 天然富含蛋白质与优质不饱和脂肪酸\n• 有机锌与镁的卓越天然来源\n• 颗粒超高纯净度与均匀度分选\n• 严格卫生的物理脱壳加工\n• 全面符合国际进出口食品检验检疫法规\n• 大宗散装现货充足，包装形式灵活多样"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["带壳整粒南瓜子", "光板脱壳生南瓜子仁", "原味生籽仁", "低温熟化烘烤籽仁"],
          "packaging": "10kg 食品级内膜袋 • 25kg PP 编织袋 • 吨袋（500–1000kg） • 支持贴牌私标",
          "purity": "• 99% – 99.99% 超高纯度 • 水分：最高 8%",
          "grade": "机械除杂 • 色选机（Sortex）分级 • 国际出口品质",
          "minOrder": "100 千克"
        }
      },
      "sd-sesame": {
        "name": "特选高含油量芝麻籽",
        "desc": "精选高含油量优质芝麻籽，天然富含钙质、铁质与抗氧化芝麻酚。广泛用于中东芝麻酱（Tahini）、烘焙点心、哈尔瓦甜点（Halva）及香浓食用麻油压榨。",
        "details": {
          "applications": "• 烘焙糕点与糖果工业\n• 中东芝麻酱（Tahini）与纯芝麻糊\n• 纯正食用香油与麻油压榨\n• 咸味休闲食品与能量谷物棒\n• 早餐麦片与格兰诺拉配料\n• 烹饪撒料与烘焙表面装饰\n• 保健食品与营养制剂"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["原色天然白芝麻", "机械脱皮白芝麻", "天然特级黑芝麻", "棕色芝麻", "熟化烘焙芝麻", "冷榨芝麻油"],
          "packaging": "10kg 编织袋 • 25kg PP 编织袋 • 50kg PP 编织袋 • 多层牛皮纸复合袋 • 吨袋（500–1000kg）",
          "purity": "• 99% – 99.99% 超高纯度 • 水分：最高 8% • 杂质：最高 1%",
          "grade": "机械精选 • 色选机（Sortex）分级 • 国际出口品质",
          "minOrder": "500 千克"
        }
      },
      "sd-sunflower": {
        "name": "精选食用葵花籽仁",
        "desc": "颗粒饱满均匀、带有天然温润坚果芳香的优质食用葵花籽仁，富含天然维生素 E、植物多不饱和脂肪酸与优质植物蛋白，是烘焙与零食坚果的经典原料。",
        "details": {
          "applications": "• 健康坚果即食零食\n• 面包烘焙与西式西点\n• 早餐燕麦麦片与杂粮粥\n• 坚果能量棒与综合干果\n• 沙拉撒料与西餐点缀\n• 优质冷榨食用葵花籽油\n• 鸟类与高档宠物饲料",
          "keyFeatures": "• 富含天然维生素 E 与优质不饱和脂肪酸\n• 高蛋白质与天然膳食纤维含量\n• 颗粒均一饱满，品质高度稳定一致\n• 食品级安全卫生加工规范\n• 达到全球各大港口清关出口等级\n• 大宗货源充裕，满足规模化工业采购"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["带壳整粒葵花籽", "脱壳生葵花籽仁", "原味生粒", "熟烤烘焙粒", "咸香风味粒", "食用葵花籽油"],
          "packaging": "10kg 编织袋 • 25kg PP 编织袋 • 50kg 编织袋 • 牛皮纸复合袋 • 大宗吨袋",
          "purity": "• 99% – 99.99% 超高纯度 • 水分：最高 8% • 杂质：最高 1%",
          "grade": "机械精细分级 • 色选机（Sortex）分拣 • 国际出口品质",
          "minOrder": "500 千克"
        }
      },
      "sd-chia": {
        "name": "特级黑白奇亚籽（Chia Seeds）",
        "desc": "奇亚籽（Salvia hispanica）是公认的高营养密度超级食品，富含植物源 Omega-3 脂肪酸、可溶性膨胀膳食纤维与优质蛋白质，广泛用于奇亚籽布丁、健康果饮与代餐能量棒。",
        "details": {
          "applications": "• 健康功能食品与超级食品配方\n• 能量果昔与活力冲饮\n• 面包烘焙与西点点缀\n• 早餐燕麦脆与格兰诺拉\n• 能量棒与运动零食\n• 奇亚籽布丁与甜品\n• 膳食营养补充剂",
          "keyFeatures": "• 极富植物源 Omega-3（ALA）脂肪酸\n• 卓越的可溶性膳食纤维与完全植物蛋白质来源\n• 高钙、高镁、高铁等矿物质天然库\n• 天然无麸质（Gluten-Free）食材\n• 食品级严密洁净杀菌加工\n• 完全符合国际严格出口检疫标准"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["纯黑奇亚籽", "纯白奇亚籽", "有机认证奇亚籽", "脱脂奇亚籽粉", "冷榨奇亚籽油"],
          "packaging": "10kg 袋装 • 25kg PP 编织袋 • HDPE 复合袋 • 牛皮纸袋 • 工业吨袋",
          "purity": "• 99% – 99.99% 超高纯度 • 水分：最高 8% • 杂质：最高 1%",
          "grade": "机械精细除杂 • 色选机（Sortex）分级 • 国际出口品质",
          "minOrder": "100 千克"
        }
      },
      "sd-watermelon": {
        "name": "传统西瓜子仁（Magaz 瓜子仁）",
        "desc": "传统去壳食用西瓜子仁（Magaz），颗粒洁白饱满，富含镁元素与优质蛋白质，是印度传统糕点、中东甜品及咸味风味小吃的经典灵魂配料。",
        "details": {
          "applications": "• 健康即食风味零食\n• 面包烘焙与风味西点\n• 坚果能量棒与综合干果配方\n• 营养早餐燕麦粥\n• 西餐冷盘与沙拉点缀\n• 传统东方糕点与糖果工业\n• 营养保健强化食品"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["带壳整粒西瓜子", "脱壳洁白西瓜子仁（Magaz）", "原味生粒", "熟烤香脆粒", "咸香风味仁", "冷榨西瓜籽油"],
          "packaging": "10kg 编织袋 • 25kg PP 编织袋 • 50kg 编织袋 • 牛皮纸复合袋 • 大宗吨袋",
          "purity": "• 99% – 99.99% 超高纯度 • 水分：最高 8% • 杂质：最高 1%",
          "grade": "机械精细色选 • 色选机（Sortex）分拣 • 国际出口品质",
          "minOrder": "100 千克"
        }
      },
      "sd-basil": {
        "name": "天然甜罗勒籽（兰香子 Sabja Seeds）",
        "desc": "天然纯正甜罗勒籽（Sabja），遇水快速形成丰满透明的胶质膨胀层，具有极佳的天然生津解暑功效，富含水溶性纤维素与铁质，是印式法鲁达（Falooda）、气泡果饮与代餐布丁的必备原料。",
        "details": {
          "applications": "• 清凉消暑饮品与功能冲调\n• 传统印式法鲁达（Falooda）与特色甜品\n• 纯果昔与排毒养生果汁\n• 冰淇淋顶料与酸奶装饰\n• 烘焙糕点与果味布丁\n• 膳食营养补充剂\n• 体重管理与代餐膨胀配方"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["整粒原罗勒籽（Sabja）", "黑润甜罗勒籽", "机械精洗除杂籽", "色选机（Sortex）分拣级", "有机品质罗勒籽", "罗勒籽超细研磨粉"],
          "packaging": "10kg 编织袋 • 25kg PP 编织袋 • 50kg 编织袋 • 多层牛皮纸袋 • 工业吨袋",
          "purity": "• 99% – 99.99% 超高纯度 • 水分：最高 8% • 杂质：最高 1%",
          "grade": "机械精细除杂 • 色选机（Sortex）分级 • 国际出口品质",
          "minOrder": "100 千克"
        }
      },
      /* ==================== 6. 工业级脱水蔬菜 ==================== */
      "dv-onion": {
        "name": "纯脱水洋葱系列",
        "desc": "精选新鲜印度白洋葱与黄洋葱脱水制成。先进热风脱水技术完整保留了洋葱天然辛辣浓郁风味，常温干燥环境下保质期长，无需冷链保鲜。",
        "details": {
          "applications": "• 广泛应用于方便即食菜肴、冻干速食汤包、调味酱料、复合香辛调料、膨化小吃、团餐快餐供应链及工业食品制造。"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 – 核心洋葱优势种植主产区",
          "availableForms": ["脱水洋葱薄片", "洋葱粗碎粒", "精细洋葱末（Minced）", "洋葱颗粒", "超细洋葱粉"],
          "packaging": "5kg、10kg、20kg 及 25kg 食品级纸箱或多层复合纸袋（配防潮隔氧内胆）",
          "purity": "100% 纯正洋葱 • 锁住原生鲜辣风味与香气",
          "grade": "食品级国际出口品质 • 提供定制裁切规格",
          "minOrder": "100 千克"
        }
      },
      "dv-garlic": {
        "name": "脱水大蒜系列",
        "desc": "精选新鲜饱满蒜瓣，经过多道清洗除皮、均匀切片与温和干燥精制而成。辛香大蒜素活性高，风味浓烈纯正，常温货架期稳定优异。",
        "details": {
          "applications": "• 现代食品工业\n• 调味品与复合香辛料配方\n• 方便速食与料理即食包\n• 速食浓汤与西式调味汁\n• 咸味休闲食品与烘焙撒粉\n• 方便面脱水蔬菜包与干拌面料\n• 肉类与禽肉深加工腌料\n• 浸渍腌制与风味罐头\n• 餐饮连锁与中央厨房"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度（古吉拉特邦、中央邦及拉贾斯坦邦）",
          "availableForms": ["大蒜薄片", "大蒜碎粒（Minced）", "大蒜颗粒", "超微大蒜粉", "粗蒜碎（Kibbled）"],
          "packaging": "10kg 食品级聚乙烯袋 • 20kg 加厚瓦楞纸箱 • 25kg HDPE/纸袋配防潮内衬 • 支持贴牌私标",
          "purity": "100% 纯正天然大蒜 • 洁净卫生操作",
          "grade": "出口特级品质 • A 级标准 • 国际规范规格",
          "minOrder": "100 千克"
        }
      },
      "dv-ginger": {
        "name": "脱水生姜（干姜系列）",
        "desc": "新鲜多汁成熟生姜温和脱水精制，具有温润热烈的辛辣风味与浓厚天然姜香，广泛用于复合香料复配、烘焙姜饼、养生茶饮及即食调理包。",
        "details": {
          "applications": "• 复合香料与马萨拉（Masala）复配\n• 姜味茶饮、即冲热饮与草本配方\n• 浓汤、风味调味汁与咖喱料\n• 姜味烘焙糕点与曲奇\n• 方便食品与即冲汤料\n• 咸味零食与风味调味料\n• 草本养生与传统阿育吠陀制剂\n• 工业食品深加工"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 – 甄选优质无硫原料，严格卫生管控",
          "availableForms": ["超细干姜粉", "干姜薄片", "生姜颗粒", "姜肉切片", "精碎姜粒"],
          "packaging": "1kg, 5kg, 10kg, 20kg, 25kg • 支持品牌自有商标（Private Label）定制",
          "purity": "色泽均匀天然 • 辛辣风味醇厚 • 低残留水分指标",
          "grade": "特级出口等级 • 食品级 • 按需提供全套分析报告",
          "minOrder": "100 千克"
        }
      },
      "dv-tomato": {
        "name": "脱水番茄系列",
        "desc": "精选阳光自然成熟红番茄，经专业洗选、切分并温和干燥，锁住鲜红天然色泽、醇厚 Umami 鲜味及丰富番茄红素抗氧化物。",
        "details": {
          "applications": "• 意式浓汤、沙司调味汁、披萨酱配料、意大利面、复合撒粉、即食餐包、膨化小吃及工业食品加工。",
          "shelfLifeStorage": "• 保质期：原厂密封包装并在阴凉干燥避光环境下通常可保存 12–18 个月。\n• 仓储建议：存放于阴凉、干燥、通风库房，避免高温、受潮及日光直射。"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["脱水番茄薄片", "脱水番茄轮片", "番茄颗粒", "超细番茄精粉", "番茄厚块（Chunks）"],
          "packaging": "10kg / 20kg / 25kg 工业防潮内衬外箱或纸袋 • 支持按需包装",
          "purity": "100% 纯正番茄 • 保留天然红色素与浓郁原味",
          "grade": "食品级 / 国际出口等级",
          "minOrder": "100 千克"
        }
      },
      "dv-carrot": {
        "name": "脱水胡萝卜系列",
        "desc": "精细热风脱水红胡萝卜，呈现天然亮丽橘红色，清甜爽口，富含天然 β-胡萝卜素，常备于方便面脱水蔬菜包、速食汤料及婴儿营养米粉。",
        "details": {
          "applications": "• 浓汤、调味酱料与西式炖菜\n• 方便速食料理与即冲汤料\n• 复合调味香辛料与干蔬菜配料包\n• 方便面与快餐通心粉蔬菜包\n• 咸味休闲小吃\n• 营养烘焙面点\n• 婴幼儿辅食与混合果蔬泥\n• 连锁餐饮与大型工业配料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["脱水胡萝卜片", "胡萝卜颗粒", "超细胡萝卜粉", "胡萝卜圆环片", "胡萝卜丁（Dices）"],
          "packaging": "100g 至 25kg 防潮袋 • 支持定制海外出口外箱",
          "purity": "精心温和脱水 • 保留天然色泽与原味甘甜",
          "grade": "特级食品级 • 工业大宗等级",
          "minOrder": "100 千克"
        }
      },
      "dv-beetroot": {
        "name": "脱水红甜菜根系列",
        "desc": "精选新鲜红甜菜根洗净切分后温和脱水精制而成，提供薄片、丁块及颗粒全系列，是高营养天然果蔬配料与天然红紫色洁净标签着色剂的首选。",
        "details": {
          "applications": "• 食品工业与营养调配\n• 浓汤、清汤与西式调味汁\n• 面包烘焙与西点染色\n• 营养果昔与代餐饮料配方\n• 复合香料配方与纯天然着色剂\n• 洁净标签（Clean Label）天然着色\n• 方便即食调理包\n• 休闲零食与功能性食品"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度 – 在受控卫生环境下加工",
          "availableForms": ["脱水甜菜根片", "超微甜菜根粉", "甜菜根颗粒", "原切薄片", "甜菜根丁"],
          "packaging": "100g 至 25kg 规格 • 工业出口包装：食品级 PE 内胆配加厚 PP/HDPE 编织袋或外箱",
          "purity": "受控卫生脱水 • 完整锁住紫红色泽与原味",
          "grade": "食品级 • 出口标准品质 • 可按需定制高等级批次",
          "minOrder": "100 千克"
        }
      },
      "dv-spinach": {
        "name": "脱水菠菜系列",
        "desc": "选用新鲜翠绿菠菜叶充分清洗除杂并温和低温干燥，保留了鲜活深绿叶色、纯正草本清香与丰富植物铁质及矿物质。",
        "details": {
          "applications": "• 菠菜薄片\n• 菠菜颗粒\n• 超细菠菜粉\n• 粗切菠菜碎叶\n• 菠菜粗碎末",
          "storage": "• 请存放于阴凉干燥库房，严格远离湿气与阳光直射。"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["脱水菠菜叶片", "菠菜颗粒", "超微菠菜精粉", "粗切菠菜碎", "菠菜粗碎"],
          "packaging": "100g 至 25kg 规格 • 工业定制出口外箱",
          "purity": "完整保留纯正翠绿特征色泽与天然清香",
          "grade": "食品级 • 出口标准 • 工业级",
          "minOrder": "100 千克"
        }
      },
      "dv-cabbage": {
        "name": "脱水卷心菜系列（甘蓝碎）",
        "desc": "精选新鲜白甘蓝彻底切净后脱水精制，复水还原快，口感爽脆微甜，是速食方便面蔬菜包、复合脱水蔬菜碎及即食浓汤料包的主力配料。",
        "details": {
          "applications": "• 速食浓汤与冻干方便料包\n• 方便面、通心粉与即食料理包\n• 风味酸辣酱（Chutney）与腌菜配料\n• 混合脱水脱水蔬菜碎与调料撒粉\n• 休闲膨化零食风味辅料\n• 咖喱菜肴与复合酱汁\n• 咸味烘焙与馅料配方\n• 团餐餐饮与速食罐头制造"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["脱水甘蓝片", "甘蓝颗粒", "超细卷心菜粉", "细长碎条/切片", "卷心菜丁"],
          "packaging": "5kg, 10kg, 20kg, 25kg, 50kg • 支持定制包装方案",
          "purity": "机械清洗切分、低温干燥 • 保持天然鲜甜甘脆",
          "grade": "食品级 • 国际出口等级 • 大宗批发供应",
          "minOrder": "100 千克"
        }
      },

      /* ==================== 7. 纯天然脱水水果片 ==================== */
      "df-banana": {
        "name": "原切脱水香蕉脆片",
        "desc": "由自然熟成香蕉原切干燥而成，口感柔韧或酥脆可选，果糖天然清甜浓郁，是麦片、坚果棒及健康零食的理想原料。",
        "details": {
          "applications": "• 早餐燕麦片\n• 格兰诺拉麦片与杂粮脆\n• 混合坚果果干包与能量棒\n• 西式糕点烘焙\n• 糖果工业\n• 健康风味零食\n• 冰沙果昔原料\n• 甜点表面装饰\n• 婴幼儿辅食原料\n• 现代食品工业"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["圆形原切片", "香蕉脆片（Chips）", "香蕉小丁", "香蕉碎块", "香蕉薄片", "超微香蕉粉"],
          "packaging": "100g 至 25kg 规格 • 工业大宗定制外箱",
          "purity": "绝无外源添加蔗糖、无二氧化硫熏蒸、无人工合成色素",
          "grade": "食品级 • 出口标准 • 工业加工等级",
          "minOrder": "100 千克"
        }
      },
      "df-mango": {
        "name": "纯天然脱水芒果干条",
        "desc": "选用热带骄阳熟成阿方索与凯萨尔芒果原切长条脱水精制，果肉柔韧厚实，浓郁热带果香扑鼻，咀嚼感极佳。",
        "details": {
          "applications": "• 休闲果脯零食\n• 综合混合果仁包\n• 燕麦早餐谷物片\n• 烘焙面包与果干蛋糕\n• 糖果果干夹心\n• 西式甜点点缀\n• 果昔与冰沙配料\n• 水果配方制备\n• 食品工业生产"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["原味薄片", "切条/长片", "原切果肉块", "脱水细丁", "大块果肉（Chunks）", "超细芒果粉"],
          "packaging": "100g 至 25kg 规格 • 工业大宗散装外箱",
          "purity": "无添加白砂糖、绝无硫化物防腐剂、无任何人工色素",
          "grade": "食品级 • 国际出口品质 • 工业级标准",
          "minOrder": "100 千克"
        }
      },
      "df-pineapple": {
        "name": "热带脱水菠萝片（凤梨干）",
        "desc": "由热带充分成熟菠萝原切干燥制成，酸甜浓郁，带有天然热带风情与浓厚果香，适用于高级烘焙、燕麦配料及高端果脯小食。",
        "details": {
          "applications": "• 西点烘焙与曲奇\n• 糖果工业原料\n• 早餐燕麦片与杂粮粥\n• 格兰诺拉麦片与综合坚果包\n• 甜点点缀与果干休闲零食\n• 水果茶冲饮与复配果茶\n• 风味酸奶果粒添加\n• 食品工业生产"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["菠萝薄片", "凤梨厚块（Chunks）", "原切大圆圈", "菠萝小丁", "菠萝碎块", "菠萝果粉"],
          "packaging": "100g 至 25kg 规格 • 大宗工业包装",
          "purity": "无外源添加糖分、无二氧化硫熏蒸、无合成色素",
          "grade": "食品级 • 出口标准 • 工业制造级",
          "minOrder": "100 千克"
        }
      },
      "df-apple": {
        "name": "原切脱水苹果片（苹果圈）",
        "desc": "精选新鲜清脆苹果原切干燥而成，呈现柔润或香脆质地，散发清爽天然苹果果香，适用于花果茶包拼配、燕麦坚果麦片及健康果干零食。",
        "details": {
          "applications": "• 燕麦片与格兰诺拉配料\n• 西式面包烘焙与派点\n• 糖果原料\n• 混合坚果零食包\n• 花草茶与果茶包拼配\n• 甜点果泥制作\n• 果味调味酱料\n• 现代食品工业"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["苹果薄片", "苹果大块（Chunks）", "原切圆圈片", "苹果丁", "脱水碎块", "苹果精粉"],
          "packaging": "100g 至 25kg 规格 • 大宗工业包装",
          "purity": "无外加糖、无硫化漂白、无人工合成色素",
          "grade": "食品级 • 出口标准 • 工业加工等级",
          "minOrder": "100 千克"
        }
      },
      "df-papaya": {
        "name": "柔润脱水木瓜丁/片",
        "desc": "精选充分熟成木瓜轻柔干燥而成，保留了天然丰富的膳食纤维、木瓜酵素与天然果糖清甜，是能量坚果棒、西点及休闲果干的热门配料。",
        "details": {
          "applications": "• 烘焙糕点与果干面包\n• 糖果工业\n• 综合混合果仁干包\n• 燕麦早餐麦片\n• 能量果干零食\n• 西式甜点果冻\n• 果味饮品与食品深加工"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["木瓜薄片", "木瓜厚块（Chunks）", "长条切片", "木瓜小丁", "碎颗粒", "木瓜果粉"],
          "packaging": "100g 至 25kg 规格 • 工业大包装",
          "purity": "绝无外加糖分、无二氧化硫熏蒸、无合成色素",
          "grade": "食品级 • 出口标准 • 工业加工级",
          "minOrder": "100 千克"
        }
      },
      "df-strawberry": {
        "name": "冻干与风干脱水草莓片",
        "desc": "采用先进干燥工艺精制的脱水草莓片，颜色呈天然娇艳鲜红，酸甜浓郁，广泛用于高端巧克力涂层、高档早餐麦片脆及调味果茶。",
        "details": {
          "applications": "• 早餐燕麦片与格兰诺拉脆\n• 西点烘焙与草莓曲奇\n• 巧克力夹心与糖果原料\n• 甜点装饰与冰淇淋顶料\n• 果味酸奶与健康果昔碗\n• 综合坚果干混合包\n• 果茶饮品与特调鸡尾酒"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["薄片", "对半剖开全粒", "超细草莓粉", "原切大片", "小碎丁", "不规则碎粒"],
          "packaging": "100g 至 25kg 规格 • 工业大包装",
          "purity": "无添加蔗糖、无二氧化硫、无人工色素",
          "grade": "食品级 • 国际出口等级 • 工业加工级",
          "minOrder": "100 千克"
        }
      },
      "df-guava": {
        "name": "热带脱水番石榴干片",
        "desc": "精选热带番石榴原切干燥，带有诱人独特的热带果香，高维 C 与膳食纤维浓缩锁存，适合燕麦谷物、代餐坚果棒及风味果干零食。",
        "details": {
          "applications": "• 休闲果脯零食\n• 综合热带水果干混合包\n• 燕麦早餐麦片配料\n• 烘焙糕点与果干饼干\n• 风味茶饮与热带甜品\n• 冰沙果昔调香\n• 食品工业深加工"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["薄片", "原切厚块（Chunks）", "脱水大片", "果肉丁", "细碎粒", "超细果粉"],
          "packaging": "100g 至 25kg 规格 • 工业大宗散装外箱",
          "purity": "无外加糖、无二氧化硫防腐剂、无任何合成色素",
          "grade": "食品级 • 出口标准 • 工业制造级",
          "minOrder": "100 千克"
        }
      },
      "df-Orange": {
        "name": "原切脱水甜橙片（橙轮果干）",
        "desc": "保留完整圆片形态的原切干燥甜橙轮，散发浓郁优雅天然柑橘芳香，广泛用于热饮冲泡、果茶调饮、热红酒香料包、烘焙装饰及调酒杯口点缀。",
        "details": {
          "applications": "• 水果花草茶配方拼配\n• 风味饮品、气泡水与鸡尾酒调饮\n• 西式糕点与蛋糕表面装饰\n• 高端糖果蜜饯\n• 甜点果泥与早餐谷物配料\n• 混合休闲零食包\n• 菜肴与西餐盘饰\n• 特调酱汁与肉类炖料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["薄片", "完整圆形橙轮（Wheels）", "脱水厚片", "脱水橙皮碎（Zest）", "细颗粒", "超细橙粉"],
          "packaging": "100g 至 25kg 规格 • 工业大宗散装箱",
          "purity": "无额外添加糖分、无二氧化硫漂白、无人工色素",
          "grade": "食品级 • 出口标准 • 工业级",
          "minOrder": "100 千克"
        }
      },
      "df-Lemon": {
        "name": "原切脱水柠檬片（柠檬轮与果皮碎）",
        "desc": "天然纯正脱水柠檬片与柠檬皮碎，酸味纯爽明亮，带有果皮清新精油香气，是花草茶、养生柠檬水、调酒装饰、西点烘焙及肉类腌渍的上佳配料。",
        "details": {
          "applications": "• 花草茶与袋泡果茶拼配\n• 冲饮调配与冷萃柠檬水\n• 烘焙糕点与慕斯甜品\n• 糖果果干配料\n• 调味料与风味沙拉汁\n• 海鲜与肉禽类风味腌料\n• 盘饰、杯口点缀与西餐装饰\n• 现代食品工业生产"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["原切薄片", "圆形完整柠檬轮", "柠檬碎块", "纯柠檬果皮丁", "超细柠檬皮粉", "超微细粉"],
          "packaging": "100g 至 25kg 规格 • 工业大包装",
          "purity": "绝无外源添加糖分、无化学防腐剂、无合成色素",
          "grade": "食品级 • 国际出口品质 • 工业标准",
          "minOrder": "100 千克"
        }
      },
      "df-Watermelon": {
        "name": "脱水鲜甜西瓜片",
        "desc": "精选成熟鲜美西瓜肉温和脱水制成，带有天然甘甜果香与独特柔韧口感，是夏季特色果干零食、杂粮麦片及创意烘焙的新颖配料。",
        "details": {
          "applications": "• 天然果干休闲小吃\n• 混合干果组合包\n• 燕麦早餐麦片与杂粮脆\n• 格兰诺拉麦片配料\n• 烘焙糕点与果味软糖\n• 甜点盘饰点缀\n• 果汁冲饮特调\n• 复合水果代餐混合"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["原切薄片", "西瓜小丁", "不规则碎块", "薄脆片", "西瓜果粉"],
          "packaging": "100g 至 25kg 规格 • 工业大宗散装箱",
          "purity": "无额外添加糖分、无二氧化硫熏蒸、无合成色素",
          "grade": "食品级 • 出口标准 • 工业加工级",
          "minOrder": "100 千克"
        }
      },
      "df-Jackfruit": {
        "name": "热带熟成脱水菠萝蜜干",
        "desc": "精选热带熟成黄金菠萝蜜肉原切脱水而成，风味浓郁独特，富有嚼劲与天然蜜甜，广泛作为纯素天然零食及高档干果组合销售。",
        "details": {
          "applications": "• 休闲坚果果干小食\n• 混合热带干果包\n• 早餐燕麦片与格兰诺拉配料\n• 面包烘焙与西点点缀\n• 甜品原料\n• 水果复配混合物\n• 果味冲饮原料\n• 工业食品深加工"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["原切片", "厚肉块（Chunks）", "脱水大条", "果肉小丁", "果干碎", "超微细粉"],
          "packaging": "100g 至 25kg 规格 • 工业散装大外箱",
          "purity": "无额外添加糖分、无二氧化硫熏蒸、无合成色素",
          "grade": "食品级 • 出口标准 • 工业加工级",
          "minOrder": "100 千克"
        }
      },
      "df-Amla": {
        "name": "天然无硫脱水余甘子块（Amla 印度醋栗干）",
        "desc": "由新鲜有机余甘子果实切块干燥而成，富含高天然活性维生素 C 与药用鞣质多酚，在健康草本养生与传统阿育吠陀食疗中应用广泛。",
        "details": {
          "applications": "• 草本养生产品与药膳\n• 功能性健康食品\n• 养生健康果脯小吃\n• 润喉糖果与含片配方\n• 养生茶饮与袋泡茶原料\n• 膳食营养与抗氧化补充剂\n• 混合果干配方"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["原切薄片", "脱水干果块", "小碎丁", "干果碎片", "粗碎粒", "超微细粉"],
          "packaging": "100g 至 25kg 规格 • 工业大宗散装箱",
          "purity": "无外加糖、无二氧化硫防腐剂、无合成色素",
          "grade": "食品级 • 出口标准 • 工业级",
          "minOrder": "100 千克"
        }
      },
      "df-Coconut": {
        "name": "纯烘焙脱水椰子脆片（椰子角与椰蓉）",
        "desc": "由新鲜饱满白椰肉原切烘焙脱水而成，椰脂坚果奶香浓醇扑鼻，口感香脆，广泛用于高档巧克力、烘焙蛋糕、曲奇饼干、燕麦代餐及咖喱配料。",
        "details": {
          "applications": "• 西点烘焙与曲奇糕点\n• 纯黑巧克力与夹心糖果\n• 早餐燕麦片与坚果麦片脆\n• 冰淇淋顶料与甜点装饰\n• 东南亚风味咖喱与炖菜佐料\n• 休闲即食椰子脆片零食\n• 现代食品工业原料"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["精制椰蓉（Desiccated）", "烘焙椰子脆片（Flakes）", "椰子薄片（Chips）", "原切椰丝", "椰肉角", "超细椰子粉"],
          "packaging": "100g 至 25kg 规格 • 工业大包装",
          "purity": "无添加白糖、无硫化漂白、无人工合成色素",
          "grade": "食品级 • 出口标准 • 工业制造级",
          "minOrder": "100 千克"
        }
      },
      "df-Kiwi": {
        "name": "纯脱水猕猴桃片（奇异果干片）",
        "desc": "精选新鲜绿心猕猴桃原切脱水而成，带有清新酸甜口感与鲜明翠绿籽粒特征，为麦片、西点烘焙、巧克力及综合坚果包增添丰富层次。",
        "details": {
          "applications": "• 早餐燕麦麦片与格兰诺拉脆\n• 混合坚果与果脯干零食包\n• 西式烘焙与果干面包\n• 糖果果干与夹心巧克力\n• 冰淇淋顶料与慕斯甜品\n• 果味酸奶与健康果昔碗\n• 休闲零食小吃"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["原切薄片", "脱水奇异果小丁", "果干碎块", "厚切大块（Chunks）", "果干片", "超微细粉"],
          "packaging": "100g 至 25kg 规格 • 工业大宗散装箱",
          "purity": "无额外添加糖分、无二氧化硫熏蒸、无合成色素",
          "grade": "食品级 • 出口标准 • 工业制造级",
          "minOrder": "100 千克"
        }
      },
      "df-Pomegranate": {
        "name": "天然脱水红石榴籽（石榴干粒 Anardana）",
        "desc": "由新鲜红石榴纯果肉籽粒经温和脱水精制而成，色泽深红晶莹，酸甜醇正，是巧克力馅料、沙拉冷盘、复合香辛调料（Anardana）及健康麦片的特色配料。",
        "details": {
          "applications": "• 早餐燕麦片与格兰诺拉麦片\n• 混合干果坚果小吃与能量棒\n• 西式糕点烘焙与特色面包\n• 意式冰淇淋与法式甜点\n• 果茶饮品与草本养生冲剂\n• 即食坚果果干小吃\n• 工业食品加工制造"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["完整脱水泥籽粒（Anardana）", "石榴籽仁", "石榴干碎块", "果干薄片", "粗碎粒", "超细石榴籽粉"],
          "packaging": "100g 至 25kg 规格 • 工业大宗散装外箱",
          "purity": "无额外添加白糖、无硫化熏蒸、无人工色素",
          "grade": "食品级 • 出口标准 • 工业制造级",
          "minOrder": "100 千克"
        }
      },

      /* ==================== 8. 正统 PANCHGAVYA 与生态牛制品 ==================== */
      "pg-ganesh": {
        "name": "纯手工生态牛粪象神神像（Gomay Ganesha Idol）",
        "desc": "遵循古老吠陀圣洁仪轨，选用印度原生瘤牛（Desi Cow）纯净牛粪（Gomay）融合天然植物黏合剂手工揉捏塑形精制而成。100% 纯天然且完全可生物降解，是兼具神圣祝福与生态环保的节庆供奉首选。",
        "details": {
          "applications": "• 象神节（Ganesh Chaturthi）盛大庆典供奉\n• 家庭神龛日常祈福（Puja）与虔诚灵修\n• 家居雅室与企业办公室祥和陈设\n• 传统宗教庆典节庆陈设\n• 传递生态环保理念的尊贵灵性赠礼\n• 践行绿色环保信仰的圣洁仪式",
          "benefits": "• 倡导绿色环保生态节庆，拒绝化学污染\n• 采用 100% 纯天然神圣原料手工精制\n• 传承印度千年传统手工艺精髓\n• 仪式结束后置于水中或泥土中完全降解并化为天然养分滋养大地\n• 替代高污染石膏（POP）神像的完美环保圣物"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["2 英寸高", "3 英寸高", "7 英寸高", "支持按需定制专属尺寸与艺术造型"],
          "packaging": "抗震防摔定制安全包装 • 精美节日礼盒 • 多件套礼装 • 国际出口标准货运外箱",
          "purity": "纯天然 • 生态环保 • 纯手工精工细作",
          "grade": "正统吠陀传统神圣工艺品",
          "minOrder": "100 件"
        }
      },
      "pg-shreeyantra": {
        "name": "吠陀神圣几何牛粪斯里央陀浮雕（Gomay Shree Yantra）",
        "desc": "严格遵循古老吠陀寺院神圣几何度量仪轨，选用神圣牛粪融合珍贵草本纯手工立体雕刻制成，凝聚吉祥丰盛能量，为空间带来和谐与平静。",
        "details": {
          "applications": "• 家庭神堂与祈福冥想圣室（Puja）\n• 提升住宅室内空间正能量能量场陈设\n• 办公室、工作室与商业机构财位陈设\n• 传统印度教寺庙与圣坛供奉\n• 瑜伽研习中心、静心室与冥想空间\n• 传达深厚文化底蕴的尊贵灵性贺礼",
          "benefits": "• 蕴含正统古老吠陀几何能量符号\n• 纯净自然原料，生态降解无污染\n• 辅助深度冥想、凝神静气与专注力培养\n• 高雅脱俗且承载深厚传统文化内涵的吉祥赠礼\n• 践行可持续环保生活方式的典范工艺品"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["标准经典尺寸", "立式壁挂浮雕", "配专属实木底座台面摆件", "支持个性化定制方案"],
          "packaging": "专业防震缓冲包装 • 尊贵礼品盒 • 国际出口安全外箱",
          "purity": "纯天然 • 环保无污染 • 纯手工艺传承",
          "grade": "传统神圣吠陀工艺品",
          "minOrder": "100 件"
        }
      },
      "pg-shubhlabh": {
        "name": "传统吉庆祈福门楣牛粪挂件（Gomay Shubh Labh Set）",
        "desc": "象征吉祥（Shubh）与福泽繁荣（Labh）的印式传统门楣吉庆挂牌组合，纯手工选用圣洁牛粪精工打磨，悬挂于家宅大门或商业场所，祈愿祥瑞入门。",
        "details": {
          "applications": "• 住宅入户大门与玄关门楣祈福装饰\n• 室内神龛与日常礼拜圣角陈设\n• 商业门面、零售精品店与商业办公楼迎宾祈福\n• 企业办公空间与会议厅祥和点缀\n• 排灯节（Diwali）等重大节庆必备祈福饰物\n• 乔迁新居与新店开业吉庆礼品"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["经典 Shubh-Labh 对装套件", "墙面壁挂款", "门框固定安装款", "桌案摆设立式款"],
          "packaging": "独立安全包装 • 精美节庆礼盒 • 工业外贸批发整箱",
          "purity": "纯天然 • 绿色环保 • 传统手工精琢",
          "grade": "传统神圣吉祥工艺品",
          "minOrder": "100 套"
        }
      },
      "pg-mobilestand": {
        "name": "环保纯天然牛粪手机支架（Gomay Mobile Stand）",
        "desc": "采用天然神圣牛粪融合植物凝胶冷压成型的创新办公桌面手机支架，巧妙将数千年传统材料与现代数码生活融为一体，质朴典雅，稳固耐用。",
        "details": {
          "applications": "• 各类智能手机桌面支撑\n• 现代办公室办公桌与居家书房写字台\n• 商业前台与工作台面陈列\n• 卧室床头柜手机安放\n• 践行 ESG 绿色理念的企业定制环保商务赠礼"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["通用标准款", "横屏影音观赏款", "竖屏直播与办公款", "支持刻印企业 Logo 的定制款"],
          "packaging": "防震保护纸盒包装 • 礼品级独立包装 • 外贸大宗批发箱",
          "purity": "纯天然 • 100% 环保无塑 • 匠心手工塑形",
          "grade": "传统工艺创新产品",
          "minOrder": "100 件"
        }
      },
      "pg-antiradiation": {
        "name": "纯天然牛粪电磁波防护贴片（Gomay Anti-Radiation Chip）",
        "desc": "基于古老阿育吠陀生态防辐射古法精制的小巧便携防护贴片，选用纯净化牛粪粉末与草本精华紧实压制，可粘贴于智能手机或数码设备背面，缓解电子辐射干扰。",
        "details": {
          "applications": "• 各类智能手机背面粘贴\n• 便携式笔记本电脑与平板电脑\n• 室内 Wi-Fi 路由器外壳与电脑显示器\n• 密集型电子办公工作站周边\n• 日常身心健康防护辅助贴心饰品"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["经典正圆形贴片", "规整正方形贴片", "吠陀吉祥图腾艺术款", "支持客制化专属图样"],
          "packaging": "独立保护背卡胶袋 • 精装多片礼品盒 • 工业大宗批发箱",
          "purity": "纯天然 • 生态环保 • 纯手工传统工艺",
          "grade": "传统手工艺创新健康品",
          "minOrder": "500 件"
        }
      },
      "pg-dhoop": {
        "name": "五生元素草本熏香香锥与香条（Panchgavya Dhoop Batti & Cones）",
        "desc": "遵循吠陀古法调制的神圣无碳熏香，精选五生元素（Panchgavya）精粹、名贵阿育吠陀草药根茎、天然植物芳香树脂与天然檀木香粉精研而成，点燃时香云缭绕，有效净化空间气场，营造静谧祥和的冥想氛围。",
        "details": {
          "applications": "• 晨昏日常神龛礼拜（Puja）\n• 深度禅修、瑜伽调息与正念冥想\n• 传统寺庙与神圣道场燃香供养\n• 居家与办公空间空气异味净化与能量清障\n• 神圣传统宗教仪轨与灵修活动\n• 祭祀与重大精神庆祝仪式"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["无竹芯天然香条（Dhoop Sticks）", "高塔熏香锥（Dhoop Cones）", "草本香杯（Dhoop Cups）", "熏香方块", "支持按需定制形状"],
          "packaging": "10支装 • 20支装 • 50支装 • 100支装 • 250g • 500g 精装盒 • 国际出口装外箱",
          "purity": "纯天然 • 纯正环保 • 100% 绝对无木炭成分（Charcoal-Free）",
          "grade": "正统神圣仪式祭祀级",
          "minOrder": "200 盒"
        }
      },
      "pg-diya": {
        "name": "纯天然可生物降解牛粪供奉油灯（Panchgavya Gomay Diya）",
        "desc": "纯手工选用圣洁牛粪精粉与天然植物黏合剂手工捏制的传统节日油灯。注入植物油或酥油点燃祈福，燃尽后油灯自体随之缓缓化为纯净天然植物草木灰，可直接作为花卉与土壤的高效天然有机肥料，实现真正的零污染与循环滋养。",
        "details": {
          "applications": "• 排灯节（Diwali）等万家灯火传统节庆盛典\n• 每日神案虔诚点灯供佛与早晚修法\n• 印度教传统宗教与节日庆祝仪式\n• 传统寺庙长明灯台与坛城点缀\n• 营造宁谧神圣祥和氛围的室内采光灯饰\n• 兼具灵性祈福与生态环保意义的传统节庆礼物"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["单只装经典油灯", "精美套组油灯", "雕花艺术彩绘油灯", "节庆尊贵礼盒装"],
          "packaging": "独立安全包装 • 2/4/6/12 只礼装盒 • 节日专属礼品箱 • 出口大宗安全箱",
          "purity": "纯天然 • 100% 绿色生态 • 完全可堆肥生物降解（100% Compostable）",
          "grade": "正统神圣传统手工艺品",
          "minOrder": "500 件"
        }
      },
      "pg-havansamagri": {
        "name": "吠陀正统雅利安火祭供香料（Panchgavya Havan Samagri）",
        "desc": "严格遵循古代《吠陀经》神圣火祭配方，由印度纯种瘤牛（Desi Cow）纯净无水纯酥油（Ghee）、Panchgavya 圣洁元素、数十味珍贵喜马拉雅天然草本、乳香没药树脂及芳香植物根茎精心秘制复配而成，专供神圣霍马（Homa）与火祭（Yagna）仪式奉献燃烧，香云升腾，威德殊胜。",
        "details": {
          "applications": "• 传统吠陀霍马火祭（Havan）\n• 重大亚格尼亚祭典（Yagna）\n• 寺院法会与神案敬奉（Puja）\n• 宗教盛典与开光大典\n• 寺庙高僧主礼仪轨\n• 传统节日与消灾祈福仪式",
          "benefits": "• 正统吠陀古传配方，秘制精研\n• 纯天然手工甄选顶级名贵草本与纯净牛酥油\n• 专为神圣火祭仪式配制，燃烧充分，香气清纯威严"
        },
        "pricing": "联系出口商务代表",
        "spec": {
          "origin": "印度",
          "availableForms": ["精细粉末", "粗颗粒混合料", "纯草本原切混合物", "传统全配方复配料", "按客户需求特别调配"],
          "packaging": "500g • 1kg • 5kg • 25kg 工业密封防潮袋与编织大袋",
          "purity": "纯天然 • 正统神圣火祭专用配方",
          "grade": "神圣宗教仪式级 • 国际出口最高等级",
          "minOrder": "200 千克"
        }
      }
    }
  }
};
