import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// 토픽 번역 사전 (한국어 매핑)
const TOPIC_TRANSLATIONS_KO: Record<string, string> = {
  "All": "전체",
  "Addiction": "중독 및 의존증",
  "ADHD": "ADHD(주의력결핍 과잉행동장애)",
  "Aggression": "공격성 및 분노",
  "Agitation": "초조함 및 불안",
  "Alertness": "각성 및 명료함",
  "Allergies": "알레르기",
  "Anger": "분노 및 화",
  "Ankle Ache": "발목 통증",
  "Anxiety": "불안 및 초조",
  "Anxity": "불안감",
  "Arguing": "말다툼 및 갈등",
  "Attention": "집중력 및 주의력",
  "Autism": "자폐 스펙트럼",
  "Back pain": "허리 및 등 통증",
  "Balance": "균형 및 조화",
  "Behavioral patterns": "행동 패턴 및 습관",
  "Bitterness": "쓰라림 및 원망",
  "Bloating": "복부 팽만감",
  "Blood pressure": "혈압 조절",
  "Blood sugar": "혈당 조절",
  "Body aches": "전신 근육통 및 신체 통증",
  "Body itching": "피부 가려움증",
  "Breathing difficulty": "호흡 곤란 및 답답함",
  "Calm": "평온 및 차분함",
  "Calmness": "마음의 안정과 평화",
  "Cold": "감기 및 오한",
  "Concentration": "집중력",
  "Confidence": "자신감 및 자존감",
  "Confusion": "혼란 및 혼미함",
  "Consultation": "전문 상담 및 코칭",
  "Control": "자제력 및 감정 통제",
  "Course": "테라피 코스 및 경과",
  "Covid": "코로나 후유증",
  "CP": "뇌성마비(CP)",
  "Crying": "눈물 및 정서적 취약함",
  "Dementia": "치매 증상 완화",
  "Depression": "우울감 및 무기력증",
  "Detachment": "집착 내려놓기 및 초연함",
  "Diabetes": "당뇨 관리",
  "Disinterested": "무관심 및 흥미 상실",
  "Disrespect": "반항적 태도 및 불손함",
  "Emergency": "응급 및 레스큐 케어",
  "Emoions": "감정",
  "Emotion": "정서 및 감정",
  "Emotional connection": "정서적 유대감",
  "Emotional Imbalance": "감정의 불균형",
  "Emotions": "마음의 상태 및 감정",
  "Enthusiastic": "열정 및 의욕",
  "Epilepsy": "뇌전증(간질)",
  "Exhaustion": "극심한 피로 및 탈진",
  "Extra marital affair": "부부 갈등 및 관계 위기",
  "Extreme stress": "극심한 스트레스",
  "Facial patches": "얼굴 색소 침착 및 피부 트러블",
  "Fear": "두려움 및 공포",
  "Fears": "공포증 및 불안",
  "Fever": "발열",
  "Food poisoning": "식중독 및 위장 장애",
  "Grateful": "감사하는 마음",
  "Guilt": "죄책감",
  "Hair loss": "탈모",
  "Hairfall": "모발 탈락",
  "Happiness": "행복감 및 기쁨",
  "Headache": "두통 및 편두통",
  "Hyper": "과잉 행동 및 흥분",
  "Illusion": "환상 및 착각",
  "Impatient": "조급함 및 참을성 부족",
  "Improve cource": "호전 과정 및 변화",
  "Insomnia": "불면증 및 수면 장애",
  "Interactive": "상호작용 및 소통",
  "Kidney stone": "신장 결석",
  "Knee arthritis": "퇴행성 무릎 관절염",
  "Knee operation": "무릎 수술 후 회복",
  "Lack of motivation": "동기 부족 및 의욕 상실",
  "Loss of cartilage": "연골 손상",
  "Low BP": "저혈압",
  "Low confidence": "자신감 저하",
  "Maigrain": "편두통",
  "Medicine": "자연 치유 레메디",
  "Menopause": "갱년기 증후군",
  "Mental issues": "정신적 고통 및 심리적 어려움",
  "Migraine": "편두통",
  "Mouth burning sensation": "구강 작열감",
  "Mouth swollen": "입안 부종",
  "Negativity": "부정적 사고",
  "Not Stepping": "정체 상태 및 실행 불가",
  "OCD": "강박장애(OCD)",
  "Overtired": "과로 및 누적 피로",
  "Pain": "통증 완화",
  "Panic attacks": "공황 발작",
  "Past trauma": "과거의 트라우마",
  "Patience": "인내심",
  "Physical issues": "신체적 불편 및 증상",
  "Positive": "긍정적 에너지",
  "Quick response": "빠른 호전 및 반응",
  "Regret": "후회 및 미련",
  "Relationship issues": "대인관계 갈등",
  "Relationship probelms": "관계 문제",
  "Remedies": "자연 치유 레메디",
  "Remedy": "레메디",
  "Remedy result": "레메디 효과 및 결과",
  "Rescue": "긴급 안정 및 레스큐",
  "Rescue remedy": "레스큐 레메디",
  "Rude": "날카로운 태도 및 짜증",
  "Running nose": "콧물",
  "Sadness": "깊은 슬픔",
  "Screen addiction": "스마트폰 및 화면 중독",
  "Self doubt": "자기 불신",
  "Severe grief": "깊은 비탄 및 상실감",
  "Shame": "수치심",
  "Shock": "정신적 충격",
  "Shouting": "소리 지르기 및 감정 폭발",
  "Sleep": "수면의 질",
  "Sleep disorder": "수면 장애",
  "Sleep issue": "수면 곤란",
  "Sleep issues": "수면 문제 및 불면",
  "Sneezing": "재채기",
  "Stomach pain": "위통 및 복통",
  "Stress": "스트레스 완화",
  "Studies": "학업 및 시험 스트레스",
  "Stuttering": "말더듬",
  "Sulking": "토라짐 및 뾰루퉁함",
  "Surgery": "수술 전후 심신 케어",
  "Swelling, tiredness": "부종 및 피로감",
  "Teeth removal": "발치 불안 및 케어",
  "Throat congestion": "목 이물감 및 답답함",
  "Throat pain": "목 통증(인후통)",
  "Thyroid": "갑상선 및 호르몬 균형",
  "Trauma": "트라우마 극복",
  "Travel anxiety": "여행 및 이동 불안",
  "Trembling": "떨림 및 불안정",
  "Urinary incontinence": "요실금 및 배뇨 장애",
  "Vomiting": "메스꺼움 및 구토",
  "Weakness": "무력감 및 쇠약",
  "Weight loss": "체중 관리",
  "Worry": "만성적 걱정 및 불안"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "홈",
    "export": "수출사업",
    "therapy": "테라피",
    "contact": "문의하기",
    "myBookings": "예약 관리",
    "admin": "관리자",
    "console": "콘솔",
    "language": "언어",
    "selectLanguage": "성스러운 언어 선택",
    "subTitle": "농업 및 오라 클리닉",
    "searchPlaceholder": "언어 검색...",
    "toggleMenu": "메뉴 전환",
    "adminTitle": "관리자 제어 패널"
  },
  "footer": {
    "desc": "기업형 농산물 공급망 및 글로벌 향신료 유통망과 최고급 양자 음향 및 식물 생체 주파수 웰니스 클리닉을 융합한 고진동 프리미엄 생태계.",
    "agriTitle": "농업 사업부",
    "wellnessTitle": "웰니스 사업부",
    "corpTitle": "기업 데스크",
    "agriLink1": "최고급 향신료 및 요리 명품",
    "agriLink2": "정제된 히말라야 실라짓 레진",
    "agriLink3": "순수 유기농 아로마테라피 추출물",
    "agriLink4": "맞춤형 식물위생 인증",
    "agriStatus": "● 100% 이력 추적 감사 완료",
    "wellnessLink1": "바크 플라워 테라피",
    "wellnessLink2": "레카노호 테라피",
    "wellnessLink3": "432Hz 쿼츠 폴리포닉 튜닝",
    "wellnessLink4": "프라이빗 레지던시 세션 예약",
    "corpOffice": "글로벌 무역 사무소:",
    "corpSanctuary": "웰니스 생츄어리:",
    "rights": "All rights reserved. 등록 상업 법인.",
    "myBookings": "예약 관리",
    "badgeApeda": "APEDA 인증",
    "badgeFssai": "FSSAI 수출 표준 규격",
    "badgeUsda": "USDA 유기농 인증 준수"
  },
  "home": {
    "heroTitle": "글로벌 무역과 홀리스틱 치유의 조화로운 융합",
    "heroSubtitle": "Dharaaveda는 프리미엄 농산물 공급망과 심신을 회복시키는 에너지 테라피를 완벽하게 조화시킵니다.",
    "ctaExports": "수출 서비스 보기",
    "ctaTherapies": "테라피 프로그램 보기",
    "aboutTitle": "대지의 풍요와 개인의 온전한 회복을 잇다",
    "aboutSubtitle": "당사의 듀얼 사업부 철학",
    "aboutDesc1": "Dharaaveda Global Exim은 인도 프리미엄 농산물을 세계 시장에 공급하는 동시에 자연에 뿌리를 둔 홀리스틱 웰니스를 널리 전파합니다. 윤리적으로 수확된 향신료, 건조 채소, 과일 및 채소 분말, 허브, 잡곡, 쌀, 식품 원료, 그리고 국제 품질 기준을 충족하는 고부가가치 제품 공급을 전문으로 합니다.",
    "aboutDesc2": "글로벌 수출 사업과 더불어, 홀리스틱 웰니스 사업부에서는 신체적·정서적·정신적 웰빙을 증진하는 자연 치유 테라피를 제공합니다. 바크 플라워 테라피, 사운드 힐링, 명상, 에너지 힐링, 마인드풀니스 등의 치유 프로그램을 통해 고객이 균형을 되찾고 건강한 삶을 누릴 수 있도록 돕습니다. 품질, 지속 가능성, 웰빙을 향한 진정성 있는 헌신으로 전 세계 공동체에 참된 가치를 전합니다.",
    "showcaseTitle": "사업 부문 안내",
    "showcaseSubtitle": "전용 공간을 방문하시려면 사업 부문을 선택해 주세요",

    "exportCardTitle": "수출 사업부",
    "exportCardSubtitle": "글로벌 기업 무역",
    "exportCardBadge": "글로벌 공급망",
    "exportCardDesc": "Dharaaveda Global Exim은 인도의 우수한 농산물, 식품 원료, 웰니스 및 판차가비아 제품을 전 세계에 공급하는 신뢰할 수 있는 소싱 파트너입니다. 인증된 농가, 제조업체, 생산자 단체와 협력하여 통향신료, 혼합 향신료, 건조 채소, 신선 이색 채소, 허브, 과채 분말, 잡곡, 쌀, 식품 원료, 스낵, 부가가치 가공식품, 정통 판차가비아 제품을 해외 시장에 공급합니다. 모든 선적 건은 책임감 있게 수확되며 NABL 공인 시험기관 분석을 거쳐 국제 식품 안전 및 수출 규정을 완벽하게 준수하여 글로벌 공급망 전반에 걸쳐 신뢰성과 우수성을 보장합니다.",

    "exportCardHighlight1": "APEDA 등록 수출업체",
    "exportCardHighlight2": "FSSAI 라이선스 수출업체",
    "exportCardHighlight3": "IEC 및 GST 완벽 준수",
    "exportCardHighlight4": "NABL 공인 시험소 성적서 보유 제품",
    "exportCardHighlight5": "수출 통관 및 서류 발급 지원",
    "exportCardHighlight6": "맞춤형 자체 브랜드(PB/OEM) 포장 지원",
    "exportCardHighlight7": "해상·항공·복합 복합물류 운송",
    "exportCardHighlight8": "글로벌 엄격 품질 보증",
    "exportCardHighlight9": "지속 가능하고 윤리적인 조달",
    "exportCardHighlight10": "대량 벌크 및 소매용 맞춤 포장 솔루션",

    "exportHighlight1": "APEDA 및 SGS 인증",
    "exportHighlight2": "농가 직거래 소싱",
    "exportHighlight3": "전 세계 해상 및 항공 운송망",
    "exportHighlight4": "맞춤형 대량 벌크 포장",

    "exportCardBtn": "수출 서비스 보기",
    "therapyCardTitle": "테라피 사업부",

    "therapyCardSubtitle": "회복과 치유를 위한 홀리스틱 웰니스",

    "therapyCardBadge": "생체 에너지장 조율",

    "therapyCardDesc":
      "세련되고 맞춤화된 홀리스틱 웰니스 접근법을 통해 내면의 평온과 감정의 조화, 그리고 깊은 웰빙을 다시 회복해 보세요.",

    "therapyCardDesc2":
      "전통의 지혜와 현대 웰니스 기법을 조화롭게 융합하여 깊은 이완, 자기 성찰, 감정적 명료함, 그리고 심신의 재충전을 위한 고요하고 프라이빗한 공간을 선사합니다.",

    "therapySectionTitle": "제공 테라피",

    "therapyHighlight1": "바크 플라워 테라피",

    "therapyHighlight1Desc":
      "개인 맞춤형 꽃 에센스 상담을 통해 개별 감정의 균형과 자기 자각, 내면의 깊은 조화를 회복하도록 돕습니다.",

    "therapyHighlight2": "정서 웰니스 세션",

    "therapyHighlight2Desc":
      "자신의 감정을 차분히 돌아보고 자아 성찰, 이완, 내적 조화를 키워나갈 수 있는 지지 세션입니다.",

    "therapyHighlight3": "레카노호 웰니스 테라피",

    "therapyHighlight3Desc":
      "깊은 이완과 몸의 자각, 균형감과 전인적 웰빙 증진에 중점을 둔 전통 치유 기법입니다.",

    "therapyCardBtn": "웰니스 서비스 보기",
    "whyTitle": "Dharaaveda를 선택해야 하는 이유",
    "whySubtitle": "물류와 웰니스 전반에 걸친 타협 없는 품질 기준",
    "whyTrustTitle": "절대적인 신뢰",
    "whyTrustDesc": "완벽한 투명성, 철저한 식물위생 검역 준수, 공인된 비밀 유지 프로토콜.",
    "whyQualityTitle": "베다의 순수 품질",
    "whyQualityDesc": "농장에서 항구까지의 완벽한 이력 추적과 고유 생체 주파수를 고려한 포뮬러.",
    "whyExpertiseTitle": "입증된 전문성",
    "whyExpertiseDesc": "대대로 이어온 농업 유산과 공인된 에너지 치유 전문가의 깊은 통찰.",
    "whyReachTitle": "글로벌 유통망",
    "whyReachDesc": "전 세계 34개국 이상의 주요 수입업체로 정시 배송되는 안정적인 화물 노선.",
    "whyHolisticTitle": "홀리스틱 웰니스",
    "whyHolisticDesc": "천연 산악 휴양 생츄어리에서 경험하는 세포 깊숙한 심신 치유.",
    "highlightsTitle": "주요 운영 특징",
    "highlightsSubtitle": "당사 사업의 핵심 포커스 영역",
    "exportHighlightTitle": "수출 부문 포커스",
    "therapyHighlightTitle": "테라피 부문 포커스",
    "highlightsExport1": "농산물 원료",
    "highlightsExport1Desc": "수작업 수확된 캐번디시 바나나, 알폰소 망고, 유기농 사탕수수 추출물.",
    "highlightsExport2": "최고급 향신료",
    "highlightsExport2Desc": "살렘 심황, 특호 카다멈, 군투르 칠리, 말라바르 흑후추.",
    "highlightsExport3": "건조 채소 및 분말",
    "highlightsExport3Desc": "저온 건조 양파 플레이크, 분무 건조 토마토 분말, 비트 분말.",
    "highlightsExport4": "글로벌 물류 체계",
    "highlightsExport4Desc": "진공 방습 배리어 포장, SGS 인증 검사, 각국 항만 원활 통관 지원.",
    "highlightsTherapy1": "바크 플라워 테라피",
    "highlightsTherapy1Desc": "인지적 스트레스 해소와 신경계 이완을 위해 맞춤 조제된 천연 액상 레메디.",
    "highlightsTherapy2": "레카노호",
    "highlightsTherapy2Desc": "차크라 균형 회복과 생체 에너지장 복원을 돕는 비침습 치유 테라피.",
    "highlightsTherapy3": "정서 웰니스",
    "highlightsTherapy3Desc": "현대인의 만성 피로와 번아웃을 해소하는 신경계 회복 프로토콜.",
    "highlightsTherapy4": "에너지 힐링",
    "highlightsTherapy4Desc": "전자기파가 차단된 고요한 챔버에서 진행되는 432Hz 쿼츠 싱잉볼 사운드 튜닝.",
    "statsTitle": "사업 성과 및 글로벌 발자취",
    "statsSubtitle": "전 세계적 영향력과 임상적 성과의 측정",
    "statCountries": "서비스 제공 국가",
    "statProducts": "공급 제품 카테고리",
    "statSessions": "진행된 테라피 세션",
    "statSatisfaction": "고객 만족도",
    "testimonialsTitle": "공명과 회복의 목소리",
    "testimonialsSubtitle": "무역 파트너와 생츄어리 방문객들이 전하는 생생한 후기",
    "ctaTitle": "당신의 여정을 시작하세요",
    "ctaSubtitle": "각 부문별 전담 데스크에 문의하세요",
    "ctaExportBoxTitle": "농산물 수출 솔루션이 필요하신가요?",
    "ctaExportBoxDesc": "대량 컨테이너 계약, 맞춤 포장, 수출 통관 등 무역 데스크에서 신속히 안내해 드립니다.",
    "ctaExportBoxBtn": "수출 데스크 문의하기",
    "ctaTherapyBoxTitle": "홀리스틱 치유를 찾고 계신가요?",
    "ctaTherapyBoxDesc": "개인 상담을 예약하시거나 와야나드 산악 생츄어리 빌라 스테이를 예약하여 생체 에너지장을 조율해 보세요.",
    "ctaTherapyBoxBtn": "생츄어리 세션 예약하기"
  },
  "export": {
    "division": "국제 무역 사업부",
    "heroTitle": "글로벌 공급망의 탁월성",
    "heroDesc": "Dharaaveda Global Exim은 전 세계 고객에게 프리미엄 농산물, 식품 원료, 천연 웰니스 제품을 수출합니다. 원산지 소싱, 엄격한 품질 보증, 효율적인 물류 네트워크를 결합하여 안정적인 납기, 완전한 이력 추적성, 국제 무역 및 식품 안전 규정 준수를 보장합니다.",
    "apedaAuth": "윤리적 소싱",
    "sgsPurity": "전 세계 물류망",
    "cargoTransit": "글로벌 화물 운송",
    "cargoDesc": "해상 및 항공 화물 최적 운송 라우팅",
    "secure": "안전 보장",
    "catalogue": "인터랙티브 카탈로그",
    "selectGoods": "농산물 카테고리 선택",
    "searchPlaceholder": "카테고리 또는 제품 검색...",
    "noMatch": "검색 조건과 일치하는 카테고리나 제품이 없습니다.",
    "adjustSearch": "검색어를 변경하여 다시 시도해 보세요.",
    "freightNetworks": "글로벌 화물 운송망",
    "operationsTitle": "원칙과 신뢰에 기반한 무역 운영",
    "sgsTitle": "전 로트 SGS 정밀 검증",
    "sgsDesc": "모든 배치마다 기체 크로마토그래피 및 순도 정밀 분석을 실시합니다. 철저한 식물위생 검역 요건을 준수하여 목적지 항만에서의 신속한 통관을 보장합니다.",
    "isoTitle": "ISO 국제 상호인증 표준",
    "isoDesc": "엄격한 국제 위생 가이드라인을 준수합니다. 자외선과 습기를 차단하는 진공 밀봉 포장으로 운송 중에도 산지 본연의 신선함을 완벽하게 유지합니다.",
    "originTitle": "와야나드 직영 농장 원산지",
    "originDesc": "불필요한 중간 유통 단계를 배제하여 인도 현지 소규모 농가에 공정하고 정당한 보상이 직접 전달되도록 지원합니다.",
    "fastTrack": "빠른 견적 요청",
    "speakArbitrage": "원자재 무역 데스크 상담",
    "arbitrageDesc": "특정 수분 함량 요건, 대량 톤수 주문, 정기 해상 컨테이너 계약이 필요하신가요? 우선 무역 상담을 위해 직접 연결해 드립니다.",
    "cargoTimelines": "표준 화물 처리 일정",
    "sgsClearance": "SGS 분석 및 통관 검사:",
    "sgsDays": "영업일 기준 4-5일",
    "packagingPrep": "맞춤 포장 준비 기간:",
    "packagingDays": "영업일 기준 5-7일",
    "portOfLoad": "선적항 (FOB):",
    "portName": "뭄바이 나와셰바(Nhava Sheva) 항",
    "secureTransit": "안전 운송 보장",
    "readyStatus": "100% 준비 완료",
    "qualityHighlights": "수출 품질 핵심 특징",
    "keyBenefits": "주요 이점",
    "shippingPacking": "글로벌 배송 및 포장 사양",
    "packageLabel": "포장 사양:",
    "capabilityLabel": "공급 능력:",
    "showcaseCategories": {
      "spices": {
        "badge": "향신료 및 시즈닝 부문",
        "title": "최고급 향신료 및 정통 시즈닝",
        "description": "베다 등급의 향기로운 아로마, 강렬한 고추, 엄격한 미생물학적 안전 기준을 충족하도록 제분된 분말 향신료. 농가 직거래 소싱을 통해 풍부한 정유 함량과 강렬한 풍미를 보장합니다.",
        "highlights": [
          "커큐민 5% 이상 함유 골든 심황 엄선",
          "피페린 함량 검증 텔리체리 흑후추",
          "수단 색소 불검출 군투르 고추",
          "극저온 위생 동결 제분 가공"
        ],
        "benefits": [
          "휘발성 천연 에센셜 오일의 높은 보존율",
          "탁월한 아로마 및 풍미 안정성",
          "100% 유기농, 첨가물 없는 순수 가공",
          "아플라톡신 안전 국제 기준 완전 준수"
        ],
        "packaging": "폴리 라이너가 내장된 25kg 다층 크라프트 백, 진공 포장 옵션 제공.",
        "capability": "혼적 LCL 컨테이너 선적 또는 FCL당 최대 20미터톤.",
        "shippingInfo": "FOB 뭄바이(나와셰바 항) 또는 문드라 항. 우선 항공 화물 배송 가능.",
        "features": [
          {
            "title": "커큐민 골드",
            "desc": "식품 및 건강기능식품용으로 커큐민 유효 성분이 5%를 초과하는 황금빛 심황 분말."
          },
          {
            "title": "말라바르 후추",
            "desc": "깊은 피페린의 매운맛과 풍부한 숲의 우디 향으로 찬사받는 굵은 알의 프리미엄 흑후추."
          },
          {
            "title": "극저온 제분 고추",
            "desc": "열로 인한 정유 손실을 방지하기 위해 극저온 제어로 곱게 빻은 군투르 산남 고춧가루."
          },
          {
            "title": "시트러스 코리앤더",
            "desc": "따뜻한 시트러스 풍미 성분을 풍부하게 머금은 말와산 프리미엄 고수 씨앗 미세 분말."
          }
        ]
      },
      "veg_powders": {
        "badge": "채소 분말 전문 데스크",
        "title": "순수 건조 채소 분말",
        "description": "자연의 영양을 기술로 온전히 담아내다\n\nDharaaveda Global Exim은 엄선된 신선한 채소를 최신 탈수 기술로 가공한 프리미엄 건조 채소 분말을 공급합니다. 천연의 색상, 향, 맛, 영양가를 그대로 유지하여 광범위한 식품 가공 및 산업용 원료로 이상적입니다.\n\n철저한 위생 관리와 국제 품질 규격에 맞춰 생산되어 전 세계 식품 제조사, 건강보조식품 기업, 조미료 생산업체, 수출상들로부터 두터운 신뢰를 얻고 있습니다. 일관된 품질, 안정적인 공급, 고객 맞춤형 포장으로 글로벌 고객을 만족시킵니다.",
        "highlights": [
          "100% 천연 원료 및 프리미엄 품질",
          "위생적인 제조 공정",
          "인공 색소 및 합성 보존료 무첨가",
          "수출 시장을 위한 균일한 품질 보증",
          "벌크 대용량 및 소매용 포장 옵션",
          "고객사 요청에 따른 맞춤형 규격 생산"
        ],
        "benefits": [
          "물에 즉각 용해 및 재수화되는 탁월한 복원력",
          "원물 채소 본연의 깊고 진한 풍미",
          "천연 비타민과 식이섬유의 영양 보존",
          "선명한 천연 식물성 색소 보존"
        ],
        "packaging": "이중 폴리에틸렌 내포 포장 파이버 드럼 (20kg / 25kg).",
        "capability": "FCL당 12-15미터톤. 맞춤형 향신료/채소 블렌드 배합 지원.",
        "shippingInfo": "온도 조절 냉장 리퍼 컨테이너를 통한 글로벌 항만 해상 운송.",
        "features": [
          {
            "title": "분무 건조 토마토",
            "desc": "라이코펜이 풍부하여 즉각적으로 깊은 감칠맛을 내는 수용성 완숙 토마토 분말."
          },
          {
            "title": "베탈레인 비트",
            "desc": "강렬한 진홍빛 천연 색상과 질산염 영양을 공급하는 미세 제분 비트 분말."
          },
          {
            "title": "엽록소 시금치",
            "desc": "철분과 천연 클로로필을 풍부하게 보존한 밝은 녹색의 수용성 시금치 분말."
          },
          {
            "title": "알리신 마늘",
            "desc": "선별된 마늘쪽으로 분쇄하여 신속한 분산성과 진한 향을 선사하는 마늘 분말."
          }
        ]
      },
      "fruit_powders": {
        "badge": "과일 분말 전문 데스크",
        "title": "오차드 과일 분말 및 가용성 파우더",
        "description": "글로벌 식품 산업을 위한 프리미엄 과일 분말\n\nDharaaveda Global Exim은 최신 탈수 기술을 사용하여 엄선된 최고급 과일로 제조한 프리미엄 건조 과일 분말을 제공합니다. 신선한 과일의 풍미, 향, 색상, 영양을 온전히 보존하여 식품, 음료, 건강기능식품, 제과제빵 등 다양한 분야의 원료로 적합합니다.\n\n엄격한 위생 조건과 국제 품질 기준을 준수하여 제조되며, 전 세계 식품 가공업체와 건강음료 제조사의 신뢰를 받고 있습니다. 신뢰성 있는 원료 공급과 맞춤형 패키징 솔루션을 제공합니다.",
        "highlights": [
          "100% 천연 및 프리미엄 품질",
          "위생적으로 가공된 안전한 원료",
          "인공 색소, 향료, 합성 보존료 무첨가",
          "풍부한 천연 과일 본연의 맛과 향",
          "수출용 최고 등급 품질",
          "대용량 벌크 및 개별 맞춤 포장",
          "바이어 요구 규격에 맞춘 커스텀 가능"
        ],
        "benefits": [
          "순수한 과일 향과 기분 좋은 달콤한 풍미",
          "비타민 C 및 생리활성 성분의 높은 보존율",
          "유제품 및 베이킹 반죽과의 완벽한 배합성",
          "클린 라벨(Clean Label) 기준 충족 원료"
        ],
        "packaging": "골판지 마스터 박스 내 알루미늄 포일 진공 밀봉 파우치.",
        "capability": "FCL당 8-10미터톤. 프라이빗 라벨(PB) 포장 지원.",
        "shippingInfo": "특급 항공 화물 또는 온도 모니터링 해상 컨테이너 운송.",
        "features": [
          {
            "title": "캐번디시 바나나",
            "desc": "저항성 전분이 풍부하여 글루텐 프리 제과 제빵에 이상적인 바나나 분말."
          },
          {
            "title": "케사르 망고",
            "desc": "인도산 완숙 망고의 달콤한 열대 아로마를 온전히 담아낸 황금빛 과육 분말."
          },
          {
            "title": "아스코르브산 암라",
            "desc": "천연 비타민 C가 고농도로 응축되어 있는 유기농 인도 구스베리 분말."
          },
          {
            "title": "항산화 석류",
            "desc": "풍부한 폴리페놀과 매혹적인 핑크빛 색조를 선사하는 분무 건조 석류 과즙 분말."
          }
        ]
      },
      "moringa": {
        "badge": "모링가 슈퍼푸드 전문 데스크",
        "title": "프리미엄 유기농 모링가 제품군",
        "description": "농약을 일절 사용하지 않는 인도의 고수확 직영 농장에서 유기농으로 재배된 모링가(Moringa oleifera) 잎, 분말, 차, 추출물. 필수 아미노산 손실을 방지하기 위해 엄격한 차광 그늘 건조 방식으로 생산됩니다.",
        "highlights": [
          "USDA 및 APEDA 유기농 인증 원료",
          "엄격한 차광 음건 잎 건조 방식 준수",
          "피토케미컬 및 플라보노이드 표준화 규격",
          "줄기와 흙먼지를 완벽 제거한 99.9% 고순도 잎"
        ],
        "benefits": [
          "9가지 필수 아미노산을 모두 함유한 완전 식물성 단백질",
          "철분, 칼슘, 비타민이 극도로 풍부한 슈퍼푸드",
          "진공 밀봉 포장으로 오랜 유통기한 안정성 보장",
          "건강보조식품 및 화장품 원료로 최적"
        ],
        "packaging": "실리카겔이 내장된 진공 배리어 백, 보강 골판지 박스 포장.",
        "capability": "배치당 5-8미터톤. 맞춤 컷팅 크기 및 도매 팩 지원.",
        "shippingInfo": "밀폐형 드라이 컨테이너 및 전 세계 웰니스 유통업체 우선 항공 운송.",
        "features": [
          {
            "title": "유기농 모링가 잎 분말",
            "desc": "짙은 에메랄드 색감과 신선한 풀향을 머금은 초미세 모링가 잎 가루."
          },
          {
            "title": "선별 정제 건조 잎",
            "desc": "줄기와 먼지를 완벽히 기계 선별한 온전한 형태의 그늘 건조 잎."
          },
          {
            "title": "허브 모링가 티",
            "desc": "티백 제조에 최적화된 균일 컷 잎으로 상쾌한 허브 침출차를 선사합니다."
          },
          {
            "title": "표준화 추출물",
            "desc": "임상 및 영양제 제조용으로 총 바이오플라보노이드를 고농도 표준화한 엑기스."
          }
        ]
      },
      "seeds": {
        "badge": "오일 시드 전문 데스크",
        "title": "선별 정제된 식용 및 오일 종자류",
        "description": "Dharaaveda Global Exim은 인도 전역의 신뢰할 수 있는 계약 농장에서 직수확한 프리미엄 수출 품질의 종자류를 제공합니다. 철저한 세척, 광학 선별, 위생 포장을 거쳐 탁월한 순도, 신선함, 그리고 국제 수출 및 APEDA 규격을 엄격히 충족합니다.",
        "highlights": [
          "수출 최고 등급 품질",
          "99.9% 이상의 고순도",
          "위생적인 가공 공정",
          "APEDA 규격 완벽 준수",
          "안정적인 대량 공급 능력"
        ],
        "benefits": [
          "높은 천연 식물성 오일 착유 수율",
          "이물질이나 흙이 없는 극도로 청결한 씨앗",
          "균일한 종자 크기 및 색상 프로파일",
          "대기 습기를 차단하는 방습 밀폐 포장"
        ],
        "packaging": "폴리프로필렌 마대(PP백) 또는 다층 지대(25kg / 50kg).",
        "capability": "컨테이너(FCL)당 18-22미터톤. 수분 규격 맞춤 지정 가능.",
        "shippingInfo": "직항 외항선 및 글로벌 대형 베이커리/유통사 직배송.",
        "features": [
          {
            "title": "아마씨 (플랙시드)",
            "desc": "오메가-3(ALA), 식이섬유, 식물성 단백질, 필수 미네랄이 풍부한 프리미엄 오일 종자."
          },
          {
            "title": "참깨 (세사미 시드)",
            "desc": "풍부한 식물성 기름, 건강한 불포화 지방, 칼슘, 철분이 풍부한 영양 종자."
          },
          {
            "title": "치아씨드",
            "desc": "오메가-3 지방산, 풍부한 식이섬유, 식물성 단백질을 다량 함유한 슈퍼푸드."
          },
          {
            "title": "호박씨 (페피타스)",
            "desc": "단백질, 건강한 지방, 마그네슘, 아연, 철분, 항산화 물질이 가득한 식용 종자."
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "건조 채소 전문 데스크",
        "title": "프리미엄 건조 채소 카탈로그",
        "description": "인도의 검증된 공급원에서 조달한 최고급 건조 채소로, 채소 본연의 풍미, 색상, 아로마를 온전히 보존하도록 섬세하게 가공되었습니다. 식품 제조사, 외식 산업(HoReCa), 도매상 및 글로벌 유통업체에 최적입니다.",
        "highlights": [
          "100% 인도산 프리미엄 채소 원료",
          "채소 고유의 맛, 색상, 풍미 완벽 보존",
          "플레이크, 분말, 과립, 슬라이스, 다이스 등 다양한 형태",
          "바이어 요구 규격에 맞춘 식품 수출 등급"
        ],
        "benefits": [
          "긴 유통기한과 간편하고 경제적인 보관성",
          "식품 가공 산업 및 대량 조리에 이상적",
          "방습 이너 라이너 포장으로 장기 신선도 유지",
          "자체 브랜드(PB) 및 맞춤형 대용량 포장 지원"
        ],
        "packaging": "5kg, 10kg, 20kg, 25kg, 50kg 식품용 폴리/지대, HDPE 및 골판지 박스.",
        "capability": "FCL당 10-12미터톤. 맞춤형 컷팅 형태 및 전용 포장 대응.",
        "shippingInfo": "일반 드라이 컨테이너 또는 시즈닝 공장용 리퍼 컨테이너 운송.",
        "features": [
          {
            "title": "건조 양파 및 마늘",
            "desc": "식품 가공, 수프, 소스 및 시즈닝 블렌드용 플레이크, 다이스, 민스, 과립, 분말 형태 완비."
          },
          {
            "title": "건조 생강 및 토마토",
            "desc": "향신료 믹스, 음료, 카레, 제과 및 즉석 조리 식품용으로 정밀 슬라이스 및 분말 가공."
          },
          {
            "title": "건조 당근 및 비트",
            "desc": "수프, 스무디, 이유식, 천연 색소용으로 색상과 영양이 풍부한 건조 컷 채소."
          },
          {
            "title": "건조 시금치 및 양배추",
            "desc": "라면 건더기, 파스타, 즉석 편의식품을 위한 상온 보관용 건조 녹황색 채소."
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "건조 과일 전문 데스크",
        "title": "천연 건조 프리미엄 과일",
        "description": "손으로 정성스럽게 수확한 유기농 과수원의 과일로 만든 프리미엄 슬라이스 및 롱컷 건조 과일. 화학 보존제 없이 천연 과당, 쫀득한 식감, 필수 비타민을 그대로 간직하고 있습니다.",
        "highlights": [
          "설탕 및 인공 감미료 무첨가",
          "아황산염 및 인공 색소 무첨가",
          "다양한 슬라이스 규격 및 맞춤 수분율 조절",
          "잔류 농약 불검출 인증 과수원 원과 사용"
        ],
        "benefits": [
          "과일 본연의 자연스러운 달콤함과 쫄깃한 식감",
          "건조 상온 보관 시 탁월한 품질 보존성",
          "건강 간식 및 제과 제빵 부재료로 적합",
          "클린 라벨 가공 원칙 준수"
        ],
        "packaging": "탈산소제가 동봉된 BOPP 라미네이트 파우치 및 마스터 카톤 포장.",
        "capability": "FCL당 6-8미터톤. 원하는 크기로 절단 규격 지원.",
        "shippingInfo": "저습 드라이 컨테이너 및 정온 항공 화물 운송.",
        "features": [
          {
            "title": "살구 슬라이스",
            "desc": "농축된 과일 맛과 선명한 색감이 살아있는 부드럽고 달콤한 건살구 슬라이스."
          },
          {
            "title": "무화과 피스",
            "desc": "풍부한 수용성 식이섬유와 캐러멜 같은 깊은 단맛을 지닌 천일 건조 무화과 조각."
          },
          {
            "title": "망고 스트립",
            "desc": "열대 특유의 향긋함과 밝은 황금빛을 유지한 롱컷 건망고 스트립."
          },
          {
            "title": "파파야 칩스",
            "desc": "뛰어난 식감과 미량 영양소가 풍부하게 농축된 건조 파파야 슬라이스."
          }
        ]
      }
    }
  },
  "myBookings": {
    "badge": "성스러운 기록 대장",
    "title": "나의 예약 관리",
    "description": "예약된 고진동 테라피 세션을 확인하고, 프라이빗 레지던시 영수증을 PDF로 다운로드하거나 공유하세요.",
    "paid": "결제 완료",
    "viewSlip": "예약 확인서 보기",
    "noResidencies": "예정된 레지던시 세션이 없습니다",
    "noSessions": "아직 예약된 테라피 세션이 없습니다. 지금 당신의 에너지장을 정렬하고 생체 주파수를 조율해 보세요.",
    "scheduleSession": "세션 예약하기",
    "downloadReceipt": "PDF 영수증 다운로드",
    "shareReceipt": "영수증 공유하기",
    "bookingReference": "예약 참조 확인서",
    "status": "상태: 결제 완료 회원 계정",
    "bookingId": "예약 번호",
    "therapyType": "테라피 종류",
    "date": "일정",
    "arrivalTime": "도착 예정 시간",
    "duration": "소요 시간",
    "customerEmail": "고객 이메일",
    "transactionId": "거래 번호",
    "amountPaid": "결제 금액",
    "generating": "생성 중...",
    "downloadPdf": "영수증 다운로드 (PDF)",
    "close": "닫기",
    "receiptDownloaded": "영수증이 성공적으로 다운로드되었습니다.",
    "receiptDownloadFailed": "PDF 영수증 생성에 실패했습니다.",
    "receiptShared": "영수증이 성공적으로 공유되었습니다.",
    "receiptShareFailed": "영수증 공유에 실패했습니다.",
    "receiptGenerateFailed": "영수증을 생성하지 못했습니다.",
    "receiptShareFailedFallback": "영수증을 공유할 수 없습니다.",
    "bachFlowerTherapy": "바크 플라워 테라피"
  },
  "booking": {
    "clinic": "DHARAAVEDA WELLNESS",
    "sanctuary": "진동 치유 생츄어리",
    "desc": "심신의 이완, 정서적 균형, 전인적 웰빙을 돕도록 정교하게 설계된 맞춤형 웰니스 세션을 만나보세요. 다양한 테라피 프로그램을 살펴보고 예약 신청서를 제출하여 전문 테라피스트와 연결되세요.",

    "confidential": "철저한 프라이버시 보호",
    "confidentialDesc": "고객님의 모든 예약 정보와 상담 내역은 안전하고 비밀스럽게 관리됩니다.",
    "private": "개인 맞춤형 세션",
    "privateDesc": "다양한 웰니스 테라피를 살펴보고 개인의 필요와 선호에 가장 잘 맞는 세션을 선택하세요.",
    "aligning": "로딩 중...",
    "scheduler": "웰니스 세션 예약",
    "title": "테라피 일정 예약",
    "formDesc": "원하시는 테라피, 날짜, 시간을 선택하신 후 연락처 정보를 입력하여 예약을 완료하세요.",
    "successTitle": "예약 신청이 접수되었습니다",
    "successDesc": "{name}님, {service} 예약 요청이 정상적으로 접수되었습니다.",
    "slipTitle": "세션 예약 요약표",
    "date": "세션 일자",
    "hour": "소요 시간",
    "note": "추가 확인이 필요한 경우 당사 팀에서 전화나 이메일로 안내해 드립니다.",
    "anotherBtn": "다른 세션 추가 예약",
    "labelName": "고객 성명 *",
    "labelEmail": "연락처 이메일 주소 *",
    "labelPhone": "연락 가능한 전화번호 *",
    "labelService": "원하시는 치유 테라피 메뉴 *",
    "labelDate": "희망 방문 일자 *",
    "labelTime": "희망 도착 시간 *",
    "labelNotes": "현재 겪고 계신 신체 증상, 스트레스 원인 또는 식단 선호 사항",
    "placeholderName": "성함을 입력하세요",
    "placeholderEmail": "이메일 주소를 입력하세요",
    "placeholderPhone": "전화번호를 입력하세요",
    "placeholderNotes": "관련 증상, 선호 사항 또는 특별 요청 사항을 자유롭게 적어주세요 (선택)",
    "errorFields": "* 표시된 모든 필수 입력 항목을 채워주세요.",
    "submitting": "예약 요청을 전송하고 있습니다...",
    "submit": "예약 진행하기",
    "loadingModalities": "이용 가능한 테라피 목록을 불러오는 중...",
    "pickSlot": "희망 시간대를 선택하세요...",
    "slot1": "오전 08:00 - 아침 세션",
    "slot2": "오전 11:00 - 늦은 오전 세션",
    "slot3": "오후 02:30 - 오후 세션",
    "slot4": "오후 05:30 - 저녁 세션",

    "stepTherapy": "테라피 선택",
    "stepDate": "일자",
    "stepTime": "시간",
    "stepDetails": "상세정보",
    "stepPayment": "결제",

    "selectTherapy": "생츄어리 테라피 선택",
    "emotionalEnergy": "정서 및 에너지 고양",
    "connectTherapist": "현재 진행 중인 프로그램이나 맞춤형 웰니스 세션에 대한 안내는 테라피스트에게 문의하세요.",
    "session": "세션",
    "choose": "선택",

    "selectDate": "세션 일자 선택",
    "back": "이전",
    "selectTimeSlot": "예약 가능한 시간대 선택",
    "selectedDate": "선택된 일자",
    "change": "변경",
    "loadingSlots": "예약 가능 여부를 확인하는 중...",
    "booked": "예약 마감",
    "selected": "선택됨",
    "available": "예약 가능",

    "enterDetails": "상세 정보 입력",
    "fullName": "성함 *",
    "emailAddress": "이메일 주소 *",
    "mobileNumber": "휴대전화 번호 *",
    "namePlaceholder": "예: 홍길동",
    "otpPlaceholder": "6자리 인증번호 입력",
    "sendOtp": "인증번호 전송",
    "sendingOtp": "전송 중...",
    "verifyOtp": "인증 확인",
    "verifyingOtp": "인증 중...",
    "resendOtp": "재전송",
    "emailVerified": "이메일 인증이 완료되었습니다",
    "notesLabel": "증상, 참고 사항 또는 특별 요청 사항 (선택)",
    "notesPlaceholder": "선호하시는 사항이나 특별히 배려가 필요한 점을 적어주세요...",
    "continueSummary": "예약 요약으로 이동",

    "healingSubtitle":
      "자연 요법을 통해 내면으로부터 본연의 조화를 되찾아주는 고요한 치유의 공간.",

    "sunriseDewIntake": "아침 이슬 정화 세션",
    "solarZenithSync": "태양 정점 에너지 조율",
    "afternoonStarlight": "오후의 은은한 별빛 세션",
    "wayanadSunsetCalm": "와야나드 석양의 평온",
    "dateNoLongerAvailable":
      "이 날짜는 더 이상 선택할 수 없습니다. 오늘 또는 향후 날짜를 선택해 주세요."
  },
  "contact": {
    "accessLines": "직통 상담 라인",
    "council": "DharaAveda 카운슬 문의",
    "desc": "대량 향신료 무역 화물선 운송 계약부터 프라이빗 힐링 입소 계획까지, 전담 대표가 품격 있는 맞춤 케어를 제공합니다.",
    "exportDesk": "수출 물류 데스크",
    "cargoAffairs": "원자재 및 해상 화물 업무",
    "sanctuaryAdmissions": "생츄어리 빌라 입소 접수",
    "healingReserves": "홀리스틱 힐링 예약",
    "responseRate": "원자재 계약 브로커의 평균 응답 시간은 영업일 기준 24시간 이내입니다.",
    "transmissionSealed": "메시지 전송 완료",
    "transmissionDesc": "{name}님, 문의가 안전하게 접수되었습니다. 해당 부서의 전담 상담관이 곧 연락드리겠습니다.",
    "sendAnother": "다른 메시지 보내기",
    "labelName": "성함 *",
    "labelEmail": "이메일 주소 *",
    "labelPhone": "연락처 전화번호",
    "labelMessage": "문의 사항 및 요청 내용 *",
    "placeholderName": "예: 홍길동",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+82 10 1234 5678",
    "placeholderMessage": "대량 향신료 화물 요건, 테라피 방문 목적 또는 예약 문의 사항을 자유롭게 적어주세요...",
    "submit": "메시지 전송",
    "transmitting": "메시지 전송 중...",
    "errorFields": "모든 필수 항목을 입력해 주세요.",
    "addressLine1": "B 501 Springwood, HP 주유소 근처, Mharunji, Pune – 411057, Maharashtra, 인도",
    "addressLine2": "B 501 Springwood, HP 주유소 근처, Mharunji, Pune – 411057, Maharashtra, 인도",
    "otpSend": "인증번호 전송",
    "otpSending": "전송 중",
    "otpVerified": "인증 완료",
    "otpHeading": "이메일 주소 확인",
    "otpSentMessage": "6자리 인증 코드가 다음 주소로 전송되었습니다:",
    "otpPlaceholder": "6자리 인증번호 입력",
    "otpVerify": "인증 확인",
    "otpVerifying": "확인 중",
    "otpResend": "인증번호 재전송",
    "otpRequired": "문의를 전송하시기 전에 이메일 OTP 인증을 완료해 주세요.",
    "phonePlaceholder": "전화번호를 입력하세요"
  },
  "testimonialTopics": {
    "backToWellness": "웰니스로 돌아가기",
    "sectionLabel": "방문객 치유 사례",
    "pageTitle": "방문객들의 진솔한 경험 둘러보기",
    "pageDescription":
      "관심 있는 주제를 선택하여 해당 분야에 대한 방문객들의 치유 후기와 생생한 경험을 확인해 보세요.",
    "scrollHint": "← 좌우로 스와이프하거나 스크롤하여 모든 주제를 확인하세요 →",

    "topics": Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_KO[topic] || topic])
    )
  },

  "testimonials": {
    "back": "뒤로 가기",
    "sectionLabel": "체험 후기",
    "pageTitle": "방문객 치유 후기",
    "pageDescription":
      "저희 자연 치유 테라피를 직접 경험하신 분들의 진솔한 이야기를 들어보세요.",
    "storiesLabel": "방문객 스토리",
    "storiesTitle": "실제 방문객 치유 경험담",
    "filterLabel": "주제별 필터",
    "loading": "후기를 불러오는 중...",
    "empty": "등록된 후기가 없습니다.",
    "emptyTopic": "이 주제에 등록된 치유 사례가 없습니다."
  },
  "product": {
    "extendedCatalogue": "종합 카탈로그",
    "premiumItems": "프리미엄 엄선 품목",
    "viewProducts": "제품 목록 보기",
    "titleCatalogue": "제품 카탈로그",
    "modalCloseTitle": "카탈로그 닫기",
    "aboutProduct": "제품 상세 안내",
    "applications": "주요 용도 및 활용",
    "keyFeatures": "핵심 품질 특징",
    "shelfLifeStorage": "유통기한 및 보관 방법",
    "storage": "보관 방법",
    "availableCurcuminGrades": "공급 가능 커큐민 함량 등급",
    "qualityTesting": "품질 관리 및 시험 성적서",
    "benefitsHighCurcumin": "고농도 커큐민 심황의 효능",
    "gradeApplications": "등급별 용도 안내",
    "benefits": "주요 효능 및 장점",
    "metadataOrigin": "원산지",
    "metadataPurity": "순도",
    "metadataGrade": "등급",
    "metadataPackaging": "포장 규격",
    "availableCargo": "출하 가능 재고 로트",
    "minOrder": "최소 주문 수량 (MOQ)",
    "pricingModel": "가격 책정 모델",
    "sendInquiry": "견적 요청 및 문의",
    "close": "닫기",
    "apedaCompliant": "APEDA 규격 준수 수출 화물 표준",
    "inquiryBadge": "국제 무역 문의",
    "inquiryRequestQuote": "공식 견적 요청",
    "inquiryDirectAccess": "농산물 수출 데스크 직통 문의:",
    "inquirySuccessTitle": "견적 요청이 접수되었습니다",
    "inquirySuccessDesc": "무역 상담 티켓이 생성되었습니다. 전담 화물 전문가가 영업일 기준 24시간 이내에 세부 사양을 검토한 후 안내해 드립니다.",
    "inquiryCloseWindow": "창 닫기",
    "inquiryLabelName": "성함 *",
    "inquiryLabelEmail": "기업 이메일 *",
    "inquiryLabelCompany": "회사명 / 조직명",
    "inquiryLabelQuantity": "목표 주문 수량 (예: 톤) *",
    "inquiryPlaceholderName": "예: 김철수",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "예: (주)한국글로벌무역",
    "inquiryPlaceholderQuantity": "예: 5 미터톤",
    "inquiryMessageLabel": "희망 도착 항구 / 맞춤 포장 요구 조건",
    "inquiryPlaceholderMessage": "특별 진공 포장, 희망 도착 항구(부산항, 인천항 등), 식물위생 증명서 발급 요구 조건을 기재해 주세요...",
    "inquiryLoggingSpecs": "화물 사양 기록 중...",
    "inquirySubmit": "문의서 제출",
    "inquiryErrorFields": "모든 필수 입력 항목을 채워주세요.",
    "more": "더 보기",
    "less": "간략히",
    "availableForms": "공급 가능 형태",
    "spicesIntroduction": "Dharaaveda Global Exim은 엄격한 산지 관리와 통제된 공정을 결합하여 모든 선적 건마다 일관된 품질을 보장합니다. 당사의 제품은 철저한 위생 및 품질 관리 프로토콜 하에서 가공되며, 엄격한 식품 안전 및 국제 수출 규정을 충족하는 공인 시험 성적서와 인증 문서를 갖추고 있습니다.\n\n온전한 형태의 통향신료부터 미세하게 제분된 조리용 분말에 이르기까지 가공, 포장, 운송의 전 과정에서 천연의 풍미, 향기, 색상 및 영양소를 보존하는 데 집중합니다.",
    "sendingOtp": "전송 중...",
    "verified": "인증 완료 ✓",
    "sendOtp": "인증번호 전송",
    "orderType": "주문 유형",
    "sampleOrder": "샘플 주문",
    "actualOrder": "정식 주문",
    "targetQuantity": "희망 수량 (KG)",
    "minimumQuantityPlaceholder": "최소 1 kg",
    "phonePlaceholder": "전화번호를 입력하세요",
    "emailVerificationOtp": "이메일 인증 OTP",
    "otpPlaceholder": "6자리 인증번호 입력",
    "verifyingOtp": "인증 확인 중...",
    "verifyOtp": "인증 완료",
    "emailVerified": "이메일 인증이 완료되었습니다"
  },
  "wellness": {
    "floatingCTAText": "세션 예약하기",
    "heroBadge": "",
    "heroTitle": "내면의 균형과 평온을 찾아서",
    "heroSubtitle": "마음과 감정, 몸을 부드럽게 보듬는 홀리스틱 케어",
    "heroDesc": "바크 플라워 레메디와 레카노호 테라피를 통해 정서적 웰빙을 위한 맞춤형 접근법을 경험해 보세요.\n\n바크 플라워 테라피는 스트레스, 걱정, 두려움, 압도감, 자신감 저하와 같은 일상의 감정 패턴을 온화하게 되돌아보는 기회를 제공합니다. 레카노호 테라피는 깊은 이완과 내면의 조화를 이끌어내는 고요하고 평온한 치유 경험을 선사합니다.\n\n잠시 멈추고, 깊게 숨을 들이쉬며, 온전한 당신 자신과 다시 만나보세요.",
    "heroExploreBtn": "테라피 프로그램 보기",

    "modalitiesBadge": "개인 맞춤형 웰니스",
    "modalitiesTitle": "웰니스 서비스 안내",
    "modalitiesDesc": "제공 중인 다양한 웰니스 테라피를 살펴보시고, 전담 팀과 상담하여 본인에게 꼭 맞는 세션을 찾아보세요.",
    "modalityNoServices": "이용 가능한 웰니스 서비스가 곧 등록될 예정입니다.",
    "modalityTimelineTitle": "세션 진행 단계",
    "modalityRequestBtn": "세션 신청하기",
    "modalityResidence": "레지던시 프로그램",
    "bookingConsultation": "상담 예약하기",
    "scheduleHealingSession": "힐링 세션 예약",
    "requestAppointment": "방문 예약 신청",
    "viewAllTestimonials": "모든 치유 후기 보기",
    "customizedSessionNote": "현재 특별 프로그램 및 개인 맞춤형 세션 구성에 대해서는 테라피스트에게 직접 문의해 주세요.",

    "testimonialsBadge": "방문객 체험 후기",
    "testimonialsTitle": "방문객들이 전하는 생생한 치유 이야기",
    "testimonialsNoData": "방문객 후기가 곧 등록될 예정입니다.",
    "ratingTitle": "방문객 만족도 평점",
    "ratingSub": "실제 방문객 {count}명의 후기를 바탕으로 한 평점입니다.",
    "writeReview": "후기 작성하기",

    "reviewsBadge": "고객 리얼 리뷰",
    "reviewsTitle": "소셜 후기 및 피드백",
    "reviewsDesc": "소셜 미디어와 다양한 채널을 통해 방문객들이 공유해 주신 생생한 피드백을 확인하세요.",
    "reviewsEmpty": "아직 업로드된 소셜 캡처 후기가 없습니다.",
    "reviewsExpand": "이미지 확대",
    "badgeWhatsapp": "WhatsApp 후기",
    "badgeInstagram": "Instagram 후기",

    "aboutBadge": "설립자 & 웰니스 테라피스트",
    "aboutPhilosophyTitle": "웰빙을 향한 우리의 접근법",
    "aboutDefaultRole": "설립자 & 웰니스 프랙티셔너",
    "aboutDefaultText": "비크란티(Vikranti)는 전통 웰니스 요법, 레이키, 그리고 바크 플라워 테라피에 대한 깊은 조예를 지닌 자연 치유 전문가입니다.",
    "aboutDefaultPhilosophy": "우리의 접근법은 깊은 이완, 내면의 성찰, 그리고 온전한 개인의 웰빙을 위한 신성한 공간을 창조하는 데 집중합니다.",

    "faqBadge": "자주 묻는 질문",
    "faqTitle": "웰니스 FAQ",
    "faqDesc": "테라피 서비스, 세션 진행 형식, 예약 절차에 관해 자주 묻는 질문에 답변해 드립니다.",
    "faqItems": [
      {
        "question": "레카노호 테라피와 바크 플라워 테라피 중 어떤 것을 선택해야 하나요?",
        "answer": "초기 상담 시 원하시는 개선 목표와 필요한 지원에 대해 말씀해 주시면, 전문가가 각 테라피의 특징을 설명하고 개인의 상태에 가장 적합한 옵션을 추천해 드립니다."
      },
      {
        "question": "세션은 대면 또는 온라인으로 모두 진행 가능한가요?",
        "answer": "테라피 종류에 따라 다릅니다. 희망하시는 세션이 오프라인 방문 대면 세션인지 또는 온라인 비대면 세션으로 진행 가능한지 당사 팀에 문의하여 확인해 주시기 바랍니다."
      },
      {
        "question": "현대 의학적 치료와 병행하여 웰니스 세션을 받을 수 있나요?",
        "answer": "당사의 웰니스 서비스는 개인의 건강한 삶을 돕기 위한 보완 요법이며 전문 의학적 진단이나 치료를 대체하지 않습니다. 특정 질환이나 치료 계획의 변경에 대해서는 항상 담당 전문의와 상의하십시오."
      }
    ],

    "locationBadge": "생츄어리 위치",
    "locationTitle": "웰니스 생츄어리 오시는 길",
    "locationDesc": "당사의 웰니스 생츄어리는 인도 케랄라주 와야나드에 위치하고 있습니다. 상세한 위치, 오시는 길 및 세션 일정은 전담 팀으로 문의해 주시기 바랍니다.",
    "locationBanner": "인도 케랄라주 와야나드",

    "visitorEcho": "방문객 한마디",
    "shareReview": "소중한 경험을 나누어 주세요",
    "feedbackGuideline": "서비스 향상을 위해 소중한 피드백을 공유해 주세요. 등록된 후기는 검토 후 사이트에 게시될 수 있습니다.",
    "labelResonanceRating": "별점 평가 *",
    "labelSilhouette": "프로필 사진 선택 (선택 사항)",
    "placeholderReview": "세션을 경험하신 소감과 변화에 대해 들려주세요...",
    "btnSubmitReview": "후기 등록하기",
    "btnDiscard": "취소",
    "reviewSuccessTitle": "후기가 성공적으로 접수되었습니다",
    "reviewSuccessDesc": "소중한 경험을 공유해 주셔서 감사합니다. 등록해 주신 후기는 관리자 검토 후 웹사이트에 반영됩니다.",
    "btnPerfect": "확인",
    "reviewTransmitting": "제출 중...",
    "reviewNameLabel": "성함 *",
    "reviewCityLabel": "거주 도시 / 국가 (선택)",
    "reviewAvatarLabel": "또는 사진 이미지 URL 입력...",
    "reviewTitleDefault": "생츄어리 방문객",
    "reviewErrorName": "성함을 입력해 주세요",
    "reviewErrorContent": "후기 내용을 작성해 주세요",
    "reviewErrorRating": "1점에서 5점 사이의 별점을 선택해 주세요",
    "serviceBookBtn": "상담 예약하기",
    "serviceScheduleBtn": "힐링 세션 예약",
    "serviceRequestBtn": "방문 예약 신청",

    "closeScheduler": "예약 창 닫기",
    "bookingLoading": "생츄어리 예약 시스템을 불러오는 중...",

    "footerCtaEyebrow": "내면의 조화를 향한 여정의 시작",
    "footerCtaTitle": "본연의 진동 리듬을 되찾을 준비가 되셨나요?",
    "footerCtaDesc": "바크 플라워를 통한 정서적 안정부터 우스이 레이키를 통한 깊은 에너지 정렬까지, 전문 마스터가 온전한 공명으로 안내합니다. 숲속 가든 생츄어리는 예약제로 한정 운영됩니다.",
    "footerCtaButton": "힐링 세션 예약하기",

    "reviewModalEyebrow": "방문객 생츄어리 후기",
    "reviewModalTitle": "생츄어리에서의 치유 경험 나누기",
    "reviewModalDesc": "고객님의 소중한 후기는 공동체의 길잡이가 되며 관리자의 검토를 거쳐 게시됩니다.",

    "reviewCityPlaceholder": "예: 대한민국 서울",
    "reviewMessagePlaceholder": "후기 내용 작성*",
    "reviewPhotoPlaceholder": "또는 사진 이미지 URL 입력...",
    "reviewRatingSuffix": "성",

    "ratingSubtitle": "검증된 영적 공명 후기 {count}건을 바탕으로 한 평점.",

    "aboutFounderName": "닥터 비크란티 (Dr. Vikranti)",
    "aboutFounderRole": "설립자 & 레조넌스 연금술사",
    "aboutFounderDescription": "생체 에너지 치유와 아답토젠 식물학에 깊은 가문적 뿌리를 둔 영적 치유 전문가. 서가츠산맥의 정통 스승들로부터 전수받은 지혜와 우스이 시키 료호 레이키 및 에드워드 바크 정통 플라워 테라피 공인 자격을 바탕으로 DharaAveda의 에너지 회복 프로그램을 총괄합니다.",
    "aboutPhilosophyQuote": "진정한 치유는 행동과 행동 사이의 고요한 침묵 속에 깃들어 있습니다. 우리는 억지로 건강을 주입하지 않습니다. 인지적 소음과 감각의 과부하, 잔여 스트레스를 한 겹씩 걷어내어 본연의 생명력이 막힘없이 흐르도록 안내할 뿐입니다.",

    "scrollLeftLabel": "왼쪽으로 스크롤",
    "scrollRightLabel": "오른쪽으로 스크롤",

    "expandedReviewImageLabel": "확대된 후기 화면",
    "closeImagePreviewLabel": "이미지 미리보기 닫기",
    "reviewMessageLabel": "후기 본문 *"
  },
  "seo": {
    "homeTitle": "인도 향신료, 건조 채소 분말, 판차가비아 제조 수출 | Dharaaveda",
    "homeDesc": "Dharaaveda Global Exim은 UAE, 미국, 영국, 싱가포르, 말레이시아 등 전 세계 B2B 바이어를 대상으로 최고급 인도 향신료, 건조 과일 분말, 모린가 제품, 판차가비아 퇴비, 전통 제례용품을 수출합니다.",
    "exportTitle": "인도 건조 과일 분말 공급 및 수출업체 | 분무 건조 및 동결 건조 | Dharaaveda",
    "exportDesc": "Dharaaveda Global Exim은 전 세계 식품, 음료 및 산업용 B2B 고객을 위해 건조 과일 파우더, 과채 미세 분말, 분무 건조 및 동결 건조 과일 원료, 모린가 잎 분말, 프리미엄 향신료를 공급합니다.",
    "exportKeywords": "인도 건조 과일 분말 공급업체, 과일 분말 수출, 대량 과일 분말, 분무 건조 과일 가루, 동결 건조 과일 분말, 인도 모린가 수출, 판차가비아 제품 수출, 소똥 디야, 인도 하반 사마그리, 향신료 공급업체 인도, 인도 향신료 수출업체, 대량 향신료 공급",
    "wellnessTitle": "심신 회복을 위한 퀀텀 생츄어리 & 테라피 | DharaAveda",
    "wellnessDesc": "인도 케랄라주 와야나드 생츄어리에서 우스이 레이키, 바크 플라워 상담, 432Hz 사운드 힐링 테라피를 직접 경험해 보세요.",
    "bookingTitle": "생체 조율 레지던시 세션 예약 | DharaAveda",
    "bookingDesc": "레이키 에너지 정렬, 바크 플라워 맞춤 상담, 심층 사운드 힐링을 위한 프라이빗 세션을 예약하세요.",
    "contactTitle": "수출 및 무역 데스크 문의 | Dharaaveda Global Exim",
    "contactDesc": "대량 수출 주문, 맞춤형 패키징, 해외 유통 상담을 위해 Dharaaveda Global Exim 무역 데스크로 문의하세요."
  },
  "products": {
    "categories": {
      "spices": {
        "title": "향신료 및 시즈닝",
        "desc": "통향신료 • 향신료 분말 • 플레이크 • 과립 • 마살라 블렌드 • 맞춤 시즈닝 • 대량 및 수출 공급. 미생물학적 안전 기준을 충족하는 베다 등급의 방향족 스파이스와 조리용 분말."
      },
      "veg_powders": {
        "title": "건조 채소 분말",
        "desc": "자연의 영양을 기술로 온전히 담아내다\n\nDharaaveda Global Exim은 엄선된 신선한 채소를 최신 탈수 기술로 가공한 프리미엄 건조 채소 분말을 공급합니다. 천연 색상, 향, 맛, 영양가를 그대로 유지하여 광범위한 식품 가공 및 산업용 원료로 이상적입니다."
      },
      "fruit_powders": {
        "title": "건조 과일 분말",
        "desc": "인도 건조 과일 분말 공급 및 수출업체 | 미세 분말, 분무 건조 및 동결 건조\n\nDharaaveda Global Exim은 전 세계 식품, 음료, 건강기능식품 업계를 위해 프리미엄 건조 과일 분말, 스무디 믹스 원료를 공급합니다."
      },
      "moringa": {
        "title": "모린가 제품군",
        "desc": "인도 모린가 제품 전문 공급 및 수출업체\n\nDharaaveda Global Exim은 식품, 음료, 기능성 식품, 식이보조제, 퍼스널 케어 산업의 글로벌 B2B 바이어를 위해 수출 품질의 모린가 잎 분말, 플레이크, 차, 씨앗, 모린가 오일을 공급합니다."
      },
      "seeds": {
        "title": "종자 및 씨앗류",
        "desc": "Dharaaveda Global Exim은 인도 전역의 신뢰할 수 있는 계약 농장에서 직수확한 프리미엄 수출 품질의 종자류를 제공합니다. 철저한 세척, 광학 선별, 위생 포장을 거쳐 탁월한 순도, 신선함, 그리고 국제 수출 및 APEDA 규격을 엄격히 충족합니다."
      },
      "dehydrated_veg": {
        "title": "건조 채소",
        "desc": "인도의 검증된 공급원에서 조달한 최고급 건조 채소로, 채소 본연의 풍미, 색상, 아로마를 온전히 보존하도록 섬세하게 가공되었습니다. 식품 제조사, 외식 산업(HoReCa), 도매상 및 글로벌 유통업체에 최적입니다."
      },
      "dehydrated_fruits": {
        "title": "건조 과일",
        "desc": "Dharaaveda Global Exim은 과일 본연의 풍미, 향기, 색상, 편의성을 유지하면서도 긴 유통기한을 제공하는 엄선된 건조 과일을 공급합니다."
      },
      "panchgavya": {
        "title": "판차가비아 및 고마이 제품",
        "desc": "인도 정통 판차가비아 & 소똥(고마이) 제품 제조 및 수출 | UAE • 미국 • 영국 • 싱가포르 • 말레이시아\n\nDharaaveda Global Exim은 부숙 소똥 퇴비, 바이오 효소, 유기농 비료, 고마이 신상, 고마이 디야, 제례용 장작, 하반 사마그리, 천연 둡 향 등 전통 소 기반 친환경 제품을 생산 및 수출합니다. 해외 바이어를 위한 맞춤 포장 및 대량 주문을 지원합니다."
      }
    },
    "items": {
      /* ==================== 1. SPICES & SEASONINGS ==================== */
      "s-turmeric": {
        "name": "강황 분말 (심황 파우더)",
        "desc": "엄선된 인도산 원료와 커큐민 함량별 등급을 갖춘 프리미엄 인도 강황 분말. 완전 유기농으로 식품, 기능성 식품, 웰니스 및 식품 원료에 적합합니다.",
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (유명 심황 주산지 직소싱)",
          "availableForms": ["미세 분말", "통 강황 핑거", "연마 강황 핑거", "강황 과립", "맞춤형 메쉬 규격"],
          "packaging": "25kg 및 50kg 식품용 백 • 내부 라이너 장착 PP백 • 크라프트 지대 • PB 및 대량 벌크 선적",
          "purity": "100% 유기농 및 시험성적서(COA) 보유 (커큐민, 농약 잔류물, 중금속, 아플라톡신, 미생물, 수분)",
          "grade": "표준 등급 (커큐민 3.5%+) • 프리미엄 고커큐민 등급 (커큐민 7%+)",
          "minOrder": "100 킬로그램"
        },
        "details": {
          "about": "당사의 강황 분말은 엄선된 고품질 강황 뿌리를 위생적으로 가공하여 천연의 선명한 황금빛 색상, 고유의 향기, 우수한 강황 성분을 그대로 간직하고 있습니다.",
          "availableCurcuminGrades": "• 표준 등급: 커큐민 3.5% 이상\n• 프리미엄 고커큐민 등급: 커큐민 7% 이상\n(정확한 커큐민 수치는 배치별 시험성적서/COA를 통해 보증됩니다)",
          "qualityTesting": "수출 바이어의 요구에 따라 다음 항목에 대한 시험 검사가 가능합니다:\n• 커큐민 함량 정밀 측정\n• 잔류 농약 검사\n• 중금속 검사\n• 아플라톡신 검사\n• 미생물학적 검사\n• 수분율\n• 수입국별 기타 필수 규격 항목\n고객 요구 사양에 맞춰 공인 시험성적서(COA) 및 수출 관련 제반 서류와 함께 납품됩니다.",
          "benefitsHighCurcumin": "강황은 천연 커큐미노이드를 함유하고 있으며, 그중 커큐민이 핵심 유효 성분입니다. 커큐민 함량이 높은 강황은 이러한 유효 성분의 고농축 공급원입니다.",
          "gradeApplications": "• 표준 강황 분말 (커큐민 3.5%+): 일반 식품, 카레, 향신료 배합, 소스류, 스낵 시즈닝\n• 프리미엄 고커큐민 강황 분말 (커큐민 7%+): 기능성 건강식품 및 뉴트라슈티컬 원료"
        }
      },
      "s-redchilli": {
        "name": "레드 칠리 분말 (고춧가루)",
        "desc": "선명하고 깊은 붉은 색상과 전 세계 요리에 맞춤형 매운맛 단계를 제공하는 군투르 산남 레드 칠리 분말.",
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 안드라프라데시주 군투르",
          "availableForms": ["고운 분말", "중간 굵기", "굵은 입자", "맞춤형 메쉬 크기"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "아플라톡신 및 수단 색소 음성(불검출)",
          "grade": "카슈미르 브라이트 레드 선별 등급",
          "minOrder": "500 킬로그램"
        }
      },
      "s-coriander": {
        "name": "고수 분말 (코리앤더 파우더)",
        "desc": "엄선된 프리미엄 고수 씨앗으로 생산되어 깊은 향과 풍미, 균일한 품질을 선사합니다. 식품 가공업체와 향신료 블렌더에 최적입니다.",
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 라자스탄 및 마디아프라데시주",
          "availableForms": ["고운 분말", "굵은 분말", "통 고수 씨앗"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "수출 등급 • 기계 선별 완료",
          "minOrder": "500 킬로그램"
        }
      },
      "s-cumin": {
        "name": "쿠민 분말 (지라 파우더)",
        "desc": "엄선된 프리미엄 쿠민 씨앗을 곱게 갈아 깊은 대지의 향, 따뜻한 풍미, 천연의 신선함을 전합니다. 혼합 향신료와 조미료의 핵심 원료입니다.",
        "details": {
          "applications": "• 식품 가공\n• 복합 향신료 블렌드\n• 조미료 및 시즈닝\n• 즉석 레토르트 식품\n• 각종 소스\n• 스낵류"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 구자라트 및 라자스탄주",
          "availableForms": ["고운 분말", "중간 굵기", "맞춤형 메쉬 크기"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "수출 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "s-blackpepper": {
        "name": "블랙 페퍼 (흑후추)",
        "desc": "진한 아로마, 날카로운 알싸함, 깊은 풍미로 정평이 난 프리미엄 흑후추 열매. 식품 가공, 제약, 고급 요리에 이상적입니다.",
        "details": {
          "applications": "• 식품 가공\n• 향신료 믹스\n• 조미료 및 시즈닝\n• 마리네이드 육류 조미\n• 의약품 원료\n• 건강기능식품"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 케랄라 및 카르나타카주",
          "availableForms": ["통 흑후추", "크랙(굵게 깬 후추)", "분말 흑후추", "굵은 분쇄"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장",
          "purity": "NABL 공인 시험 성적서 구비 • 바이어 지정 수분 규격",
          "grade": "수출 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "s-cardamom": {
        "name": "카다멈 (그린 카다멈)",
        "desc": "인도의 유명 향신료 산지에서 엄선된 프리미엄 그린 카다멈. 기품 있는 향, 독특한 풍미, 싱그러운 천연 초록빛을 자랑합니다.",
        "details": {
          "applications": "• 식품 가공\n• 향신료 블렌드\n• 제과 제빵\n• 디저트 및 과자류\n• 차 및 음료\n• 제약 및 아유르베다"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 케랄라주 이두키",
          "availableForms": ["통 그린 카다멈", "카다멈 씨앗", "카다멈 분말"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "볼드 그린 카다멈 (대립 선별품)",
          "minOrder": "200 킬로그램"
        }
      },
      "s-cloves": {
        "name": "정향 (클로브)",
        "desc": "풍부한 향, 진한 정유 함량, 독특한 풍미를 엄선한 프리미엄 정향. 요리, 제약, 수출 시장에 적합합니다.",
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 케랄라 및 타밀나두주",
          "availableForms": ["정향 분말", "정향 피스(조각)"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "수작업 정선 통 정향",
          "minOrder": "200 킬로그램"
        }
      },
      "s-cinnamon": {
        "name": "시나몬 (계피)",
        "desc": "엄선된 산지에서 채취한 프리미엄 시나몬. 달콤한 향과 온화한 풍미, 뛰어난 품질로 제과제빵과 음료에 널리 사용됩니다.",
        "details": {
          "applications": "• 식품 가공\n• 베이커리\n• 제과\n• 음료\n• 향신료 블렌드\n• 제약 및 아유르베다"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 케랄라 및 타밀나두주",
          "availableForms": ["통 스틱(퀼)", "부서진 퀼", "시나몬 파우더", "시나몬 칩"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "최고급 알바(Alba) 등급 스틱",
          "minOrder": "500 킬로그램"
        }
      },
      "s-nutmeg": {
        "name": "넛맥 (육두구)",
        "desc": "엄선된 산지에서 수확한 고품질 육두구. 깊은 향과 부드럽고 따뜻한 풍미로 고급 디저트와 요리에 사용됩니다.",
        "details": {
          "applications": "• 식품 가공\n• 베이커리\n• 제과\n• 음료\n• 향신료 블렌드\n• 제약 및 아유르베다"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 케랄라주",
          "availableForms": ["통 육두구", "육두구 분말", "크랙 육두구"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "수출 등급 통 육두구",
          "minOrder": "100 킬로그램"
        }
      },
      "s-staranise": {
        "name": "스타 아니스 (팔각)",
        "desc": "독특한 별 모양과 감초 같은 달콤한 향을 지닌 프리미엄 향신료. 요리, 허브티, 주류, 의약품 원료로 최적입니다.",
        "details": {
          "applications": "• 요리 조미\n• 향신료 믹스\n• 허브 제품\n• 음료 및 주류\n• 제약 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 아루나찰프라데시 및 동북부",
          "availableForms": ["통 팔각", "부서진 조각", "분말"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "수출 등급 통 팔각",
          "minOrder": "100 킬로그램"
        }
      },
      "s-fennel": {
        "name": "펜넬 시드 (회향 씨앗)",
        "desc": "인도 최상급 산지에서 채취한 프리미엄 펜넬 씨앗. 은은한 단맛과 청량한 향, 밝은 녹색을 띠며 식후 입가심 및 제과 원료로 쓰입니다.",
        "details": {
          "applications": "• 식품 가공\n• 향신료 믹스\n• 베이커리\n• 제과\n• 음료 및 차\n• 허브 제품\n• 아유르베다"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 라자스탄 및 구자라트주",
          "availableForms": ["통 펜넬 씨앗", "펜넬 분말", "으깬 펜넬"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "수출 등급 그린 펜넬 시드",
          "minOrder": "100 킬로그램"
        }
      },
      "s-mustard": {
        "name": "머스터드 시드 (겨자씨)",
        "desc": "톡 쏘는 풍미와 천연 알싸함을 지닌 고품질 겨자씨. 위생적으로 정선되어 피클, 소스, 착유용으로 우수합니다.",
        "details": {
          "applications": "• 식품 가공\n• 스파이스 블렌드\n• 피클 및 절임류\n• 조미료 및 디종 머스터드\n• 오일 착유용\n• 시즈닝"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 라자스탄 및 우타르프라데시주",
          "availableForms": ["통 겨자씨", "겨자 분말", "으깬 겨자"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "수출 등급 통 겨자씨",
          "minOrder": "100 킬로그램"
        }
      },
      "s-bayleaves": {
        "name": "베이 리프 (인도 월계수잎 / 테지파타)",
        "desc": "깊은 아로마와 은은한 우디 향을 지닌 프리미엄 월계수잎. 수프, 카레, 밥 요리 등에 깊은 풍미를 더해줍니다.",
        "details": {
          "applications": "• 식품 가공\n• 향신료 믹스\n• 수프 및 스튜\n• 카레 요리\n• 필라프 및 쌀 요리\n• 시즈닝\n• 허브 제품"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 우타라칸드 및 히마찰프라데시주",
          "availableForms": ["통 잎", "으깬 잎", "잎 분말"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 벌크 포장",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "수출 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "s-garammasala": {
        "name": "가람 마살라",
        "desc": "엄선된 고급 통향신료들을 황금 비율로 배합 제분하여 풍부한 아로마와 깊은 정통 인도 풍미를 구현한 프리미엄 마살라.",
        "details": {
          "applications": "• 정통 조리\n• 카레 및 스튜\n• 그레이비 소스\n• 육류 마리네이드\n• 스낵\n• 즉석 레토르트 식품\n• 식품 가공 산업"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "굵은 블렌드", "맞춤형 배합"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 스파이스 블렌드",
          "minOrder": "100 킬로그램"
        }
      },
      "s-mixedspice": {
        "name": "혼합 향신료 블렌드 (믹스드 스파이스)",
        "desc": "일관된 향과 본연의 깊은 맛을 내기 위해 전문적으로 조제된 향신료 믹스. 식품 제조사와 외식 프랜차이즈에 적합합니다.",
        "details": {
          "applications": "• 식품 가공\n• 밀키트 및 조리 믹스\n• 시즈닝\n• 마리네이드\n• 스낵류\n• 소스류\n• 레스토랑 및 단체 급식"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "굵은 블렌드", "맞춤형 배합"],
          "packaging": "25kg 다층 크라프트 종이 백 • 대량, 소매, PB 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 스파이스 블렌드",
          "minOrder": "100 킬로그램"
        }
      },
      "s-kalamasala": {
        "name": "칼라 마살라 (정통 블랙 마살라)",
        "desc": "마하라슈트라 전통 기법으로 통향신료를 깊게 로스팅하여 배합한 마살라. 특유의 어두운 빛깔과 그윽한 불향, 깊은 감칠맛을 자랑합니다.",
        "details": {
          "applications": "• 마하라슈트라 전통 카레 및 그레이비\n• 채소 조림 요리\n• 미살, 우살, 준카 등 향토 요리\n• 바다 파브 등 스트리트 푸드\n• 필라프 및 라이스 요리\n• 달(렌틸콩) 요리\n• 호텔 및 전문 레스토랑\n• 레토르트 간편식품 제조"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 마하라슈트라주",
          "availableForms": ["고운 분말", "중간 굵기", "맞춤형 메쉬 규격"],
          "packaging": "소매 및 벌크 규격: 20g • 50g • 100g • 200g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg",
          "purity": "정통 순수 향신료 배합 • 증량제 및 인공 첨가물 무첨가",
          "grade": "프리미엄 식품 등급 • 수출 등급 • 산업용 등급",
          "minOrder": "200 킬로그램"
        }
      },

      /* ==================== 2. DEHYDRATED VEGETABLE POWDERS ==================== */
      "vp-beetroot": {
        "name": "비트 분말 (레드비트 파우더)",
        "desc": "신선한 비트를 엄선하여 만든 고운 분말로, 아름다운 천연 붉은빛과 높은 영양가를 자랑합니다. 스무디, 베이커리, 천연 색소로 널리 쓰입니다.",
        "details": {
          "applications": "• 건강식품\n• 기능성 음료\n• 스무디\n• 베이커리\n• 식품 가공\n• 영양보충제\n• 천연 식용 색소"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤형 메쉬 규격"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-tomatopowder": {
        "name": "토마토 분말",
        "desc": "잘 익은 완숙 토마토를 탈수 건조 후 곱게 제분하여 토마토 고유의 색, 맛, 향, 영양을 온전히 보존한 프리미엄 분말. 식품 제조 및 조미료용으로 우수합니다.",
        "details": {
          "applications": "• 수프류\n• 각종 소스\n• 케첩 원료\n• 시즈닝\n• 스낵류\n• 인스턴트 식품\n• 그레이비 소스\n• 레토르트 간편식\n• 제과제빵\n• 기능성 식품 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤형 메쉬 규격"],
          "packaging": "1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 포장",
          "purity": "100% 순수 토마토 분말 – 인공 색소, 향료, 보존료 무첨가",
          "grade": "식품 등급 / 수출 품질",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-potato": {
        "name": "감자 분말 (포테이토 파우더)",
        "desc": "엄선된 감자로 제조되어 부드러운 질감과 자연스러운 풍미, 뛰어난 물성을 자랑하는 감자 가루. 수프, 소스, 스낵 원료로 이상적입니다.",
        "details": {
          "applications": "• 식품 가공\n• 수프 및 포타주\n• 소스 증점제\n• 스낵류\n• 베이커리\n• 프리믹스\n• 즉석 레토르트"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤형 메쉬 규격"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-garlic": {
        "name": "마늘 분말 (갈릭 파우더)",
        "desc": "알싸하고 깊은 마늘 고유의 향미를 간직한 프리미엄 마늘 분말. 균일한 품질로 시즈닝, 소스, 육가공품에 필수 원료입니다.",
        "details": {
          "applications": "• 식품 가공\n• 시즈닝\n• 스파이스 블렌드\n• 소스류\n• 스낵\n• 간편식품\n• 베이커리"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "굵은 분말", "맞춤형 메쉬 규격"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-ginger": {
        "name": "생강 분말 (진저 파우더)",
        "desc": "선별된 생강 뿌리를 위생적으로 건조 제분하여 진한 생강 향과 알싸한 따뜻함을 지닌 가루. 음료, 제과, 조미료에 널리 활용됩니다.",
        "details": {
          "applications": "• 식품 가공\n• 음료 및 진저에일, 차\n• 베이커리 및 진저쿠키\n• 향신료 믹스\n• 시즈닝\n• 건강기능식품\n• 아유르베다"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "굵은 분말", "맞춤형 메쉬 규격"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-onion": {
        "name": "양파 분말 (어니언 파우더)",
        "desc": "달콤하고 깊은 양파 특유의 감칠맛을 지닌 양파 가루. 수프, 소스, 과자 시즈닝 등의 기본 베이스 원료로 널리 사용됩니다.",
        "details": {
          "applications": "• 식품 가공\n• 시즈닝\n• 스파이스 믹스\n• 수프 및 소스\n• 드레싱\n• 스낵류\n• 즉석 편의식품"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "굵은 분말", "맞춤형 메쉬 규격"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-spinach": {
        "name": "시금치 분말 (스피나치 파우더)",
        "desc": "신선한 시금치 잎을 저온 건조 제분하여 자연 그대로의 녹색과 엽록소, 철분, 섬유질을 보존한 고품질 시금치 가루.",
        "details": {
          "applications": "• 건강보조식품 및 뉴트라슈티컬\n• 스무디 및 기능성 음료\n• 수프 및 소스\n• 제과제빵 및 면류 착색\n• 파스타, 라면, 즉석식품\n• 시즈닝 블렌드\n• 간편 조리 프리믹스"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤형 메쉬 규격"],
          "packaging": "25kg 다층 크라프트 종이 백 • 대용량 및 소매 포장",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-carrot": {
        "name": "당근 분말 (캐럿 파우더)",
        "desc": "신선한 당근을 위생적으로 건조 분쇄하여 천연 베타카로틴과 은은한 단맛을 간직한 당근 가루. 이유식, 음료, 제과 원료로 탁월합니다.",
        "details": {
          "applications": "• 건강기능식품\n• 수프 및 소스\n• 베이커리\n• 프리믹스\n• 영유아 이유식 포뮬러\n• 스무디 및 기능성 음료\n• 파스타, 면류, 스낵\n• 간편식품"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤형 메쉬 규격"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-cabbage": {
        "name": "양배추 분말 (캐비지 파우더)",
        "desc": "엄선된 양배추를 건조 제분하여 천연의 단맛과 영양소를 유지한 분말. 국물 요리 베이스, 조미료, 건강식품 배합에 적합합니다.",
        "details": {
          "applications": "• 수프 및 소스류\n• 시즈닝 및 조미 분말\n• 인스턴트 프리믹스\n• 간편 편의식품\n• 베이커리\n• 짭짤한 스낵 시즈닝\n• 건강식품 처방\n• 면류 및 간편식"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤형 메쉬 크기 (요청 시)"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-moringa": {
        "name": "모링가 깍지 분말 (드럼스틱 파우더)",
        "desc": "모링가의 긴 깍지 열매(드럼스틱)를 위생적으로 건조 제분하여 풍부한 영양과 특유의 맛을 담아낸 기능성 분말.",
        "details": {
          "applications": "• 수프 및 찌개류 베이스\n• 시즈닝 및 조미 믹스\n• 간편 조리 믹스\n• 즉석 레토르트 식품\n• 베이커리\n• 스낵 제품\n• 기능성 건강식품 배합"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤형 메쉬 크기 (요청 시)"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-greenchilli": {
        "name": "청양 풋고추 분말 (그린 칠리 파우더)",
        "desc": "신선한 생 풋고추를 저온 건조하여 알싸하고 개운한 매운맛과 상쾌한 초록빛을 간직한 고추 분말. 스낵 및 소스에 이상적입니다.",
        "details": {
          "applications": "• 수프 및 소스류\n• 시즈닝 및 매콤한 시즈닝 믹스\n• 간편 조리 식품\n• 레토르트 간편식\n• 베이커리 및 짭짤한 스낵\n• 스낵 제조용\n• 냉동 및 편의식품"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤형 메쉬 크기 (요청 시)"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-corianderleaf": {
        "name": "고수 잎 분말 (실란트로 파우더)",
        "desc": "신선한 생 고수 잎을 저온 건조 제분하여 고수 특유의 싱그러운 허브 향과 초록빛을 유지한 분말. 소스와 조미료에 최적입니다.",
        "details": {
          "applications": "• 수프 및 소스류\n• 시즈닝 및 조미 블렌드\n• 인스턴트 프리믹스\n• 레토르트 요리\n• 스낵류 시즈닝\n• 마리네이드 및 샐러드 드레싱\n• 식품 가공 산업"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤형 메쉬 크기 (요청 시)"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "vp-mintpowder": {
        "name": "민트 분말 (박하 파우더)",
        "desc": "자연 건조된 신선한 박하잎을 제분하여 청량한 멘톨 향과 상쾌함을 그대로 보존한 민트 분말. 음료, 제과, 차에 사용됩니다.",
        "details": {
          "applications": "• 식품 조미료\n• 스파이스 믹스\n• 음료 및 칵테일\n• 허브티\n• 처트니 및 디핑 소스\n• 각종 소스\n• 스낵류\n• 제과제빵\n• 웰니스 건강 배합"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "중간 굵기", "맞춤형 메쉬 규격"],
          "packaging": "100g • 250g • 500g • 1kg • 10kg • 20kg • 25kg • 맞춤 포장",
          "purity": "100% 순수 민트 분말 – 인공 색소, 향료, 보존료 무첨가",
          "grade": "식품 등급 / 수출 품질",
          "minOrder": "100 킬로그램"
        }
      },

      /* ==================== 3. DEHYDRATED FRUIT POWDERS ==================== */
      "fp-banana": {
        "name": "바나나 분말",
        "desc": "잘 익은 완숙 바나나를 위생적으로 건조 제분하여 천연 단맛과 향, 영양을 보존한 분말. 제과, 음료, 이유식에 널리 활용됩니다.",
        "details": {
          "applications": "• 건강기능식품\n• 영유아 이유식 및 유아식\n• 스무디 및 기능성 음료\n• 베이커리 및 제과 과자류\n• 유제품 및 아이스크림\n• 즉석 프리믹스\n• 시리얼\n• 식품 가공 산업"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤형 메쉬 규격 (요청 시)"],
          "packaging": "25kg 다층 크라프트 종이 백 • 맞춤형 대용량 및 소매 포장 가능",
          "purity": "프리미엄 수출 품질 • 위생 가공 완료",
          "grade": "프리미엄 식품 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-mango": {
        "name": "망고 분말",
        "desc": "열대 망고의 깊은 향미와 황금빛 색감을 담아낸 과즙 분말. 음료, 디저트, 제과용으로 탁월합니다.",
        "details": {
          "applications": "• 음료 및 스무디 믹스\n• 베이커리 및 제과제빵\n• 유제품 및 아이스크림\n• 건강보조식품\n• 인스턴트 식품 믹스\n• 디저트 및 간편식\n• 시리얼\n• 식품 가공 산업"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 라트나기리 및 남인도 과수원",
          "availableForms": ["고운 분말", "맞춤형 메쉬 규격 (요청 시)"],
          "packaging": "마스터 카톤 내 알루미늄 진공 포일 포장",
          "purity": "100% 유기농 망고 퓨레 분무 건조",
          "grade": "식품 및 음료 등급 A",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-pineapple": {
        "name": "파인애플 분말",
        "desc": "완숙 파인애플을 분무 건조하여 특유의 새콤달콤한 풍미와 비타민 C, 브로멜라인 효소를 보존한 프리미엄 분말.",
        "details": {
          "applications": "• 음료 및 스무디 믹스\n• 건강보조식품\n• 베이커리 및 제과\n• 유제품 및 아이스크림\n• 간편식 믹스\n• 과일 디저트\n• 시리얼\n• 식품 가공 산업"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 케랄라 및 동북부",
          "availableForms": ["분무 건조 미세 분말", "동결 건조 분말 (요청 시)", "맞춤형 메쉬 크기"],
          "packaging": "식품용 폴리 라이너 내장 25kg 다층 크라프트 백 • 벌크 수출용 알루미늄 포일 진공 포장 • 소매 포장 가능",
          "purity": "100% 순수 파인애플 과즙 분말 • 인공 색소, 보존료, 설탕 무첨가",
          "grade": "프리미엄 식품 및 음료 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-papaya": {
        "name": "파파야 분말",
        "desc": "잘 익은 파파야를 건조 분쇄하여 천연 주황빛 색상과 파파인 효소 영양을 그대로 살린 파우더.",
        "details": {
          "applications": "• 식품 및 음료 배합\n• 스무디, 쉐이크, 건강음료\n• 베이커리 및 제과 제품\n• 디저트 및 프리믹스\n• 소스, 드레싱 및 시즈닝 블렌드\n• 건강기능식품 원료\n• 산업용 식품 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "입자 크기 맞춤 조절 가능", "벌크 / PB 포장 가능"],
          "packaging": "• 100g / 250g / 500g / 1kg 소매용 파우치 • 5kg / 10kg / 20kg / 25kg 대용량 벌크 팩 • 식품용 라미네이트 파우치",
          "purity": "100% 순수 파파야 분말 • 인공 색소 및 합성 보존료 무첨가",
          "grade": "식품 등급 / 수출 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-guava": {
        "name": "구아바 분말",
        "desc": "완숙 구아바를 분무 건조하여 풍부한 천연 비타민 C와 식이섬유, 열대 과일의 은은한 향을 담은 가루.",
        "details": {
          "applications": "• 음료 및 스무디 믹스\n• 건강보조식품\n• 베이커리 및 제과\n• 유제품 및 아이스크림\n• 간편 조리 믹스\n• 과일 디저트\n• 시리얼\n• 기능성 식품 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (마하라슈트라 및 안드라프라데시주)",
          "availableForms": ["분무 건조 미세 분말", "동결 건조 분말 (요청 시)", "맞춤 메쉬 크기"],
          "packaging": "식품용 폴리 라이너 내장 25kg 다층 크라프트 백 • 대량 수출용 알루미늄 포일 진공 포장 • 소매 포장 가능",
          "purity": "100% 순수 구아바 과즙 분말 • 인공 색소, 보존료, 설탕 무첨가",
          "grade": "프리미엄 식품 및 음료 등급",
          "minOrder": "500 킬로그램"
        }
      },
      "fp-pomegranate": {
        "name": "석류 분말 (포메그래네이트 파우더)",
        "desc": "선명한 루비빛과 새콤달콤한 맛, 풍부한 폴리페놀 항산화 성분을 함유한 분무 건조 석류 가루.",
        "details": {
          "applications": "• 음료 및 스무디 믹스\n• 건강기능식품\n• 베이커리 및 제과\n• 유제품 및 아이스크림\n• 간편식 믹스\n• 과일 디저트\n• 시리얼\n• 식품 가공 산업"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (마하라슈트라 및 구자라트주)",
          "availableForms": ["분무 건조 미세 분말", "동결 건조 분말 (요청 시)", "맞춤 메쉬 크기"],
          "packaging": "식품용 폴리 라이너 내장 25kg 다층 크라프트 백 • 대량 수출용 알루미늄 포일 진공 포장 • 소매 포장 가능",
          "purity": "100% 순수 석류 과즙 분말 • 인공 색소, 보존료, 설탕 무첨가",
          "grade": "프리미엄 식품 및 음료 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-amla": {
        "name": "암라 분말 (인디언 구스베리 파우더)",
        "desc": "신선한 암라 열매로 제조되어 풍부한 천연 비타민 C와 항산화 탄닌을 함유한 프리미엄 분말. 건강음료 및 화장품에 이상적입니다.",
        "details": {
          "applications": "• 건강음료 및 웰니스 드링크\n• 스무디 및 기능성 음료 믹스\n• 아유르베다 및 허브 제제\n• 뉴트라슈티컬 건강보조제\n• 식이보조제\n• 영양 식품\n• 허브티 및 인스턴트 믹스\n• 화장품 및 헤어케어 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 암라 분말", "맞춤 입자 크기 가능", "벌크 및 PB 공급 가능"],
          "packaging": "100g / 250g / 500g / 1kg 소매용 파우치 • 5kg / 10kg / 20kg / 25kg 벌크 팩 • 식품용 라미네이트 백 • 크라프트 지대",
          "purity": "100% 암라 분말 — 인공 색소, 향료, 합성 보존료 완전 무첨가",
          "grade": "식품 등급 / 수출 등급 (맞춤 규격 가능)",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-strawberry": {
        "name": "딸기 분말 (스트로베리 파우더)",
        "desc": "신선한 딸기를 위생적으로 가공하여 고유의 달콤한 향과 색감, 과일 맛을 보존한 파우더. 제과, 유제품, 음료용으로 우수합니다.",
        "details": {
          "applications": "• 스무디, 쉐이크 및 건강음료\n• 인스턴트 분말 음료 믹스\n• 베이커리 및 제과제빵\n• 케이크, 비스킷 및 디저트\n• 아이스크림, 요거트 및 유제품\n• 초콜릿 및 디저트 토핑\n• 시리얼, 그래놀라, 영양바\n• 과일 필링 및 소스\n• 기능성 식품 배합"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (마하발레슈와르 과수원)",
          "availableForms": ["고운 딸기 분말", "맞춤 입자 크기 가능", "벌크 및 PB 공급 가능"],
          "packaging": "100g / 250g / 500g / 1kg 소매용 파우치 • 5kg / 10kg / 20kg / 25kg 벌크 팩 • 식품용 라미네이트 파우치 • 크라프트 백",
          "purity": "100% 딸기 분말 — 인공 색소, 향료, 합성 보존료 무첨가",
          "grade": "식품 등급 / 수출 등급 (맞춤 사양 가능)",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-apple": {
        "name": "사과 분말 (애플 파우더)",
        "desc": "신선한 사과를 위생적으로 가공하여 사과 본연의 상쾌한 향과 부드러운 단맛을 유지한 고운 사과 가루.",
        "details": {
          "applications": "• 스무디 및 건강 쉐이크\n• 베이커리 및 제과\n• 디저트, 아이스크림, 요거트\n• 인스턴트 음료 믹스\n• 시리얼 및 그래놀라\n• 기능성 건강식품 원료\n• 사과 소스 및 과일 필링"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (히마찰프라데시 및 카슈미르)",
          "availableForms": ["고운 사과 분말", "맞춤 입자 크기 가능", "벌크 및 PB 공급 가능"],
          "packaging": "100g / 250g / 500g / 1kg 소매 파우치 • 5kg / 10kg / 20kg / 25kg 대용량 벌크 팩 • 식품 라미네이트 백 • 크라프트 백",
          "purity": "100% 순수 사과 과육 분말",
          "grade": "식품 등급 / 수출 등급 (바이어 요구 사양 맞춤 제공)",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-orange": {
        "name": "오렌지 분말",
        "desc": "신선한 오렌지로 제조되어 상큼한 시트러스 풍미와 화사한 주황빛 색조를 간직한 오렌지 가루.",
        "details": {
          "applications": "• 스무디, 쉐이크 및 헬스 드링크\n• 베이커리 및 제과\n• 인스턴트 음료 믹스\n• 케이크, 비스킷, 과자류\n• 아이스크림, 요거트, 유제품\n• 소스, 드레싱, 과일 토핑\n• 시즈닝 및 조미 블렌드\n• 기능성 식품 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (나그푸르 오렌지 과수원)",
          "availableForms": ["고운 오렌지 분말", "맞춤 입자 크기 가능", "벌크 및 PB 공급 가능"],
          "packaging": "100g / 250g / 500g / 1kg 소매 파우치 • 5kg / 10kg / 20kg / 25kg 벌크 팩 • 식품용 라미네이트 백",
          "purity": "100% 오렌지 분말 — 인공 색소, 향료, 보존료 무첨가",
          "grade": "식품 등급 / 수출 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-lemon": {
        "name": "레몬 분말",
        "desc": "신선한 레몬을 위생적으로 건조 분쇄하여 특유의 상큼한 시트러스 향미와 천연 구연산의 산뜻함을 간직한 레몬 가루.",
        "details": {
          "applications": "• 즉석 음료, 주스 및 드링크 믹스\n• 레모네이드 및 웰니스 음료\n• 디저트, 아이스크림, 요거트\n• 소스, 드레싱, 마리네이드 조미\n• 시즈닝 및 스파이스 블렌드\n• 스낵류 및 짭짤한 조리식품\n• 베이커리 및 제과류"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 레몬 분말", "맞춤 입자 크기 가능", "벌크 및 PB 공급 가능"],
          "packaging": "100g / 250g / 500g / 1kg 소매 파우치 • 5kg / 10kg / 20kg / 25kg 벌크 팩 • 식품용 라미네이트 백",
          "purity": "100% 순수 레몬 분말 — 인공 색소, 향료, 보존료 무첨가",
          "grade": "식품 등급 / 수출 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-dragonfruit": {
        "name": "드래곤프루트 분말 (용과 파우더)",
        "desc": "선명한 붉은 용과(레드 드래곤프루트)를 건조 가공하여 천연의 화려한 자줏빛 색감과 항산화 영양을 고스란히 담은 파우더.",
        "details": {
          "applications": "• 스무디 보울\n• 음료 및 칵테일\n• 헬스 드링크\n• 베이커리\n• 디저트류\n• 아이스크림\n• 제과\n• 건강기능식품\n• 천연 식용 색소"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "동결 건조 분말"],
          "packaging": "1kg • 5kg • 10kg • 25kg 식품용 포장 • 대량 및 수출용 맞춤 포장 옵션",
          "purity": "100% 순수 용과 분말 – 인공 색소, 향료, 합성 보존료 무첨가",
          "grade": "식품 등급 / 수출 품질",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-jackfruit": {
        "name": "잭프루트 분말",
        "desc": "자연 완숙된 잭프루트를 위생적으로 건조 제분하여 달콤한 열대 과일 향과 풍부한 섬유질 영양을 유지한 파우더.",
        "details": {
          "applications": "• 베이커리 및 제과\n• 스무디, 쉐이크, 음료\n• 디저트, 아이스크림, 푸딩\n• 건강 및 영양 파우더 믹스\n• 대체육 및 즉석 식품 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (선별 산지 직송)",
          "availableForms": ["고운 분말", "동결 건조 분말"],
          "packaging": "500g • 1kg • 5kg • 25kg • 대용량 벌크 포장 • 방습 식품용 포장재 적용",
          "purity": "100% 순수 잭프루트 분말 • 인공 색소, 보존료, 합성 착향료 무첨가",
          "grade": "식품 등급 • 수출 등급 • 고운 분말 • B2B 및 산업용 식품 원료",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-chikoo": {
        "name": "치쿠 분말 (사포딜라 파우더)",
        "desc": "자연 완숙된 치쿠(사포타) 열매로 제조되어 흑설탕과 캐러멜을 연상시키는 특유의 부드럽고 달콤한 풍미를 지닌 분말.",
        "details": {
          "applications": "• 스무디\n• 밀크쉐이크\n• 음료\n• 디저트류\n• 아이스크림\n• 베이커리\n• 제과\n• 영양 믹스\n• 천연 착향 및 감미 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (엄선 산지 직송)",
          "availableForms": ["고운 분말", "동결 건조 분말"],
          "packaging": "500g • 1kg • 5kg • 10kg • 25kg • 맞춤형 대용량 포장",
          "purity": "100% 순수 치쿠 분말 • 인공 색소 및 향료 무첨가",
          "grade": "식품 등급 • 프리미엄 등급 • 수출 품질",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-coconut": {
        "name": "코코넛 분말 (코코넛 밀크 파우더)",
        "desc": "잘 익은 성숙한 코코넛 과육으로 만들어 고소하고 진한 코코넛 풍미와 풍부한 식물성 오일(MCT)을 간직한 고운 가루.",
        "details": {
          "applications": "• 베이커리\n• 제과 및 과자류\n• 전통 과자 및 떡\n• 디저트\n• 초콜릿 원료\n• 스낵류\n• 카레 및 동남아 요리\n• 그레이비 소스\n• 코코넛 음료\n• 인스턴트 프리믹스"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (검증된 코코넛 농장 직송)",
          "availableForms": ["고운 분말", "바이어 요구에 따른 입자 크기 조절"],
          "packaging": "이너 라이너 내장 25kg 식품용 PP백 • 맞춤 포장 • PB 패키징 지원",
          "purity": "100% 코코넛 • 인공 색소 및 보존료 무첨가 • 위생 가공",
          "grade": "식품 등급 • 수출 품질 • 고운 분말",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-fig": {
        "name": "무화과 분말 (피그 파우더)",
        "desc": "천연 건조된 무화과로 만들어 깊고 진한 천연 단맛과 풍부한 식이섬유를 간편하게 활용할 수 있는 분말 형태의 제품.",
        "details": {
          "applications": "• 스무디\n• 밀크쉐이크\n• 베이커리\n• 제과류\n• 디저트\n• 건강 음료\n• 영양 믹스\n• 유아식 배합\n• 웰니스 제품"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (위생적 농업 산지 직소싱)",
          "availableForms": ["고운 분말", "동결 건조 분말"],
          "packaging": "• 대량 공급용 이너 라이너 내장 25kg 식품용 백 • 바이어 요구에 따른 맞춤형 포장",
          "purity": "• 100% 순수 무화과 분말 • 설탕 무첨가 • 인공 색소, 향료, 보존료 무첨가",
          "grade": "식품 등급 • 수출 품질 • 위생 가공 • 산업용 및 소매용 적합",
          "minOrder": "100 킬로그램"
        }
      },
      "fp-watermelon": {
        "name": "수박 분말 (워터멜론 파우더)",
        "desc": "잘 익은 완숙 수박을 저온 건조하여 수박 본연의 시원한 풍미와 붉은 색상, 수분 활성 성분을 보존한 100% 천연 분말.",
        "details": {
          "applications": "• 스무디\n• 음료류\n• 인스턴트 드링크 믹스\n• 디저트\n• 베이커리\n• 기능성 웰니스 배합\n• 천연 착향 블렌드\n• 스킨케어 화장품 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "동결 건조 분말"],
          "packaging": "500g • 1kg • 5kg • 10kg • 20kg • 25kg 식품용 포장 • 맞춤형 포장 지원",
          "purity": "100% 수박 분말, 인공 색소, 보존료, 불필요한 첨가물 완전 무첨가 • 순도 99% 이상 규격",
          "grade": "식품 등급 • 수출 품질 • 위생 가공 • 산업용 및 소매용 적합",
          "minOrder": "100 킬로그램"
        }
      },

      /* ==================== 4. MORINGA PRODUCTS ==================== */
      "m-leaf-powder": {
        "name": "모링가 잎 분말 (모링가 리프 파우더)",
        "desc": "엄선된 모링가 잎으로 곱게 빻은 분말로, 녹색의 생생한 색상과 풍부한 영양을 담고 있어 식품 및 건강기능식품에 적합합니다.",
        "details": {
          "applications": "• 스무디 및 건강 음료\n• 영양 보충 음료\n• 식이 및 웰니스 제품\n• 기능성 식품 배합\n• 수프, 소스 및 시즈닝\n• 뉴트라슈티컬 제품\n• 허브 처방 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤형 메쉬 규격", "벌크 분말"],
          "packaging": "100g, 250g, 500g, 1kg, 5kg, 10kg, 20kg & 25kg",
          "purity": "100% 순수 모링가 잎 분말",
          "grade": "식품 등급 / 수출 등급",
          "minOrder": "200 킬로그램"
        }
      },
      "m-leaf-flakes": {
        "name": "모링가 잎 플레이크",
        "desc": "천연의 선명한 녹색과 고유의 향기를 보존하도록 정성스럽게 그늘 건조하여 플레이크 형태로 가공한 모링가 잎.",
        "details": {
          "applications": "• 허브티\n• 수프류\n• 시즈닝\n• 조리용 식품\n• 영양 보조 식품\n• 뉴트라슈티컬 원료\n• 블렌딩 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["건조 플레이크", "맞춤형 컷팅 크기"],
          "packaging": "100g – 25kg",
          "purity": "100% 순수 모링가",
          "grade": "식품 등급 / 수출 등급",
          "minOrder": "200 킬로그램"
        }
      },
      "m-tea": {
        "name": "모링가 티 (모링가 차)",
        "desc": "순수 천연 허브차로 즐길 수 있도록 선별 가공된 프리미엄 건조 모링가 잎 차 원료.",
        "details": {
          "applications": "• 허브티 블렌드\n• 웰니스 음료\n• 티백 가공용\n• 잎차 제품\n• 기능성 음료 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["통 잎차", "티백 전용 컷 & 시프트", "티백용 등급"],
          "packaging": "소매 파우치, 티백, 벌크 포장",
          "purity": "100% 순수 모링가",
          "grade": "식품 등급 / 수출 등급",
          "minOrder": "200 킬로그램"
        }
      },
      "m-seed-powder": {
        "name": "모링가 씨앗 분말",
        "desc": "바이어 규격에 맞춰 식품, 기능성 원료, 산업용으로 곱게 가공된 모링가 씨앗 분말.",
        "details": {
          "applications": "• 뉴트라슈티컬 배합\n• 기능성 식품 원료\n• 연구 및 바이오 원료\n• 전통 허브 조제"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["고운 분말", "맞춤 규격 가공"],
          "packaging": "1kg, 5kg, 10kg & 25kg",
          "purity": "100% 순수 모링가",
          "grade": "용도별 식품/산업용 등급",
          "minOrder": "200 킬로그램"
        }
      },
      "m-seeds": {
        "name": "모링가 씨앗 (모링가 시드)",
        "desc": "착유, 식용, 파종, 연구용으로 엄선 선별 및 세척된 고품질 인도산 모링가 종자.",
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["통 씨앗", "세척 정선된 종자"],
          "packaging": "1kg, 5kg, 10kg, 25kg 및 맞춤형 대용량 포장",
          "purity": "100% 순수 모링가",
          "grade": "수출 등급",
          "minOrder": "200 킬로그램"
        }
      },
      "m-seed-oil": {
        "name": "모링가 씨앗 오일 (벤 오일)",
        "desc": "모링가 씨앗에서 냉압착 추출한 프리미엄 오일로, 화장품, 스킨케어, 웰니스에 널리 사용됩니다.",
        "details": {
          "applications": "• 화장품 전반\n• 스킨케어 에센스 및 크림\n• 헤어 오일 제품\n• 퍼스널 케어\n• 천연 베이스 오일"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["비정제 필터 오일", "정제 등급"],
          "packaging": "100ml, 250ml, 500ml, 1L, 5L 및 벌크 드럼",
          "purity": "100% 순수 모링가 오일",
          "grade": "화장품 등급 / 산업용 등급",
          "minOrder": "200 킬로그램"
        }
      },
      "m-leaf-extract": {
        "name": "모링가 잎 농축 추출물 (익스트랙트)",
        "desc": "건강기능식품 및 제약 원료로 활용할 수 있도록 유효 성분을 고농축 표준화한 분말 추출물.",
        "details": {
          "applications": "• 뉴트라슈티컬\n• 식이보조제\n• 기능성 식품\n• 허브 제제\n• 음료 포뮬러"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["분말 추출물", "맞춤형 농축 규격"],
          "packaging": "1kg, 5kg, 10kg & 25kg",
          "purity": "100% 순수 모링가",
          "grade": "식품 / 건강기능식품 등급",
          "minOrder": "200 킬로그램"
        }
      },
      "m-capsules": {
        "name": "모링가 캡슐 / 타블렛 (정제)",
        "desc": "규제 기준에 맞춰 생산된 모링가 기반의 영양보충용 완성형 캡슐 및 타블렛 제품 (OEM/PB).",
        "details": {
          "applications": "• 건강보조제\n• 웰니스 제품\n• 자체 브랜드(PB) 건강기능식품"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["하드 캡슐", "타블렛(정제)"],
          "packaging": "병, 자(Jar), 박스 포장",
          "purity": "100% 순수 모링가",
          "grade": "건강보조제 등급",
          "minOrder": "100 킬로그램"
        }
      },

      /* ==================== 5. SEEDS CATEGORY ==================== */
      "sd-flax": {
        "name": "플랙시드 (아마씨)",
        "desc": "오메가-3 지방산(ALA), 식이섬유, 식물성 단백질, 필수 미네랄이 풍부한 최고급 아마씨. 제과제빵, 시리얼, 오일 착유, 건강보조식품에 적합합니다.",
        "details": {
          "applications": "• 베이커리 및 제과\n• 아침 식사용 시리얼 및 그래놀라\n• 건강식품 및 영양제\n• 스무디 및 기능성 음료\n• 냉압착 오일 추출용\n• 가축 및 가금류 사료\n• 식품 가공 산업"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["통 아마씨", "갈색 아마씨", "골든 아마씨", "아마씨 분말", "냉압착 아마씨유"],
          "packaging": "25kg PP백 • 50kg PP백 • HDPE 라미네이트 백 • 식품용 종이 백 • 점보 백 (500–1000kg) • 맞춤형 PB 및 수출 포장 가능",
          "purity": "• 99% – 99.99% • 수분율: 최대 8% (또는 바이어 요구 사양)",
          "grade": "기계 선별 • 광학 선별(Sortex) • 수출 최고 품질",
          "minOrder": "500 킬로그램"
        }
      },
      "sd-pumpkin": {
        "name": "호박씨 (페피타스)",
        "desc": "단백질, 건강한 불포화 지방, 마그네슘, 아연, 철분, 항산화 물질이 가득한 껍질 벗긴 호박씨. 스낵, 베이커리, 샐러드 토핑으로 우수합니다.",
        "details": {
          "applications": "• 건강 스낵\n• 베이커리 및 제과\n• 시리얼 및 그래놀라\n• 트레일 믹스 및 에너지바\n• 영양제 및 식이보조제\n• 샐러드 및 요리 가니쉬\n• 오일 착유용\n• 식품 가공 산업",
          "keyFeatures": "• 식물성 단백질 및 건강한 불포화 지방 풍부\n• 마그네슘 및 아연의 우수한 공급원\n• 높은 순도와 균일한 알 크기\n• 위생 가공 완료\n• 수출 품질 표준 규격\n• 맞춤형 포장을 통한 대량 공급"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["통 호박씨 (껍질 있음)", "탈피 호박씨 (커널)", "생 호박씨", "로스팅 호박씨"],
          "packaging": "10kg 식품용 백 • 25kg PP백 • 50kg PP백 • HDPE 백 • 점보 백 (500–1000kg) • 맞춤형 소매 및 PB 포장 가능",
          "purity": "• 99% – 99.99% • 수분율: 최대 8%",
          "grade": "기계 선별 • 광학 선별(Sortex) • 수출 품질",
          "minOrder": "100 킬로그램"
        }
      },
      "sd-sesame": {
        "name": "참깨 (세사미 시드)",
        "desc": "높은 함유량의 식물성 오일과 고소한 풍미를 자랑하는 고급 참깨. 제과, 베이커리, 타히니(참깨 페스트), 참기름 착유용으로 널리 사용됩니다.",
        "details": {
          "applications": "• 베이커리 및 제과제빵\n• 타히니 및 참깨 페이스트 생산\n• 식용 참기름 착유용\n• 스낵 및 에너지바\n• 시리얼 및 그래놀라\n• 향신료 믹스 및 요리 고명\n• 건강기능식품\n• 식품 가공 산업"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["내추럴 백참깨", "탈피 백참깨", "검은깨 (흑임자)", "갈색 참깨", "볶은 참깨", "참기름"],
          "packaging": "10kg 식품용 백 • 25kg PP백 • 50kg PP백 • HDPE 백 • 크라프트 지대 • 점보 백 • 맞춤형 PB 포장 지원",
          "purity": "• 99% – 99.99% • 수분율: 최대 8% • 이물질: 최대 1%",
          "grade": "기계 선별 • 광학 선별(Sortex) • 수출 품질",
          "minOrder": "500 킬로그램"
        }
      },
      "sd-sunflower": {
        "name": "해바라기씨 (선플라워 시드)",
        "desc": "비타민 E, 불포화 지방산, 셀레늄이 풍부한 식용 해바라기씨 알맹이. 제과, 제빵, 간식, 오일 착유용으로 뛰어납니다.",
        "details": {
          "applications": "• 건강 스낵\n• 베이커리 및 제과\n• 아침 식사용 시리얼 및 그래놀라\n• 트레일 믹스 및 에너지바\n• 샐러드 토핑\n• 식용유 착유\n• 건강식품\n• 식품 가공 산업\n• 조류 및 반려동물 사료",
          "keyFeatures": "• 비타민 E 및 건강한 불포화 지방 풍부\n• 고단백 & 풍부한 식이섬유\n• 균일한 알 크기와 프리미엄 품질\n• 위생 가공 공정\n• 국제 수출 표준 규격 준수\n• 맞춤 포장 및 대량 공급"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["통 해바라기씨 (껍질 있음)", "탈피 해바라기씨 (커널)", "생 해바라기씨", "로스팅 해바라기씨", "솔티드 해바라기씨", "해바라기유"],
          "packaging": "10kg 식품용 백 • 25kg PP백 • 50kg PP백 • HDPE 백 • 크라프트 지대 • 점보 백 • PB 포장 지원",
          "purity": "• 99% – 99.99% • 수분율: 최대 8% • 이물질: 최대 1%",
          "grade": "기계 선별 • 광학 선별(Sortex) • 수출 품질",
          "minOrder": "500 킬로그램"
        }
      },
      "sd-chia": {
        "name": "치아씨드 (치아 종자)",
        "desc": "오메가-3, 수용성 식이섬유, 식물성 단백질, 칼슘, 항산화 물질이 풍부한 슈퍼푸드. 음료, 푸딩, 제과, 건강식품에 이상적입니다.",
        "details": {
          "applications": "• 건강식품 및 슈퍼푸드\n• 스무디 및 기능성 음료\n• 베이커리 및 제과\n• 시리얼 및 그래놀라\n• 에너지바 및 트레일 믹스\n• 푸딩 및 디저트\n• 영양제 및 식이보조제\n• 식품 가공 산업",
          "keyFeatures": "• 식물성 오메가-3 지방산 풍부\n• 우수한 식이섬유 및 식물성 단백질 공급원\n• 칼슘, 마그네슘, 항산화 성분 다량 함유\n• 천연 글루텐 프리 원료\n• 위생 가공 완료\n• 수출 품질 표준 규격\n• 맞춤형 대용량 공급"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["통 블랙 치아씨드", "통 화이트 치아씨드", "유기농 치아씨드", "치아씨드 분말", "치아씨드 오일"],
          "packaging": "10kg 식품용 백 • 25kg PP백 • 50kg PP백 • HDPE 백 • 크라프트 지대 • 점보 백 • PB 포장 지원",
          "purity": "• 99% – 99.99% • 수분율: 최대 8% • 이물질: 최대 1%",
          "grade": "기계 선별 • 광학 선별(Sortex) • 수출 품질",
          "minOrder": "100 킬로그램"
        }
      },
      "sd-watermelon": {
        "name": "수박씨 알맹이 (워터멜론 시드 커널)",
        "desc": "식물성 단백질, 필수 미네랄, 건강한 지방이 풍부한 영양 종자. 전통 제과, 스낵, 제빵 토핑에 널리 쓰입니다.",
        "details": {
          "applications": "• 건강 스낵\n• 베이커리 및 제과\n• 트레일 믹스 및 에너지바\n• 아침 식사용 시리얼 및 그래놀라\n• 샐러드 고명\n• 전통 한과 및 디저트\n• 영양제 및 건강보조식품\n• 식품 가공 산업"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["통 수박씨 (껍질 있음)", "탈피 수박씨 알맹이", "생 수박씨", "로스팅 수박씨", "솔티드 수박씨", "수박씨 오일"],
          "packaging": "10kg 식품용 백 • 25kg PP백 • 50kg PP백 • HDPE 백 • 크라프트 지대 • 점보 백 • PB 포장 지원",
          "purity": "• 99% – 99.99% • 수분율: 최대 8% • 이물질: 최대 1%",
          "grade": "기계 선별 • 광학 선별(Sortex) • 수출 품질",
          "minOrder": "100 킬로그램"
        }
      },
      "sd-basil": {
        "name": "바질 시드 (사브자 시드)",
        "desc": "물과 닿으면 젤라틴 막을 형성하여 포만감과 청량감을 선사하는 씨앗. 디저트, 음료, 다이어트 식품에 매우 인기가 높습니다.",
        "details": {
          "applications": "• 건강음료 및 기능성 드링크\n• 팔루다 및 전통 디저트\n• 스무디 및 디톡스 음료\n• 아이스크림 및 요거트 토핑\n• 베이커리 및 제과\n• 영양보충제\n• 체중 조절 다이어트 식품\n• 식품 가공 산업"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["통 바질 시드 (사브자)", "블랙 스위트 바질 시드", "기계 선별품", "광학 선별품", "유기농 바질 시드", "바질 시드 분말"],
          "packaging": "10kg 식품용 백 • 25kg PP백 • 50kg PP백 • HDPE 백 • 크라프트 지대 • 점보 백 • PB 포장 지원",
          "purity": "• 99% – 99.99% • 수분율: 최대 8% • 이물질: 최대 1%",
          "grade": "기계 선별 • 광학 선별(Sortex) • 수출 품질",
          "minOrder": "100 킬로그램"
        }
      },

      /* ==================== 6. DEHYDRATED VEGETABLES ==================== */
      "dv-onion": {
        "name": "건조 양파 (디하이드레이티드 어니언)",
        "desc": "신선한 양파를 선별 건조하여 양파 본연의 감칠맛과 아로마를 간직한 제품으로, 보관이 간편하고 유통기한이 깁니다.",
        "details": {
          "applications": "• 식품 가공, 즉석식품, 라면 건더기, 수프, 소스, 시즈닝 블렌드, 스낵, 레토르트 간편식, 레스토랑 및 단체 급식 등에 널리 활용됩니다."
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (선별 양파 주산지 직소싱)",
          "availableForms": ["건조 양파 플레이크", "촙드(조각)", "민스(다짐)", "과립", "양파 분말"],
          "packaging": "방습용 이너 라이너가 내장된 5kg, 10kg, 20kg, 25kg 식품용 포장 또는 맞춤 벌크 포장",
          "purity": "100% 순수 양파 • 자연의 풍미와 아로마 보존",
          "grade": "식품 등급, 수출 품질 • 맞춤 컷팅 및 규격 가능",
          "minOrder": "100 킬로그램"
        }
      },
      "dv-garlic": {
        "name": "건조 마늘 (디하이드레이티드 갈릭)",
        "desc": "신선한 마늘쪽을 얇게 썰어 위생적으로 건조 가공하여 생마늘의 알싸한 풍미와 영양을 유지하면서도 장기 보관이 가능합니다.",
        "details": {
          "applications": "• 식품 가공 산업\n• 시즈닝 및 스파이스 블렌드\n• 레토르트 간편식\n• 수프 및 소스\n• 스낵 및 남킨\n• 즉석 면류 및 파스타\n• 육가공품\n• 피클 및 마리네이드\n• 외식 및 케이터링 서비스"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (구자라트, 마디아프라데시, 라자스탄주)",
          "availableForms": ["마늘 플레이크", "민스", "과립", "마늘 분말", "촙드", "키블드(굵은 조각)"],
          "packaging": "10kg 식품용 폴리백 • 20kg 골판지 박스 • 25kg HDPE 백 • 이너 라이너 내장 25kg 지대 • PB 가능",
          "purity": "100% 순수 마늘 • 위생 가공 완료",
          "grade": "프리미엄 수출 등급 • A등급 • 표준 등급 • 맞춤 사양 가능",
          "minOrder": "100 킬로그램"
        }
      },
      "dv-ginger": {
        "name": "건조 생강 (디하이드레이티드 진저)",
        "desc": "신선한 생강을 세척 후 슬라이스 건조하여 깊은 향과 알싸한 매운맛, 색상을 보존한 제품으로 식품 및 차 원료에 적합합니다.",
        "details": {
          "applications": "• 향신료 블렌드 및 마살라 제조\n• 생강차 및 인스턴트 음료\n• 수프, 소스 및 그레이비\n• 베이커리 및 제과\n• 즉석 간편식품\n• 시즈닝 및 스낵류\n• 허브 및 웰니스 제품\n• 식품 가공 및 산업용 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도 (우수 생강 산지 직송)",
          "availableForms": ["생강 분말", "생강 플레이크", "생강 과립", "생강 슬라이스", "생강 촙드/컷"],
          "packaging": "1kg, 5kg, 10kg, 20kg, 25kg • 맞춤형 PB 포장 가능",
          "purity": "균일한 색상, 향기, 풍미 • 저수분 건조 제품",
          "grade": "프리미엄 수출 등급 • 식품 등급 • 공인 시험성적서 및 수출 서류 제공 가능",
          "minOrder": "100 킬로그램"
        }
      },
      "dv-tomato": {
        "name": "건조 토마토 (디하이드레이티드 토마토)",
        "desc": "완숙 토마토를 썰어 정밀 제어 하에 건조하여 선명한 붉은빛과 농축된 감칠맛, 영양을 보존한 건조 토마토.",
        "details": {
          "applications": "• 수프, 소스, 그레이비, 즉석식품, 피자 토핑, 파스타, 시즈닝 블렌드, 레토르트 간편식, 스낵, 향신료 믹스 및 식품 가공 원료.",
          "shelfLifeStorage": "• 유통기한: 밀봉 포장하여 서늘하고 건조한 곳에 보관 시 통상 12–18개월\n• 보관 방법: 직사광선과 습기를 피해 서늘하고 건조한 장소에 보관하세요."
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["토마토 플레이크", "토마토 슬라이스", "토마토 과립", "토마토 분말", "토마토 청크"],
          "packaging": "이너 라이너 내장 10kg / 20kg / 25kg 대용량 식품 백 또는 박스 • 맞춤 포장 가능",
          "purity": "100% 순수 토마토 • 천연 색상, 맛, 향, 영양 보존",
          "grade": "식품 등급 / 수출 등급 (바이어 요구 사양 맞춤 제공)",
          "minOrder": "100 킬로그램"
        }
      },
      "dv-carrot": {
        "name": "건조 당근 (디하이드레이티드 캐럿)",
        "desc": "신선한 당근을 선별하여 세척, 절단 후 부드럽게 탈수하여 본연의 색상과 단맛, 영양을 보존한 건조 당근.",
        "details": {
          "applications": "• 수프, 소스 및 그레이비\n• 라면 후레이크 및 즉석 편의식품\n• 시즈닝 및 조미 블렌드\n• 국수, 파스타 및 볶음밥용\n• 스낵류\n• 제과 및 빵류 부재료\n• 이유식 및 영양 믹스\n• 외식 및 산업용 식품 가공"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["당근 플레이크", "당근 과립", "당근 분말", "당근 슬라이스", "당근 다이스(깍둑썰기)"],
          "packaging": "100g, 250g, 500g, 1kg, 5kg, 10kg, 20–25kg 대용량 포장 • 맞춤 수출 포장 가능",
          "purity": "저온 건조 가공 • 천연 색상 및 풍미 보존",
          "grade": "프리미엄 식품 등급 • 표준 식품 등급 • 산업용 등급 • 맞춤 규격 가능",
          "minOrder": "100 킬로그램"
        }
      },
      "dv-beetroot": {
        "name": "건조 비트 (디하이드레이티드 비트루트)",
        "desc": "신선한 레드비트를 슬라이스하여 정밀 건조한 제품으로, 선명한 진홍빛 색상과 특유의 풍미, 아로마, 영양을 유지합니다.",
        "details": {
          "applications": "• 식품 및 음료 제조\n• 수프, 소스 및 그레이비\n• 베이커리 및 제과\n• 스무디, 주스 및 건강음료\n• 시즈닝 블렌드\n• 천연 식용 색소\n• 즉석 편의식품\n• 스낵 및 간편식\n• 기능성 건강식품"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["비트 플레이크", "비트 분말", "비트 과립", "비트 슬라이스", "비트 다이스"],
          "packaging": "100g, 250g, 500g, 1kg, 5kg, 10kg, 20kg, 25kg • 대용량 수출 포장: 식품용 이너 라이너 내장 PP/HDPE 외포장",
          "purity": "위생 관리 가공 • 천연 색상 및 아로마 보존",
          "grade": "식품 등급 • 수출 등급 • 프리미엄 등급 • 맞춤 규격 지원",
          "minOrder": "100 킬로그램"
        }
      },
      "dv-spinach": {
        "name": "건조 시금치 (디하이드레이티드 스피나치)",
        "desc": "신선한 시금치를 세척, 선별, 건조하여 특유의 녹색과 풍미, 영양을 유지한 제품으로 간편하게 조리할 수 있습니다.",
        "details": {
          "applications": "• 시금치 플레이크\n• 시금치 과립\n• 시금치 분말\n• 시금치 촙드(다짐)\n• 시금치 크러시드(으깬 조각)",
          "storage": "• 직사광선과 습기를 피해 서늘하고 건조한 장소에 보관하십시오."
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["시금치 플레이크", "과립", "분말", "촙드", "크러시드"],
          "packaging": "100g, 250g, 500g, 1kg, 5kg, 10kg, 20kg, 25kg • 바이어 요구에 따른 맞춤 벌크 포장",
          "purity": "고유의 선명한 녹색 및 천연 풍미 보존",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급 • 맞춤 사양 가능",
          "minOrder": "100 킬로그램"
        }
      },
      "dv-cabbage": {
        "name": "건조 양배추 (디하이드레이티드 캐비지)",
        "desc": "신선한 양배추를 썰어 건조한 제품으로, 양배추 본연의 단맛과 식감을 유지하며 라면 및 찌개 건더기 스프에 필수적입니다.",
        "details": {
          "applications": "• 인스턴트 수프 및 수프 믹스\n• 라면, 파스타, 즉석 간편식\n• 피클 및 처트니\n• 스파이스 및 시즈닝 블렌드\n• 스낵 조미료\n• 소스, 그레이비, 카레 믹스\n• 즉석 편의식품\n• 베이커리\n• 외식 및 산업용 식품 가공"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["플레이크", "과립", "분말", "슬라이스", "다이스"],
          "packaging": "5kg, 10kg, 20kg, 25kg, 50kg • 요청 시 맞춤 포장 가능",
          "purity": "세척, 절단, 건조 완료 • 천연 풍미 및 색상 보존",
          "grade": "식품 등급 • 수출 등급 • 프리미엄 등급 • 산업용 벌크 등급",
          "minOrder": "100 킬로그램"
        }
      },

      /* ==================== 7. DEHYDRATED FRUITS ==================== */
      "df-banana": {
        "name": "건조 바나나 (바나나 슬라이스)",
        "desc": "잘 익은 바나나를 슬라이스하여 건조한 제품으로, 천연 바나나 풍미와 달콤함을 간직하고 있습니다.",
        "details": {
          "applications": "• 시리얼\n• 그래놀라\n• 트레일 믹스\n• 베이커리\n• 제과\n• 스낵\n• 스무디\n• 디저트\n• 이유식\n• 식품 가공 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["슬라이스", "칩스", "다이스", "조각", "플레이크", "분말"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-mango": {
        "name": "건조 망고 (망고 슬라이스)",
        "desc": "엄선된 망고를 썰어 건조하여 특유의 달콤상큼한 열대 풍미와 쫄깃한 식감을 보존한 건망고.",
        "details": {
          "applications": "• 스낵\n• 트레일 믹스\n• 시리얼\n• 베이커리\n• 제과\n• 디저트\n• 스무디\n• 음료\n• 과일 가공품\n• 식품 원료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["플레이크", "조각", "분말", "슬라이스", "다이스", "청크"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-pineapple": {
        "name": "건조 파인애플 (파인애플 슬라이스)",
        "desc": "잘 익은 파인애플을 건조하여 상큼하고 달콤한 열대 과일 풍미를 응축한 제품.",
        "details": {
          "applications": "• 베이커리\n• 제과\n• 시리얼\n• 그래놀라\n• 트레일 믹스\n• 디저트\n• 스낵\n• 음료\n• 과일 블렌드\n• 요거트 토핑\n• 식품 제조"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["플레이크", "청크", "분말", "슬라이스", "다이스", "조각"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-apple": {
        "name": "건조 사과 (사과 슬라이스)",
        "desc": "신선한 사과를 세척 후 썰어 건조한 제품으로, 향긋한 사과 향과 쫀득한 식감을 선사합니다.",
        "details": {
          "applications": "• 시리얼\n• 그래놀라\n• 베이커리\n• 제과\n• 스낵 믹스\n• 허브 블렌딩 티\n• 디저트\n• 과일 믹스\n• 소스\n• 식품 가공"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["플레이크", "청크", "분말", "슬라이스", "다이스", "조각"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-papaya": {
        "name": "건조 파파야 (파파야 슬라이스)",
        "desc": "잘 익은 파파야 과육을 건조하여 만든 제품으로, 자연스러운 단맛과 부드러운 씹힘성이 특징입니다.",
        "details": {
          "applications": "• 베이커리 제품\n• 제과\n• 과일 믹스\n• 시리얼\n• 그래놀라\n• 트레일 믹스\n• 디저트\n• 스낵\n• 음료\n• 식품 제조"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["플레이크", "청크", "분말", "슬라이스", "다이스", "조각", "큐브"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-strawberry": {
        "name": "건조 딸기 (딸기 슬라이스)",
        "desc": "선별된 생딸기를 건조하여 딸기 고유의 달콤상큼한 맛과 향, 외형을 보존한 과일 원료.",
        "details": {
          "applications": "• 시리얼\n• 그래놀라\n• 베이커리\n• 제과\n• 초콜릿 토핑\n• 디저트\n• 요거트\n• 아이스크림\n• 스무디\n• 스낵 믹스\n• 음료"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["플레이크", "하프(반절)", "분말", "슬라이스", "다이스", "조각", "크러시드"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-guava": {
        "name": "건조 구아바 (구아바 슬라이스)",
        "desc": "완숙 구아바를 썰어 건조한 제품으로, 은은하고 향기로운 구아바의 풍미를 응축한 과일 스낵 및 원료.",
        "details": {
          "applications": "• 스낵\n• 과일 믹스\n• 시리얼\n• 그래놀라\n• 베이커리\n• 제과\n• 음료\n• 디저트\n• 스무디\n• 식품 가공"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["플레이크", "청크", "분말", "슬라이스", "다이스", "조각"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-Orange": {
        "name": "건조 오렌지 (오렌지 슬라이스)",
        "desc": "오렌지를 슬라이스하여 건조한 제품으로, 시트러스 특유의 상쾌한 향을 풍부하게 머금고 있어 티 블렌딩 및 장식용으로 우수합니다.",
        "details": {
          "applications": "• 차 및 티 블렌드\n• 음료 및 칵테일 가니쉬\n• 베이커리\n• 제과\n• 디저트\n• 시리얼\n• 스낵 믹스\n• 요리 가니쉬\n• 소스\n• 식품 가공"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["플레이크", "휠(통바퀴 모양)", "분말", "슬라이스", "제스트", "조각", "필(껍질)"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-Lemon": {
        "name": "건조 레몬 (레몬 슬라이스)",
        "desc": "레몬을 얇게 썰어 건조한 제품으로, 상큼한 레몬 향과 신맛을 보존하여 차와 음료, 제과에 널리 활용됩니다.",
        "details": {
          "applications": "• 허브티 및 인퓨전 블렌드\n• 음료\n• 베이커리\n• 제과\n• 시즈닝\n• 소스\n• 마리네이드\n• 디저트\n• 음료 가니쉬\n• 식품 제조"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["슬라이스", "휠", "조각", "제스트", "필", "플레이크", "분말"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-Watermelon": {
        "name": "건조 수박 (수박 슬라이스)",
        "desc": "수박을 알맞게 건조하여 특유의 달콤한 맛과 향을 즐길 수 있는 이색적인 건조 과일 제품.",
        "details": {
          "applications": "• 과일 스낵\n• 트레일 믹스\n• 시리얼\n• 그래놀라\n• 제과\n• 베이커리\n• 디저트\n• 음료\n• 과일 블렌드\n• 식품 가공"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["슬라이스", "다이스", "큐브", "조각", "플레이크", "분말"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-Jackfruit": {
        "name": "건조 잭프루트 (잭프루트 슬라이스)",
        "desc": "잘 익은 잭프루트를 건조하여 달콤하고 이국적인 열대 과일 풍미와 쫄깃한 식감을 담아낸 건과일.",
        "details": {
          "applications": "• 스낵\n• 트레일 믹스\n• 시리얼\n• 그래놀라\n• 베이커리\n• 제과\n• 디저트\n• 과일 믹스\n• 음료\n• 식품 제조"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["슬라이스", "청크", "조각", "다이스", "플레이크", "크러시드", "분말"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-Amla": {
        "name": "건조 암라 (암라 슬라이스 / 인디언 구스베리 건과)",
        "desc": "천연 비타민 C가 풍부한 암라를 썰어 말린 제품으로, 고유의 새콤쌉싸름한 맛을 지닌 전통 건강 과일 원료.",
        "details": {
          "applications": "• 허브 제품\n• 기능성 건강식품\n• 웰니스 스낵\n• 제과\n• 음료\n• 티 블렌드\n• 식이 영양식\n• 과일 믹스\n• 식품 가공"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["슬라이스", "조각", "다이스", "플레이크", "크러시드", "분말"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-Coconut": {
        "name": "건조 코코넛 (데시케이티드 코코넛)",
        "desc": "잘 익은 코코넛 과육을 위생적으로 건조하여 풍부한 고소함과 바삭하고 쫄깃한 식감을 살린 제품.",
        "details": {
          "applications": "• 베이커리\n• 제과\n• 초콜릿 토핑\n• 시리얼\n• 그래놀라\n• 디저트\n• 카레 요리\n• 스낵류\n• 코코넛 가공식품\n• 식품 제조"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["데시케이티드(분태)", "플레이크", "칩스", "슈레드(채)", "슬라이스", "다이스", "분말"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-Kiwi": {
        "name": "건조 키위 (키위 슬라이스)",
        "desc": "키위를 알맞게 슬라이스하여 건조한 제품으로, 새콤달콤한 풍미와 예쁜 단면 비주얼을 자랑합니다.",
        "details": {
          "applications": "• 시리얼\n• 그래놀라\n• 트레일 믹스\n• 베이커리\n• 제과\n• 디저트\n• 요거트 토핑\n• 아이스크림\n• 스무디\n• 스낵\n• 식품 가공"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["슬라이스", "다이스", "조각", "청크", "플레이크", "크러시드", "분말"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },
      "df-Pomegranate": {
        "name": "건조 석류 (아나르다나 / 건조 석류알)",
        "desc": "잘 익은 석류알을 건조한 제품으로, 특유의 새콤한 산미와 붉은 색감을 간직한 전통 천연 향신료 및 스낵 부재료.",
        "details": {
          "applications": "• 시리얼\n• 그래놀라\n• 트레일 믹스\n• 베이커리\n• 제과\n• 디저트\n• 음료\n• 차 블렌드\n• 스낵 제품\n• 과일 가공품\n• 식품 제조"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["아릴(알갱이)", "씨앗", "조각", "플레이크", "크러시드", "분말"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • 맞춤 벌크 포장",
          "purity": "설탕, 아황산염, 인공 색소 무첨가",
          "grade": "식품 등급 • 수출 등급 • 산업용/상업용 등급",
          "minOrder": "100 킬로그램"
        }
      },

      /* ==================== 8. PANCHGAVYA & GOMAY PRODUCTS ==================== */
      "pg-ganesh": {
        "name": "고마이 가네샤 신상 (친환경 소똥 신상)",
        "desc": "인도 정통 수공예 방식으로 신성한 소똥(고마이)과 천연 점결제를 혼합하여 빚어낸 가네샤 상. 환경친화적인 축제와 기도를 지원하며, 축제 후 물에 닿으면 완전히 생분해되어 대지로 환원됩니다.",
        "details": {
          "applications": "• 가네샤 차투르티 축제\n• 가정 내 푸자 및 기도\n• 사무실 및 직장 인테리어\n• 명절 및 축제 장식\n• 영적 선물\n• 친환경 축제 기념",
          "benefits": "• 친환경 축제 문화 실천\n• 100% 천연 유기농 소재 사용\n• 전통 장인의 정성 어린 수공예품\n• 선물용 및 기도용으로 우수\n• 화학 석고상에 대한 완벽한 지속 가능한 대안"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["2인치", "3인치", "7인치", "맞춤형 크기 및 디자인"],
          "packaging": "개별 완충 포장 • 선물용 박스 • 벌크 포장 • 수출용 맞춤 포장",
          "purity": "천연 소재 • 친환경 • 핸드메이드",
          "grade": "전통 공예 등급",
          "minOrder": "100 개"
        }
      },
      "pg-shreeyantra": {
        "name": "고마이 슈리 얀트라 (성스러운 기하학 부적)",
        "desc": "인도 전통 영적 지혜에 따라 고마이와 천연 소재로 빚어낸 신성한 기하학적 얀트라 조각품.",
        "details": {
          "applications": "• 기도실 및 제단\n• 가정 인테리어\n• 사무실 및 서재\n• 사원 및 명상실\n• 명상 공간 에너지 조율\n• 영적 선물"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["표준 크기", "벽걸이형", "탁상용", "맞춤 크기 및 디자인"],
          "packaging": "개별 완충 포장 • 선물용 상자 • 벌크 포장 • 수출용 포장",
          "purity": "천연 소재 • 친환경 • 핸드메이드",
          "grade": "전통 공예 등급",
          "minOrder": "100 개"
        }
      },
      "pg-shubhlabh": {
        "name": "고마이 슈브 라브 (길조와 번영의 상징 장식)",
        "desc": "인도 축제와 일상에서 길조와 번영을 기원하는 슈브 라브 문양을 고마이와 천연 소재로 수공예 제작한 장식품.",
        "details": {
          "applications": "• 현관문 입구 장식\n• 기도실\n• 상점 및 매장 입구\n• 사무실\n• 디왈리 축제 장식\n• 축제 선물"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["슈브 라브 세트", "벽걸이 장식", "문 장식", "탁상용", "맞춤 디자인"],
          "packaging": "개별 포장 • 선물 상자 • 세트 포장 • 벌크 포장",
          "purity": "천연 소재 • 친환경 • 핸드메이드",
          "grade": "전통 공예 등급",
          "minOrder": "100 세트"
        }
      },
      "pg-mobilestand": {
        "name": "고마이 휴대폰 거치대",
        "desc": "고마이와 천연 소재로 정성스레 만든 친환경 스마트폰 스탠드. 전통 공예의 감성과 일상의 실용성을 결합했습니다.",
        "details": {
          "applications": "• 스마트폰 거치대\n• 가정용 데스크\n• 사무실 책상\n• 워크스테이션 인테리어\n• 공부방 책상\n• 친환경 기념 선물"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["표준 거치대", "가로형 디자인", "세로형 디자인", "맞춤 형태"],
          "packaging": "개별 완충 포장 • 선물용 박스 • 벌크 포장 • 수출 포장",
          "purity": "천연 소재 • 친환경 • 핸드메이드",
          "grade": "전통 공예 등급",
          "minOrder": "100 개"
        }
      },
      "pg-antiradiation": {
        "name": "고마이 안티 라디에이션 칩 (전자파 조율 칩)",
        "desc": "고마이(소똥)를 기반으로 제작된 친환경 라이프스타일 칩으로, 전자기기 주변에 부착하거나 거치하여 조화를 도모하는 전통 소품입니다.",
        "details": {
          "applications": "• 스마트폰 뒷면\n• 노트북 및 태블릿\n• 모니터 및 컴퓨터 본체\n• 사무실 데스크\n• 선물용 소품"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["원형", "사각형", "문양 디자인", "맞춤 디자인"],
          "packaging": "개별 파우치 • 개별 상자 • 기프트 포장 • 벌크 포장",
          "purity": "천연 소재 • 친환경 • 핸드메이드",
          "grade": "전통 공예 등급",
          "minOrder": "500 개"
        }
      },
      "pg-dhoop": {
        "name": "판차가비아 둡 (천연 무심향)",
        "desc": "판차가비아 원료와 엄선된 천연 허브, 향나무 가루로 빚어낸 전통 훈향 제품. 연기와 함께 은은한 향을 퍼뜨려 공간을 정화합니다.",
        "details": {
          "applications": "• 푸자(기도)\n• 명상 및 요가 공간\n• 기도실 및 사원\n• 실내 공간 향기 및 정화\n• 종교 의식\n• 전통 리추얼"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["둡 스틱", "둡 콘", "둡 컵", "둡 타블렛", "맞춤 형태"],
          "packaging": "10개들이 • 20개들이 • 50개들이 • 100개들이 • 250g • 500g • 벌크 포장 • 수출 포장",
          "purity": "100% 천연 소재 • 친환경",
          "grade": "리추얼(제례용) 등급",
          "minOrder": "200 팩"
        }
      },
      "pg-diya": {
        "name": "판차가비아 디야 (친환경 오일 램프)",
        "desc": "천연 판차가비아 원료로 전통 빚음 제작된 오일 등잔. 불을 밝힌 후 램프 자체가 온전히 연소하여 완전한 무기물 재로 남아 자연으로 환원됩니다.",
        "details": {
          "applications": "• 디왈리(빛의 축제)\n• 일상 푸자 기도\n• 종교 기념식\n• 사원\n• 가정 내 조명 장식\n• 축제 선물"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["단품 디야", "세트 디야", "장식용 디야", "축제 선물 세트", "맞춤 디자인"],
          "packaging": "개별 팩 • 2/4/6/12개 세트 • 선물 상자 • 벌크 포장 • 축제용 포장",
          "purity": "천연 소재 • 친환경 • 완전 생분해 핸드메이드",
          "grade": "전통 공예 등급",
          "minOrder": "500 개"
        }
      },
      "pg-havansamagri": {
        "name": "판차가비아 하반 사마그리 (성스러운 불의 제식 제물)",
        "desc": "하반, 야그냐, 호마 등 베다 불의 제식(호마의식)을 위해 판차가비아와 엄선된 천연 약초, 성스러운 나무, 순수 기(Ghee)를 조제한 전통 향재 믹스.",
        "details": {
          "applications": "• 하반(불의 의식)\n• 야그냐(제례)\n• 푸자\n• 종교 의식\n• 사원 행사\n• 전통 제식 리추얼"
        },
        "pricing": "무역 데스크에 문의",
        "spec": {
          "origin": "인도",
          "availableForms": ["분말", "과립", "허브 믹스", "전통 하반 블렌드", "맞춤형 조제"],
          "packaging": "500g • 1kg • 5kg • 25kg 벌크 포장",
          "purity": "천연 소재 • 순수 리추얼 블렌드",
          "grade": "리추얼 등급 • 수출 등급",
          "minOrder": "200 킬로그램"
        }
      }
    }
  }
};
