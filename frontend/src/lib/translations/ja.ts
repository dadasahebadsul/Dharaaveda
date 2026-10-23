import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// トピック翻訳辞書（日本語マッピング）
const TOPIC_TRANSLATIONS_JA: Record<string, string> = {
  "All": "すべて",
  "Addiction": "依存症・依存傾向",
  "ADHD": "ADHD（注意欠如・多動症）",
  "Aggression": "攻撃性・いら立ち",
  "Agitation": "焦燥感・動揺",
  "Alertness": "覚醒度・明晰さ",
  "Allergies": "アレルギー",
  "Anger": "怒り・憤り",
  "Ankle Ache": "足首の痛み",
  "Anxiety": "不安・焦燥",
  "Anxity": "不安感",
  "Arguing": "口論・対立",
  "Attention": "集中力・注意力",
  "Autism": "自閉症スペクトラム",
  "Back pain": "腰痛・背中の痛み",
  "Balance": "バランス・調和",
  "Behavioral patterns": "行動パターン・癖",
  "Bitterness": "苦々しさ・恨み",
  "Bloating": "腹部膨満感・お腹の張り",
  "Blood pressure": "血圧",
  "Blood sugar": "血糖値",
  "Body aches": "全身の痛み・筋肉痛",
  "Body itching": "体の痒み",
  "Breathing difficulty": "呼吸困難・息苦しさ",
  "Calm": "落ち着き・平穏",
  "Calmness": "静寂・心の安らぎ",
  "Cold": "風邪・悪寒",
  "Concentration": "集中力",
  "Confidence": "自信・自己肯定感",
  "Confusion": "混乱・困惑",
  "Consultation": "相談・カウンセリング",
  "Control": "自制心・コントロール",
  "Course": "セッションコース・経過",
  "Covid": "コロナ後遺症",
  "CP": "脳性麻痺（CP）",
  "Crying": "涙もろさ・頻繁な泣き",
  "Dementia": "認知症",
  "Depression": "抑うつ・気分の落ち込み",
  "Detachment": "執着の手放し・静観",
  "Diabetes": "糖尿病",
  "Disinterested": "無関心・意欲低下",
  "Disrespect": "不敬・反抗的態度",
  "Emergency": "緊急・レスキュー対応",
  "Emoions": "感情",
  "Emotion": "情緒・感情",
  "Emotional connection": "感情のつながり",
  "Emotional Imbalance": "感情のアンバランス",
  "Emotions": "心の状態・感情",
  "Enthusiastic": "情熱・やる気",
  "Epilepsy": "てんかん",
  "Exhaustion": "極度の疲労・消耗",
  "Extra marital affair": "パートナーシップの危機",
  "Extreme stress": "極度のストレス",
  "Facial patches": "顔の色素沈着・肌荒れ",
  "Fear": "恐れ・恐怖",
  "Fears": "恐怖心・恐怖症",
  "Fever": "発熱",
  "Food poisoning": "食中毒・胃腸の不調",
  "Grateful": "感謝の心",
  "Guilt": "罪悪感",
  "Hair loss": "脱毛・抜け毛",
  "Hairfall": "薄毛・抜け毛",
  "Happiness": "幸福感・喜び",
  "Headache": "頭痛・偏頭痛",
  "Hyper": "過活動・興奮状態",
  "Illusion": "幻想・思い込み",
  "Impatient": "焦り・短気",
  "Improve cource": "改善コース・変化",
  "Insomnia": "不眠症・睡眠障害",
  "Interactive": "対話・交流",
  "Kidney stone": "腎結石",
  "Knee arthritis": "変形性膝関節症",
  "Knee operation": "膝手術後ケア",
  "Lack of motivation": "モチベーション低下",
  "Loss of cartilage": "軟骨摩耗",
  "Low BP": "低血圧",
  "Low confidence": "自信の喪失",
  "Maigrain": "片頭痛",
  "Medicine": "自然療法レメディ",
  "Menopause": "更年期症状",
  "Mental issues": "精神的悩み・心の不調",
  "Migraine": "片頭痛",
  "Mouth burning sensation": "口腔内灼熱感",
  "Mouth swollen": "口の腫れ",
  "Negativity": "ネガティブ思考",
  "Not Stepping": "一歩踏み出せない状態",
  "OCD": "強迫性障害（OCD）",
  "Overtired": "極度の疲労感",
  "Pain": "痛みの緩和",
  "Panic attacks": "パニック発作",
  "Past trauma": "過去のトラウマ",
  "Patience": "忍耐力",
  "Physical issues": "身体的不調",
  "Positive": "ポジティブ・前向きな気持ち",
  "Quick response": "迅速な反応・改善",
  "Regret": "後悔・未練",
  "Relationship issues": "人間関係の悩み",
  "Relationship probelms": "関係性の問題",
  "Remedies": "自然療法・フラワーレメディ",
  "Remedy": "レメディ",
  "Remedy result": "レメディの効果・結果",
  "Rescue": "レスキュー・緊急ケア",
  "Rescue remedy": "レスキューレメディ",
  "Rude": "乱暴な態度・刺々しさ",
  "Running nose": "鼻水",
  "Sadness": "深い悲しみ",
  "Screen addiction": "スマホ・画面依存症",
  "Self doubt": "自己不信",
  "Severe grief": "深い悲嘆・喪失感",
  "Shame": "恥・羞恥心",
  "Shock": "精神的ショック",
  "Shouting": "怒鳴り声・感情の爆発",
  "Sleep": "睡眠の質",
  "Sleep disorder": "睡眠障害",
  "Sleep issue": "入眠困難",
  "Sleep issues": "睡眠トラブル",
  "Sneezing": "くしゃみ",
  "Stomach pain": "胃痛・腹痛",
  "Stress": "ストレスケア",
  "Studies": "学業・受験ストレス",
  "Stuttering": "吃音",
  "Sulking": "すねる・ふさぎ込み",
  "Surgery": "手術前後サポート",
  "Swelling, tiredness": "むくみ・疲労感",
  "Teeth removal": "抜歯の不安・ケア",
  "Throat congestion": "喉の詰まり感",
  "Throat pain": "喉の痛み",
  "Thyroid": "甲状腺・ホルモンバランス",
  "Trauma": "トラウマの克服",
  "Travel anxiety": "旅行・移動の不安",
  "Trembling": "震え・動揺",
  "Urinary incontinence": "尿失禁・頻尿",
  "Vomiting": "吐き気・嘔吐",
  "Weakness": "脱力感・衰弱",
  "Weight loss": "体重管理・減量",
  "Worry": "心配・不安"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "ホーム",
    "export": "輸出事業",
    "therapy": "セラピー",
    "contact": "お問い合わせ",
    "myBookings": "予約管理",
    "admin": "管理者",
    "console": "コンソール",
    "language": "言語",
    "selectLanguage": "言語を選択",
    "subTitle": "アグリカルチャー ＆ オーラクリニック",
    "searchPlaceholder": "言語を検索...",
    "toggleMenu": "メニュー切り替え",
    "adminTitle": "管理者コントロールボード"
  },
  "footer": {
    "desc": "最高峰の農業サプライチェーンとグローバルなスパイス流通、そして洗練された量子音響・植物生体周波数ウェルネスクリニックを融合させた高波動エコシステム。",
    "agriTitle": "農業事業部門",
    "wellnessTitle": "ウェルネス部門",
    "corpTitle": "コーポレートデスク",
    "agriLink1": "最高級スパイス＆極上食材",
    "agriLink2": "高純度ヒマラヤ産シラジット樹脂",
    "agriLink3": "高純度オーガニックアロマセラピー抽出物",
    "agriLink4": "特注植物検疫認証",
    "agriStatus": "● 100%トレーサビリティ監査済み",
    "wellnessLink1": "バッチフラワーレメディ",
    "wellnessLink2": "レカノホ療法",
    "wellnessLink3": "432Hzクォーツ・ポリフォニック調律",
    "wellnessLink4": "プライベート滞在セッション予約",
    "corpOffice": "グローバル貿易オフィス:",
    "corpSanctuary": "ウェルネスサンクチュアリ:",
    "rights": "All rights reserved. 登録事業体。",
    "myBookings": "予約管理",
    "badgeApeda": "APEDA認証",
    "badgeFssai": "FSSAI輸出標準規格",
    "badgeUsda": "USDAオーガニック準拠"
  },
  "home": {
    "heroTitle": "グローバル貿易とホリスティックヒーリングの調和",
    "heroSubtitle": "Dharaavedaは、最高品質の農業サプライチェーンと心身を再生へと導くエネルギーセラピーを融合します。",
    "ctaExports": "輸出サービスを見る",
    "ctaTherapies": "セラピーを見る",
    "aboutTitle": "大地の恵みと個人の心身再生をつなぐ",
    "aboutSubtitle": "2つの事業部門が織りなす哲学",
    "aboutDesc1": "Dharaaveda Global Eximは、インドの厳選された農産物を世界市場へお届けするとともに、自然に根ざしたホリスティックウェルネスを推進しています。倫理的に調達されたスパイス、乾燥野菜、フルーツ＆野菜パウダー、ハーブ、雑穀、米、食品原料、および国際品質基準を満たす高付加価値製品を専門に取り扱っています。",
    "aboutDesc2": "グローバルな輸出事業と並び、当社のホリスティックウェルネス部門では、身体・感情・精神の調和をサポートする自然療法を提供しています。バッチフラワーセラピー、サウンドヒーリング、瞑想、エネルギーヒーリング、マインドフルネスなどの実践を通じて、心身のバランスを取り戻し、より健やかな生き方を実現するお手伝いをいたします。品質・持続可能性・ウェルネスへの誠実な取り組みが、世界中のコミュニティに確かな価値をもたらします。",
    "showcaseTitle": "事業部門のご紹介",
    "showcaseSubtitle": "専用スペースへ進むには部門をお選びください",

    "exportCardTitle": "輸出事業部門",
    "exportCardSubtitle": "グローバル企業間貿易",
    "exportCardBadge": "グローバルサプライチェーン",
    "exportCardDesc": "Dharaaveda Global Eximは、インド産の高級農産物、食品原料、ウェルネス製品、および伝統的なパンチャガヴィヤ製品を世界へ供給する信頼のパートナーです。認証農家、加工メーカー、生産者団体と緊密に連携し、ホールスパイス、ブレンドスパイス、乾燥野菜、エキゾチック生野菜、ハーブ、フルーツ＆野菜パウダー、雑穀、米、食品原料、スナック類、付加価値食品、純正パンチャガヴィヤ製品を国際市場へ輸出しています。すべての出荷は責任を持って調達され、必要に応じてNABL認定ラボでの試験により品質が保証され、国際的な食品安全基準および輸出規制に完全準拠し、強固なサプライチェーン全体で信頼性・追跡性・卓越性をお届けします。",

    "exportCardHighlight1": "APEDA登録輸出業者",
    "exportCardHighlight2": "FSSAI認可輸出業者",
    "exportCardHighlight3": "IEC＆GST準拠",
    "exportCardHighlight4": "NABL認定試験所検査済み製品",
    "exportCardHighlight5": "輸出通関・書類作成サポート",
    "exportCardHighlight6": "プライベートブランド（PB/OEM）対応",
    "exportCardHighlight7": "海上・航空・複合一貫輸送物流",
    "exportCardHighlight8": "グローバル品質保証",
    "exportCardHighlight9": "持続可能かつ倫理的な調達",
    "exportCardHighlight10": "バルク＆小売用パッケージソリューション",

    "exportHighlight1": "APEDAおよびSGS認証",
    "exportHighlight2": "契約農家からの直接調達",
    "exportHighlight3": "世界規模の海上・航空輸送ルート",
    "exportHighlight4": "オーダーメイド大口梱包",

    "exportCardBtn": "輸出サービスを見る",
    "therapyCardTitle": "セラピー部門",

    "therapyCardSubtitle": "心身の再生とホリスティックウェルネス",

    "therapyCardBadge": "バイオフィールド調律",

    "therapyCardDesc":
      "ホリスティックウェルネスへの洗練されたパーソナライズドアプローチを通じて、内なるバランス、感情の平穏、そして深遠な充足感を再び手に入れてください。",

    "therapyCardDesc2":
      "伝統の叡智と現代のウェルネス手法を融合させ、深いリラクゼーション、自己理解、感情の明晰さ、内省、そして心身の再生をもたらす静謐なプライベート空間を提供します。",

    "therapySectionTitle": "提供セラピー",

    "therapyHighlight1": "バッチフラワーセラピー",

    "therapyHighlight1Desc":
      "一人ひとりの状態に寄り添い、感情のバランス、自己への気づき、内なる調和を育むオーダーメイドのフラワーエッセンス相談。",

    "therapyHighlight2": "感情ウェルネスセッション",

    "therapyHighlight2Desc":
      "感情を丁寧に見つめ直し、深い自己認識、リラクゼーション、心の安らぎを育むサポートセッション。",

    "therapyHighlight3": "レカノホ・ウェルネスセラピー",

    "therapyHighlight3Desc":
      "リラクゼーション、身体への意識的な調和、そして全体的な健やかさを深める伝統的ウェルネスメソッド。",

    "therapyCardBtn": "ウェルネスサービスを見る",
    "whyTitle": "Dharaavedaが選ばれる理由",
    "whySubtitle": "物流とウェルネスの両分野における妥協なき基準",
    "whyTrustTitle": "絶対的な信頼性",
    "whyTrustDesc": "徹底した透明性、厳正な植物検疫コンプライアンス、機密保持プロトコルの遵守。",
    "whyQualityTitle": "ヴェーダの叡智と品質",
    "whyQualityDesc": "農園から港までの完全なトレーサビリティと、自然の生体周波数を活かした処方。",
    "whyExpertiseTitle": "確かな実績と専門性",
    "whyExpertiseDesc": "代々受け継がれた農業の知恵と、認定プラクティショナーの卓越した技法。",
    "whyReachTitle": "世界へのネットワーク",
    "whyReachDesc": "34か国以上の主要輸入業者へ確実にお届けする安定した貨物輸送網。",
    "whyHolisticTitle": "ホリスティックウェルネス",
    "whyHolisticDesc": "豊かな山岳のサンクチュアリで体験する、深層からの心身の癒やし。",
    "highlightsTitle": "主な特長",
    "highlightsSubtitle": "当社の主要な事業領域",
    "exportHighlightTitle": "輸出部門のフォーカス",
    "therapyHighlightTitle": "セラピー部門のフォーカス",
    "highlightsExport1": "厳選農産物",
    "highlightsExport1Desc": "手摘みキャベンディッシュバナナ、アルフォンソマンゴー、有機サトウキビ抽出物。",
    "highlightsExport2": "最高級スパイス",
    "highlightsExport2Desc": "セーラム産ターメリック、大粒カルダモン、グントゥール唐辛子、マラバール黒胡椒。",
    "highlightsExport3": "乾燥野菜・粉末",
    "highlightsExport3Desc": "低温乾燥オニオンフレーク、スプレードライトマト粉末、ビーツパウダー。",
    "highlightsExport4": "グローバルロジスティクス",
    "highlightsExport4Desc": "真空防湿バリア梱包、SGS認証、各港での円滑な通関手続き。",
    "highlightsTherapy1": "バッチフラワーセラピー",
    "highlightsTherapy1Desc": "認知ストレスの緩和と神経系の解放を促す個別処方のフラワーレメディ。",
    "highlightsTherapy2": "レカノホ",
    "highlightsTherapy2Desc": "チャクラの調和と生体エネルギー場の回復を促す非侵襲アプローチ。",
    "highlightsTherapy3": "感情ウェルネス",
    "highlightsTherapy3Desc": "現代生活の疲労を和らげ、自律神経の回復を促すプロトコル。",
    "highlightsTherapy4": "エネルギーヒーリング",
    "highlightsTherapy4Desc": "電磁波を遮断した静謐な空間で響かせる432Hzクォーツシンギングボウル調律。",
    "statsTitle": "事業実績とフットプリント",
    "statsSubtitle": "世界的な広がりと確かな臨床実績",
    "statCountries": "サービス提供国",
    "statProducts": "製品カテゴリー",
    "statSessions": "セラピー実施回数",
    "statSatisfaction": "顧客満足度",
    "testimonialsTitle": "お客様の声・共鳴の証",
    "testimonialsSubtitle": "取引先パートナーや来訪者様から寄せられたメッセージ",
    "ctaTitle": "新たな旅路の始まり",
    "ctaSubtitle": "各専門デスクへお気軽にお問い合わせください",
    "ctaExportBoxTitle": "農産物輸出をお探しですか？",
    "ctaExportBoxDesc": "大口コンテナ契約、オーダーメイド梱包、輸出通関など、貿易デスクが迅速に対応します。",
    "ctaExportBoxBtn": "輸出デスクに相談する",
    "ctaTherapyBoxTitle": "ホリスティックな癒やしをお求めですか？",
    "ctaTherapyBoxDesc": "個別カウンセリングのご予約や、ワイナード山岳サンクチュアリでの滞在相談はこちら。",
    "ctaTherapyBoxBtn": "サンクチュアリ予約へ"
  },
  "export": {
    "division": "国際貿易部門",
    "heroTitle": "グローバルサプライチェーンの卓越性",
    "heroDesc": "Dharaaveda Global Eximは、世界各地のお客様へ高品質な農産物、食品原料、ナチュラルウェルネス製品を輸出しています。調達から品質保証、国際物流に至る統合ネットワークにより、確実な配送、完全なトレーサビリティ、国際貿易および食品安全規制への徹底準拠を保証します。",
    "apedaAuth": "倫理的調達",
    "sgsPurity": "世界各地への物流網",
    "cargoTransit": "国際貨物輸送",
    "cargoDesc": "海上・航空貨物ルーティング",
    "secure": "高セキュリティ",
    "catalogue": "インタラクティブカタログ",
    "selectGoods": "農産物カテゴリーを選択",
    "searchPlaceholder": "カテゴリーや製品を検索...",
    "noMatch": "条件に一致するカテゴリーまたは製品が見つかりませんでした。",
    "adjustSearch": "検索キーワードを変更してお試しください。",
    "freightNetworks": "グローバル貨物ネットワーク",
    "operationsTitle": "誠実さを基盤とする貿易オペレーション",
    "sgsTitle": "SGSによる全ロット検査",
    "sgsDesc": "すべてのロットでガスクロマトグラフィーおよび純度分析を実施。厳格な植物検疫適合により、仕向地港でのスムーズな通関を保証します。",
    "isoTitle": "ISO相互承認基準",
    "isoDesc": "国際的な衛生ガイドラインに厳格に準拠。紫外線や湿気を遮断する真空密封包装により、輸送中の鮮度を長期間保持します。",
    "originTitle": "ワイナード農園からの産地直行",
    "originDesc": "仲介業者を介さず産地から直接調達することで、インドの小規模小作農家への正当かつ適正な報酬支払いを実現しています。",
    "fastTrack": "お急ぎ見積もり",
    "speakArbitrage": "コモディティ取引デスクへのお問い合わせ",
    "arbitrageDesc": "特殊な水分含有量指定、高トン数の大口発注、海上コンテナ輸送契約など、優先的にお取り扱いいたします。",
    "cargoTimelines": "標準的な貨物スケジュール",
    "sgsClearance": "SGS検査・通関手続き:",
    "sgsDays": "4〜5営業日",
    "packagingPrep": "特注梱包準備期間:",
    "packagingDays": "5〜7営業日",
    "portOfLoad": "積出港（FOB）:",
    "portName": "ムンバイ ナヴァ・シェヴァ港",
    "secureTransit": "安全輸送",
    "readyStatus": "100%準備完了",
    "qualityHighlights": "輸出品質の特長",
    "keyBenefits": "主な利点",
    "shippingPacking": "国際輸送と梱包仕様",
    "packageLabel": "包装仕様:",
    "capabilityLabel": "供給能力:",
    "showcaseCategories": {
      "spices": {
        "badge": "スパイス＆調味料部門",
        "title": "最高級スパイス＆本格調味料",
        "description": "ヴェーダ基準の香り高いアロマ、刺激的な唐辛子、厳格な微生物学的安全基準を満たす微粉末スパイス。農園からの直接調達により、高い精油含有量と力強い風味を保証します。",
        "highlights": [
          "クルクミン5%以上を誇るゴールデンターメリック",
          "ピペリン含有量確認済みのテリチェリー黒胡椒",
          "スーダン色素不検出のグントゥール唐辛子",
          "極低温（凍結）衛生粉砕加工"
        ],
        "benefits": [
          "高い揮発性エッセンシャルオイル保持力",
          "卓越した香りと風味の安定性",
          "添加物不使用・100%オーガニック加工",
          "アフラトキシン安全基準に完全適合"
        ],
        "packaging": "ポリエチレン内袋付き25kg多層クラフト紙袋、真空包装オプションあり。",
        "capability": "混載LCLコンテナ出荷、またはFCLあたり最大20トン。",
        "shippingInfo": "FOB ムンバイ（ナヴァ・シェヴァ港）またはムンドラ港。優先航空貨物ルーティング対応。",
        "features": [
          {
            "title": "クルクミン・ゴールド",
            "desc": "食品および機能性原料用途に適した、クルクミン含有量5%以上の黄金色ターメリックパウダー。"
          },
          {
            "title": "マラバール黒胡椒",
            "desc": "深いピペリンの辛味と複雑な森の香りを併せ持つ、大粒の高級黒胡椒実。"
          },
          {
            "title": "極低温粉砕チリ",
            "desc": "熱による精油の揮発を防ぐ極低温制御下で製粉されたグントゥール・サンナムチリパウダー。"
          },
          {
            "title": "柑橘香コリアンダー",
            "desc": "温かみのある柑橘系の揮発成分を豊富に含む、微細メッシュ加工のマルワ産高級種子パウダー。"
          }
        ]
      },
      "veg_powders": {
        "badge": "野菜パウダー専門デスク",
        "title": "純粋乾燥野菜パウダー",
        "description": "大自然の恵みを卓越した技術で凝縮\n\nDharaaveda Global Eximは、厳選された新鮮な野菜から高度な乾燥技術を用いて製造されたプレミアム乾燥野菜パウダーをお届けします。天然の色、アロマ、風味、栄養素を損なうことなく保持し、幅広い食品加工および産業用途に最適です。\n\n徹底した衛生環境下で国際品質基準に準拠して加工され、世界中の食品メーカー、健康食品企業、シーズニングメーカー、輸出業者から高い信頼を獲得しています。安定した品質、確実な供給体制、ニーズに応じた柔軟な梱包でお応えします。",
        "highlights": [
          "100%天然由来＆プレミアム品質",
          "衛生的な製造環境",
          "人工着色料・保存料完全不使用",
          "輸出市場向けの一貫した高品質",
          "バルクおよびリテール梱包オプション",
          "ご要望に応じたカスタム仕様対応"
        ],
        "benefits": [
          "優れた水への即時復元性",
          "野菜本来の濃厚な風味の凝縮",
          "天然ビタミンと食物繊維を保持",
          "鮮やかな天然植物色素の維持"
        ],
        "packaging": "二重ポリエチレン内袋付きファイバードラム（20kg / 25kg）。",
        "capability": "FCLあたり12〜15トン。特注スパイス/野菜ブレンド調合対応。",
        "shippingInfo": "世界各国の港へ定温リーファーコンテナによる海上輸送。",
        "features": [
          {
            "title": "スプレードライトマト",
            "desc": "リコピンを豊富に含み、瞬時に深い旨味とコクをもたらす水溶性完熟トマトパウダー。"
          },
          {
            "title": "ベタレインビーツ",
            "desc": "鮮烈なクリムゾンレッドの色合いと豊富な硝酸塩をもたらす、微粉砕ビーツパウダー。"
          },
          {
            "title": "クロロフィルほうれん草",
            "desc": "鉄分と天然葉緑素を閉じ込めた、鮮やかな緑色の水溶性ほうれん草パウダー。"
          },
          {
            "title": "アリシンガーリック",
            "desc": "厳選されたニンニクから製粉され、素早い分散性と強い芳香を持つパウダー。"
          }
        ]
      },
      "fruit_powders": {
        "badge": "フルーツパウダー専門デスク",
        "title": "オーチャード・フルーツパウダー＆可溶性粉末",
        "description": "世界の食品産業向けプレミアムフルーツパウダー\n\nDharaaveda Global Eximは、厳選された完熟果実から高度な乾燥技術を用いて製造された高品質フルーツパウダーを提供しています。果実本来の芳醇な風味、香り、鮮やかな色彩、栄養価を忠実に保ち、食品、飲料、サプリメント、製菓などの多彩な用途に最適です。\n\n厳格な衛生管理と国際品質基準のもとで製造され、世界中の飲料メーカー、健康食品メーカー、輸入商社から高い評価を受けています。一貫した品質、確実な供給、カスタム包装でお応えします。",
        "highlights": [
          "100%天然＆プレミアムクオリティ",
          "衛生的に管理された製造工程",
          "着色料・香料・保存料一切不使用",
          "豊かな天然の果実味とアロマ",
          "輸出向けプレミアム仕様",
          "バルクおよび個別包装対応",
          "カスタムスペックへの柔軟な対応"
        ],
        "benefits": [
          "純粋な果実のアロマと心地よい酸味",
          "ビタミンCおよび生体活性成分の高い残存率",
          "乳製品や製菓生地への優れた親和性",
          "クリーンラベル基準に適合した原料"
        ],
        "packaging": "段ボールマスターカートン入りアルミ箔真空密封パウチ。",
        "capability": "FCLあたり8〜10トン。PB/OEM個別包装サポート。",
        "shippingInfo": "速達航空貨物または温度監視付き海上コンテナ輸送。",
        "features": [
          {
            "title": "キャベンディッシュバナナ",
            "desc": "レジスタントスターチを豊富に含み、グルテンフリー製品に最適なバナナパウダー。"
          },
          {
            "title": "ケサールマンゴー",
            "desc": "手摘みされたインド産完熟マンゴーの甘い香りと風味を凝縮した黄金色果汁パウダー。"
          },
          {
            "title": "アスコルビン酸アムラ",
            "desc": "天然ビタミンCが極めて高濃度に含まれる、有機栽培アムラ果実のパウダー。"
          },
          {
            "title": "抗酸化ザクロ",
            "desc": "ポリフェノールを豊富に含み、華やかなピンク色を添えるスプレードライザクロ果汁パウダー。"
          }
        ]
      },
      "moringa": {
        "badge": "モリンガ・スーパーフード専門デスク",
        "title": "最高級オーガニックモリンガ製品",
        "description": "無農薬で高収量を誇るインドの契約農園で有機栽培されたモリンガ（Moringa oleifera）の葉、粉末、ティー、抽出エキス。必須アミノ酸を守るため、遮光陰干し乾燥プロトコルに沿って丁寧に加工されています。",
        "highlights": [
          "USDAおよびAPEDAオーガニック認証取得原料",
          "厳格な遮光陰干し葉乾燥管理",
          "ファイトケミカルおよびフラボノイド規格化",
          "小枝や砂塵を完全除去した純度99.9%の葉原料"
        ],
        "benefits": [
          "9種類の必須アミノ酸を含む完全な植物性タンパク質",
          "圧倒的な鉄分、カルシウム、ビタミン含有量",
          "真空包装による極めて安定した保存性",
          "サプリメントや化粧品原料に最適"
        ],
        "packaging": "シリカゲル入り真空バリア袋、強化ダンボール梱包。",
        "capability": "バッチあたり5〜8トン。葉のカットサイズ指定や卸売パック対応。",
        "shippingInfo": "密封ドライコンテナ、世界各国のウェルネス流通業者向け優先航空便。",
        "features": [
          {
            "title": "オーガニックリーフパウダー",
            "desc": "深みのあるエメラルドグリーンと爽やかなハーブ香を持つ微粉末モリンガリーフパウダー。"
          },
          {
            "title": "厳選乾燥リーフ",
            "desc": "機械選別により茎や小枝を徹底除去した、高品質な陰干しホールリーフ。"
          },
          {
            "title": "ハーバルモリンガティー",
            "desc": "ティーバッグ加工に最適化された均一カット葉。清々しいハーブティーを楽しめます。"
          },
          {
            "title": "標準化モリンガエキス",
            "desc": "総バイオフラボノイド量を高濃度に規格化した、臨床・サプリメント用抽出物。"
          }
        ]
      },
      "seeds": {
        "badge": "オイルシード専門デスク",
        "title": "高純度選別食用・オイルシード",
        "description": "Dharaaveda Global Eximは、インド各地の信頼できる契約農場から直接仕入れたプレミアム輸出品質の種子を提供しています。全ロットで徹底的なクリーニング、選別、衛生的な梱包を行い、高い純度、鮮度、国際輸出基準およびAPEDA規格への準拠をお約束します。",
        "highlights": [
          "輸出規格クオリティ",
          "99.9%以上の高純度",
          "衛生的な加工工程",
          "APEDA規格準拠",
          "安定した大口供給能力"
        ],
        "benefits": [
          "高い天然油脂搾油率",
          "不純物や夾雑物を極限まで排除した清浄度",
          "均一な粒径と均一な色調プロファイル",
          "大気中の湿気を遮断する防湿梱包"
        ],
        "packaging": "ポリプロピレン織布バッグまたは多層紙袋（25kg / 50kg）。",
        "capability": "コンテナ（FCL）あたり18〜22トン。水分値のカスタム指定対応。",
        "shippingInfo": "直行外航船による定期便、大手製パン工場および卸売業者向けのバルク輸送。",
        "features": [
          {
            "title": "亜麻仁（フラックスシード）",
            "desc": "オメガ3脂肪酸（ALA）、食物繊維、タンパク質、必須ミネラルを豊富に含む高品質オイルシード。"
          },
          {
            "title": "白胡麻・黒胡麻（セサミシード）",
            "desc": "高い含油率、良質な不飽和脂肪酸、カルシウム、鉄分で知られる栄養豊富な種子。"
          },
          {
            "title": "チアシード",
            "desc": "オメガ3脂肪酸、水溶性食物繊維、植物性タンパク質を極めて豊富に含むスーパーフード。"
          },
          {
            "title": "パンプキンシード（かぼちゃの種）",
            "desc": "タンパク質、良質な脂質、マグネシウム、亜鉛、鉄分、抗酸化物質が凝縮された食用種子。"
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "乾燥野菜専門デスク",
        "title": "プレミアム乾燥野菜カタログ",
        "description": "インドの信頼できる供給元から調達された高品質乾燥野菜。野菜本来の風味、色彩、香りを損なわないよう細心の注意を払って加工されています。食品加工会社、外食産業（HoReCa）、卸売業者、海外バイヤーに最適です。",
        "highlights": [
          "100%厳選されたインド原産原料",
          "野菜本来の風味・色・香りを保持",
          "フレーク、顆粒、パウダー、スライス、ダイス等多彩な形状",
          "食品グレード＆バイヤー指定スペックの輸出品質"
        ],
        "benefits": [
          "長期保存が可能で在庫管理が容易",
          "食品加工および外食・業務用に最適",
          "防湿インナーライナー梱包による品質維持",
          "PB（プライベートブランド）および大口梱包対応"
        ],
        "packaging": "5kg, 10kg, 20kg, 25kg, 50kg食品用ポリ袋/紙袋、HDPE袋、段ボール箱。",
        "capability": "FCLあたり10〜12トン。特注カットサイズ・PB包装対応。",
        "shippingInfo": "一般ドライコンテナまたはシーズニング工場向けリーファーコンテナ輸送。",
        "features": [
          {
            "title": "乾燥オニオン＆ガーリック",
            "desc": "スープ、シーズニング、加工食品用にフレーク、みじん切り、ミンチ、顆粒、パウダーをご用意。"
          },
          {
            "title": "乾燥生姜＆乾燥トマト",
            "desc": "スパイスミックス、飲料、カレー、即席麺用に清浄スライスおよびパウダー加工。"
          },
          {
            "title": "乾燥人参＆乾燥ビーツ",
            "desc": "スープやスムージー、天然着色料、離乳食に適した、鮮やかな色彩と栄養を保つカット野菜。"
          },
          {
            "title": "乾燥ほうれん草＆乾燥キャベツ",
            "desc": "インスタント麺、パスタ、惣菜用途に適した、長期保存可能なカットグリーン野菜。"
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "乾燥フルーツ専門デスク",
        "title": "天日・温風乾燥プレミアムフルーツ",
        "description": "手摘みされたオーガニック果樹園の果実から作られた上質なスライスおよびロングカット乾燥フルーツ。化学保存料を使用せず、果実本来の果糖、噛みごたえのある食感、必須ビタミンをそのまま保持しています。",
        "highlights": [
          "砂糖・甘味料完全無添加",
          "亜硫酸塩・化学着色料完全無添加",
          "多様なスライス形状と水分率の調整対応",
          "残留農薬不検出の認証果樹園産原料"
        ],
        "benefits": [
          "果実本来の自然な甘みと心地よい食感",
          "常温ドライ保存における極めて優れた安定性",
          "健康的なスナックや製菓・製パン材料に最適",
          "クリーンラベル基準を満たす無添加加工"
        ],
        "packaging": "脱酸素剤封入BOPPラミネートパウチ、マスターカートン梱包。",
        "capability": "FCLあたり6〜8トン。ご希望のカットサイズにカスタム対応。",
        "shippingInfo": "低湿度ドライコンテナおよび定温航空貨物便。",
        "features": [
          {
            "title": "アプリコットスライス",
            "desc": "濃厚な果実味と鮮やかな色合いを閉じ込めた、しっとり柔らかい無添加アンズスライス。"
          },
          {
            "title": "イチジクピース",
            "desc": "豊富な水溶性食物繊維とキャラメルのような自然な甘みを持つ天日干しイチジク。"
          },
          {
            "title": "マンゴーストリップ",
            "desc": "トロピカルな香りと明るい黄金色を閉じ込めた、ロングカットのドライマンゴー。"
          },
          {
            "title": "パパイヤチップス",
            "desc": "優れた食感と微量栄養素の豊富さで高く評価される乾燥パパイヤスライス。"
          }
        ]
      }
    }
  },
  "myBookings": {
      "badge": "聖なる記録台帳",
      "title": "マイ予約一覧",
      "description": "予約済みの高周波セラピーセッションの確認や、滞在証明レシートのPDFダウンロード・共有が可能です。",
      "paid": "支払完了",
      "viewSlip": "予約票を見る",
      "noResidencies": "予定されている滞在はありません",
      "noSessions": "まだ予約されたセッションはありません。エネルギーフィールドを整え、生体周波数を調和させる旅を今すぐ始めましょう。",
      "scheduleSession": "セッションを予約する",
      "downloadReceipt": "PDFレシートをダウンロード",
      "shareReceipt": "レシートを共有",
      "bookingReference": "予約確認書",
      "status": "ステータス: 決済完了済みアカウント",
      "bookingId": "予約ID",
      "therapyType": "セラピーの種類",
      "date": "日程",
      "arrivalTime": "到着予定時間",
      "duration": "所要時間",
      "customerEmail": "ご登録メールアドレス",
      "transactionId": "取引ID",
      "amountPaid": "お支払い金額",
      "generating": "生成中...",
      "downloadPdf": "レシートをダウンロード (PDF)",
      "close": "閉じる",
      "receiptDownloaded": "レシートが正常にダウンロードされました。",
      "receiptDownloadFailed": "PDFレシートの生成に失敗しました。",
      "receiptShared": "レシートが正常に共有されました。",
      "receiptShareFailed": "レシートの共有に失敗しました。",
      "receiptGenerateFailed": "レシートの作成に失敗しました。",
      "receiptShareFailedFallback": "レシートを共有できませんでした。",
      "bachFlowerTherapy": "バッチフラワーセラピー"
    },
  "booking": {
    "clinic": "DHARAAVEDA WELLNESS",
    "sanctuary": "バイブレーショナル・サンクチュアリ",
    "desc": "リラクゼーション、感情の調和、そして全体的な健やかさをサポートするオーダーメイドのウェルネスセッションをご体験ください。提供中のセラピーをご覧いただき、予約リクエストを送信してセラピストとつながりましょう。",

    "confidential": "お客様のプライバシー保護",
    "confidentialDesc": "ご予約内容および個人情報は細心の注意を払って厳重に管理されます。",
    "private": "パーソナライズドセッション",
    "privateDesc": "多彩な自然療法から、ご希望や体調に合わせた最適なセッションをお選びいただけます。",
    "aligning": "読み込み中...",
    "scheduler": "ウェルネスセッション予約",
    "title": "セラピーの日時予約",
    "formDesc": "ご希望のセラピー、日時を選択し、ご連絡先を入力して予約リクエストを送信してください。",
    "successTitle": "予約リクエストを受領いたしました",
    "successDesc": "{name}様、{service}の予約リクエストを受け付けました。",
    "slipTitle": "セッション予約確認書",
    "date": "セッション実施日",
    "hour": "所要時間",
    "note": "確認事項がある場合は、当チームよりお電話またはメールにてご連絡差し上げます。",
    "anotherBtn": "別のセッションを予約する",
    "labelName": "お名前（フルネーム） *",
    "labelEmail": "ご連絡先メールアドレス *",
    "labelPhone": "お電話番号 *",
    "labelService": "ご希望のセラピーメニュー *",
    "labelDate": "ご希望日 *",
    "labelTime": "ご希望の到着時間 *",
    "labelNotes": "気になる症状、ストレスの原因、食事のご要望など",
    "placeholderName": "お名前を入力してください",
    "placeholderEmail": "メールアドレスを入力してください",
    "placeholderPhone": "電話番号を入力してください",
    "placeholderNotes": "症状やお悩み、特別なご要望があればご自由にご記入ください（任意）",
    "errorFields": "* 印の付いた必須項目をすべて入力してください。",
    "submitting": "予約リクエストを送信しています...",
    "submit": "予約内容の確認へ進む",
    "loadingModalities": "セラピーメニューを読み込み中...",
    "pickSlot": "時間帯を選択してください...",
    "slot1": "08:00 AM - モーニングセッション",
    "slot2": "11:00 AM - レイトモーニングセッション",
    "slot3": "02:30 PM - アフタヌーンセッション",
    "slot4": "05:30 PM - イブニングセッション",

    "stepTherapy": "セラピー選択",
    "stepDate": "日程",
    "stepTime": "時間帯",
    "stepDetails": "お客様情報",
    "stepPayment": "お支払い",

    "selectTherapy": "サンクチュアリセラピーを選択",
    "emotionalEnergy": "感情と生体エネルギーの向上",
    "connectTherapist": "特別プランや個別カスタマイズについては、セラピストへお気軽にご相談ください。",
    "session": "セッション",
    "choose": "選択する",

    "selectDate": "セッション日を選択",
    "back": "戻る",
    "selectTimeSlot": "空き時間枠を選択",
    "selectedDate": "選択中の日程",
    "change": "変更する",
    "loadingSlots": "空き状況を確認中...",
    "booked": "予約済み",
    "selected": "選択中",
    "available": "予約可能",

    "enterDetails": "お客様情報の入力",
    "fullName": "お名前（フルネーム） *",
    "emailAddress": "メールアドレス *",
    "mobileNumber": "携帯電話番号 *",
    "namePlaceholder": "例: 山田 太郎",
    "otpPlaceholder": "6桁の認証コードを入力",
    "sendOtp": "認証コード送信",
    "sendingOtp": "送信中...",
    "verifyOtp": "認証する",
    "verifyingOtp": "認証中...",
    "resendOtp": "再送信",
    "emailVerified": "メールアドレスの認証が完了しました",
    "notesLabel": "現在の症状、ご相談事項、ご要望（任意）",
    "notesPlaceholder": "配慮が必要な点や気になる症状があればご記入ください...",
    "continueSummary": "予約概要へ進む",

    "healingSubtitle":
      "自然の療法が心身の内側から本来の調和を呼び覚ます、静謐な癒やしの空間。",

    "sunriseDewIntake": "朝露の目覚めセッション",
    "solarZenithSync": "太陽天頂の調律セッション",
    "afternoonStarlight": "午後の静謐な光セッション",
    "wayanadSunsetCalm": "ワイナード日没の平穏セッション",
    "dateNoLongerAvailable":
      "この日程は選択できません。本日以降の日付をお選びください。"
  },
  "contact": {
    "accessLines": "直通アクセス窓口",
    "council": "Dharaavedaカウンシルへのお問い合わせ",
    "desc": "大口スパイス輸送船の手配から、サンクチュアリでの個別治癒滞在プランの立案まで、専任担当者が丁寧にご案内いたします。",
    "exportDesk": "輸出物流デスク",
    "cargoAffairs": "商品取引および海上貨物",
    "sanctuaryAdmissions": "サンクチュアリ滞在受付",
    "healingReserves": "ホリスティックヒーリング予約",
    "responseRate": "専任担当者より原則24営業時間以内にご返信いたします。",
    "transmissionSealed": "送信完了",
    "transmissionDesc": "{name}様、メッセージを受け付けました。担当部門のアドバイザーよりまもなくご連絡いたします。",
    "sendAnother": "別のメッセージを送信する",
    "labelName": "お名前（フルネーム） *",
    "labelEmail": "メールアドレス *",
    "labelPhone": "ご連絡先電話番号",
    "labelMessage": "お問い合わせ内容・ご要望 *",
    "placeholderName": "例: 山田 太郎",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+81 90 1234 5678",
    "placeholderMessage": "大口貨物の仕様、セラピーのご希望、スケジュールに関するご質問などをご記入ください...",
    "submit": "メッセージを送信",
    "transmitting": "送信しています...",
    "errorFields": "必須項目をすべてご入力ください。",
    "addressLine1": "B 501 Springwood, Near HP Petrol Pump, Mharunji, Pune – 411057, Maharashtra, India",
    "addressLine2": "インド マハーラーシュトラ州 プネー、マルンジ、HPガソリンスタンド近く B 501 スプリングウッド (〒411057)",
    "otpSend": "認証コード送信",
    "otpSending": "送信中",
    "otpVerified": "認証済み",
    "otpHeading": "メールアドレスの確認",
    "otpSentMessage": "6桁の認証コードを次のアドレスへ送信しました:",
    "otpPlaceholder": "6桁のコードを入力",
    "otpVerify": "認証する",
    "otpVerifying": "認証中",
    "otpResend": "コード再送信",
    "otpRequired": "お問い合わせを送信する前に、メールアドレスのOTP認証を完了してください。",
    "phonePlaceholder": "電話番号を入力してください"
  },
  "testimonialTopics": {
    "backToWellness": "ウェルネスに戻る",
    "sectionLabel": "来訪者様の体験談",
    "pageTitle": "来訪者様の実体験と改善事例",
    "pageDescription":
      "気になるトピックをお選びいただき、その症状や分野に関する実際の体験談をご覧ください。",
    "scrollHint": "← スワイプまたはスクロールしてすべてのトピックを表示 →",

    "topics": Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_JA[topic] || topic])
    )
  },

  "testimonials": {
    "back": "戻る",
    "sectionLabel": "体験談・事例",
    "pageTitle": "来訪者様からのメッセージ",
    "pageDescription":
      "当社の自然療法セッションを体験された方々の生の声をご紹介します。",
    "storiesLabel": "来訪者ストーリー",
    "storiesTitle": "実体験に基づく回復の軌跡",
    "filterLabel": "トピックで絞り込む",
    "loading": "体験談を読み込み中...",
    "empty": "現在利用可能な体験談はありません。",
    "emptyTopic": "このトピックに関する体験談はまだ登録されていません。"
  },
  "product": {
    "extendedCatalogue": "製品総合カタログ",
    "premiumItems": "プレミアム厳選品",
    "viewProducts": "製品一覧を見る",
    "titleCatalogue": "製品カタログ",
    "modalCloseTitle": "カタログを閉じる",
    "aboutProduct": "製品について",
    "applications": "主な用途",
    "keyFeatures": "主な特徴",
    "shelfLifeStorage": "賞味期限と保管方法",
    "storage": "保管方法",
    "availableCurcuminGrades": "クルクミン含有規格グレード",
    "qualityTesting": "品質管理とラボ検査",
    "benefitsHighCurcumin": "高濃度クルクミンの有用性",
    "gradeApplications": "グレード別の用途",
    "benefits": "特長と利点",
    "metadataOrigin": "原産地",
    "metadataPurity": "純度",
    "metadataGrade": "等級・規格",
    "metadataPackaging": "梱包仕様",
    "availableCargo": "出荷可能ロット",
    "minOrder": "最小注文数量",
    "pricingModel": "価格体系",
    "sendInquiry": "お見積り・お問い合わせ",
    "close": "閉じる",
    "apedaCompliant": "APEDA規格準拠 輸出標準仕様",
    "inquiryBadge": "国際貿易お問い合わせ",
    "inquiryRequestQuote": "お見積もり依頼",
    "inquiryDirectAccess": "農産物輸出デスクへの直通窓口:",
    "inquirySuccessTitle": "見積もり依頼を受け付けました",
    "inquirySuccessDesc": "お問い合わせチケットを発行しました。24営業時間以内に担当者が仕様を確認の上ご連絡いたします。",
    "inquiryCloseWindow": "ウィンドウを閉じる",
    "inquiryLabelName": "お名前 *",
    "inquiryLabelEmail": "法人メールアドレス *",
    "inquiryLabelCompany": "貴社名・組織名",
    "inquiryLabelQuantity": "希望数量（トンなど） *",
    "inquiryPlaceholderName": "例: 田中 健一",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "例: 株式会社○○商事",
    "inquiryPlaceholderQuantity": "例: 5トン",
    "inquiryMessageLabel": "希望仕向港 / 特殊梱包のご要望",
    "inquiryPlaceholderMessage": "真空包装のご指定、希望仕向港（横浜港、神戸港など）、植物検疫証書のご要望をご記入ください...",
    "inquiryLoggingSpecs": "貨物仕様を登録中...",
    "inquirySubmit": "問い合わせを送信",
    "inquiryErrorFields": "必須項目をすべてご入力ください。",
    "more": "詳細を見る",
    "less": "閉じる",
    "availableForms": "提供可能な形状・形態",
    "spicesIntroduction": "Dharaaveda Global Eximでは、徹底した産地選定と工程管理により、すべての出荷において均一な高品質をお約束します。製品は厳格な衛生・品質管理基準のもとで加工され、関連する食品安全基準および輸出要件を満たす適切な試験と証明書を添付してお届けします。\n\nホールスパイスや芳香原料から微粉末に至るまで、加工・梱包・輸送の全工程を通じて自然な風味、アロマ、色調、栄養価を損なうことなくお届けします。",
    "sendingOtp": "送信中...",
    "verified": "認証済み ✓",
    "sendOtp": "認証コード送信",
    "orderType": "注文種別",
    "sampleOrder": "サンプル注文",
    "actualOrder": "本注文",
    "targetQuantity": "希望数量 (KG)",
    "minimumQuantityPlaceholder": "最小 1 kg",
    "phonePlaceholder": "電話番号を入力してください",
    "emailVerificationOtp": "メール認証コード (OTP)",
    "otpPlaceholder": "6桁のコードを入力",
    "verifyingOtp": "認証中...",
    "verifyOtp": "認証する",
    "emailVerified": "メール認証が完了しました"
  },
  "wellness": {
    "floatingCTAText": "セッションを予約",
    "heroBadge": "",
    "heroTitle": "内なる調和とバランスを見つける",
    "heroSubtitle": "心、感情、身体をやさしく整えるホリスティックケア",
    "heroDesc": "バッチフラワーレメディとレカノホ療法を通じて、感情の健やかさを育むパーソナライズされたアプローチをご体験ください。\n\nバッチフラワーセラピーは、ストレス、不安、恐れ、圧倒感、自信の低下など、日々の感情パターンを穏やかに見つめ直す時間を提供します。レカノホ療法は、深いリラクゼーションと心身の内なる調和をもたらす安らぎの体験です。\n\n立ち止まり、深く呼吸し、本来のあなた自身と再びつながりましょう。",
    "heroExploreBtn": "セラピーの詳細を見る",

    "modalitiesBadge": "パーソナライズド・ウェルネス",
    "modalitiesTitle": "ウェルネスサービス一覧",
    "modalitiesDesc": "提供中のウェルネスサービスをご覧いただき、ご希望に最も適したセッションをご相談ください。",
    "modalityNoServices": "現在利用可能なウェルネスサービスは準備中です。",
    "modalityTimelineTitle": "セッションの流れ",
    "modalityRequestBtn": "セッションを申し込む",
    "modalityResidence": "滞在型モダリティ",
    "bookingConsultation": "カウンセリングを予約",
    "scheduleHealingSession": "ヒーリングセッションを予約",
    "requestAppointment": "来訪予約を申し込む",
    "viewAllTestimonials": "すべての体験談を見る",
    "customizedSessionNote": "現在のプランや個別カスタマイズについては、セラピストへお気軽にご相談ください。",

    "testimonialsBadge": "お客様の声",
    "testimonialsTitle": "来訪者様から寄せられた体験談",
    "testimonialsNoData": "体験談は準備が整い次第掲載されます。",
    "ratingTitle": "顧客満足度評価",
    "ratingSub": "{count}件の体験談に基づく評価です。",
    "writeReview": "レビューを書く",

    "reviewsBadge": "クライアントレビュー",
    "reviewsTitle": "レビュー＆フィードバック",
    "reviewsDesc": "SNSや各種レビューチャネルに寄せられたお客様からの声をご紹介します。",
    "reviewsEmpty": "投稿されたレビュー画像はまだありません。",
    "reviewsExpand": "画像を拡大",
    "badgeWhatsapp": "WhatsAppレビュー",
    "badgeInstagram": "Instagramレビュー",

    "aboutBadge": "創設者＆ウェルネスプラクティショナー",
    "aboutPhilosophyTitle": "心身の調和へのアプローチ",
    "aboutDefaultRole": "創設者＆ウェルネスプラクティショナー",
    "aboutDefaultText": "ヴィクランティは、伝統的なウェルネス技法、レイキ、バッチフラワーセラピーに精通した自然療法プラクティショナーです。",
    "aboutDefaultPhilosophy": "私たちは、深いリラクゼーション、自己への気づき、そして個人の調和を育む空間づくりを大切にしています。",

    "faqBadge": "よくあるご質問",
    "faqTitle": "ウェルネスに関するFAQ",
    "faqDesc": "サービス内容、セッション形式、ご予約手続きに関するよくある質問にお答えします。",
    "faqItems": [
      {
        "question": "レカノホ療法とバッチフラワーセラピーはどのように選べばよいですか？",
        "answer": "初回カウンセリングの際に、お客様の目的やどのようなサポートをお求めかをお聞かせください。担当者が各サービスの特徴をご案内し、最適な選択をサポートいたします。"
      },
      {
        "question": "セッションは対面またはオンラインで受けられますか？",
        "answer": "サービス内容によって異なります。ご希望のセッションが対面またはオンラインのどちらで実施可能か、事前にチームへお問い合わせください。"
      },
      {
        "question": "ウェルネスセッションは西洋医療の治療と併用できますか？",
        "answer": "当社のウェルネスサービスは心身の健康を補完するものであり、医学的な診断や治療に代わるものではありません。医療上の懸念や治療の変更については、必ず専門医にご相談ください。"
      }
    ],

    "locationBadge": "サンクチュアリの所在地",
    "locationTitle": "ロケーションのご案内",
    "locationDesc": "当サンクチュアリはインド・ケーララ州ワイナードに位置しています。詳細なアクセス方法や現在受付中のセッションについてはお問い合わせください。",
    "locationBanner": "インド ケーララ州 ワイナード",

    "visitorEcho": "来訪者レビュー",
    "shareReview": "あなたの体験を共有してください",
    "feedbackGuideline": "サービスのさらなる向上のため、率直なご感想をお聞かせください。レビューは掲載前に確認させていただく場合があります。",
    "labelResonanceRating": "評価 *",
    "labelSilhouette": "プロフィール画像を選択（任意）",
    "placeholderReview": "セッションの感想や変化についてお聞かせください...",
    "btnSubmitReview": "レビューを送信",
    "btnDiscard": "破棄する",
    "reviewSuccessTitle": "レビューを受け付けました",
    "reviewSuccessDesc": "貴重な体験を共有いただきありがとうございます。レビューは内容確認後にサイトへ掲載されます。",
    "btnPerfect": "完了",
    "reviewTransmitting": "送信中...",
    "reviewNameLabel": "お名前（フルネーム） *",
    "reviewCityLabel": "お住まいの地域 / 国（任意）",
    "reviewAvatarLabel": "または画像URLを入力...",
    "reviewTitleDefault": "サンクチュアリ来訪者",
    "reviewErrorName": "お名前を入力してください",
    "reviewErrorContent": "レビュー本文を入力してください",
    "reviewErrorRating": "1〜5の星評価を選択してください",
    "serviceBookBtn": "相談を予約する",
    "serviceScheduleBtn": "ヒーリングを予約する",
    "serviceRequestBtn": "予約をリクエストする",

    "closeScheduler": "予約カレンダーを閉じる",
    "bookingLoading": "予約インターフェースを読み込み中...",

    "footerCtaEyebrow": "調和への旅を始める",
    "footerCtaTitle": "本来のバイブレーションを取り戻す準備はできましたか？",
    "footerCtaDesc": "バッチフラワーによる感情サポートから、臼井レイキによる深層アライメントまで、卓越した技術を持つプラクティショナーが本来の健やかな共鳴へと導きます。森の庭園サンクチュアリはお席に限りがございます。",
    "footerCtaButton": "ヒーリングセッションを予約",

    "reviewModalEyebrow": "来訪者の声",
    "reviewModalTitle": "サンクチュアリでの体験を共有",
    "reviewModalDesc": "皆様からのフィードバックは私たちのコミュニティの指針となります。モデレーターの承認後に反映されます。",

    "reviewCityPlaceholder": "例: 東京都 港区",
    "reviewMessagePlaceholder": "レビュー本文*",
    "reviewPhotoPlaceholder": "写真のURLを入力...",
    "reviewRatingSuffix": "星",

    "ratingSubtitle": "{count}件の承認済み体験談に基づく評価。",

    "aboutFounderName": "ドクター・ヴィクランティ",
    "aboutFounderRole": "創設者 ＆ レゾナンス・アルケミスト",
    "aboutFounderDescription": "生体エネルギー療法およびアダプトゲン植物に精通した家系に生まれ、西ガーツ山脈の伝統的指導者から知識を受け継いだ認定プラクティショナー。臼井式レイキおよびエドワード・バッチの伝統的フラワーセラピーの資格を有し、Dharaavedaのエネルギー再生プログラムを統括しています。",
    "aboutPhilosophyQuote": "真の癒やしとは、日々の喧騒と行動の狭間にある静寂の中に存在します。外から何かを加えるのではなく、認知のノイズや過剰な感覚刺激、生体の残留ストレスを一枚ずつ丁寧に解きほぐすことで、あなた本来の生命エネルギーが妨げられることなく巡り出します。",

    "scrollLeftLabel": "左へスクロール",
    "scrollRightLabel": "右へスクロール",

    "expandedReviewImageLabel": "体験談拡大プレビュー",
    "closeImagePreviewLabel": "プレビューを閉じる",
    "reviewMessageLabel": "レビュー本文 *"
  },
  "seo": {
    "homeTitle": "インド産スパイス・乾燥野菜粉末・パンチャガヴィヤ製品の製造輸出 | Dharaaveda",
    "homeDesc": "Dharaaveda Global Eximは、UAE、アメリカ、イギリス、シンガポール、マレーシアなどの世界各国のB2Bバイヤー向けに、輸出品質のインド産スパイス、乾燥フルーツパウダー、モリンガ製品、パンチャガヴィヤ堆肥、牛糞アイドル、ディヤ、ホーマ資材を供給しています。",
    "exportTitle": "インド産乾燥フルーツパウダー供給・輸出業者 | スプレードライ＆フリーズドライ | Dharaaveda",
    "exportDesc": "食品・飲料・B2B産業向けに、乾燥フルーツパウダー、微粉末、スプレードライおよびフリーズドライ果実原料、モリンガ葉粉末、各種スパイス、伝統的パンチャガヴィヤ製品を世界へお届けします。",
    "exportKeywords": "乾燥フルーツパウダー インド供給業者, フルーツパウダー 輸出, 大口フルーツパウダー, スプレードライフルーツパウダー, フリーズドライフルーツパウダー, モリンガパウダー 輸出, パンチャガヴィヤ製品 輸出, ゴーマヤ製品, インド ハヴァン・サマグリ, スパイス 輸出 インド",
    "wellnessTitle": "心身の再生を促す量子サンクチュアリ＆セラピー | DharaAveda",
    "wellnessDesc": "インド・ケーララ州ワイナードの静寂なサンクチュアリで、臼井レイキ、バッチフラワー相談、432Hzサウンドセラピーを体験。",
    "bookingTitle": "アライメント滞在セッションのご予約 | DharaAveda",
    "bookingDesc": "レイキアライメント、バッチフラワーカウンセリング、深層サウンドヒーリングのプライベートセッションをご予約ください。",
    "contactTitle": "輸出・貿易デスクへのお問い合わせ | Dharaaveda Global Exim",
    "contactDesc": "大口輸出注文、オーダーメイド梱包、世界各国への流通に関するお問い合わせはこちら。"
  },
  "products": {
    "categories": {
      "spices": {
        "title": "スパイス＆調味料",
        "desc": "ホールスパイス • スパイスパウダー • フレーク • 顆粒 • マサラブレンド • カスタム調味料 • 大口＆輸出供給。微生物学的安全基準を満たすヴェーダ品質のアロマ、辛味スパイス、料理用粉末。"
      },
      "veg_powders": {
        "title": "乾燥野菜パウダー",
        "desc": "大自然の恵みを卓越した技術で凝縮\n\nDharaaveda Global Eximは、厳選された新鮮な野菜から高度な乾燥技術を用いて製造されたプレミアム乾燥野菜パウダーをお届けします。天然の色、アロマ、風味、栄養素を損なうことなく保持し、幅広い食品加工および産業用途に最適です。"
      },
      "fruit_powders": {
        "title": "乾燥フルーツパウダー",
        "desc": "インド産乾燥フルーツパウダー供給・輸出業者 | ファインパウダー、スプレードライ＆フリーズドライ\n\nDharaaveda Global Eximは、世界各地の食品、飲料、健康食品産業向けに、乾燥フルーツパウダー、微粉末、スプレードライおよびフリーズドライ果汁原料、スムージーミックスを供給しています。"
      },
      "moringa": {
        "title": "モリンガ製品",
        "desc": "インド産モリンガ製品供給・輸出業者\n\nDharaaveda Global Eximは、食品、飲料、健康補助食品、パーソナルケア産業のグローバルB2Bバイヤー向けに、輸出品質のモリンガ葉粉末、フレーク、ティー、種子、種子粉末、モリンガシードオイルを供給しています。"
      },
      "seeds": {
        "title": "シード（種子）カテゴリー",
        "desc": "Dharaaveda Global Eximは、インド各地の信頼できる農場から直接調達されたプレミアム輸出品質の種子を提供しています。全ロットで徹底的なクリーニング、選別、衛生的な梱包を行い、高純度、鮮度、国際輸出基準およびAPEDA規格への準拠をお約束します。"
      },
      "dehydrated_veg": {
        "title": "乾燥野菜",
        "desc": "インドの信頼できる供給元から調達された高品質乾燥野菜。野菜本来の風味、色彩、香りを損なわないよう細心の注意を払って加工されています。食品加工会社、外食産業（HoReCa）、卸売業者、海外バイヤーに最適です。"
      },
      "dehydrated_fruits": {
        "title": "乾燥フルーツ",
        "desc": "Dharaaveda Global Eximは、果実特有の風味、香り、色彩、利便性を保ちつつ長期保存が可能な、厳選された乾燥フルーツを提供しています。"
      },
      "panchgavya": {
        "title": "パンチャガヴィヤ＆ゴーマヤ製品",
        "desc": "パンチャガヴィヤ＆牛糞（ゴーマヤ）製品 インド供給・輸出業者 | UAE • アメリカ • イギリス • シンガポール • マレーシア\n\nDharaaveda Global Eximは、牛糞堆肥、バイオ酵素、有機肥料、パンチャガヴィヤ堆肥、ゴーマヤ神像、ゴーマヤディヤ、ホーマ用牛糞薪、ハヴァン・サマグリ、パンチャガヴィヤ・ドゥープ香、サンプラーニ香、アガルバッティなど、伝統的な牛由来エコ製品の製造・輸出を行っています。海外バイヤー向け特注パッケージ、バルク注文に対応しています。"
      }
    },
    "items": {
      /* ==================== 1. SPICES & SEASONINGS ==================== */
      "s-turmeric": {
        "name": "ターメリックパウダー（ウコン粉末）",
        "desc": "厳選された原料を用い、クルクミン含有量に応じたグレード展開を行うインド産高級ターメリックパウダー。食品、サプリメント、健康食品、オーガニック製品に最適です。",
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（名産地より直接調達）",
          "availableForms": ["微粉末", "ホールターメリックフィンガー", "研磨済みフィンガー", "顆粒", "カスタムメッシュサイズ"],
          "packaging": "25kg / 50kg 食品用袋 • インナーライナー付きPP袋 • クラフト紙袋 • PBおよびバルク出荷",
          "purity": "100%オーガニック＆ラボ検査済み（クルクミン、残留農薬、重金属、アフラトキシン、微生物、水分検査COA発行）",
          "grade": "標準グレード（クルクミン3.5%+） • プレミアム高クルクミン（クルクミン7%+）",
          "minOrder": "100キログラム"
        },
        "details": {
          "about": "当社のターメリックパウダーは、高品質なウコン根茎から衛生的な環境下で製造され、天然の色合い、豊かな香り、ターメリック特有の有効成分を保持しています。",
          "availableCurcuminGrades": "• 標準グレード: クルクミン3.5%以上\n• プレミアム高クルクミングレード: クルクミン7%以上\n（正確なクルクミン含有量はロットごとの検査成績書/COAにて証明されます）",
          "qualityTesting": "輸出向け要件として以下の項目を検査可能です:\n• クルクミン含有量\n• 残留農薬\n• 重金属\n• アフラトキシン\n• 微生物パラメータ\n• 水分率\n• 輸入国の基準に応じた検査項目\nバイヤーの仕様に基づき、COAおよび輸出コンプライアンス書類を添付して納品いたします。",
          "benefitsHighCurcumin": "ウコンには天然のクルクミノイドが含まれ、その主成分がクルクミンです。高クルクミンのターメリックは、これらの有用成分を高濃度に含んでいます。",
          "gradeApplications": "• 標準ターメリックパウダー（クルクミン3.5%+）: 一般食品、スパイスブレンド、調味料、ソース、スナック菓子\n• プレミアム高クルクミン（クルクミン7%+）: 機能性食品およびサプリメント製剤原料"
        }
      },
      "s-redchilli": {
        "name": "レッドチリパウダー（唐辛子粉末）",
        "desc": "世界の厨房向けに、深い赤色と調整可能な辛味強度を提供するグントゥール・サンナム産レッドチリパウダー。",
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド グントゥール地方",
          "availableForms": ["微粉末", "中挽き", "粗挽き", "カスタムメッシュサイズ"],
          "packaging": "25kg多層クラフト紙袋 • オーダーメイド大口および小売用包装対応",
          "purity": "アフラトキシンおよびスーダン色素不検出",
          "grade": "カシミール・ブライトレッド選別品",
          "minOrder": "500キログラム"
        }
      },
      "s-coriander": {
        "name": "コリアンダーパウダー",
        "desc": "厳選された高級コリアンダーシードから製造され、豊かな芳香と本物の風味、均一な品質をお届けします。食品メーカー、スパイスブレンダー、世界各国のバイヤーに最適です。",
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド ラージャスターン州＆マディヤ・プラデーシュ州",
          "availableForms": ["微粉末", "粗挽き粉末", "ホールコリアンダーシード"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "輸出規格品 • 機械選別清浄品",
          "minOrder": "500キログラム"
        }
      },
      "s-cumin": {
        "name": "クミンパウダー",
        "desc": "厳選された高品質クミンシードから微粉砕され、豊かな大地の香り、温かみのある風味、自然な鮮度をお届けします。スパイスブレンド、シーズニング、食品加工、国際輸出市場で幅広く使用されています。",
        "details": {
          "applications": "• 食品加工\n• スパイスブレンド\n• シーズニング\n• レトルト食品\n• 各種ソース\n• スナック菓子"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド グジャラート州＆ラージャスターン州",
          "availableForms": ["微粉末", "中挽き", "カスタムメッシュサイズ"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "輸出規格品",
          "minOrder": "100キログラム"
        }
      },
      "s-blackpepper": {
        "name": "ブラックペッパー（黒胡椒）",
        "desc": "際立つアロマ、鋭い辛味、力強い風味で知られる厳選された高級黒胡椒実。調味料、スパイスブレンド、食品加工、医薬品原料、国際輸出市場に最適です。",
        "details": {
          "applications": "• 食品加工\n• スパイスブレンド\n• シーズニング\n• マリネ調味液\n• 医薬品原料\n• 健康食品・サプリメント"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド ケーララ州＆カルナータカ州",
          "availableForms": ["ホール黒胡椒", "クラック（粗砕き）", "グラウンド（粉末）", "粗挽き"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "NABLラボ検査済み • バイヤー指定の水分率",
          "grade": "輸出規格品",
          "minOrder": "100キログラム"
        }
      },
      "s-cardamom": {
        "name": "カルダモン",
        "desc": "インドの有名なスパイス産地から丁寧に調達された高級グリーンカルダモン。豊かな香り、独特の風味、鮮やかな自然の緑色を誇ります。製菓、飲料、医薬品、輸出用に最適です。",
        "details": {
          "applications": "• 食品加工\n• スパイスブレンド\n• ベーカリー\n• 製菓・スイーツ\n• 各種飲料・チャイ\n• 医薬品原料\n• アーユルヴェーダ処方"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド ケーララ州イドゥッキ",
          "availableForms": ["ホールグリーンカルダモン", "カルダモンシード（種子）", "カルダモンパウダー"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "ボールド・グリーンカルダモン（大粒選別品）",
          "minOrder": "200キログラム"
        }
      },
      "s-cloves": {
        "name": "クローブ（丁子）",
        "desc": "豊かなアロマ、濃厚な風味、天然の精油含有量を重視して選別された高級クローブ。衛生的に加工され、料理、医薬品、輸出用に最適です。",
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド ケーララ州＆タミル・ナードゥ州",
          "availableForms": ["クローブパウダー", "クローブピース（砕き）"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "手選別ホールクローブ",
          "minOrder": "200キログラム"
        }
      },
      "s-cinnamon": {
        "name": "シナモン（肉桂）",
        "desc": "厳選された産地から調達された高級シナモン。天然の甘いアロマ、温かみのある風味、卓越した品質を備えています。製パン、飲料、医薬品、国際輸出用途に最適です。",
        "details": {
          "applications": "• 食品加工\n• ベーカリー\n• 製菓\n• 飲料\n• スパイスブレンド\n• 医薬品原料\n• アーユルヴェーダ"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド ケーララ州＆タミル・ナードゥ州",
          "availableForms": ["ホールクイル（棒状）", "ブロークンクイル", "シナモンパウダー", "シナモンチップス"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "極上アルバクイル等級",
          "minOrder": "500キログラム"
        }
      },
      "s-nutmeg": {
        "name": "ナツメグ（肉荳蔲）",
        "desc": "厳選されたスパイス産地から調達された高品質ナツメグ。豊かなアロマ、温かみのある風味、自然な鮮度を備えています。製菓、ベーカリー、飲料、医薬品、ウェルネス用途に最適です。",
        "details": {
          "applications": "• 食品加工\n• ベーカリー\n• 製菓\n• 飲料\n• スパイスブレンド\n• 医薬品原料\n• アーユルヴェーダ"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド ケーララ州",
          "availableForms": ["ホールナツメグ", "ナツメグパウダー", "クラックナツメグ"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "輸出規格ホールナツメグ",
          "minOrder": "100キログラム"
        }
      },
      "s-staranise": {
        "name": "八角（スターアニス）",
        "desc": "星のような美しい形状と甘くアニスに似た独特の芳香を持つ高級スパイス。料理、ハーブ製品、飲料、医薬品、エッセンシャルオイル用途に最適です。",
        "details": {
          "applications": "• 料理用\n• スパイスブレンド\n• ハーブ製品\n• 飲料\n• 医薬品原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド アルナーチャル・プラデーシュ州および北東部",
          "availableForms": ["ホール（原形）", "ブロークン（割れ）", "パウダー（粉末）"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "輸出規格ホールスターアニス",
          "minOrder": "100キログラム"
        }
      },
      "s-fennel": {
        "name": "フェンネルシード（ウイキョウ）",
        "desc": "インド最良の産地から厳選された高級フェンネルシード。自然な甘いアロマ、清涼感のある風味、鮮やかな緑色が特長です。製菓、飲料、医薬品、ウェルネス用途に最適です。",
        "details": {
          "applications": "• 食品加工\n• スパイスブレンド\n• ベーカリー\n• 製菓\n• 飲料\n• ハーブ製品\n• アーユルヴェーダ"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド ラージャスターン州＆グジャラート州",
          "availableForms": ["ホールフェンネルシード", "フェンネルパウダー", "粗砕きフェンネル"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "輸出規格グリーンフェンネルシード",
          "minOrder": "100キログラム"
        }
      },
      "s-mustard": {
        "name": "マスタードシード（芥子菜の種）",
        "desc": "インドの主要産地から丁寧に調達された高級マスタードシード。豊かなアロマ、刺激的な辛味、優れた品質を誇ります。",
        "details": {
          "applications": "• 食品加工\n• スパイスブレンド\n• ピクルス・漬物\n• 調味料・マスタードペースト\n• 搾油用原料\n• 各種シーズニング"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド ラージャスターン州＆ウッタル・プラデーシュ州",
          "availableForms": ["ホールマスタードシード", "マスタードパウダー", "粗砕きマスタード"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "輸出規格ホールマスタードシード",
          "minOrder": "100キログラム"
        }
      },
      "s-bayleaves": {
        "name": "ベイリーフ（月桂樹の葉 / インド産テージパッタ）",
        "desc": "厳選された産地から調達された高級ベイリーフ。独特の芳香、穏やかなウッディ系の風味、自然な鮮度を備えています。スープ、カレー、米料理、食品加工に最適です。",
        "details": {
          "applications": "• 食品加工\n• スパイスブレンド\n• スープ類\n• カレー料理\n• ビリヤニ・米料理\n• シーズニング\n• ハーブ製品"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド ウッタラーカンド州＆ヒマーチャル・プラデーシュ州",
          "availableForms": ["ホールベイリーフ", "クラッシュベイリーフ", "ベイリーフパウダー"],
          "packaging": "25kg多層クラフト紙袋 • カスタム大口包装",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "輸出規格品",
          "minOrder": "100キログラム"
        }
      },
      "s-garammasala": {
        "name": "ガラムマサラ",
        "desc": "厳選されたホールスパイスを熟練の技でブレンドし、芳醇なアロマ、調和のとれた風味、本物の味わいを実現した高級ガラムマサラ。一般家庭、食品加工、レストラン、輸出市場に最適です。",
        "details": {
          "applications": "• 煮込み料理・カレー\n• グレイビーソース\n• マリネ調味液\n• スナック類\n• レトルト食品\n• 工業用食品加工"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "粗挽きブレンド", "特注カスタムブレンド"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアムスパイスブレンド",
          "minOrder": "100キログラム"
        }
      },
      "s-mixedspice": {
        "name": "ミックススパイスブレンド",
        "desc": "厳選されたスパイスをブレンドし、安定したアロマ、本格的な風味、優れた品質をお届けする高級ミックススパイス。食品メーカー、レストラン、小売ブランド、輸出向けに最適です。",
        "details": {
          "applications": "• 食品加工\n• 料理用シーズニングミックス\n• マリネ液\n• スナック菓子\n• 各種ソース\n• 外食・ケータリング産業"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "粗挽きブレンド", "カスタム仕様ブレンド"],
          "packaging": "25kg多層クラフト紙袋 • バルク、小売、PB（OEM）包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアムスパイスブレンド",
          "minOrder": "100キログラム"
        }
      },
      "s-kalamasala": {
        "name": "カーラーマサラ（伝統黒マサラ）",
        "desc": "マハーラーシュトラ州に古くから伝わる伝統的な製法に基づき、厳選されたホールスパイスを丁寧に焙煎・ブレンドした本格黒マサラ。深い焙煎香、豊かなコク、バランスのとれた辛味が特徴で、増量剤や添加物は一切使用していません。",
        "details": {
          "applications": "• マハーラーシュトラ風カレーおよびグレイビー\n• 野菜料理全般\n• ミサル、ウサル、ズンカ\n• ワダパーヴなどストリートフード\n• プラオおよびライス料理\n• ダール・豆料理\n• レストラン・ホテル厨房\n• レトルト食品製造\n• スパイスブレンド原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド マハーラーシュトラ州",
          "availableForms": ["微粉末", "中挽き", "カスタムメッシュサイズ"],
          "packaging": "小売およびバルク包装: 20g • 50g • 100g • 200g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg",
          "purity": "純正本格スパイスブレンド • 増量剤・混ぜ物不使用",
          "grade": "プレミアム食品グレード • 輸出規格 • 産業用グレード",
          "minOrder": "200キログラム"
        }
      },

      /* ==================== 2. DEHYDRATED VEGETABLE POWDERS ==================== */
      "vp-beetroot": {
        "name": "ビーツパウダー（赤ビート粉末）",
        "desc": "厳選された赤ビーツから製造され、鮮やかな自然の赤色、豊かな風味、卓越した品質を備えた高級ビーツパウダー。飲料、ベーカリー、サプリメント、健康食品、天然着色料として最適です。",
        "details": {
          "applications": "• 健康食品\n• 飲料\n• スムージー\n• ベーカリー\n• 食品加工\n• サプリメント\n• 天然着色料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタムメッシュサイズ"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "vp-tomatopowder": {
        "name": "トマトパウダー",
        "desc": "厳選された完熟トマトを脱水乾燥し、微粉末化。トマト本来の鮮やかな色彩、風味、アロマ、栄養価を損なうことなく保持した高品質パウダー。食品製造および商業用途に最適です。",
        "details": {
          "applications": "• スープ類\n• 各種ソース\n• ケチャップ原料\n• シーズニング\n• スナック菓子\n• インスタント食品\n• グレイビー\n• レトルト食品\n• ベーカリー製品\n• サプリメント製剤"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタムメッシュサイズ"],
          "packaging": "1kg • 5kg • 10kg • 20kg • 25kg • カスタム包装",
          "purity": "100%純粋トマトパウダー – 人工着色料、香料、保存料不使用",
          "grade": "食品グレード / 輸出品質",
          "minOrder": "100キログラム"
        }
      },
      "vp-potato": {
        "name": "ポテトパウダー（馬鈴薯粉末）",
        "desc": "厳選されたジャガイモから製造され、滑らかな質感、自然な風味、優れた安定性を誇る高品質ポテトパウダー。スープ、ソース、スナック、製パン、食品加工原料に最適です。",
        "details": {
          "applications": "• 食品加工\n• スープ類\n• ソース・とろみ付け\n• スナック菓子\n• ベーカリー\n• インスタントミックス\n• レトルト食品"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタムメッシュサイズ"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "vp-garlic": {
        "name": "ガーリックパウダー（大蒜粉末）",
        "desc": "厳選されたニンニクの鱗茎から製造され、力強いアロマ、本格的な風味、優れた品質を備えた高級ガーリックパウダー。シーズニング、ソース、スナック、食品加工に最適です。",
        "details": {
          "applications": "• 食品加工\n• シーズニング\n• スパイスブレンド\n• 各種ソース\n• スナック菓子\n• レトルト食品\n• ベーカリー"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "粗挽き粉末", "カスタムメッシュサイズ"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "vp-ginger": {
        "name": "ジンジャーパウダー（生姜粉末）",
        "desc": "厳選された生姜根茎から製造され、豊かな香り、温かみのある辛味、自然な鮮度を備えた高品質ジンジャーパウダー。飲料、製パン、サプリメント、スパイスブレンドに最適です。",
        "details": {
          "applications": "• 食品加工\n• 飲料・ジンジャーエール・紅茶\n• ベーカリー・ジンジャーブレッド\n• スパイスブレンド\n• シーズニング\n• サプリメント\n• アーユルヴェーダ"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "粗挽き粉末", "カスタムメッシュサイズ"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "vp-onion": {
        "name": "オニオンパウダー（玉ねぎ粉末）",
        "desc": "厳選されたタマネギから製造され、豊かな甘みとアロマ、本格的な風味を持つ高品質オニオンパウダー。スープ、ソース、シーズニング、スナック、食品加工に最適です。",
        "details": {
          "applications": "• 食品加工\n• シーズニング\n• スパイスブレンド\n• スープ類\n• ソース・ドレッシング\n• スナック菓子\n• レトルト食品"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "粗挽き粉末", "カスタムメッシュサイズ"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "vp-spinach": {
        "name": "ほうれん草パウダー",
        "desc": "厳選された新鮮なほうれん草の葉を低温乾燥し微粉末化。自然な鮮緑色、栄養素、青々とした香りを保持しています。鉄分、食物繊維、ビタミン、天然葉緑素が豊富で、製菓、サプリメント、健康食品に最適です。",
        "details": {
          "applications": "• サプリメント＆健康補助食品\n• スムージー＆機能性飲料\n• スープ＆ソース\n• ベーカリー＆製菓製品\n• パスタ、麺類、即席食品\n• シーズニング＆スパイスブレンド\n• インスタント食品ミックス"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタムメッシュサイズ"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "vp-carrot": {
        "name": "キャロットパウダー（人参粉末）",
        "desc": "新鮮な人参を衛生的に加工・低温乾燥し微粉末化。自然なオレンジ色、甘み、栄養価を忠実に保持しています。天然ベータカロテンが豊富で、食品、飲料、離乳食、製パン業界で幅広く利用されています。",
        "details": {
          "applications": "• 健康補助食品＆サプリメント\n• スープ＆各種ソース\n• ベーカリー＆製菓材料\n• インスタント食品ミックス\n• 離乳食・ベビーフード処方\n• スムージー＆機能性飲料\n• パスタ、麺類、スナック菓子\n• シーズニング＆レトルト食品"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタムメッシュサイズ"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "vp-cabbage": {
        "name": "キャベツパウダー",
        "desc": "厳選された新鮮なキャベツを衛生的に加工・低温乾燥し微粉末化。自然な風味、色彩、栄養素を保持しており、スープ、シーズニング、即席麺、健康食品に幅広く使用されています。",
        "details": {
          "applications": "• スープ＆各種ソース\n• シーズニング＆スパイスブレンド\n• 即席食品ミックス\n• レトルト食品\n• ベーカリー製品\n• スナック菓子\n• 健康食品処方\n• パスタ、即席麺"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタムメッシュサイズ（指定可能）"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "vp-moringa": {
        "name": "ドラムスティック（モリンガ莢）パウダー",
        "desc": "新鮮なモリンガの果莢（ドラムスティック）を衛生的に加工・低温乾燥し微粉末化。自然な風味、色合い、豊富なミネラルと栄養素を保持しています。食品加工、サプリメント、健康食品に最適です。",
        "details": {
          "applications": "• スープ＆ソース類\n• シーズニング＆スパイスミックス\n• 即席食品ミックス\n• レトルト食品\n• ベーカリー製品\n• スナック菓子\n• 機能性食品処方"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタムメッシュサイズ（指定可能）"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "vp-greenchilli": {
        "name": "グリーンチリパウダー（青唐辛子粉末）",
        "desc": "新鮮な青唐辛子を低温乾燥し微粉末化。青唐辛子特有の鮮烈な辛味、鮮やかな緑色、爽やかなアロマを忠実に保っています。シーズニング、スナック、即席麺、食品加工に最適です。",
        "details": {
          "applications": "• スープ＆ソース類\n• シーズニング＆スパイスブレンド\n• 即席食品ミックス\n• レトルト食品\n• ベーカリー＆総菜製品\n• スナック菓子製造\n• 冷凍食品＆加工食品"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタムメッシュサイズ（指定可能）"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "vp-corianderleaf": {
        "name": "コリアンダーリーフパウダー（パクチー粉末）",
        "desc": "新鮮なコリアンダー（パクチー/シラントロ）の生葉を低温乾燥し微粉末化。鮮やかな緑色、爽やかな香り、栄養素を保持しています。シーズニング、ソース、スープ、料理の仕上げに最適です。",
        "details": {
          "applications": "• スープ＆各種ソース\n• シーズニング＆スパイスブレンド\n• 即席食品ミックス\n• レトルト食品\n• スナック菓子\n• マリネ液＆ドレッシング\n• 食品加工全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタムメッシュサイズ（指定可能）"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "vp-mintpowder": {
        "name": "ミントパウダー（ハッカ粉末）",
        "desc": "天日および低温乾燥されたミント葉を微粉砕。特有の清涼感あふれるアロマと風味を保持しています。飲料、ハーブティー、シーズニング、チャツネ、ウェルネス製品に最適です。",
        "details": {
          "applications": "• 食品用調味料\n• スパイスブレンド\n• 各種飲料\n• ハーブティー\n• チャツネ\n• ソース類\n• スナック菓子\n• ベーカリー製品\n• 健康食品・ウェルネス処方"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "中挽き", "カスタムメッシュサイズ"],
          "packaging": "100g • 250g • 500g • 1kg • 10kg • 20kg • 25kg • カスタム包装",
          "purity": "100%純粋ミントパウダー – 人工着色料、香料、保存料無添加",
          "grade": "食品グレード / 輸出品質",
          "minOrder": "100キログラム"
        }
      },

      /* ==================== 3. DEHYDRATED FRUIT POWDERS ==================== */
      "fp-banana": {
        "name": "バナナパウダー",
        "desc": "厳選された完熟バナナを衛生的に乾燥・微粉砕。自然な甘み、豊かなアロマ、栄養価を保持しています。飲料、製菓、シリアル、離乳食、サプリメントに広く使用されています。",
        "details": {
          "applications": "• 健康補助食品＆サプリメント\n• 離乳食＆ベビーフード\n• スムージー＆機能性飲料\n• ベーカリー＆製菓製品\n• 乳製品＆アイスクリーム\n• 即席食品ミックス\n• 朝食シリアル\n• 食品加工全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタムメッシュサイズ（指定可能）"],
          "packaging": "25kg多層クラフト紙袋 • カスタムバルクおよび小売包装対応",
          "purity": "プレミアム輸出品質 • 衛生加工品",
          "grade": "プレミアム食品グレード",
          "minOrder": "100キログラム"
        }
      },
      "fp-mango": {
        "name": "マンゴーパウダー",
        "desc": "完熟マンゴーから衛生的に加工・乾燥されたプレミアム果汁粉末。トロピカルなアロマ、鮮やかな黄金色、濃厚な甘酸っぱさを保持しています。飲料、デザート、製菓、健康食品に最適です。",
        "details": {
          "applications": "• 飲料＆スムージーミックス\n• ベーカリー＆製菓材料\n• 乳製品＆アイスクリーム\n• 健康補助食品＆サプリメント\n• 即席食品ミックス\n• デザート＆レトルト食品\n• 朝食シリアル\n• 食品加工全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド ラトナギリおよび南インド果樹園",
          "availableForms": ["微粉末", "カスタムメッシュサイズ（指定可能）"],
          "packaging": "段ボール箱入りアルミ真空フォイル包装",
          "purity": "100%オーガニック果汁ピューレからのスプレードライ品",
          "grade": "食品・飲料グレード A",
          "minOrder": "100キログラム"
        }
      },
      "fp-pineapple": {
        "name": "パイナップルパウダー",
        "desc": "完熟パイナップルをスプレードライ加工し、トロピカルな風味、黄金色、ビタミンCとブロメライン酵素を保持した高品質パウダー。飲料、サプリメント、製菓に最適です。",
        "details": {
          "applications": "• 飲料＆スムージーミックス\n• 健康補助食品＆サプリメント\n• ベーカリー＆製菓製品\n• 乳製品＆アイスクリーム\n• インスタント食品ミックス\n• フルーツデザート\n• 朝食シリアル\n• 食品加工全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド ケーララ州および北東部",
          "availableForms": ["スプレードライ微粉末", "フリーズドライパウダー（リクエスト対応）", "カスタムメッシュサイズ"],
          "packaging": "ポリエチレン内袋付き25kg多層クラフト紙袋 • 大口輸出用アルミ箔真空包装 • 個別包装対応",
          "purity": "100%純粋パイナップル果汁粉末 • 着色料・保存料・加糖なし",
          "grade": "プレミアム食品＆飲料グレード",
          "minOrder": "100キログラム"
        }
      },
      "fp-papaya": {
        "name": "パパイヤパウダー",
        "desc": "完熟パパイヤから作られた高品質乾燥パウダー。自然なオレンジ色、フルーティーなアロマ、消化酵素パパインなどの栄養特性を保持しています。",
        "details": {
          "applications": "• 食品＆飲料調合原料\n• スムージー、シェイク、健康飲料\n• ベーカリー＆製菓製品\n• デザートおよび即席ミックス\n• ソース、ドレッシング、シーズニング\n• サプリメント＆機能性食品原料\n• 食品原料および工業用途"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "粒子サイズ指定可能", "バルク / PB包装対応"],
          "packaging": "• 100g / 250g / 500g / 1kg 小売パウチ • 5kg / 10kg / 20kg / 25kg 大口パック • 食品用ラミネート袋",
          "purity": "100%純粋パパイヤパウダー • 着色料・保存料不使用",
          "grade": "食品グレード / 輸出グレード",
          "minOrder": "100キログラム"
        }
      },
      "fp-guava": {
        "name": "グアバパウダー",
        "desc": "完熟グアバからスプレードライ加工された高品質パウダー。天然のビタミンCと食物繊維を豊富に含み、飲料、スムージー、製菓、乳製品に最適です。",
        "details": {
          "applications": "• 飲料＆スムージーミックス\n• 健康補助食品＆サプリメント\n• ベーカリー＆製菓製品\n• 乳製品＆アイスクリーム\n• 即席食品ミックス\n• フルーツデザート\n• 朝食シリアル\n• 機能性食品＆食品加工"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（マハーラーシュトラ州＆アーンドラ・プラデーシュ州）",
          "availableForms": ["スプレードライ微粉末", "フリーズドライパウダー（指定可能）", "カスタムメッシュサイズ"],
          "packaging": "ポリエチレン内袋付き25kg多層クラフト紙袋 • 大口輸出用アルミ箔真空包装 • 個別包装対応",
          "purity": "100%純粋グアバ果汁粉末 • 着色料・保存料・加糖なし",
          "grade": "プレミアム食品＆飲料グレード",
          "minOrder": "500キログラム"
        }
      },
      "fp-pomegranate": {
        "name": "ポメグラネート（ザクロ）パウダー",
        "desc": "完熟ザクロからスプレードライ加工された鮮やかなルビーレッドの果汁粉末。ポリフェノール、抗酸化物質、ビタミンCが豊富で、飲料、サプリメント、機能性食品に最適です。",
        "details": {
          "applications": "• 飲料＆スムージーミックス\n• 健康補助食品＆サプリメント\n• ベーカリー＆製菓製品\n• 乳製品＆アイスクリーム\n• 即席食品ミックス\n• フルーツデザート\n• 朝食シリアル\n• 食品加工全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（マハーラーシュトラ州＆グジャラート州）",
          "availableForms": ["スプレードライ微粉末", "フリーズドライパウダー（指定可能）", "カスタムメッシュサイズ"],
          "packaging": "ポリエチレン内袋付き25kg多層クラフト紙袋 • 大口輸出用アルミ箔真空包装 • 個別包装対応",
          "purity": "100%純粋ザクロ果汁粉末 • 着色料・保存料・加糖なし",
          "grade": "プレミアム食品＆飲料グレード",
          "minOrder": "100キログラム"
        }
      },
      "fp-amla": {
        "name": "アムラパウダー（インドスグリ粉末）",
        "desc": "新鮮な生のアムラ果実から製造された高品質アムラパウダー。特有の心地よい酸味、天然の高濃度ビタミンC、抗酸化ポリフェノールを豊富に含んでいます。",
        "details": {
          "applications": "• 健康飲料＆ウェルネスドリンク\n• スムージー＆機能性飲料ミックス\n• アーユルヴェーダ＆ハーブ処方\n• サプリメント＆栄養補助食品\n• ハーブティー＆即席ミックス\n• スキンケア＆ヘアケア化粧品原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末アムラ", "粒子サイズ指定可能", "大口およびPB供給対応"],
          "packaging": "100g / 250g / 500g / 1kg 小売パウチ • 5kg / 10kg / 20kg / 25kg 大口パック • 食品用ラミネート袋 • インナーライナー付きクラフト紙袋",
          "purity": "100%純粋アムラパウダー — 着色料、香料、保存料一切無添加",
          "grade": "食品グレード / 輸出グレード（カスタム仕様対応）",
          "minOrder": "100キログラム"
        }
      },
      "fp-strawberry": {
        "name": "ストロベリーパウダー（苺粉末）",
        "desc": "新鮮な苺から作られた高品質ストロベリーパウダー。苺特有の甘酸っぱいアロマ、華やかな色彩、自然な果実味を保持しています。製菓、アイスクリーム、飲料に最適です。",
        "details": {
          "applications": "• スムージー、シェイク＆健康飲料\n• インスタント飲料ミックス\n• ベーカリー＆製菓製品\n• ケーキ、ビスケット、焼き菓子\n• アイスクリーム、ヨーグルト、乳製品\n• チョコレート＆デザートトッピング\n• シリアル、グラノーラ、栄養バー\n• ソース、フィリング、フルーツプレパレーション\n• 機能性食品原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（マハーバレーシュワル果樹園）",
          "availableForms": ["微粉末ストロベリー", "粒子サイズ指定可能", "大口およびPB供給対応"],
          "packaging": "100g / 250g / 500g / 1kg 小売パウチ • 5kg / 10kg / 20kg / 25kg 大口パック • 食品用ラミネート袋 • インナーライナー付きクラフト紙袋",
          "purity": "100%ストロベリーパウダー — 着色料、香料、保存料一切無添加",
          "grade": "食品グレード / 輸出グレード（カスタム仕様対応）",
          "minOrder": "100キログラム"
        }
      },
      "fp-apple": {
        "name": "アップルパウダー（リンゴ粉末）",
        "desc": "新鮮なリンゴから衛生的に加工・微粉砕されたパウダー。リンゴ本来の爽やかなアロマと甘み、自然な風味を保持しています。製菓、飲料、シリアル、サプリメントに最適です。",
        "details": {
          "applications": "• スムージー、シェイク＆健康飲料\n• ベーカリー＆製菓製品\n• デザート、アイスクリーム、ヨーグルト\n• インスタント飲料ミックス\n• シリアル、グラノーラ、栄養食品\n• サプリメント＆機能性食品\n• フレーバー調合およびフルーツフィリング"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（ヒマーチャル・プラデーシュ州＆カシミール）",
          "availableForms": ["微粉末アップル", "粒子サイズ指定可能", "大口およびPB供給対応"],
          "packaging": "100g / 250g / 500g / 1kg 小売パウチ • 5kg / 10kg / 20kg / 25kg 大口パック • 食品用ラミネート袋 • インナーライナー付きクラフト紙袋",
          "purity": "100%純粋リンゴ果汁粉末",
          "grade": "食品グレード / 輸出グレード（バイヤー要件に応じた仕様対応）",
          "minOrder": "100キログラム"
        }
      },
      "fp-orange": {
        "name": "オレンジパウダー",
        "desc": "新鮮なオレンジから作られた高品質パウダー。柑橘特有の爽快なアロマ、鮮やかな色合い、豊かな風味を保持しています。製菓、飲料、乳製品、シーズニングに最適です。",
        "details": {
          "applications": "• スムージー、シェイク＆健康飲料\n• ベーカリー＆製菓製品\n• インスタント粉末飲料\n• ケーキ、クッキー、デザート\n• アイスクリーム、ヨーグルト、乳製品\n• ソース、ドレッシング、フルーツ調味料\n• サプリメント＆機能性食品"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（ナーグプル果樹園）",
          "availableForms": ["微粉末オレンジ", "粒子サイズ指定可能", "大口およびPB供給対応"],
          "packaging": "100g / 250g / 500g / 1kg 小売パウチ • 5kg / 10kg / 20kg / 25kg 大口パック • 食品用ラミネート袋 • インナーライナー付きクラフト紙袋",
          "purity": "100%オレンジパウダー — 着色料、香料、保存料一切無添加",
          "grade": "食品グレード / 輸出グレード（カスタム仕様対応）",
          "minOrder": "100キログラム"
        }
      },
      "fp-lemon": {
        "name": "レモンパウダー",
        "desc": "厳選された新鮮なレモンから製造されたレモンパウダー。柑橘特有の爽やかな芳香と酸味をそのまま閉じ込めています。飲料、シーズニング、ドレッシング、製菓に最適です。",
        "details": {
          "applications": "• インスタント飲料、ジュース、粉末ドリンク\n• レモネード＆ウェルネスドリンク\n• デザート、アイスクリーム、ヨーグルト\n• ソース、ドレッシング、マリネ液\n• シーズニング＆スパイスブレンド\n• スナック菓子＆総菜食品\n• ベーカリー＆製菓製品"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末レモン", "粒子サイズ指定可能", "大口およびPB供給対応"],
          "packaging": "100g / 250g / 500g / 1kg 小売パウチ • 5kg / 10kg / 20kg / 25kg 大口パック • 食品用ラミネート袋 • インナーライナー付きクラフト紙袋",
          "purity": "100%純粋レモンパウダー — 着色料、香料、保存料一切無添加",
          "grade": "食品グレード / 輸出グレード（カスタム仕様対応）",
          "minOrder": "100キログラム"
        }
      },
      "fp-dragonfruit": {
        "name": "ドラゴンフルーツパウダー",
        "desc": "完熟したレッドドラゴンフルーツから乾燥技術を用いて製造されたプレミアムパウダー。鮮やかなピンク色、穏やかな風味、豊富な栄養素を保持しており、飲料やスイーツの天然着色・風味付けに最適です。",
        "details": {
          "applications": "• スムージー\n• 各種飲料\n• 健康飲料\n• ベーカリー製品\n• デザート類\n• アイスクリーム\n• 製菓・スイーツ\n• サプリメント処方\n• オーガニック食品原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "フリーズドライパウダー"],
          "packaging": "1kg • 5kg • 10kg • 25kg 食品グレード包装 • 大口および輸出向け特注包装対応",
          "purity": "100%純粋ドラゴンフルーツパウダー – 着色料、香料、保存料無添加",
          "grade": "食品グレード / 輸出品質",
          "minOrder": "100キログラム"
        }
      },
      "fp-jackfruit": {
        "name": "ジャックフルーツパウダー",
        "desc": "自然完熟したジャックフルーツから製造されたパウダー。特有の甘いトロピカルアロマ、色彩、食物繊維と栄養素を保持しています。製菓、飲料、代替プロテインミックスに最適です。",
        "details": {
          "applications": "• ベーカリー＆製菓製品\n• スムージー、シェイク＆飲料\n• デザート、アイスクリーム、プリン\n• 健康栄養食品ミックス\n• 即席食品原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（名産地より衛生的に調達・加工）",
          "availableForms": ["微粉末", "フリーズドライパウダー"],
          "packaging": "500g • 1kg • 5kg • 25kg • カスタムバルク包装 • 国内外輸送に適した防湿食品包装",
          "purity": "100%純粋ジャックフルーツパウダー • 着色料、香料、保存料無添加",
          "grade": "食品グレード • 輸出グレード • 微粉末 • B2Bおよび工業用途に最適",
          "minOrder": "100キログラム"
        }
      },
      "fp-chikoo": {
        "name": "チクー（サポディラ）パウダー",
        "desc": "自然完熟したチクー（サポタ）から製造された高品質パウダー。キャラメルや黒糖を思わせる独特の優しい甘み、アロマ、栄養素を保持しています。シェイクやアイスクリームに最適です。",
        "details": {
          "applications": "• スムージー\n• ミルクシェイク\n• 各種飲料\n• デザート\n• アイスクリーム\n• ベーカリー製品\n• 製菓\n• 栄養食品ミックス\n• 即席食品\n• 天然フレーバー付け"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（厳選産地より衛生管理下で加工）",
          "availableForms": ["微粉末", "フリーズドライパウダー"],
          "packaging": "500g • 1kg • 5kg • 10kg • 25kg • カスタムバルク包装",
          "purity": "100%純粋チクーパウダー • 人工着色料・香料無添加",
          "grade": "食品グレード • プレミアムグレード • 輸出品質",
          "minOrder": "100キログラム"
        }
      },
      "fp-coconut": {
        "name": "ココナッツパウダー（ココナッツミルク粉末）",
        "desc": "厳選された完熟ココナッツから衛生的に製造された高品質パウダー。ココナッツ特有のまろやかなコク、豊かなアロマ、良質な植物性油脂（MCT）を保持しています。カレー、製菓、飲料に最適です。",
        "details": {
          "applications": "• ベーカリー製品\n• 製菓・スイーツ\n• 和菓子・洋菓子\n• デザート類\n• チョコレート原料\n• スナック菓子\n• カレー＆エスニック料理\n• グレイビーソース\n• ココナッツ飲料\n• インスタントミックス"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（優れた農園より直接調達）",
          "availableForms": ["微粉末", "バイヤー指定の粒子サイズに対応"],
          "packaging": "インナーライナー付き25kg食品用PPバッグ • カスタム包装 • PB（プライベートブランド）対応",
          "purity": "100%ココナッツ • 着色料・保存料無添加 • 衛生加工品",
          "grade": "食品グレード • 輸出品質 • 微粉末",
          "minOrder": "100キログラム"
        }
      },
      "fp-fig": {
        "name": "フィグ（イチジク）パウダー",
        "desc": "天日干しされた良質なイチジクから製造されたパウダー。イチジク本来の自然な甘み、食物繊維、特有の風味を手軽に扱える粉末形態でお届けします。",
        "details": {
          "applications": "• スムージー\n• ミルクシェイク\n• ベーカリー製品\n• 製菓・スイーツ\n• デザート類\n• 健康飲料\n• 栄養ブレンド\n• 離乳食処方\n• ウェルネス製品"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "フリーズドライパウダー"],
          "packaging": "• 大口供給用インナーライナー付き25kg食品用袋 • バイヤー要望に応じたカスタム包装",
          "purity": "• 100%純粋イチジク粉末 • 砂糖無添加 • 着色料・香料・保存料不使用",
          "grade": "食品グレード • 輸出品質 • 衛生加工品 • 工業用および小売用に最適",
          "minOrder": "100キログラム"
        }
      },
      "fp-watermelon": {
        "name": "スイカパウダー",
        "desc": "完熟スイカから制御された乾燥技術で製造された100%天然スイカパウダー。果実本来の爽やかな風味、明るい色彩、リコピンなどの栄養素を保持しています。飲料や化粧品原料に最適です。",
        "details": {
          "applications": "• スムージー\n• 各種飲料\n• インスタントドリンクミックス\n• デザート類\n• ベーカリー製品\n• サプリメント処方\n• フレーバーブレンド\n• 化粧品・スキンケア処方"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "フリーズドライパウダー"],
          "packaging": "500g • 1kg • 5kg • 10kg • 20kg • 25kg 食品包装 • カスタム包装対応",
          "purity": "100%スイカパウダー、着色料・保存料・添加物一切不使用 • 純度99%以上規格（ロット分析による）",
          "grade": "食品グレード • 輸出品質 • 衛生加工品 • 工業用および小売用に最適",
          "minOrder": "100キログラム"
        }
      },

      /* ==================== 4. MORINGA PRODUCTS ==================== */
      "m-leaf-powder": {
        "name": "モリンガリーフパウダー（モリンガ葉粉末）",
        "desc": "厳選されたモリンガ生葉から衛生的に微粉砕されたパウダー。食品、ウェルネス、サプリメント、ハーブ処方に最適です。",
        "details": {
          "applications": "• スムージー＆健康飲料\n• 栄養ドリンク\n• 健康補助食品＆サプリメント\n• 機能性食品処方\n• スープ、ソース＆シーズニング\n• ハーブ製品原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタムメッシュサイズ", "バルクパウダー"],
          "packaging": "100g, 250g, 500g, 1kg, 5kg, 10kg, 20kg & 25kg",
          "purity": "100%純粋モリンガリーフパウダー",
          "grade": "食品グレード / 輸出グレード",
          "minOrder": "200キログラム"
        }
      },
      "m-leaf-flakes": {
        "name": "モリンガリーフフレーク（乾燥葉フレーク）",
        "desc": "自然な鮮緑色と爽やかなアロマを保持したまま丁寧に乾燥・加工されたモリンガ葉フレーク。",
        "details": {
          "applications": "• ハーブティー\n• スープ類\n• シーズニング\n• 一般食品調理\n• 栄養補助食品\n• サプリメント原料\n• ブレンドハーブ原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["乾燥フレーク", "カスタムカットサイズ"],
          "packaging": "100g〜25kg",
          "purity": "100%純粋モリンガ",
          "grade": "食品グレード / 輸出グレード",
          "minOrder": "200キログラム"
        }
      },
      "m-tea": {
        "name": "モリンガティー（モリンガ茶）",
        "desc": "天然のノンカフェイン・ハーブティー原料として最適化された、厳選乾燥モリンガ葉。",
        "details": {
          "applications": "• ハーブティーブレンド\n• ウェルネス飲料\n• ティーバッグ加工\n• リーフティー（茶葉販売）\n• 機能性飲料処方"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["ホールリーフ", "カット＆シフト品", "ティーバッグ専用グレード"],
          "packaging": "小売パウチ、ティーバッグ、大口バルクパック",
          "purity": "100%純粋モリンガ",
          "grade": "食品グレード / 輸出グレード",
          "minOrder": "200キログラム"
        }
      },
      "m-seed-powder": {
        "name": "モリンガシードパウダー（モリンガ種子粉末）",
        "desc": "バイヤーの要求仕様に応じて食品、サプリメント、産業用途に加工される微粉砕モリンガ種子パウダー。",
        "details": {
          "applications": "• サプリメント処方\n• 機能性食品用途\n• 研究開発および原料用途\n• 厳選ハーブ処方"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["微粉末", "カスタム仕様"],
          "packaging": "1kg, 5kg, 10kg & 25kg",
          "purity": "100%純粋モリンガ",
          "grade": "食品用または産業用グレード（用途別）",
          "minOrder": "200キログラム"
        }
      },
      "m-seeds": {
        "name": "モリンガシード（モリンガ種子）",
        "desc": "搾油、食用、農業、研究用にインド国内で選別・清浄化された高品質モリンガ種子。",
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["ホールシード（殻付き）", "選別清浄済み種子"],
          "packaging": "1kg, 5kg, 10kg, 25kg & カスタム大口梱包",
          "purity": "100%純粋モリンガ",
          "grade": "輸出規格品",
          "minOrder": "200キログラム"
        }
      },
      "m-seed-oil": {
        "name": "モリンガシードオイル（ベンオイル）",
        "desc": "モリンガ種子から得られる高級植物オイル。化粧品、スキンケア、ヘアケア、ウェルネス製品に最適です。",
        "details": {
          "applications": "• 化粧品全般\n• スキンケア製剤（美容液・クリーム）\n• ヘアケア製品\n• パーソナルケア製品\n• 天然キャリアオイル"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["フィルター濾過未精製油", "精製グレード"],
          "packaging": "100ml, 250ml, 500ml, 1L, 5L & バルクドラム",
          "purity": "100%純粋モリンガオイル",
          "grade": "化粧品グレード / 産業用グレード",
          "minOrder": "200キログラム"
        }
      },
      "m-leaf-extract": {
        "name": "モリンガリーフエキス（濃縮抽出エキス）",
        "desc": "サプリメントや機能性食品の配合原料として設計された高濃度モリンガ葉エキス末。",
        "details": {
          "applications": "• サプリメント\n• 栄養補助食品\n• 機能性食品\n• ハーブ処方\n• 濃縮健康飲料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["粉末エキス", "規格化特注エキス"],
          "packaging": "1kg, 5kg, 10kg & 25kg",
          "purity": "100%純粋モリンガ",
          "grade": "食品 / サプリメントグレード",
          "minOrder": "200キログラム"
        }
      },
      "m-capsules": {
        "name": "モリンガカプセル / タブレット",
        "desc": "適用される規制要件および仕様に基づいて製造されたモリンガ健康サプリメント製品（OEM/PB対応）。",
        "details": {
          "applications": "• 栄養補助食品\n• ウェルネス製品\n• PB（プライベートブランド）サプリメント"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["ハードカプセル", "打錠タブレット"],
          "packaging": "ボトル、ジャー、化粧箱入り",
          "purity": "100%純粋モリンガ",
          "grade": "サプリメントグレード",
          "minOrder": "100キログラム"
        }
      },

      /* ==================== 5. SEEDS CATEGORY ==================== */
      "sd-flax": {
        "name": "フラックスシード（亜麻仁）",
        "desc": "オメガ3脂肪酸（ALA）、食物繊維、タンパク質、必須ミネラルを豊富に含む高品質オイルシード。食品、サプリメント、搾油、飼料用途に国内外の品質基準を満たして清浄梱包されています。",
        "details": {
          "applications": "• ベーカリー＆製菓\n• 朝食シリアル＆グラノーラ\n• 健康食品＆サプリメント\n• スムージー＆機能性飲料\n• コールドプレス搾油原料\n• 家畜・ペット用飼料\n• 食品加工全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["ホールフラックスシード", "ブラウン（褐色）", "ゴールデン（黄金色）", "亜麻仁パウダー", "低温圧搾亜麻仁油"],
          "packaging": "25kg PP袋 • 50kg PP袋 • HDPEラミネート袋 • クラフト紙袋 • ジャンボバッグ（500〜1000kg） • PBおよび輸出梱包対応",
          "purity": "• 99% – 99.99% • 水分率: 最大8%（またはバイヤー指定値）",
          "grade": "機械選別清浄品 • ソルテックス（光学選別）清浄品 • 輸出品質",
          "minOrder": "500キログラム"
        }
      },
      "sd-pumpkin": {
        "name": "パンプキンシード（かぼちゃの種 / ペピータ）",
        "desc": "タンパク質、良質な脂質、食物繊維、マグネシウム、亜鉛、鉄分、抗酸化物質が凝縮された食用種子。スナック、製菓・製パン、サプリメントに最適です。",
        "details": {
          "applications": "• ヘルシースナック\n• ベーカリー＆製菓\n• 朝食シリアル＆グラノーラ\n• トレイルミックス＆エナジーバー\n• サプリメント＆栄養食品\n• サラダトッピング\n• 搾油用原料\n• 食品加工全般",
          "keyFeatures": "• 植物性タンパク質＆良質な不飽和脂肪酸が豊富\n• マグネシウムと亜鉛の優れた供給源\n• 高純度かつ粒揃いの良さ\n• 衛生的に加工\n• 輸出規格標準準拠\n• カスタム包装による大口供給対応"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["ホール（殻付き）", "脱殻カーネル（殻なし生）", "ロースト品", "ソルトロースト品"],
          "packaging": "10kg食品用袋 • 25kg PP袋 • 50kg PP袋 • HDPEラミネート袋 • ジャンボバッグ • PBおよび小売包装対応",
          "purity": "• 99% – 99.99% • 水分率: 最大8%",
          "grade": "機械選別品 • 光学選別（Sortex）品 • 輸出品質",
          "minOrder": "100キログラム"
        }
      },
      "sd-sesame": {
        "name": "セサミシード（胡麻）",
        "desc": "高い含油率と優れた栄養価で知られる古代からの重要オイルシード。タンパク質、カルシウム、鉄分、抗酸化セサミンが豊富で、製菓・製パン、タヒニ（胡麻ペースト）、搾油、調味料に最適です。",
        "details": {
          "applications": "• ベーカリー＆製菓\n• タヒニ＆胡麻ペースト製造\n• 食用油搾油\n• スナック＆エナジーバー\n• 朝食シリアル＆グラノーラ\n• スパイスブレンド＆トッピング\n• 健康食品＆サプリメント\n• 食品加工全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["ナチュラル白胡麻", "脱皮白胡麻（Hulled）", "黒胡麻", "茶胡麻", "焙煎胡麻", "胡麻油"],
          "packaging": "10kg食品用袋 • 25kg PP袋 • 50kg PP袋 • HDPEラミネート袋 • クラフト紙袋 • ジャンボバッグ • PB対応",
          "purity": "• 99% – 99.99% • 水分率: 最大8% • 夾雑物: 最大1%",
          "grade": "機械選別品 • 光学選別（Sortex）品 • 輸出品質",
          "minOrder": "500キログラム"
        }
      },
      "sd-sunflower": {
        "name": "サンフラワーシード（ひまわりの種）",
        "desc": "香ばしいナッツ風味と高い栄養価で知られる食用ひまわりの種。ビタミンE、不飽和脂肪酸、タンパク質、セレンが豊富で、製パン、スナック、製菓、搾油に広く利用されています。",
        "details": {
          "applications": "• ヘルシースナック\n• ベーカリー＆製菓\n• 朝食シリアル＆グラノーラ\n• トレイルミックス＆エナジーバー\n• サラダトッピング\n• 食用油搾油\n• 健康食品＆サプリメント\n• 食品加工全般\n• ペットフード＆野鳥用飼料",
          "keyFeatures": "• ビタミンEと良質な不飽和脂肪酸が豊富\n• 高タンパク＆豊富な食物繊維\n• 均一な粒径とプレミアム品質\n• 衛生的な加工工程\n• 国際輸出基準準拠\n• カスタム包装による大口供給"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["ホール（殻付き）", "脱殻カーネル（殻なし生）", "ロースト品", "ソルトロースト品", "ひまわり油"],
          "packaging": "10kg食品用袋 • 25kg PP袋 • 50kg PP袋 • HDPEラミネート袋 • クラフト紙袋 • ジャンボバッグ • PB対応",
          "purity": "• 99% – 99.99% • 水分率: 最大8% • 夾雑物: 最大1%",
          "grade": "機械選別品 • 光学選別（Sortex）品 • 輸出品質",
          "minOrder": "500キログラム"
        }
      },
      "sd-chia": {
        "name": "チアシード",
        "desc": "オメガ3脂肪酸、水溶性食物繊維、植物性タンパク質、カルシウム、抗酸化物質を豊富に含む奇跡のスーパーフード。飲料、製パン、シリアル、サプリメントに最適です。",
        "details": {
          "applications": "• 健康食品＆スーパーフード\n• スムージー＆機能性飲料\n• ベーカリー＆製菓\n• 朝食シリアル＆グラノーラ\n• エナジーバー＆トレイルミックス\n• プリン＆デザート\n• サプリメント＆栄養補助食品\n• 食品加工全般",
          "keyFeatures": "• オメガ3脂肪酸が極めて豊富\n• 優れた食物繊維＆植物性タンパク源\n• カルシウム、マグネシウム、抗酸化物質を豊富に含有\n• 天然のグルテンフリー原料\n• 衛生加工品\n• 輸出規格標準準拠\n• カスタム包装による大口供給"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["ホールブラックチアシード", "ホールホワイトチアシード", "オーガニックチアシード", "チアシードパウダー", "チアシードオイル"],
          "packaging": "10kg食品用袋 • 25kg PP袋 • 50kg PP袋 • HDPEラミネート袋 • クラフト紙袋 • ジャンボバッグ • PB対応",
          "purity": "• 99% – 99.99% • 水分率: 最大8% • 夾雑物: 最大1%",
          "grade": "機械選別品 • 光学選別（Sortex）品 • 輸出品質",
          "minOrder": "100キログラム"
        }
      },
      "sd-watermelon": {
        "name": "ウォーターメロンシード（スイカの種 / カーネル）",
        "desc": "タンパク質、良質な脂質、必須ミネラル、抗酸化物質を豊富に含む高栄養シード。製菓、伝統菓子、スナック、サプリメントに広く使用されています。",
        "details": {
          "applications": "• ヘルシースナック\n• ベーカリー＆製菓\n• トレイルミックス＆エナジーバー\n• 朝食シリアル＆グラノーラ\n• サラダトッピング\n• 伝統的スイーツ・和洋菓子\n• サプリメント＆栄養補助食品\n• 食品加工全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["ホール（殻付き）", "脱殻カーネル（殻なし実）", "生シード", "ロースト品", "ソルト品", "スイカ種子油"],
          "packaging": "10kg食品用袋 • 25kg PP袋 • 50kg PP袋 • HDPEラミネート袋 • クラフト紙袋 • ジャンボバッグ • PB対応",
          "purity": "• 99% – 99.99% • 水分率: 最大8% • 夾雑物: 最大1%",
          "grade": "機械選別品 • 光学選別（Sortex）品 • 輸出品質",
          "minOrder": "100キログラム"
        }
      },
      "sd-basil": {
        "name": "バジルシード（サブジャシード / スイートバジル種子）",
        "desc": "水分を含むとゼリー状に膨らみ、清涼作用と驚くべき食物繊維含有量で高く評価される天然種子。ファールーダ、スムージー、デザート、ダイエット食品に最適です。",
        "details": {
          "applications": "• 健康飲料＆機能性ドリンク\n• ファールーダ＆伝統的デザート\n• スムージー＆デトックスドリンク\n• アイスクリーム＆ヨーグルトのトッピング\n• ベーカリー＆製菓\n• サプリメント＆栄養補助食品\n• ダイエット・ウェイトマネジメント食品\n• 食品加工全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["ホールバジルシード（サブジャ）", "ブラックスイートバジルシード", "機械選別品", "光学選別（Sortex）品", "オーガニック品", "バジルシードパウダー"],
          "packaging": "10kg食品用袋 • 25kg PP袋 • 50kg PP袋 • HDPEラミネート袋 • クラフト紙袋 • ジャンボバッグ • PB対応",
          "purity": "• 99% – 99.99% • 水分率: 最大8% • 夾雑物: 最大1%",
          "grade": "機械選別品 • 光学選別（Sortex）品 • 輸出品質",
          "minOrder": "100キログラム"
        }
      },

      /* ==================== 6. DEHYDRATED VEGETABLES ==================== */
      "dv-onion": {
        "name": "乾燥タマネギ（ディハイドレイテッド・オニオン）",
        "desc": "新鮮なタマネギから加工された高品質乾燥オニオン。タマネギ本来の風味とアロマを損なうことなく保持し、長期保存と在庫管理を容易にします。",
        "details": {
          "applications": "• 食品加工、即席食品、スープ、ソース、グレイビー、シーズニング、スナック、レトルト食品、スパイスミックス、外食産業および工業用食品製造全般。"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（名産地より直接調達）",
          "availableForms": ["乾燥オニオンフレーク", "刻み（チョップド）", "みじん切り（ミンチ）", "顆粒（グラニュール）", "オニオンパウダー"],
          "packaging": "防湿インナーライナー付き5kg、10kg、20kg、25kg食品包装または特注大口包装",
          "purity": "100%純粋タマネギ • 天然の風味と香りを保持",
          "grade": "食品グレード、輸出品質 • 特注カットおよび仕様対応",
          "minOrder": "100キログラム"
        }
      },
      "dv-garlic": {
        "name": "乾燥ニンニク（ディハイドレイテッド・ガーリック）",
        "desc": "新鮮なニンニクを洗浄、スライス、乾燥し衛生的に加工。生ニンニク特有のアロマ、風味、栄養素を保持しながら、長期保存と優れた利便性を実現しています。",
        "details": {
          "applications": "• 食品加工産業全般\n• シーズニング＆スパイスブレンド\n• レトルト食品＆インスタント食品\n• スープ＆各種ソース\n• スナック菓子＆ナムキーン\n• 即席麺＆パスタ\n• 食肉・食肉加工品\n• ピクルス＆マリネ調味料\n• 外食・業務用ケータリング"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（グジャラート州、マディヤ・プラデーシュ州、ラージャスターン州産）",
          "availableForms": ["ガーリックフレーク", "ミンチ", "顆粒", "パウダー", "チョップド", "キブルド（粗砕き）"],
          "packaging": "10kg食品用ポリ袋 • 20kg段ボール箱 • 25kg HDPE袋 • インナーライナー付き25kg紙袋 • PB対応",
          "purity": "100%純粋ニンニク • 衛生加工品",
          "grade": "プレミアム輸出グレード • Aグレード • スタンダードグレード • カスタムスペック対応",
          "minOrder": "100キログラム"
        }
      },
      "dv-ginger": {
        "name": "乾燥生姜（ディハイドレイテッド・ジンジャー）",
        "desc": "新鮮な生姜から衛生的に加工・乾燥されたプレミアム乾燥生姜。自然なアロマ、辛味、色調を損なうことなく保持しています。スパイス配合、飲料、製菓、輸出用に最適です。",
        "details": {
          "applications": "• スパイスブレンド＆マサラ製造\n• ジンジャーティー＆粉末飲料\n• スープ、ソース＆グレイビー\n• ベーカリー＆製菓製品\n• 即席麺＆レトルト食品\n• シーズニング＆スナック用途\n• ハーブ＆健康食品処方\n• 工業用食品加工全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（名産地より衛生的に調達・加工）",
          "availableForms": ["ジンジャーパウダー", "フレーク", "顆粒", "スライス", "チョップド/カット"],
          "packaging": "1kg, 5kg, 10kg, 20kg, 25kg • PB包装対応",
          "purity": "均一な色・香り・風味 • 低水分乾燥製品",
          "grade": "プレミアム輸出グレード • 食品グレード • 各種ラボ検査・輸出書類対応",
          "minOrder": "100キログラム"
        }
      },
      "dv-tomato": {
        "name": "乾燥トマト（ディハイドレイテッド・トマト）",
        "desc": "厳選された完熟トマトをスライスし、管理された温風で乾燥。自然な赤色、凝縮された旨味、アロマ、栄養素を保持した高品質乾燥トマトです。",
        "details": {
          "applications": "• スープ、ソース、グレイビー、即席麺、ピザトッピング、パスタ、シーズニングミックス、レトルト食品、スナック菓子、食品加工原料全般。",
          "shelfLifeStorage": "• 賞味期限: 密封包装・冷暗所保存で12〜18ヶ月\n• 保管方法: 直射日光と多湿を避け、涼しく乾燥した場所に保管してください。"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["トマトフレーク", "スライス", "顆粒", "パウダー", "チャンク（粗角切り）"],
          "packaging": "インナーライナー付き10kg / 20kg / 25kg 大口食品用袋または段ボール箱 • カスタム包装対応",
          "purity": "100%純粋トマト • 天然の色、味、アロマ、栄養を保持",
          "grade": "食品グレード / 輸出グレード（バイヤー要件に応じた仕様対応）",
          "minOrder": "100キログラム"
        }
      },
      "dv-carrot": {
        "name": "乾燥人参（ディハイドレイテッド・キャロット）",
        "desc": "新鮮な人参を洗浄、選別、カットし、温和に乾燥。自然な色彩、甘み、栄養特性を保ちながら、長期保存と安定した品質を提供します。",
        "details": {
          "applications": "• スープ、ソース＆グレイビー\n• レトルト食品＆インスタント即席食品\n• シーズニング＆スパイスブレンド\n• 即席麺、パスタ、惣菜\n• スナック菓子\n• ベーカリー＆総菜パン\n• 離乳食＆栄養ミックス\n• 外食および工業用食品加工"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["キャロットフレーク", "顆粒", "パウダー", "スライス", "ダイス（角切り）"],
          "packaging": "100g, 250g, 500g, 1kg, 5kg, 10kg, 20〜25kg 大口包装 • 輸出用特注包装対応",
          "purity": "温和乾燥加工 • 自然な色合いと甘みを保持",
          "grade": "プレミアム食品グレード • スタンダードグレード • 工業用グレード • カスタムスペック対応",
          "minOrder": "100キログラム"
        }
      },
      "dv-beetroot": {
        "name": "乾燥ビーツ（ディハイドレイテッド・ビート）",
        "desc": "新鮮な赤ビーツをスライスし、衛生的に乾燥。天然の鮮やかな深紅色、風味、アロマ、硝酸塩などの栄養素を保持した、長期常温保存可能な乾燥野菜です。",
        "details": {
          "applications": "• 食品＆飲料製造\n• スープ、ソース＆グレイビー\n• ベーカリー＆製菓製品\n• スムージー、ジュース＆健康飲料\n• シーズニング＆スパイスブレンド\n• 天然食品着色料\n• 即席食品調合\n• スナック菓子＆レトルト食品\n• サプリメント＆機能性食品"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（衛生管理下で調達・加工）",
          "availableForms": ["ビーツフレーク", "ビーツパウダー", "顆粒", "スライス", "ダイス（角切り）"],
          "packaging": "100g, 250g, 500g, 1kg, 5kg, 10kg, 20kg, 25kg • 輸出大口包装: インナーライナー付きPP/HDPE外装",
          "purity": "衛生管理加工 • 天然の色彩とアロマを保持",
          "grade": "食品グレード • 輸出グレード • プレミアムグレード対応可能",
          "minOrder": "100キログラム"
        }
      },
      "dv-spinach": {
        "name": "乾燥ほうれん草（ディハイドレイテッド・スピナッチ）",
        "desc": "新鮮なほうれん草を洗浄、選別、脱水乾燥。特有の鮮緑色、風味、栄養素を保持しており、食品製造や外食産業での使用に便利です。",
        "details": {
          "applications": "• ほうれん草フレーク\n• 顆粒\n• パウダー\n• 刻み（チョップド）\n• 粗砕き（クラッシュ）",
          "storage": "• 直射日光と湿気を避け、冷暗所で保管してください。"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（衛生管理下で調達・加工）",
          "availableForms": ["ほうれん草フレーク", "顆粒", "パウダー", "チョップド", "クラッシュ"],
          "packaging": "100g, 250g, 500g, 1kg, 5kg, 10kg, 20kg, 25kg • バイヤー要望に応じたカスタム包装",
          "purity": "特有の鮮緑色と自然な風味を保持",
          "grade": "食品グレード • 輸出グレード • 工業用グレード • カスタムスペック対応",
          "minOrder": "100キログラム"
        }
      },
      "dv-cabbage": {
        "name": "乾燥キャベツ（ディハイドレイテッド・キャベッジ）",
        "desc": "良質な新鮮キャベツを洗浄・カットし乾燥。キャベツ本来の風味、色彩、栄養素を保持しながら、長期保存と冷蔵不要の利便性を実現しています。",
        "details": {
          "applications": "• 即席スープ＆スープミックス\n• 即席麺、パスタ、レトルト食品\n• ピクルス＆チャツネ\n• スパイス＆シーズニングブレンド\n• スナックシーズニング\n• ソース、グレイビー、カレーミックス\n• ベーカリー＆総菜製品\n• 外食および食品加工全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（衛生管理下で加工）",
          "availableForms": ["フレーク", "顆粒", "パウダー", "スライス", "ダイス"],
          "packaging": "5kg, 10kg, 20kg, 25kg, 50kg • カスタム包装対応",
          "purity": "洗浄・カット・乾燥品 • 天然の風味と色彩を保持",
          "grade": "食品グレード • 輸出グレード • プレミアムグレード • 工業用大口グレード",
          "minOrder": "100キログラム"
        }
      },

      /* ==================== 7. DEHYDRATED FRUITS ==================== */
      "df-banana": {
        "name": "乾燥バナナ（バナナスライス）",
        "desc": "完熟バナナをやさしく乾燥させ、自然なバナナの風味、アロマ、色調、栄養特性を損なわずに保持。便利で常温保存が可能な食品原料です。",
        "details": {
          "applications": "• 朝食シリアル\n• グラノーラ\n• トレイルミックス\n• ベーカリー製品\n• 製菓・スイーツ\n• スナック菓子\n• スムージー\n• デザート類\n• 離乳食\n• 食品加工原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（名産地より直接調達）",
          "availableForms": ["スライス", "チップス", "ダイス", "ピース", "フレーク", "パウダー"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-mango": {
        "name": "乾燥マンゴー（マンゴースライス）",
        "desc": "厳選された完熟マンゴーから作られたドライマンゴー。トロピカルなマンゴー特有の甘酸っぱい風味、アロマ、黄金色を保持しています。",
        "details": {
          "applications": "• スナック\n• トレイルミックス\n• シリアル\n• ベーカリー製品\n• 製菓・スイーツ\n• デザート類\n• スムージー\n• 各種飲料\n• フルーツプレパレーション\n• 食品加工原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（名産地より直接調達）",
          "availableForms": ["フレーク", "ピース", "パウダー", "スライス", "ダイス", "チャンク"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-pineapple": {
        "name": "乾燥パイナップル（パイナップルスライス）",
        "desc": "完熟パイナップルを制御された乾燥条件で加工。爽やかな酸味とトロピカルなアロマを閉じ込めた便利なフルーツ原料です。",
        "details": {
          "applications": "• ベーカリー\n• 製菓・スイーツ\n• シリアル\n• グラノーラ\n• トレイルミックス\n• デザート類\n• スナック\n• 各種飲料\n• フルーツブレンド\n• ヨーグルト製品\n• 食品製造全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（名産地より直接調達）",
          "availableForms": ["フレーク", "チャンク", "パウダー", "スライス", "ダイス", "ピース"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-apple": {
        "name": "乾燥リンゴ（アップルスライス）",
        "desc": "新鮮なリンゴを洗浄・スライスし丁寧に乾燥。特有のフルーティーな風味とアロマをそのまま保持した、常温保存可能なフルーツ原料です。",
        "details": {
          "applications": "• シリアル\n• グラノーラ\n• ベーカリー製品\n• 製菓・スイーツ\n• スナックミックス\n• 紅茶・ハーブティーブレンド\n• デザート類\n• フルーツミックス\n• ソース類\n• 食品加工原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（リンゴ名産地より調達）",
          "availableForms": ["フレーク", "チャンク", "パウダー", "スライス", "ダイス", "ピース"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-papaya": {
        "name": "乾燥パパイヤ（パパイヤスライス）",
        "desc": "厳選されたパパイヤ果実をやさしく乾燥させ、自然な甘みと食感を凝縮させたフルーツ原料です。",
        "details": {
          "applications": "• ベーカリー製品\n• 製菓・スイーツ\n• フルーツミックス\n• シリアル\n• グラノーラ\n• トレイルミックス\n• デザート類\n• ヘルシースナック\n• 各種飲料\n• 食品加工原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["フレーク", "チャンク", "パウダー", "スライス", "ダイス", "ピース", "キューブ"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-strawberry": {
        "name": "乾燥ストロベリー（苺スライス）",
        "desc": "新鮮な苺を丁寧に乾燥。苺特有の甘酸っぱい風味、豊かな香り、鮮やかな外観を保持しています。",
        "details": {
          "applications": "• シリアル\n• グラノーラ\n• ベーカリー製品\n• 製菓・スイーツ\n• チョコレートトッピング\n• デザート類\n• ヨーグルト\n• アイスクリーム\n• スムージー\n• スナックミックス\n• 各種飲料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（マハーバレーシュワル果樹園産）",
          "availableForms": ["フレーク", "ハーフ（半割）", "パウダー", "スライス", "ダイス", "ピース", "クラッシュ"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-guava": {
        "name": "乾燥グアバ（グアバスライス）",
        "desc": "完熟グアバを丁寧に乾燥。特有のトロピカルなアロマと心地よい甘酸っぱさを閉じ込めた常温保存可能原料です。",
        "details": {
          "applications": "• ヘルシースナック\n• フルーツミックス\n• シリアル\n• グラノーラ\n• ベーカリー製品\n• 製菓・スイーツ\n• 各種飲料\n• デザート類\n• スムージー\n• 食品加工原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["フレーク", "チャンク", "パウダー", "スライス", "ダイス", "ピース"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-Orange": {
        "name": "乾燥オレンジ（オレンジスライス）",
        "desc": "厳選されたオレンジから加工されたドライオレンジ。柑橘特有の爽快なアロマとほのかな苦味を併せ持つ柑橘原料です。",
        "details": {
          "applications": "• 紅茶・ハーブティーブレンド\n• 各種飲料・カクテル\n• ベーカリー\n• 製菓・スイーツ\n• デザート類\n• シリアル\n• スナックミックス\n• 料理やドリンクのガーニッシュ\n• 各種ソース\n• 食品加工原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド（柑橘名産地産）",
          "availableForms": ["フレーク", "ホイール（輪切り）", "パウダー", "スライス", "ゼスト", "ピース", "ピール（果皮）"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-Lemon": {
        "name": "乾燥レモン（レモンスライス）",
        "desc": "厳選されたレモンから加工されたドライレモン。爽やかなレモンの香りと酸味をそのまま保持しています。",
        "details": {
          "applications": "• 紅茶・インフュージョンブレンド\n• 各種飲料・クラフトドリンク\n• ベーカリー\n• 製菓・スイーツ\n• シーズニング\n• ソース＆マリネ液\n• デザート類\n• ドリンクのガーニッシュ\n• 食品製造全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["スライス", "ホイール（輪切り）", "ピース", "ゼスト", "ピール（果皮）", "フレーク", "パウダー"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-Watermelon": {
        "name": "乾燥スイカ（スイカスライス）",
        "desc": "厳選されたスイカを温和に乾燥加工。スイカの自然な風味と甘みを凝縮させたユニークなフルーツ原料です。",
        "details": {
          "applications": "• フルーツスナック\n• トレイルミックス\n• シリアル\n• グラノーラ\n• 製菓・スイーツ\n• ベーカリー製品\n• デザート類\n• 各種飲料\n• フルーツブレンド\n• 食品加工原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["スライス", "ダイス", "キューブ", "ピース", "フレーク", "パウダー"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-Jackfruit": {
        "name": "乾燥ジャックフルーツ（ジャックフルーツスライス）",
        "desc": "完熟ジャックフルーツを丁寧に乾燥。エキゾチックで甘いトロピカルアロマと独特の食感を保った常温保存可能原料です。",
        "details": {
          "applications": "• ヘルシースナック\n• トレイルミックス\n• シリアル\n• グラノーラ\n• ベーカリー製品\n• 製菓・スイーツ\n• デザート類\n• フルーツミックス\n• 各種飲料\n• 食品製造原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["スライス", "チャンク", "ピース", "ダイス", "フレーク", "クラッシュ", "パウダー"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-Amla": {
        "name": "乾燥アムラ（アムラスライス / ドライグースベリー）",
        "desc": "新鮮なアムラ果実から加工されたドライアムラ。特有の酸味と渋み、高濃度の天然ビタミンCを保持した健康フルーツ原料です。",
        "details": {
          "applications": "• ハーブ・アーユルヴェーダ製品\n• 機能性食品処方\n• 健康スナック\n• 製菓・キャンディ\n• 各種飲料\n• ティーブレンド\n• 栄養食品調合\n• フルーツミックス\n• 食品加工原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["スライス", "ピース", "ダイス", "フレーク", "クラッシュ", "パウダー"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-Coconut": {
        "name": "乾燥ココナッツ（デシケーテッド・ココナッツ）",
        "desc": "完熟ココナッツの果肉を水分制御加工。ココナッツ特有の芳醇なアロマとリッチな風味をそのまま保持しています。",
        "details": {
          "applications": "• ベーカリー\n• 製菓・スイーツ\n• チョコレート原料\n• シリアル\n• グラノーラ\n• デザート類\n• カレー・エスニック料理\n• スナック製品\n• ココナッツ加工食品\n• 食品製造全般"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["デシケーテッド（細粉）", "フレーク", "チップス", "細切り（シュレッド）", "スライス", "ダイス", "パウダー"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-Kiwi": {
        "name": "乾燥キウイ（キウイスライス）",
        "desc": "良質なキウイフルーツから作られたドライキウイ。キウイ特有の甘酸っぱい風味と美しい外観を保持しています。",
        "details": {
          "applications": "• シリアル\n• グラノーラ\n• トレイルミックス\n• ベーカリー製品\n• 製菓・スイーツ\n• デザート類\n• ヨーグルト\n• アイスクリーム\n• スムージー\n• スナック\n• 食品加工原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["スライス", "ダイス", "ピース", "チャンク", "フレーク", "クラッシュ", "パウダー"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },
      "df-Pomegranate": {
        "name": "乾燥ザクロ（アナルダナ / ザクロアリル）",
        "desc": "完熟ザクロの種子（アリル）を丁寧に乾燥。特有のフルーティーな酸味、深紅の色彩、ポリフェノールを保持した伝統的スパイス・スナック原料です。",
        "details": {
          "applications": "• シリアル\n• グラノーラ\n• トレイルミックス\n• ベーカリー製品\n• 製菓・スイーツ\n• デザート類\n• 各種飲料\n• ティーブレンド\n• スナック製品\n• フルーツプレパレーション\n• 食品製造原料"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["アリル（種子）", "シード", "ピース", "フレーク", "クラッシュ", "パウダー"],
          "packaging": "100g • 250g • 500g • 1kg • 5kg • 10kg • 20kg • 25kg • カスタムバルク包装",
          "purity": "砂糖、亜硫酸塩、着色料完全無添加",
          "grade": "食品グレード • 輸出グレード • 工業用/商業用グレード",
          "minOrder": "100キログラム"
        }
      },

      /* ==================== 8. PANCHGAVYA & GOMAY PRODUCTS ==================== */
      "pg-ganesh": {
        "name": "ゴーマヤ・ガネーシャ神像（牛糞製エコ神像）",
        "desc": "神聖な牛糞（ゴーマヤ）と天然結合材を用いて伝統的な手作業で作られたガネーシャ神像。インド古来の職人技と祝祭への環境に配慮したアプローチを両立させています。祈祷後は水に浸すと完全に自然分解し、植物の肥料になります。",
        "details": {
          "applications": "• ガネーシュ・チャトゥルティー（生誕祭）\n• 自宅でのプージャおよび礼拝\n• オフィスや職場のスピリチュアルインテリア\n• 祝祭の装飾\n• 聖なるギフト\n• エコフレンドリーな祝祭行事",
          "benefits": "• 環境に配慮したエコ祝祭を支援\n• 100%天然素材使用\n• 熟練の職人による伝統的な手作り製品\n• 贈り物や祈祷に最適\n• 化学素材（石膏等）の装飾品に代わる持続可能な選択肢"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["2インチ", "3インチ", "7インチ", "特注サイズおよびデザイン"],
          "packaging": "個別保護包装 • ギフトボックス • 大口包装 • 輸出用特注包装",
          "purity": "天然素材 • エコフレンドリー • 手作り",
          "grade": "伝統工芸グレード",
          "minOrder": "100個"
        }
      },
      "pg-shreeyantra": {
        "name": "ゴーマヤ・シュリー・ヤントラ（聖幾何学置物）",
        "desc": "インドの精神文化と伝統にインスパイアされ、牛糞（ゴーマヤ）と天然素材を用いて作られた伝統的な聖なるヤントラ置物。",
        "details": {
          "applications": "• 祭壇・プージャルーム\n• ホームインテリア\n• オフィス・仕事部屋\n• 寺院・瞑想道場\n• 瞑想スペースの波動調整\n• スピリチュアルなギフト",
          "benefits": "• 伝統的なスピリチュアルインテリア\n• 天然素材による手作り工芸\n• 礼拝や瞑想空間の調和に最適\n• 魅力的な文化的贈答品\n• 環境に優しいインテリアの選択"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["標準サイズ", "壁掛けフォーマット", "卓上スタンド型", "カスタムデザイン"],
          "packaging": "個別保護包装 • ギフトボックス • 大口包装 • 輸出用特注包装",
          "purity": "天然素材 • エコフレンドリー • 手作り",
          "grade": "伝統工芸グレード",
          "minOrder": "100個"
        }
      },
      "pg-shubhlabh": {
        "name": "ゴーマヤ・シュブ・ラーブ（吉祥飾り）",
        "desc": "インドの祝祭や文化で吉祥・繁栄を象徴するシンボルを、牛糞（ゴーマヤ）と天然素材で手作りした伝統的な装飾品。",
        "details": {
          "applications": "• 自宅玄関・ドアの装飾\n• 祭壇・プージャルーム\n• 店舗・オフィスの入り口\n• ディーワーリー（光の祭典）の飾り\n• 祝祭のギフト",
          "benefits": "• 伝統的な吉祥の装飾\n• 祝祭行事に最適\n• 天然素材の職人技\n• 贈り物に最適\n• エコフレンドリーな選択肢"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["シュブ・ラーブセット", "壁掛け飾り", "ドア飾り", "卓上オーナメント", "カスタムデザイン"],
          "packaging": "個別包装 • ギフトボックス • セット包装 • 大口包装 • 輸出用包装",
          "purity": "天然素材 • エコフレンドリー • 手作り",
          "grade": "伝統工芸グレード",
          "minOrder": "100セット"
        }
      },
      "pg-mobilestand": {
        "name": "ゴーマヤ・モバイルスタンド（スマホ置き）",
        "desc": "牛糞（ゴーマヤ）と天然素材を用いて作られたエココンシャスな実用デスク小物。伝統工芸と日々の実用性を融合させています。",
        "details": {
          "applications": "• スマートフォンスタンド\n• 自宅のデスク・リビング\n• オフィスのワークステーション\n• 勉強机\n• 記念品・贈答品",
          "benefits": "• 実用的な日常アイテム\n• 天然素材の心地よい質感\n• ユニークな伝統工芸デザイン\n• 自宅・オフィスのどちらにも調和\n• 環境に配慮したサステナブルギフト"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["標準モバイルスタンド", "横置きデザイン", "縦置きデザイン", "特注形状・デザイン"],
          "packaging": "個別保護包装 • ギフトボックス • 大口包装 • 輸出用特注包装",
          "purity": "天然素材 • エコフレンドリー • 手作り",
          "grade": "伝統クラフトグレード",
          "minOrder": "100個"
        }
      },
      "pg-antiradiation": {
        "name": "ゴーマヤ・アンチラジエーションチップ（電磁波調律チップ）",
        "desc": "牛糞（ゴーマヤ）を主原料とした小型アクセサリー。電子機器の近くに配置する伝統的・エココンシャスなライフスタイル製品です。",
        "details": {
          "applications": "• スマートフォン背面\n• ノートパソコン\n• デスク周り\n• 自宅およびオフィスインテリア\n• プチギフト",
          "benefits": "• コンパクトで貼り付け・配置が簡単\n• 伝統的なゴーマヤベースの配合\n• ライフスタイルアクセサリーとして最適\n• エココンシャスな製品コンセプト\n• ギフトにも喜ばれるデザイン"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["丸型", "角型", "装飾デザイン形状", "カスタムデザイン"],
          "packaging": "個別パウチ • 個別化粧箱 • ギフトボックス • 大口包装 • 輸出包装",
          "purity": "天然素材 • エコフレンドリー • 手作り",
          "grade": "伝統工芸グレード",
          "minOrder": "500個"
        }
      },
      "pg-dhoop": {
        "name": "パンチャガヴィヤ・ドゥープ香（無芯自然香）",
        "desc": "パンチャガヴィヤ原料と厳選された天然香木・ハーブ粉末を用いて作られた伝統的な薫香製品。プージャや祈りの時間に清らかな香りを届けます。",
        "details": {
          "applications": "• プージャ（祈祷）\n• 瞑想・ヨガスペース\n• 寺院・祭壇\n• 空間の浄化と芳香\n• 精神的儀式\n• 伝統的リチュアル",
          "benefits": "• 心を澄み渡らせる伝統的アロマ体験\n• 礼拝や瞑想空間の空気感向上に最適\n• 手軽で使いやすい形状\n• 天然ハーブ配合の無芯香\n• 祝祭のギフトにも最適"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["ドゥープスティック", "ドゥープコーン", "ドゥープカップ", "ドゥープタブレット", "カスタム形状"],
          "packaging": "10本 • 20本 • 50本 • 100本 • 250g • 500g • 大口バルク包装 • 輸出用特注包装",
          "purity": "100%天然素材 • エコフレンドリー",
          "grade": "リチュアル（儀礼用）グレード",
          "minOrder": "200パック"
        }
      },
      "pg-diya": {
        "name": "パンチャガヴィヤ・ディヤ（牛糞製オイルランプ）",
        "desc": "天然のパンチャガヴィヤ素材を用いて伝統的に成形されたエコランプ。点灯後は完全燃焼し、純粋な灰となって土の肥料に還ります。祝祭、プージャ、宗教儀礼に最適です。",
        "details": {
          "applications": "• ディーワーリー（光の祭典）\n• 日常のプージャ\n• 宗教儀式\n• 寺院\n• 空間のあかり\n• 祝祭のギフト",
          "benefits": "• 伝統的な祝祭行事に最適\n• 天然素材の工芸品\n• 燃焼後は完全に自然分解する究極のエコランプ\n• ギフトに喜ばれる伝統美\n• 温かみのある炎と神聖な佇まい"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["単品ディヤ", "ディヤセット", "装飾ディヤ", "祝祭ギフトセット", "カスタムデザイン"],
          "packaging": "単品パック • 2/4/6/12個セット • ギフトボックス • 大口包装 • 輸出用祝祭包装",
          "purity": "天然素材 • エコフレンドリー • 手作り",
          "grade": "伝統工芸グレード",
          "minOrder": "500個"
        }
      },
      "pg-havansamagri": {
        "name": "パンチャガヴィヤ・ハヴァン・サマグリ（護摩供養用聖香木材）",
        "desc": "聖なる火の儀式（ハヴァン、ヤグニャ、護摩焚き）のために、パンチャガヴィヤ原料と厳選された天然香草・薬草・ギーを調合した伝統的な祈祷用配合物。",
        "details": {
          "applications": "• ハヴァン（火の儀式）\n• ヤグニャ（供犠祭）\n• プージャ（祈祷）\n• 宗教的儀礼\n• 寺院での儀式\n• 伝統的リチュアル",
          "benefits": "• 正統な伝統レシピに基づく調合\n• 厳選された天然ハーブ・木香成分\n• 聖なる火の儀式に最適化された配合"
        },
        "pricing": "貿易デスクにお問い合わせください",
        "spec": {
          "origin": "インド",
          "availableForms": ["粉末", "顆粒", "ハーブミックス", "伝統ハヴァンブレンド", "カスタム調合"],
          "packaging": "500g • 1kg • 5kg • 25kg 大口包装",
          "purity": "天然素材 • 純正リチュアルブレンド",
          "grade": "リチュアルグレード • 輸出グレード",
          "minOrder": "200キログラム"
        }
      }
    }
  }
};
