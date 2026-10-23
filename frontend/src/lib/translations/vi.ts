import { StaticTranslations } from "../translations";
import { TESTIMONIAL_TOPICS } from "../../data/testimonialTopics";

// Từ điển dịch chủ đề lời chứng thực bệnh nhân (Topic Translations Mapping in Vietnamese)
const TOPIC_TRANSLATIONS_VI: Record<string, string> = {
  "All": "Tất cả",
  "Addiction": "Nghiện & Lệ thuộc",
  "ADHD": "Rối loạn tăng động giảm chú ý (ADHD)",
  "Aggression": "Hung hăng & Nổi nóng",
  "Agitation": "Kích động & Bồn chồn",
  "Alertness": "Tỉnh táo & Cảnh giác",
  "Allergies": "Dị ứng",
  "Anger": "Tức giận & Phẫn nộ",
  "Ankle Ache": "Đau mắt cá chân",
  "Anxiety": "Lo âu & Bất an",
  "Anxity": "Rối loạn lo âu",
  "Arguing": "Tranh cãi & Xung đột",
  "Attention": "Chú ý & Tập trung",
  "Autism": "Hỗ trợ tự kỷ",
  "Back pain": "Đau lưng",
  "Balance": "Cân bằng & Hài hòa",
  "Behavioral patterns": "Khuôn mẫu hành vi",
  "Bitterness": "Cay đắng & Oán giận",
  "Bloating": "Đầy hơi & Chướng bụng",
  "Blood pressure": "Huyết áp",
  "Blood sugar": "Đường huyết",
  "Body aches": "Đau nhức cơ thể",
  "Body itching": "Ngứa ngáy cơ thể",
  "Breathing difficulty": "Khó thở & Khó chịu đường thở",
  "Calm": "Điềm tĩnh",
  "Calmness": "Bình yên nội tâm",
  "Cancer": "Hỗ trợ ung thư",
  "Career": "Sự nghiệp & Định hướng",
  "Chest congestion": "Nghẽn ngực & Tắc nghẽn hô hấp",
  "Clarity": "Sáng suốt & Minh mẫn",
  "Comfort": "An ủi & Dễ chịu",
  "Communication": "Giao tiếp",
  "Concentration": "Tập trung trí lực",
  "Confidence": "Tự tin",
  "Confusion": "Bối rối & Hoang mang",
  "Connection": "Gắn kết & Kết nối",
  "Constipation": "Táo bón",
  "Courage": "Can đảm & Dũng cảm",
  "Cough": "Ho khan & Đờm",
  "Depression": "Trầm cảm & U uất",
  "Determination": "Quyết tâm & Kiên định",
  "Diabetes": "Tiểu đường & Kiểm soát đường huyết",
  "Digestion": "Tiêu hóa",
  "Discipline": "Kỷ luật bản thân",
  "Disturbed sleep": "Ngủ chập chờn / Mất ngủ",
  "Doubt": "Nghi ngờ & Do dự",
  "Eating disorder": "Rối loạn ăn uống",
  "Emotional balance": "Cân bằng cảm xúc",
  "Emotional eating": "Ăn uống theo cảm xúc",
  "Emotional stability": "Ổn định cảm xúc",
  "Emotional vulnerability": "Tổn thương cảm xúc",
  "Empathy": "Thấu cảm & Đồng cảm",
  "Energy": "Năng lượng & Sinh lực",
  "Enthusiasm": "Nhiệt huyết & Đam mê",
  "Exhaustion": "Kiệt sức & Hao mòn năng lượng",
  "Faith": "Niềm tin & Hy vọng",
  "Fatigue": "Mệt mỏi mãn tính",
  "Fear": "Nỗi sợ & Bất an",
  "Focus": "Tiêu điểm & Tập trung",
  "Forgiveness": "Tha thứ & Bao dung",
  "Frustration": "Bực bội & Thất vọng",
  "Grief": "Đau buồn & Tang thương",
  "Guilt": "Cảm giác tội lỗi",
  "Happiness": "Hạnh phúc & Niềm vui",
  "Harmony": "Hài hòa & Yên bình",
  "Headache": "Đau đầu & Nhức đầu",
  "Healing": "Chữa lành & Phục hồi",
  "Heartbreak": "Tổn thương tình cảm",
  "Hope": "Hy vọng",
  "Impatience": "Thiếu kiên nhẫn & Nóng vội",
  "Indecision": "Lưỡng lự & Khó quyết định",
  "Inner peace": "Bình an nội tâm",
  "Insecurity": "Tự ti & Bất an",
  "Insomnia": "Mất ngủ & Khó ngủ",
  "Irritability": "Dễ cáu gắt & Bực bội",
  "Isolation": "Cô lập & Tách biệt",
  "Jealousy": "Ghen tị & Đố kỵ",
  "Joy": "Niềm vui hân hoan",
  "Knee pain": "Đau khớp gối",
  "Lack of confidence": "Thiếu tự tin",
  "Lack of direction": "Mất phương hướng",
  "Lack of energy": "Thiếu năng lượng",
  "Lack of focus": "Kém tập trung",
  "Lack of motivation": "Thiếu động lực",
  "Loneliness": "Cô đơn & Trống trải",
  "Loss": "Mất mát & Bi thương",
  "Love": "Tình yêu thương",
  "Low mood": "Tâm trạng chùng xuống",
  "Mental clarity": "Tâm trí minh mẫn",
  "Mental fatigue": "Mệt mỏi tinh thần",
  "Migraine": "Đau nửa đầu Migraine",
  "Mood swings": "Thay đổi tâm trạng thất thường",
  "Motivation": "Động lực thúc đẩy",
  "Neck pain": "Đau mỏi cổ vai gáy",
  "Negative thoughts": "Suy nghĩ tiêu cực",
  "Nervousness": "Hồi hộp & Lo lắng",
  "Obsession": "Ám ảnh & Cưỡng chế",
  "Optimism": "Lạc quan",
  "Overthinking": "Suy nghĩ quá mức (Overthinking)",
  "Overwhelmed": "Quá tải & Choáng ngợp",
  "Panic": "Hoảng loạn",
  "Panic attacks": "Cơn hoảng loạn (Panic Attacks)",
  "Patience": "Kiên nhẫn & Nhẫn nại",
  "Peace": "Thanh thản & An lạc",
  "Positivity": "Tích cực",
  "Procrastination": "Trì hoãn",
  "Purpose": "Mục đích sống",
  "Reassurance": "Trấn an & Yên lòng",
  "Relationships": "Mối quan hệ",
  "Relaxation": "Thư giãn & Thả lỏng",
  "Resentment": "Uất hận & Bất mãn",
  "Resilience": "Khả năng phục hồi kiên cường",
  "Restlessness": "Bồn chồn & Đứng ngồi không yên",
  "Sadness": "Buồn bã & Đau lòng",
  "Self-care": "Chăm sóc bản thân",
  "Self-control": "Tự chủ & Kiềm chế",
  "Self-doubt": "Nghi ngờ bản thân",
  "Self-esteem": "Lòng tự trọng & Giá trị bản thân",
  "Self-worth": "Phẩm giá & Tự tôn",
  "Sensory overload": "Quá tải giác quan",
  "Serenity": "Thanh tịnh & Tĩnh lặng",
  "Shoulder pain": "Đau mỏi vai",
  "Sinusitis": "Viêm xoang",
  "Sleep": "Giấc ngủ",
  "Sleep disturbance": "Rối loạn giấc ngủ",
  "Spiritual growth": "Phát triển tâm linh",
  "Stability": "Ổn định & Vững vàng",
  "Stomach ache": "Đau dạ dày / Đau bụng",
  "Strength": "Sức mạnh nội tâm",
  "Stress": "Căng thẳng & Áp lực (Stress)",
  "Tension": "Căng thẳng & Co cứng cơ",
  "Tiredness": "Uể oải & Mệt mỏi",
  "Trauma": "Chấn thương tâm lý / Sang chấn",
  "Trust": "Tin tưởng & Lòng tin",
  "Vitality": "Sức sống & Sinh khí",
  "Weight loss": "Giảm cân & Kiểm soát cân nặng",
  "Worry": "Lo lắng & Bận tâm"
};

export const translations: StaticTranslations = {
  "navbar": {
    "home": "Trang chủ",
    "export": "Xuất khẩu",
    "therapy": "Trị liệu",
    "contact": "Liên hệ",
    "myBookings": "Lịch đặt của tôi",
    "admin": "Quản trị viên",
    "console": "Bảng điều khiển",
    "language": "Ngôn ngữ",
    "selectLanguage": "Chọn Ngôn ngữ Thiêng liêng",
    "subTitle": "Phòng khám Hào quang & Nông nghiệp",
    "searchPlaceholder": "Tìm kiếm ngôn ngữ...",
    "toggleMenu": "Chuyển đổi menu điều hướng",
    "adminTitle": "Bảng Kiểm soát Quản trị viên"
  },
  "footer": {
    "desc": "Một hệ sinh thái cao cấp, mang tần số rung động cao, kết hợp chuỗi cung ứng nông nghiệp doanh nghiệp và phân phối gia vị toàn cầu với các phòng khám trị liệu sóng âm lượng tử và tần số sinh học hoa cỏ.",
    "agriTitle": "Khối Nông nghiệp",
    "wellnessTitle": "Khối Chăm sóc Sức khỏe",
    "corpTitle": "Văn phòng Doanh nghiệp",
    "agriLink1": "Gia vị Thượng hạng & Tinh hoa Ẩm thực",
    "agriLink2": "Nhựa Shilajit Himalaya Tinh khiết",
    "agriLink3": "Chiết xuất Trị liệu Hương thơm Hữu cơ",
    "agriLink4": "Chứng nhận Kiểm dịch Thực vật Theo yêu cầu",
    "agriStatus": "● 100% Đã được Kiểm toán Truy xuất Nguồn gốc",
    "wellnessLink1": "Hoa Bach",
    "wellnessLink2": "Liệu pháp Rekkhanoho",
    "wellnessLink3": "Căn chỉnh Đa âm Thạch anh 432Hz",
    "wellnessLink4": "Đặt lịch Phiên Trị liệu Nội trú Riêng tư",
    "corpOffice": "Văn phòng Thương mại Toàn cầu:",
    "corpSanctuary": "Khu Bảo tồn Sức khỏe:",
    "rights": "Bảo lưu mọi quyền. Thực thể Thương mại Đã đăng ký.",
    "myBookings": "Lịch đặt của tôi",
    "badgeApeda": "CHỨNG NHẬN APEDA",
    "badgeFssai": "XUẤT KHẨU TIÊU CHUẨN FSSAI",
    "badgeUsda": "Tuân thủ HỮU CƠ USDA"
  },
  "home": {
    "heroTitle": "Sự Giao thoa giữa Thương mại Toàn cầu & Chữa lành Toàn diện",
    "heroSubtitle": "Dharaaveda hài hòa chuỗi cung ứng nông nghiệp cao cấp với các liệu pháp phục hồi năng lượng tự nhiên.",
    "ctaExports": "Khám phá Xuất khẩu",
    "ctaTherapies": "Khám phá Trị liệu",
    "aboutTitle": "Kết nối Tinh hoa Đất mẹ & Sự Phục hồi Cá nhân",
    "aboutSubtitle": "TRIẾT LÝ HAI PHÂN VẬN HÀNH CỦA CHÚNG TÔI",
    "aboutDesc1": "Dharaaveda Global Exim tận tâm mang các sản phẩm nông nghiệp cao cấp của Ấn Độ ra thị trường quốc tế, đồng thời thúc đẩy lối sống chăm sóc sức khỏe toàn diện bắt nguồn từ thiên nhiên. Chúng tôi chuyên về các loại gia vị có nguồn gốc đạo đức, rau củ quả sấy khô, bột rau củ và trái cây, thảo mộc, hạt kê, gạo, nguyên liệu thực phẩm và các sản phẩm giá trị gia tăng đáp ứng các tiêu chuẩn chất lượng quốc tế khắt khe.",
    "aboutDesc2": "Song hành cùng hoạt động kinh doanh xuất khẩu toàn cầu, Khối Chăm sóc Sức khỏe Toàn diện của chúng tôi mang đến các liệu pháp chữa lành tự nhiên nhằm hỗ trợ sức khỏe thể chất, cảm xúc và tinh thần. Thông qua Liệu pháp Hoa Bach, chữa lành bằng âm thanh, thiền định, chữa lành năng lượng, chánh niệm và các phương pháp chăm sóc sức khỏe toàn diện khác, chúng tôi giúp mọi người tái lập sự cân bằng và đón nhận cuộc sống khỏe mạnh hơn. Cam kết của chúng tôi về chất lượng, sự bền vững và sức khỏe tạo ra giá trị bền vững cho các cộng đồng trên toàn thế giới.",
    "showcaseTitle": "Khám phá các Phân ngành của Chúng tôi",
    "showcaseSubtitle": "Chọn một lĩnh vực để bước vào không gian chuyên biệt của chúng tôi",

    "exportCardTitle": "Khối Xuất khẩu",
    "exportCardSubtitle": "Thương mại Toàn cầu Doanh nghiệp",
    "exportCardBadge": "CHUỖI CUNG ỨNG TOÀN CẦU",
    "exportCardDesc": "Dharaaveda Global Exim là đối tác tìm nguồn cung ứng toàn cầu đáng tin cậy cho các sản phẩm nông sản, thực phẩm, sức khỏe và Panchgavya cao cấp của Ấn Độ. Chúng tôi hợp tác với nông dân, nhà sản xuất và các nhóm sản xuất được chứng nhận để cung cấp gia vị nguyên hạt, gia vị pha trộn, rau củ sấy khô, rau tươi đặc sản, thảo mộc, bột rau củ quả, hạt kê, gạo, nguyên liệu thực phẩm, đồ ăn nhẹ, thực phẩm chế biến giá trị gia tăng và các sản phẩm Panchgavya chính thống ra thị trường quốc tế. Mọi lô hàng đều được tìm nguồn cung ứng có trách nhiệm, đảm bảo chất lượng thông qua thử nghiệm tại phòng thí nghiệm được NABL công nhận, tuân thủ an toàn thực phẩm quốc tế và các yêu cầu xuất khẩu, mang lại sự tin cậy, khả năng truy xuất nguồn gốc và sự xuất sắc trên toàn bộ chuỗi cung ứng toàn cầu.",

    "exportCardHighlight1": "Nhà xuất khẩu Đăng ký APEDA",
    "exportCardHighlight2": "Nhà xuất khẩu Có giấy phép FSSAI",
    "exportCardHighlight3": "Tuân thủ Đầy đủ IEC & GST",
    "exportCardHighlight4": "Sản phẩm được Thử nghiệm tại Phòng thí nghiệm NABL",
    "exportCardHighlight5": "Hỗ trợ Chứng từ & Thủ tục Xuất khẩu Toàn diện",
    "exportCardHighlight6": "Đóng gói Nhãn hiệu Riêng & OEM Theo yêu cầu",
    "exportCardHighlight7": "Logistics Đường biển, Đường hàng không & Đa phương thức",
    "exportCardHighlight8": "Đảm bảo Chất lượng Tiêu chuẩn Toàn cầu",
    "exportCardHighlight9": "Nguồn cung ứng Bền vững & Đạo đức",
    "exportCardHighlight10": "Giải pháp Đóng gói Bán buôn & Bán lẻ Linh hoạt",

    "exportHighlight1": "Chứng nhận APEDA & SGS",
    "exportHighlight2": "Thu mua trực tiếp từ nông trại",
    "exportHighlight3": "Tuyến vận tải biển & hàng không toàn cầu",
    "exportHighlight4": "Đóng gói số lượng lớn theo yêu cầu",

    "exportCardBtn": "Xem Dịch vụ Xuất khẩu",
    "therapyCardTitle": "Khối Trị liệu",

    "therapyCardSubtitle": "Chăm sóc Sức khỏe Phục hồi & Toàn diện",

    "therapyCardBadge": "CĂN CHỈNH TRƯỜNG SINH HỌC",

    "therapyCardDesc":
      "Tái kết nối với sự cân bằng nội tâm, sự nhẹ nhàng trong cảm xúc và cảm giác khỏe mạnh sâu sắc thông qua phương pháp tiếp cận tinh tế, mang tính cá nhân hóa đối với sức khỏe toàn diện.",

    "therapyCardDesc2":
      "Các buổi chăm sóc sức khỏe của chúng tôi kết hợp chu đáo giữa trí tuệ truyền thống và các phương pháp chăm sóc sức khỏe đương đại, tạo ra một không gian thanh tịnh và riêng tư để thư giãn, nhận thức bản thân, thanh lọc cảm xúc, suy ngẫm trong chánh niệm và phục hồi cá nhân.",

    "therapySectionTitle": "Các Liệu pháp của Chúng tôi",

    "therapyHighlight1": "Liệu pháp Hoa Bach",

    "therapyHighlight1Desc":
      "Tư vấn tinh chất hoa được cá nhân hóa nhằm hỗ trợ cân bằng cảm xúc, nâng cao nhận thức bản thân và sự bình an nội tâm theo nhu cầu của từng cá nhân.",

    "therapyHighlight2": "Phiên Chăm sóc Sức khỏe Cảm xúc",

    "therapyHighlight2Desc":
      "Các buổi trị liệu hỗ trợ và cá nhân hóa tạo không gian cho sự phản chiếu cảm xúc, tự nhận thức sâu sắc hơn, thư giãn sâu và hòa hợp nội tâm.",

    "therapyHighlight3": "Liệu pháp Sức khỏe Rekkhanho",

    "therapyHighlight3Desc":
      "Một phương pháp thực hành sức khỏe truyền thống tập trung vào việc thư giãn, nhận biết cơ thể trong chánh niệm và nuôi dưỡng cảm giác cân bằng, khỏe mạnh.",

    "therapyCardBtn": "Khám phá Dịch vụ Sức khỏe",
    "whyTitle": "Tại sao Chọn Dharaaveda",
    "whySubtitle": "Tiêu chuẩn không thỏa hiệp trong logistics và chăm sóc sức khỏe",
    "whyTrustTitle": "Tin cậy Tuyệt đối",
    "whyTrustDesc": "Minh bạch hoàn toàn, tuân thủ kiểm dịch thực vật nghiêm ngặt và quy trình bảo mật thông tin được chứng nhận.",
    "whyQualityTitle": "Chất lượng Vedas",
    "whyQualityDesc": "Khả năng truy xuất nguồn gốc trực tiếp từ nông trại đến cảng biển và các phương thuốc tần số sinh học được bào chế riêng.",
    "whyExpertiseTitle": "Chuyên môn Đã được Chứng minh",
    "whyExpertiseDesc": "Di sản nông nghiệp nhiều thế hệ kết hợp với các chuyên gia trị liệu năng lượng được chứng nhận quốc tế.",
    "whyReachTitle": "Tầm với Toàn cầu",
    "whyReachDesc": "Các tuyến vận tải hàng hải đáng tin cậy cung cấp hàng đến các nhà nhập khẩu hàng đầu tại hơn 34 quốc gia.",
    "whyHolisticTitle": "Sức khỏe Toàn diện",
    "whyHolisticDesc": "Chữa lành cấp độ tế bào sâu bên trong các khu bảo tồn thiên nhiên vùng núi thanh khiết.",
    "highlightsTitle": "Điểm nổi bật Nổi bật",
    "highlightsSubtitle": "Các lĩnh vực trọng tâm chính trong hoạt động của chúng tôi",
    "exportHighlightTitle": "Trọng tâm Khối Xuất khẩu",
    "therapyHighlightTitle": "Trọng tâm Khối Trị liệu",
    "highlightsExport1": "Sản phẩm Nông nghiệp",
    "highlightsExport1Desc": "Chuối Cavendish thu hoạch thủ công, xoài Alphonso và chiết xuất mía hữu cơ.",
    "highlightsExport2": "Gia vị Thượng hạng",
    "highlightsExport2Desc": "Nghệ Salem, bạch đậu khấu đậm đà, ớt Guntur và tiêu đen Malabar.",
    "highlightsExport3": "Sản phẩm Sấy khô",
    "highlightsExport3Desc": "Hành tây mảnh sấy ở nhiệt độ thấp, cà chua sấy phun và bột củ dền đỏ.",
    "highlightsExport4": "Logistics Toàn cầu",
    "highlightsExport4Desc": "Hút chân không ngăn ẩm chuyên dụng, chứng nhận SGS và hồ sơ thông quan cảng thuận lợi.",
    "highlightsTherapy1": "Liệu pháp Hoa Bach",
    "highlightsTherapy1Desc": "Các phương thuốc lỏng tùy chỉnh được lựa chọn để giải tỏa căng thẳng nhận thức và phục hồi thần kinh.",
    "highlightsTherapy2": "Rekkhanoho",
    "highlightsTherapy2Desc": "Cân bằng luân xa trường sinh học không xâm lấn và phục hồi trường năng lượng sắc màu.",
    "highlightsTherapy3": "Sức khỏe Cảm xúc",
    "highlightsTherapy3Desc": "Các phác đồ phục hồi hệ thần kinh được thiết kế để giải tỏa tình trạng mệt mỏi do lối sống.",
    "highlightsTherapy4": "Chữa lành Năng lượng",
    "highlightsTherapy4Desc": "Căn chỉnh âm thanh bát chuông thạch anh đa âm 432Hz bên trong các phòng triệt tiêu sóng điện từ.",
    "statsTitle": "Dấu ấn Hoạt động của Chúng tôi",
    "statsSubtitle": "Đo lường tác động toàn cầu và thành công lâm sàng của chúng tôi",
    "statCountries": "Quốc gia Phục vụ",
    "statProducts": "Danh mục Sản phẩm",
    "statSessions": "Phiên Trị liệu Thực hiện",
    "statSatisfaction": "Sự Hài lòng của Khách hàng",
    "testimonialsTitle": "Tiếng vọng Đồng điệu",
    "testimonialsSubtitle": "Phản hồi từ các đối tác thương mại và du khách khu bảo tồn của chúng tôi",
    "ctaTitle": "Bắt đầu Hành trình của Bạn",
    "ctaSubtitle": "Kết nối với các bàn làm việc chuyên môn của chúng tôi",
    "ctaExportBoxTitle": "Bạn đang Tìm kiếm Giải pháp Xuất khẩu?",
    "ctaExportBoxDesc": "Kết nối với bàn Trọng tài Hàng hóa của chúng tôi để ký hợp đồng container số lượng lớn, đóng gói theo yêu cầu hoặc tuân thủ logistics.",
    "ctaExportBoxBtn": "Nói chuyện với Bộ phận Xuất khẩu",
    "ctaTherapyBoxTitle": "Bạn đang Tìm kiếm Sự Chữa lành Toàn diện?",
    "ctaTherapyBoxDesc": "Đặt lịch tư vấn riêng hoặc đặt biệt thự lưu trú tại khu bảo tồn núi Wayanad của chúng tôi để căn chỉnh trường sinh học.",
    "ctaTherapyBoxBtn": "Đặt Lịch Tiếp nhận Khu Bảo tồn"
  },
  "export": {
    "division": "Phân ban Thương mại Quốc tế",
    "heroTitle": "XUẤT SẮC CHUỖI CUNG ỨNG TOÀN CẦU",
    "heroDesc": "Dharaaveda Global Exim chuyên xuất khẩu các sản phẩm nông nghiệp cao cấp, nguyên liệu thực phẩm và các sản phẩm chăm sóc sức khỏe tự nhiên tới khách hàng trên toàn thế giới. Mạng lưới tìm nguồn cung ứng, đảm bảo chất lượng và logistics tích hợp của chúng tôi đảm bảo giao hàng đáng tin cậy, khả năng truy xuất nguồn gốc đầy đủ và tuân thủ các quy định thương mại quốc tế cũng như an toàn thực phẩm.",
    "apedaAuth": "Nguồn cung Ứng Đạo đức",
    "sgsPurity": "Logistics Toàn cầu",
    "cargoTransit": "VẬN TẢI HÀNG HÓA TOÀN CẦU",
    "cargoDesc": "Định tuyến Hàng hóa Đường biển & Đường hàng không",
    "secure": "AN TOÀN",
    "catalogue": "DANH MỤC NĂNG ĐỘNG",
    "selectGoods": "Chọn Nông sản Hàng hóa",
    "searchPlaceholder": "Tìm kiếm danh mục hoặc sản phẩm...",
    "noMatch": "Không có danh mục hoặc sản phẩm nào khớp với thông số của bạn.",
    "adjustSearch": "Hãy thử điều chỉnh từ khóa tìm kiếm.",
    "freightNetworks": "Mạng lưới Vận tải Toàn cầu",
    "operationsTitle": "Hoạt động Thương mại Xây dựng trên Sự Liêm chính",
    "sgsTitle": "Xác minh Đầy đủ của SGS",
    "sgsDesc": "Mỗi lô hàng đều trải qua sắc ký khí và các thử nghiệm độ tinh khiết phân tích. Sự tuân thủ kiểm dịch thực vật đảm bảo thủ tục hải quan tại cảng diễn ra nhanh chóng, thuận lợi.",
    "isoTitle": "Tiêu chuẩn Tương hỗ ISO",
    "isoDesc": "Vận hành theo các hướng dẫn vệ sinh quốc tế nghiêm ngặt. Đóng gói hút chân không ngăn chặn tia UV, giữ nguyên độ tươi ngon trong suốt quá trình vận chuyển.",
    "originTitle": "Nguồn gốc Trực tiếp Wayanad",
    "originDesc": "Trang trại gia vị của chúng tôi cắt giảm các khâu trung gian thương mại không cần thiết, đảm bảo mức thù lao công bằng tối đa trực tiếp đến những người nông dân nhỏ theo phương pháp canh tác Vedas địa phương.",
    "fastTrack": "BÁO GIÁ NHANH CHÓNG",
    "speakArbitrage": "Trao đổi với Bàn Trọng tài Hàng hóa của Chúng tôi",
    "arbitrageDesc": "Cần độ ẩm tùy chỉnh chuyên biệt, khối lượng tấn lớn hoặc hợp đồng vận chuyển container đường biển? Kết nối trực tiếp để được xử lý thương mại ưu tiên.",
    "cargoTimelines": "Tiến độ Vận chuyển Hàng hóa Điển hình",
    "sgsClearance": "Thông quan phân tích SGS:",
    "sgsDays": "4-5 Ngày Làm việc",
    "packagingPrep": "Chuẩn bị đóng gói theo yêu cầu:",
    "packagingDays": "5-7 Ngày Làm việc",
    "portOfLoad": "Cảng xếp hàng FOB:",
    "portName": "Nhava Sheva, Mumbai",
    "secureTransit": "VẬN CHUYỂN AN TOÀN",
    "readyStatus": "100% SẴN SÀNG",
    "qualityHighlights": "Điểm nổi bật về Chất lượng Xuất khẩu",
    "keyBenefits": "Lợi ích Then chốt",
    "shippingPacking": "Đóng gói & Vận chuyển Toàn cầu",
    "packageLabel": "Quy cách đóng gói:",
    "capabilityLabel": "Năng lực cung ứng:",
    "showcaseCategories": {
      "spices": {
        "badge": "Phân ban Gia vị & Bổ sung Hương vị",
        "title": "Gia vị Thượng hạng & Bổ sung Đích thực",
        "description": "Các loại hương liệu thảo mộc chuẩn Vedas, ớt cay nồng và bột gia vị ẩm thực phức hợp được xay xát theo tiêu chuẩn an toàn vi sinh tuyệt đối. Nguồn cung trực tiếp từ nông trại đảm bảo hàm lượng tinh dầu đậm đặc và hương vị mạnh mẽ.",
        "highlights": [
          "Lựa chọn nghệ vàng Curcumin Gold (>5%)",
          "Hạt tiêu đen Tellicherry được kiểm định Piperine",
          "Ớt đỏ Guntur âm tính hoàn toàn với thuốc nhuộm Sudan Dye",
          "Nghiền lạnh vệ sinh kiểm soát nhiệt độ thấp"
        ],
        "benefits": [
          "Giữ lại lượng tinh dầu dễ bay hơi ở mức cao",
          "Độ ổn định hương thơm và mùi vị nguyên bản",
          "Chế biến 100% hữu cơ, không phụ gia hóa chất",
          "Tuân thủ tiêu chuẩn an toàn Aflatoxin toàn cầu"
        ],
        "packaging": "Bao giấy Kraft nhiều lớp 25kg kèm lớp lót poly bên trong, có tùy chọn đóng gói hút chân không.",
        "capability": "Các lô hàng ghép container LCL hỗn hợp hoặc lên đến 20 Tấn mỗi container FCL.",
        "shippingInfo": "FOB Nhava Sheva (Mumbai) hoặc Cảng Mundra. Tuyến hàng không ưu tiên.",
        "features": [
          {
            "title": "Nghệ Vàng Curcumin Gold",
            "desc": "Bột nghệ vàng chứa hàm lượng curcumin hoạt tính vượt quá 5% dùng cho thực phẩm và dược liệu."
          },
          {
            "title": "Hạt tiêu đen Malabar",
            "desc": "Hạt tiêu đen cỡ lớn nổi tiếng với vị cay nồng đậm của piperine và hương thơm mộc mạc."
          },
          {
            "title": "Ớt Xay Lạnh Cryo",
            "desc": "Bột ớt Guntur Sannam được nghiền dưới sự kiểm soát nhiệt độ lạnh để tránh bay hơi tinh dầu do nhiệt."
          },
          {
            "title": "Hạt Mùi Hương Cam Quýt",
            "desc": "Hạt ngò Malwa cao cấp được nghiền mịn, mang lại hương vị cam chanh tươi mát dễ bay hơi."
          }
        ]
      },
      "veg_powders": {
        "badge": "Bàn Rau củ Quả Dạng Bột",
        "title": "Bột Rau củ Sấy khô Tinh khiết",
        "description": "Kỷ nguyên Tươi ngon từ Thiên nhiên, Được Bảo tồn Chuyên nghiệp\n\nDharaaveda Global Exim cung cấp dòng sản phẩm Bột Rau củ Sấy khô cao cấp được sản xuất từ các loại rau tươi nông trại tuyển chọn bằng công nghệ sấy khô tiên tiến. Sản phẩm của chúng tôi giữ nguyên màu sắc, mùi thơm, hương vị tự nhiên và giá trị dinh dưỡng, lý tưởng cho nhiều ứng dụng chế biến thực phẩm và công nghiệp.\n\nĐược chế biến trong điều kiện vệ sinh nghiêm ngặt và tuân thủ các tiêu chuẩn chất lượng quốc tế, bột rau củ của chúng tôi được các nhà sản xuất thực phẩm, công ty dược liệu dinh dưỡng, nhà sản xuất gia vị và các nhà xuất khẩu trên toàn thế giới tin cậy. Chúng tôi cam kết cung cấp chất lượng nhất quán, nguồn cung đáng tin cậy và các giải pháp đóng gói tùy chỉnh để đáp ứng nhu cầu đa dạng của khách hàng toàn cầu.",
        "highlights": [
          "100% Tự nhiên & Chất lượng Thượng hạng",
          "Chế biến Hợp Vệ sinh Tuyệt đối",
          "Không Phẩm màu hay Chất bảo quản Nhân tạo",
          "Chất lượng Nhất quán cho Thị trường Xuất khẩu",
          "Tùy chọn Đóng gói Bán buôn & Bán lẻ",
          "Cung cấp Thông số Kỹ thuật Tùy chỉnh theo Yêu cầu"
        ],
        "benefits": [
          "Tỷ lệ hoàn nguyên nước nhanh chóng tức thì",
          "Nồng độ đậm đặc của hương vị hữu cơ nguyên bản",
          "Giữ lại vitamin tự nhiên và chất xơ quý giá",
          "Duy trì sắc tố thị giác tự nhiên hoàn hảo"
        ],
        "packaging": "Thùng sợi fiber với hai lớp túi polyethylene bên trong (20 kg / 25 kg).",
        "capability": "12-15 Tấn mỗi FCL. Công thức pha trộn gia vị/rau củ theo yêu cầu.",
        "shippingInfo": "Vận chuyển đường biển qua container lạnh có kiểm soát nhiệt độ đến các cảng toàn cầu.",
        "features": [
          {
            "title": "Cà chua Sấy phun",
            "desc": "Bột thịt cà chua đỏ hòa tan giàu lycopene, mang lại vị umami đậm đà tức thì."
          },
          {
            "title": "Củ dền Đỏ Betalain",
            "desc": "Bột củ dền nghiền mịn mang lại màu đỏ thẫm tự nhiên và hàm lượng nitrat dồi dào."
          },
          {
            "title": "Rau Bina Chlorophyll",
            "desc": "Bột rau chân vịt hòa tan màu xanh tươi khóa chặt chất sắt và diệp lục tố tự nhiên."
          },
          {
            "title": "Tỏi Allicin",
            "desc": "Bột tỏi cay nồng được nghiền từ những nhánh tỏi chọn lọc, mang lại sự hòa tan và hương vị nhanh chóng."
          }
        ]
      },
      "fruit_powders": {
        "badge": "Bàn Bột Trái cây Vườn cây Ăn quả",
        "title": "Bột Trái cây & Chiết xuất Hòa tan",
        "description": "Bột Trái cây Cao cấp cho Ngành Thực phẩm Toàn cầu\n\nDharaaveda Global Exim cung cấp dòng sản phẩm Bột Trái cây Sấy khô thượng hạng được sản xuất từ trái cây tươi ngon, chất lượng cao được chọn lọc kỹ càng bằng công nghệ khử nước hiện đại. Bột trái cây của chúng tôi bảo tồn trọn vẹn hương vị, mùi thơm, màu sắc tự nhiên và giá trị dinh dưỡng của trái cây tươi, là nguyên liệu lý tưởng cho các ngành thực phẩm, đồ uống, dược liệu dinh dưỡng và bánh kẹo.\n\nĐược sản xuất trong điều kiện vệ sinh nghiêm ngặt và tuân thủ các tiêu chuẩn chất lượng quốc tế, sản phẩm của chúng tôi được các nhà chế biến thực phẩm, nhà sản xuất đồ uống, công ty thực phẩm bổ sung và các nhà nhập khẩu toàn cầu tin dùng. Chúng tôi cam kết mang lại chất lượng ổn định, nguồn cung bền vững và các giải pháp bao bì tùy chỉnh linh hoạt.",
        "highlights": [
          "100% Tự nhiên & Chất lượng Thượng hạng",
          "Chế biến Hợp Vệ sinh",
          "Không Phẩm màu, Hương liệu hay Chất bảo quản Nhân tạo",
          "Hương vị & Mùi thơm Tự nhiên Phong phú",
          "Sản phẩm Tiêu chuẩn Xuất khẩu Quốc tế",
          "Tùy chọn Đóng gói Bán buôn & Bán lẻ",
          "Thông số Kỹ thuật Tùy chỉnh theo Đơn đặt hàng"
        ],
        "benefits": [
          "Mùi thơm trái cây nguyên bản và vị chua ngọt tự nhiên",
          "Giữ lại lượng Vitamin C và hoạt chất sinh học cao",
          "Độ hòa trộn hoàn hảo cho ngành sữa và làm bánh",
          "Nguyên liệu đáp ứng tiêu chuẩn nhãn sạch (Clean-label)"
        ],
        "packaging": "Túi nhôm hút chân không bên trong hộp carton tổng chịu lực.",
        "capability": "8-10 Tấn mỗi FCL. Hỗ trợ đóng gói nhãn hiệu riêng (Private label).",
        "shippingInfo": "Vận chuyển hàng không hỏa tốc hoặc container đường biển có giám sát nhiệt độ.",
        "features": [
          {
            "title": "Chuối Cavendish",
            "desc": "Bột chuối xanh và chín giàu tinh bột kháng, hoàn hảo cho các hỗn hợp không chứa gluten."
          },
          {
            "title": "Xoài Kesar",
            "desc": "Bột xoài vàng óng lưu giữ trọn vẹn mùi thơm ngọt ngào của xoài Ấn Độ thu hoạch thủ công."
          },
          {
            "title": "Me rừng Amla Giàu Axit Ascorbic",
            "desc": "Bột quả me rừng hữu cơ chứa hàm lượng Vitamin C tự nhiên vô cùng đậm đặc."
          },
          {
            "title": "Lựu Đỏ Chống Oxy Hóa",
            "desc": "Bột nước ép lựu sấy phun cung cấp polyphenol phong phú và sắc hồng tự nhiên đẹp mắt."
          }
        ]
      },
      "moringa": {
        "badge": "Bàn Siêu thực phẩm Chùm ngây (Moringa)",
        "title": "Sản phẩm Chùm ngây Hữu cơ Cao cấp",
        "description": "Lá, bột, trà và chiết xuất Moringa oleifera được canh tác hữu cơ từ các nông trường năng suất cao, không thuốc trừ sâu tại Ấn Độ. Được chế biến theo quy trình sấy bóng râm để bảo vệ các axit amin thiết yếu.",
        "highlights": [
          "Cây trồng có chứng nhận hữu cơ USDA & APEDA",
          "Quy trình làm khô lá nghiêm ngặt trong bóng râm",
          "Chuẩn hóa hàm lượng hóa thực vật và flavonoid",
          "Nguyên liệu lá sạch 99,9%, hoàn toàn không lẫn cát bụi"
        ],
        "benefits": [
          "Protein thực vật hoàn chỉnh với 9 loại axit amin",
          "Hàm lượng sắt, canxi và vitamin cực kỳ phong phú",
          "Thời hạn sử dụng rất ổn định khi đóng gói chân không",
          "Lý tưởng cho thực phẩm bổ sung và mỹ phẩm cao cấp"
        ],
        "packaging": "Túi rào cản chân không kèm gói hút ẩm silica gel, đóng gói trong hộp gia cố.",
        "capability": "5-8 Tấn mỗi lô sản xuất. Tùy chỉnh kích thước cắt lá và quy cách đóng gói.",
        "shippingInfo": "Container khô niêm phong, chuyển phát nhanh hàng không tới các nhà phân phối sức khỏe toàn cầu.",
        "features": [
          {
            "title": "Bột Lá Chùm Ngây Hữu Cơ",
            "desc": "Bột lá chùm ngây nghiền mịn với màu xanh ngọc lục bảo sâu thẳm và vị thanh mát của cỏ non."
          },
          {
            "title": "Lá Khô Sạch Tuyển Chọn",
            "desc": "Lá nguyên cành sấy bóng râm được phân loại cơ học để loại bỏ cành, cuống và bụi bẩn."
          },
          {
            "title": "Trà Thảo Mộc Chùm Ngây",
            "desc": "Lá cắt đồng đều tối ưu cho túi lọc trà, mang lại thức uống thảo mộc tươi mới thanh lọc cơ thể."
          },
          {
            "title": "Chiết Xuất Chuẩn Hóa",
            "desc": "Chiết xuất lá chùm ngây đậm đặc chuẩn hóa bioflavonoid cho các công thức dược liệu."
          }
        ]
      },
      "seeds": {
        "badge": "Bàn Hạt Lấy Dầu & Hạt Dinh Dưỡng",
        "title": "Hạt Dinh Dưỡng & Lấy Dầu Phân Loại Cao Cấp",
        "description": "Dharaaveda Global Exim cung cấp các loại hạt chất lượng xuất khẩu cao cấp có nguồn gốc trực tiếp từ các trang trại đáng tin cậy trên khắp Ấn Độ. Mỗi lô hàng đều được làm sạch tỉ mỉ, phân loại và đóng gói theo các tiêu chuẩn vệ sinh nghiêm ngặt, đảm bảo độ tinh khiết cao, độ tươi mới và tuân thủ các yêu cầu xuất khẩu quốc tế cũng như APEDA.",
        "highlights": [
          "Chất lượng Xuất khẩu Quốc tế",
          "Độ Tinh khiết Cao Vượt trội",
          "Chế biến Hợp Vệ sinh",
          "Tuân thủ Tiêu chuẩn APEDA",
          "Khả năng Cung ứng Số lượng Lớn"
        ],
        "benefits": [
          "Tỷ lệ chiết xuất dầu tự nhiên cao",
          "Hạt sạch hoàn hảo, không lẫn tạp chất và đất cát",
          "Kích thước hạt đồng đều và màu sắc chuẩn xác",
          "Đóng gói kín ngăn chặn hơi ẩm khí quyển"
        ],
        "packaging": "Bao dệt polypropylene hoặc bao giấy nhiều lớp (25 kg / 50 kg).",
        "capability": "18-22 Tấn mỗi container (FCL). Tùy chỉnh thông số độ ẩm.",
        "shippingInfo": "Tàu biển chuyên tuyến trực tiếp, vận tải hàng rời đến các nhà máy bánh mì và phân phối thương mại.",
        "features": [
          {
            "title": "Hạt Lanh (Flax Seeds)",
            "desc": "Hạt lanh (Linum usitatissimum) là loại hạt dầu cao cấp được đánh giá cao nhờ hàm lượng Omega-3 (ALA), chất xơ, protein và khoáng chất dồi dào."
          },
          {
            "title": "Hạt Mè / Vừng (Sesame Seeds)",
            "desc": "Hạt mè (Sesamum indicum) là loại hạt giàu dinh dưỡng nổi tiếng với hàm lượng dầu cao, chất béo lành mạnh, canxi và sắt."
          },
          {
            "title": "Hạt Chia (Chia Seeds)",
            "desc": "Hạt chia (Salvia hispanica) là siêu thực phẩm giàu dưỡng chất chứa nhiều axit béo Omega-3, chất xơ và protein thực vật."
          },
          {
            "title": "Hạt Bí Ngô (Pumpkin Seeds)",
            "desc": "Hạt bí (Pepitas) là loại hạt ăn được giàu dinh dưỡng chứa đầy protein, chất béo lành mạnh, magie, kẽm, sắt và chất chống oxy hóa."
          }
        ]
      },
      "dehydrated_veg": {
        "badge": "Bàn Rau củ Khô Khử nước",
        "title": "Danh mục Rau củ Sấy khô Cao cấp",
        "description": "Rau củ sấy khô chất lượng cao có nguồn gốc từ các nhà cung cấp đáng tin cậy của Ấn Độ, được chế biến cẩn thận để giữ lại hương vị, màu sắc và mùi thơm tự nhiên. Thích hợp cho các nhà sản xuất thực phẩm, kênh Horeca, nhà bán buôn và các nhà phân phối quốc tế.",
        "highlights": [
          "100% nguồn gốc xuất xứ nông sản Ấn Độ cao cấp",
          "Bảo tồn hương vị, màu sắc & mùi thơm tự nhiên",
          "Có sẵn dạng lát mỏng, hạt nhỏ, bột, thái lát và hạt lựu",
          "Cấp độ thực phẩm, chất lượng xuất khẩu theo thông số người mua"
        ],
        "benefits": [
          "Thời hạn bảo quản dài và lưu trữ vô cùng thuận tiện",
          "Lý tưởng cho ngành chế biến thực phẩm & Horeca",
          "Bảo vệ chống ẩm với lớp màng lót bao bì bên trong",
          "Đóng gói nhãn riêng và đóng gói số lượng lớn theo yêu cầu"
        ],
        "packaging": "Bao poly/giấy thực phẩm 5 kg, 10 kg, 20 kg, 25 kg & 50 kg, thùng carton HDPE & hộp sóng chịu lực.",
        "capability": "10-12 Tấn mỗi FCL. Cắt thái tùy chỉnh, đa dạng dạng hình thái & nhãn hiệu riêng.",
        "shippingInfo": "Container khô tiêu chuẩn hoặc container lạnh chuyển đến các xưởng chế biến gia vị công nghiệp.",
        "features": [
          {
            "title": "Hành tây & Tỏi Sấy khô",
            "desc": "Có sẵn dạng lát mỏng, băm nhỏ, hạt nhỏ & bột dùng cho chế biến thực phẩm, súp & gia vị hỗn hợp."
          },
          {
            "title": "Gừng & Cà chua Sấy khô",
            "desc": "Thái lát sạch & nghiền bột cho hỗn hợp gia vị, đồ uống, nước xốt, bánh kẹo & bữa ăn sẵn."
          },
          {
            "title": "Cà rốt & Củ dền Sấy khô",
            "desc": "Giàu màu sắc & dinh dưỡng tự nhiên cho súp, sinh tố, thức ăn trẻ em, màu tự nhiên & đồ uống sức khỏe."
          },
          {
            "title": "Rau Bina & Bắp cải Sấy khô",
            "desc": "Rau xanh ổn định trên kệ & bắp cải thái nhỏ cho mì ăn liền, mì ống, tương ớt & dịch vụ ăn uống."
          }
        ]
      },
      "dehydrated_fruits": {
        "badge": "Bàn Trái cây Sấy khô",
        "title": "Trái cây Khô Che Nắng Tự Nhiên",
        "description": "Những lát trái cây sấy khô thượng hạng được chuẩn bị từ các vườn cây hữu cơ thu hoạch bằng tay. Giữ trọn lượng đường fructose tự nhiên, kết cấu dẻo dai ngon miệng và các vitamin thiết yếu mà không cần bất kỳ chất bảo quản hóa học nào.",
        "highlights": [
          "Không thêm đường mía hoặc chất tạo ngọt nhân tạo",
          "Không chứa sulfite, không phẩm màu hóa học",
          "Đa dạng hình dạng cắt thái và độ ẩm theo yêu cầu",
          "Vườn cây ăn quả được chứng nhận không thuốc trừ sâu"
        ],
        "benefits": [
          "Vị ngọt tự nhiên và cảm giác nhai dai dẻo sảng khoái",
          "Độ ổn định bảo quản tuyệt vời trong điều kiện khô ráo",
          "Lý tưởng cho đồ ăn nhẹ và các sản phẩm bánh nướng",
          "Dư lượng thấp và quy trình chế biến nhãn sạch"
        ],
        "packaging": "Túi màng ghép BOPP có gói hút oxy bên trong và đóng thùng carton lớn.",
        "capability": "6-8 Tấn mỗi FCL. Kích thước cắt thái tùy chỉnh theo ý khách hàng.",
        "shippingInfo": "Container khô độ ẩm thấp và vận chuyển hàng không kiểm soát nhiệt độ ổn định.",
        "features": [
          {
            "title": "Mơ Tây Thái Lát",
            "desc": "Những lát mơ mềm, ngọt tự nhiên được bảo quản với hương vị trái cây cô đọng và màu sắc sống động."
          },
          {
            "title": "Quả Sung Miếng",
            "desc": "Những miếng sung phơi khô dẻo mềm giàu chất xơ hòa tan và vị ngọt ngào như caramen."
          },
          {
            "title": "Xoài Sấy Dẻo Dải Dài",
            "desc": "Các dải xoài sấy dài khóa chặt hương thơm nhiệt đới quyến rũ và màu vàng tươi sáng."
          },
          {
            "title": "Đu Đủ Sấy Miếng",
            "desc": "Những lát đu đủ sấy khô được đánh giá cao nhờ kết cấu hảo hạng và hàm lượng vi chất dinh dưỡng phong phú."
          }
        ]
      }
    }
  },
  "myBookings": {
    "badge": "Sổ bộ Thiêng liêng",
    "title": "Lịch Đặt của Tôi",
    "description":
      "Theo dõi các phiên trị liệu tần số rung động cao đã lên lịch của bạn và tải xuống hoặc chia sẻ biên lai lưu trú cao cấp.",
    "paid": "Đã thanh toán",
    "viewSlip": "Xem Phiếu",
    "noResidencies": "Không có Phiên Nội trú nào được Lên lịch",
    "noSessions":
      "Bạn chưa lên lịch cho bất kỳ buổi trị liệu nào. Hãy cùng căn chỉnh trường năng lượng và hòa hợp tần số sinh học của bạn ngay hôm nay.",
    "scheduleSession": "Lên lịch Phiên Trị liệu",
    "downloadReceipt": "Tải Biên lai PDF",
    "shareReceipt": "Chia sẻ Biên lai",
    "bookingReference": "Phiếu Tham chiếu Đặt chỗ",
    "status": "Trạng thái: Tài khoản Đã Thanh toán Lưu trữ",
    "bookingId": "Mã Đặt chỗ",
    "therapyType": "Loại Hình Trị liệu",
    "date": "Ngày",
    "arrivalTime": "Thời gian Đến",
    "duration": "Thời lượng",
    "customerEmail": "Email Khách hàng",
    "transactionId": "Mã Giao dịch",
    "amountPaid": "Số tiền Đã thanh toán",
    "generating": "Đang tạo tài liệu...",
    "downloadPdf": "Tải Biên lai (PDF)",
    "close": "Đóng",
    "receiptDownloaded": "Biên lai đã được tải xuống thành công.",
    "receiptDownloadFailed": "Không thể tạo biên lai PDF.",
    "receiptShared": "Biên lai đã được chia sẻ thành công.",
    "receiptShareFailed": "Không thể chia sẻ biên lai.",
    "receiptGenerateFailed": "Không thể tạo biên lai.",
    "receiptShareFailedFallback": "Không thể chia sẻ biên lai.",
    "bachFlowerTherapy": "LIỆU PHÁP HOA BACH"
  },
  "booking": {
    "clinic": "PHÒNG KHÁM SỨC KHỎE DHARAAVEDA",
    "sanctuary": "Khu bảo tồn Rung động Trường Sinh học",
    "desc": "Khám phá các phiên trị liệu sức khỏe cá nhân hóa được thiết kế để hỗ trợ sự thư giãn, cân bằng cảm xúc và sức khỏe toàn diện của bạn. Tìm hiểu các liệu pháp của chúng tôi và gửi yêu cầu đặt lịch để kết nối trực tiếp với chuyên gia trị liệu.",

    "confidential": "Bảo mật của Bạn",
    "confidentialDesc": "Thông tin chi tiết về việc đặt lịch của bạn sẽ được xử lý với mức độ bảo mật tuyệt đối.",
    "private": "Phiên Trị liệu Cá nhân",
    "privateDesc": "Khám phá các liệu pháp chăm sóc sức khỏe hiện có và chọn phiên trị liệu phù hợp nhất với nhu cầu của bạn.",
    "aligning": "Đang tải dữ liệu...",
    "scheduler": "Đặt lịch Phiên Chăm sóc Sức khỏe",
    "title": "Lên lịch Trị liệu Cho Bạn",
    "formDesc": "Chọn liệu pháp mong muốn, ngày và giờ, sau đó nhập thông tin liên hệ của bạn để hoàn tất gửi yêu cầu đặt hẹn.",
    "successTitle": "Yêu cầu Đặt hẹn Đã Được Tiếp nhận",
    "successDesc": "Cảm ơn bạn, {name}. Yêu cầu đặt hẹn trị liệu cho {service} đã được ghi nhận thành công.",
    "slipTitle": "Tóm tắt Đặt lịch Phiên Trị liệu",
    "date": "Ngày Thực hiện Phiên",
    "hour": "Thời lượng Phiên",
    "note": "Đội ngũ chuyên gia của chúng tôi sẽ liên hệ với bạn qua điện thoại hoặc email nếu cần thêm bất kỳ chi tiết nào.",
    "anotherBtn": "Lên lịch Phiên Trị liệu Khác",
    "labelName": "Họ và Tên Đầy đủ *",
    "labelEmail": "Địa chỉ Email Liên hệ *",
    "labelPhone": "Số Điện thoại Trực tiếp *",
    "labelService": "Dịch vụ Điều chỉnh & Trị liệu *",
    "labelDate": "Ngày Thực hiện Phiên Tư vấn *",
    "labelTime": "Khung giờ Đến Mong muốn *",
    "labelNotes": "Triệu chứng Năng lượng, Yếu tố Căng thẳng hoặc Yêu cầu Đặc biệt",
    "placeholderName": "Nhập họ và tên đầy đủ của bạn",
    "placeholderEmail": "Nhập địa chỉ email của bạn",
    "placeholderPhone": "Nhập số điện thoại liên lạc",
    "placeholderNotes": "Chia sẻ bất kỳ triệu chứng, mong muốn hoặc yêu cầu cụ thể nào (không bắt buộc)",
    "errorFields": "Vui lòng điền đầy đủ tất cả các trường bắt buộc có dấu hoa thị (*).",
    "submitting": "Đang gửi yêu cầu đặt hẹn...",
    "submit": "Tiến hành Đặt lịch",
    "loadingModalities": "Đang tải danh sách liệu pháp hiện có...",
    "pickSlot": "Chọn khung giờ...",
    "slot1": "08:00 - Phiên Buổi sáng",
    "slot2": "11:00 - Phiên Trưa",
    "slot3": "14:30 - Phiên Buổi chiều",
    "slot4": "17:30 - Phiên Chiều tà / Hoàng hôn",

    "stepTherapy": "Liệu pháp",
    "stepDate": "Ngày",
    "stepTime": "Thời gian",
    "stepDetails": "Chi tiết",
    "stepPayment": "Thanh toán",

    "selectTherapy": "Chọn Liệu pháp Trị liệu Của Bạn",
    "emotionalEnergy": "Nâng cao Cảm xúc & Năng lượng",
    "connectTherapist": "Để tìm hiểu các dịch vụ hiện có và các phiên trị liệu được điều chỉnh riêng, vui lòng kết nối trực tiếp với chuyên gia của chúng tôi.",
    "session": "Phiên",
    "choose": "Chọn",

    "selectDate": "Chọn Ngày Thực hiện",
    "back": "Quay lại",
    "selectTimeSlot": "Chọn Khung giờ Hiện có",
    "selectedDate": "Ngày Đã chọn",
    "change": "Thay đổi",
    "loadingSlots": "Đang kiểm tra tình trạng khung giờ...",
    "booked": "Đã được đặt",
    "selected": "Đang chọn",
    "available": "Còn trống",

    "enterDetails": "Nhập Thông tin Liên hệ",
    "fullName": "Họ và Tên Đầy đủ *",
    "emailAddress": "Địa chỉ Email *",
    "mobileNumber": "Số Điện thoại Di động Trực tiếp *",
    "namePlaceholder": "vd: Heinrich Müller",
    "otpPlaceholder": "Nhập mã xác thực OTP gồm 6 chữ số",
    "sendOtp": "Gửi mã OTP",
    "sendingOtp": "Đang gửi mã OTP...",
    "verifyOtp": "Xác thực OTP",
    "verifyingOtp": "Đang xác thực...",
    "resendOtp": "Gửi lại mã OTP",
    "emailVerified": "Email đã được xác thực thành công",
    "notesLabel": "Triệu chứng, Ghi chú hoặc Yêu cầu Đặc biệt (Không bắt buộc)",
    "notesPlaceholder": "Nêu rõ sở thích hoặc mối quan tâm cụ thể của bạn...",
    "continueSummary": "Tiếp tục đến Tóm tắt",

    "healingSubtitle":
      "Không gian chữa lành thanh tịnh, nơi các liệu pháp tự nhiên khôi phục lại sự cân bằng từ sâu bên trong.",

    "sunriseDewIntake": "Phiên Sương Mai (Sunrise Dew)",
    "solarZenithSync": "Đồng điệu Đỉnh Nhật (Solar Zenith)",
    "afternoonStarlight": "Ánh sao Chiều Buông (Afternoon Starlight)",
    "wayanadSunsetCalm": "Sự Bình yên Hoàng hôn Wayanad",
    "dateNoLongerAvailable":
      "Ngày này hiện không còn khả dụng. Vui lòng chọn ngày hôm nay hoặc một ngày trong tương lai."
  },
  "contact": {
    "accessLines": "ĐƯỜNG DÂY TRUY CẬP TRỰC TIẾP",
    "council": "Liên hệ Hội đồng Quản trị DharaAveda",
    "desc": "Dù là phối hợp vận chuyển đường biển cho các chuyến hàng gia vị số lượng lớn hay sắp xếp các liệu trình lâm sàng toàn diện, đội ngũ chuyên viên của chúng tôi luôn mang lại dịch vụ doanh nghiệp chuẩn mực và xuất sắc.",
    "exportDesk": "BÀN ĐIỀU PHỐI LOGISTICS XUẤT KHẨU",
    "cargoAffairs": "Thương vụ Nông sản & Vận tải Biển",
    "sanctuaryAdmissions": "TIẾP NHẬN ĐẶT PHÒNG KHU NGHỈ DƯỠNG TRỊ LIỆU",
    "healingReserves": "Đặt chỗ Liệu pháp Chữa lành Toàn diện",
    "responseRate": "Thời gian phản hồi tiêu chuẩn của chuyên viên môi giới hợp đồng thương mại là trong vòng 24 giờ làm việc.",
    "transmissionSealed": "Thông điệp Đã Được Tiếp Nhận",
    "transmissionDesc": "Thông điệp của bạn, {name}, đã được xử lý thành công. Cố vấn hội đồng từ bộ phận liên quan sẽ liên hệ lại với bạn trong thời gian sớm nhất.",
    "sendAnother": "Gửi Thêm Thông điệp",
    "labelName": "Họ và Tên Của Bạn *",
    "labelEmail": "Địa chỉ Email *",
    "labelPhone": "Số Điện thoại Trực tiếp",
    "labelMessage": "Yêu cầu / Thắc mắc Của Bạn *",
    "placeholderName": "vd: Heinrich Müller",
    "placeholderEmail": "sales@dharaaveda.com",
    "placeholderPhone": "+91 9175462485",
    "placeholderMessage": "Mô tả chi tiết về nhu cầu hàng hóa nông sản số lượng lớn, sự quan tâm đến liệu pháp trị liệu, hoặc câu hỏi đặt lịch...",
    "submit": "Gửi Yêu cầu",
    "transmitting": "Đang chuyển tiếp thông điệp...",
    "errorFields": "Vui lòng hoàn tất tất cả các trường bắt buộc.",
    "addressLine1": "B 501 Springwood, Gần Trạm Xăng HP, Mharunji, Pune – 411057, Maharashtra, Ấn Độ",
    "addressLine2": "B 501 Springwood, Gần Trạm Xăng HP, Mharunji, Pune – 411057, Maharashtra, Ấn Độ",
    "otpSend": "Gửi OTP",
    "otpSending": "Đang gửi",
    "otpVerified": "Đã xác thực",
    "otpHeading": "Xác minh địa chỉ email của bạn",
    "otpSentMessage": "Mã xác thực gồm 6 chữ số đã được gửi đến",
    "otpPlaceholder": "Nhập mã OTP 6 chữ số",
    "otpVerify": "Xác thực OTP",
    "otpVerifying": "Đang xác thực",
    "otpResend": "Gửi lại OTP",
    "otpRequired": "Vui lòng xác minh địa chỉ email của bạn bằng mã OTP trước khi gửi câu hỏi thắc mắc.",
    "phonePlaceholder": "Nhập số điện thoại"
  },
  "testimonialTopics": {
    "backToWellness": "Quay lại Chăm sóc Sức khỏe",
    "sectionLabel": "Câu chuyện Bệnh nhân",
    "pageTitle": "Khám phá Trải nghiệm của Bệnh nhân",
    "pageDescription":
      "Chọn một chủ đề để khám phá các lời chứng thực và trải nghiệm của bệnh nhân liên quan đến lĩnh vực đó.",
    "scrollHint": "← Vuốt hoặc cuộn để khám phá tất cả chủ đề →",

    "topics": Object.fromEntries(
      TESTIMONIAL_TOPICS
        .filter((topic) => topic !== "All")
        .map((topic) => [topic, TOPIC_TRANSLATIONS_VI[topic] || topic])
    ),
  },
  "testimonials": {
    "back": "Quay lại",
    "sectionLabel": "Lời chứng thực",
    "pageTitle": "Lời Chứng thực Từ Bệnh nhân",
    "pageDescription":
      "Lắng nghe chia sẻ trực tiếp từ những người đã trải nghiệm liệu pháp chăm sóc sức khỏe của chúng tôi.",
    "storiesLabel": "Câu chuyện Bệnh nhân",
    "storiesTitle": "Trải nghiệm Đời thực của Bệnh nhân",
    "filterLabel": "Lọc Theo Chủ đề",
    "loading": "Đang tải các lời chứng thực...",
    "empty": "Hiện chưa có lời chứng thực nào.",
    "emptyTopic": "Không tìm thấy câu chuyện bệnh nhân nào cho chủ đề này."
  },
  "product": {
    "extendedCatalogue": "DANH MỤC MỞ RỘNG",
    "premiumItems": "Mặt hàng Cao cấp",
    "viewProducts": "Xem Sản phẩm",
    "titleCatalogue": "Danh mục Sản phẩm",
    "modalCloseTitle": "Đóng Danh mục",
    "aboutProduct": "Về Sản phẩm",
    "applications": "Ứng dụng & Công dụng",
    "keyFeatures": "Đặc tính Chính",
    "shelfLifeStorage": "Thời hạn Sử dụng & Bảo quản",
    "storage": "Bảo quản",
    "availableCurcuminGrades": "Các Cấp độ Curcumin Khả dụng",
    "qualityTesting": "Kiểm tra Chất lượng & Thử nghiệm Phòng Lab",
    "benefitsHighCurcumin": "Lợi ích của Bột Nghệ Hàm lượng Curcumin Cao",
    "gradeApplications": "Phân cấp Chất lượng & Ứng dụng",
    "benefits": "Lợi ích Chính",
    "metadataOrigin": "XUẤT XỨ",
    "metadataPurity": "ĐỘ TINH KHIẾT",
    "metadataGrade": "PHÂN CẤP CHẤT LƯỢNG",
    "metadataPackaging": "QUY CÁCH ĐÓNG GÓI",
    "availableCargo": "Khả năng Cung ứng Hàng hóa",
    "minOrder": "Số lượng Đặt hàng Tối thiểu",
    "pricingModel": "Mô hình Định giá",
    "sendInquiry": "Gửi Yêu cầu Báo giá",
    "close": "Đóng",
    "apedaCompliant": "Đáp ứng Tiêu chuẩn Hàng hóa Xuất khẩu của APEDA",
    "inquiryBadge": "YÊU CẦU THƯƠNG MẠI QUỐC TẾ",
    "inquiryRequestQuote": "Yêu cầu Báo giá",
    "inquiryDirectAccess": "Kết nối trực tiếp với Bàn Xuất khẩu Nông sản của chúng tôi để tìm hiểu về",
    "inquirySuccessTitle": "Yêu cầu Báo giá Đã Được Ghi nhận",
    "inquirySuccessDesc": "Phiếu yêu cầu thương mại của bạn đã được khởi tạo. Đội ngũ chuyên gia hàng hóa của chúng tôi sẽ xem xét thông số kỹ thuật của bạn trong vòng 24 giờ làm việc tiêu chuẩn.",
    "inquiryCloseWindow": "Đóng Cửa sổ",
    "inquiryLabelName": "Họ và Tên Đầy đủ *",
    "inquiryLabelEmail": "Email Doanh nghiệp *",
    "inquiryLabelCompany": "Công ty / Tổ chức",
    "inquiryLabelQuantity": "Số lượng Dự kiến (vd: Tấn) *",
    "inquiryPlaceholderName": "vd: Elena Rostova",
    "inquiryPlaceholderEmail": "sales@dharaaveda.com",
    "inquiryPlaceholderCompany": "vd: Hanseatic Spices GmbH",
    "inquiryPlaceholderQuantity": "vd: 5 Tấn",
    "inquiryMessageLabel": "Yêu cầu Cảng đến Cụ thể / Đóng gói Tùy chỉnh",
    "inquiryPlaceholderMessage": "Nêu rõ yêu cầu đóng gói chân không đặc biệt, cảng đích mong muốn (vd: Rotterdam, Hamburg), và chứng nhận kiểm dịch thực vật...",
    "inquiryLoggingSpecs": "Đang ghi nhận Thông số Hàng hóa...",
    "inquirySubmit": "Gửi Yêu cầu Báo giá",
    "inquiryErrorFields": "Vui lòng điền đầy đủ tất cả các trường bắt buộc.",
    "more": "Xem thêm",
    "less": "Thu gọn",
    "availableForms": "CÁC DẠNG SẢN PHẨM KHẢ DỤNG",
    "spicesIntroduction": "Tại Dharaaveda Global Exim, chúng tôi kết hợp quy trình tìm nguồn cung ứng tỉ mỉ với công nghệ chế biến có kiểm soát để đem đến chất lượng đồng nhất trong mỗi lô hàng xuất xưởng. Các sản phẩm của chúng tôi được sản xuất theo các tiêu chuẩn vệ sinh và kiểm định chất lượng khắt khe, đi kèm thử nghiệm toàn diện và đầy đủ chứng từ pháp lý nhằm đáp ứng các quy chuẩn an toàn thực phẩm cũng như quy định xuất khẩu liên quan.\n\nTừ các loại gia vị nguyên hạt và thảo mộc thơm tự nhiên đến các loại bột mịn gia vị phức hợp, mục tiêu hàng đầu của chúng tôi là lưu giữ trọn vẹn hương vị tự nhiên, hương thơm, màu sắc đặc trưng và giá trị dinh dưỡng xuyên suốt quá trình chế biến, đóng gói và vận chuyển.",
    "sendingOtp": "Đang gửi...",
    "verified": "Đã xác thực ✓",
    "sendOtp": "Gửi mã OTP",
    "orderType": "LOẠI ĐƠN HÀNG",
    "sampleOrder": "Đơn Hàng Mẫu",
    "actualOrder": "Đơn Hàng Thương Mại",
    "targetQuantity": "SỐ LƯỢNG MỤC TIÊU (KG)",
    "minimumQuantityPlaceholder": "Tối thiểu 1 kg",
    "phonePlaceholder": "Nhập số điện thoại",
    "emailVerificationOtp": "Mã OTP Xác thực Email",
    "otpPlaceholder": "Nhập mã OTP 6 chữ số",
    "verifyingOtp": "Đang xác thực...",
    "verifyOtp": "Xác thực OTP",
    "emailVerified": "Email đã được xác thực thành công"
  },
  "wellness": {
    "floatingCTAText": "Đặt lịch Phiên Trị liệu",
    "heroBadge": "",
    "heroTitle": "TÌM LẠI SỰ CÂN BẰNG TỰ TẠI TRONG TÂM HỒN",
    "heroSubtitle": "Sự nâng đỡ dịu dàng cho tâm trí, cảm xúc và thể xác",
    "heroDesc": "Khám phá phương pháp tiếp cận được cá nhân hóa hướng tới sự an lạc cảm xúc thông qua Liệu pháp Hoa Bach và Liệu pháp Rakkhenho.\n\nLiệu pháp Hoa Bach mở ra con đường nhẹ nhàng để chuyển hóa các trạng thái cảm xúc như căng thẳng, lo âu, sợ hãi, choáng ngợp hay thiếu tự tin. Liệu pháp Rakkhenho đem đến trải nghiệm thư giãn sâu lắng, khơi dậy sự tĩnh tại và hài hòa từ bên trong.\n\nDừng lại một chút. Hít một hơi thật sâu. Và kết nối lại trọn vẹn với chính mình.",
    "heroExploreBtn": "Khám phá Các Liệu pháp",

    "modalitiesBadge": "CHĂM SÓC CÁ NHÂN HÓA",
    "modalitiesTitle": "Các Dịch vụ Chăm sóc Sức khỏe Của Chúng tôi",
    "modalitiesDesc": "Khám phá các dịch vụ trị liệu hiện có và trao đổi trực tiếp nguyện vọng của bạn với chuyên gia để lựa chọn liệu trình phù hợp nhất.",
    "modalityNoServices": "Các dịch vụ trị liệu sẽ được cập nhật tại đây khi có sẵn.",
    "modalityTimelineTitle": "Những Điều Cần Chuẩn Bị Trong Phiên Trị Liệu",
    "modalityRequestBtn": "Gửi Yêu cầu Phiên Trị liệu",
    "modalityResidence": "PHIÊN TRỊ LIỆU NGHỈ DƯỠNG BIỆT LẬP",
    "bookingConsultation": "Đặt lịch Tư vấn",
    "scheduleHealingSession": "Lên lịch Phiên Chữa lành",
    "requestAppointment": "Yêu cầu Cuộc hẹn",
    "viewAllTestimonials": "Xem Tất cả Lời chứng thực",
    "customizedSessionNote": "Để tìm hiểu các gói dịch vụ cập nhật và phiên trị liệu được thiết kế riêng, vui lòng kết nối trực tiếp với chuyên gia của chúng tôi.",

    "testimonialsBadge": "ĐÁNH GIÁ TỪ KHÁCH HÀNG",
    "testimonialsTitle": "Trải nghiệm Chia sẻ Từ Khách tham quan",
    "testimonialsNoData": "Lời chứng thực của khách hàng sẽ được hiển thị tại đây khi có sẵn.",
    "ratingTitle": "Mức độ Hài lòng của Khách hàng",
    "ratingSub": "Dựa trên {count} lời chứng thực từ khách hàng.",
    "writeReview": "Viết Đánh giá",

    "reviewsBadge": "ĐÁNH GIÁ CỦA KHÁCH THĂM",
    "reviewsTitle": "Nhận xét & Phản hồi",
    "reviewsDesc": "Khám phá những cảm nhận thực tế do khách hàng chia sẻ trên mạng xã hội và các kênh truyền thông khác.",
    "reviewsEmpty": "Chưa có ảnh chụp đánh giá mạng xã hội nào được tải lên.",
    "reviewsExpand": "Mở rộng Hình ảnh",
    "badgeWhatsapp": "Đánh giá WhatsApp",
    "badgeInstagram": "Đánh giá Instagram",

    "aboutBadge": "NGƯỜI SÁNG LẬP & CHUYÊN GIA TRỊ LIỆU",
    "aboutPhilosophyTitle": "Triết lý Trị liệu của Chúng tôi",
    "aboutDefaultRole": "Người sáng lập & Chuyên gia Trị liệu Thân tâm",
    "aboutDefaultText": "Vikranti là chuyên gia trị liệu sức khỏe giàu kinh nghiệm với sự am hiểu sâu sắc về y học cổ truyền, Reiki và Liệu pháp Hoa Bach.",
    "aboutDefaultPhilosophy": "Phương châm của chúng tôi tập trung vào việc tạo lập một không gian thanh tịnh để bạn được thư giãn sâu sắc, chiêm nghiệm nội tâm và tái tạo sinh lực toàn diện.",

    "faqBadge": "CÂU HỎI THƯỜNG GẶP (FAQ)",
    "faqTitle": "Hỏi Đáp Về Chăm Sóc Sức Khỏe",
    "faqDesc": "Tìm câu trả lời cho các thắc mắc phổ biến về các dịch vụ chăm sóc sức khỏe, hình thức trị liệu và quy trình đặt hẹn.",
    "faqItems": [
      {
        "question": "Làm thế nào để tôi lựa chọn giữa Liệu pháp Rakkhenho và Liệu pháp Hoa Bach?",
        "answer": "Trong buổi tư vấn ban đầu, hãy chia sẻ về mong muốn và sự hỗ trợ mà bạn đang tìm kiếm. Đội ngũ chuyên gia sẽ giải thích chi tiết các dịch vụ để giúp bạn chọn được phương án phù hợp nhất."
      },
      {
        "question": "Các phiên trị liệu diễn ra trực tiếp hay trực tuyến?",
        "answer": "Tùy thuộc vào từng loại hình dịch vụ. Vui lòng liên hệ với chuyên viên để xác nhận liệu phiên trị liệu bạn chọn có thể thực hiện trực tiếp hay qua hình thức trực tuyến."
      },
      {
        "question": "Tôi có thể tham gia các phiên trị liệu này song song với điều trị y tế thông thường không?",
        "answer": "Các dịch vụ chăm sóc sức khỏe của chúng tôi mang tính bổ trợ nâng cao thể trạng và cảm xúc cá nhân, hoàn toàn không thay thế cho các chẩn đoán, lời khuyên y khoa hoặc phác đồ điều trị của bác sĩ chuyên khoa. Hãy luôn tham vấn bác sĩ điều trị về tình trạng sức khỏe của bạn."
      }
    ],

    "locationBadge": "ĐỊA ĐIỂM CỦA CHÚNG TÔI",
    "locationTitle": "Vị Trí Khu Nghỉ Dưỡng Trị Liệu",
    "locationDesc": "Khu bảo tồn chữa lành của chúng tôi tọa lạc giữa những ngọn đồi yên bình ở Wayanad, Kerala. Hãy liên hệ với chúng tôi để nhận thông tin định vị chi tiết, hướng dẫn đường đi và lịch trình tiếp đón.",
    "locationBanner": "Wayanad, Kerala, Ấn Độ",

    "visitorEcho": "Tiếng Vọng Từ Khách Thăm",
    "shareReview": "Chia sẻ Trải nghiệm Của Bạn",
    "feedbackGuideline": "Hãy chia sẻ cảm nghĩ của bạn để giúp chúng tôi không ngừng hoàn thiện dịch vụ. Đánh giá sẽ được kiểm duyệt trước khi hiển thị công khai.",
    "labelResonanceRating": "Đánh giá Của Bạn *",
    "labelSilhouette": "Chọn Ảnh Đại diện (Không bắt buộc)",
    "placeholderReview": "Kể cho chúng tôi nghe về trải nghiệm của bạn...",
    "btnSubmitReview": "Gửi Đánh giá",
    "btnDiscard": "Hủy bỏ",
    "reviewSuccessTitle": "Gửi Đánh Giá Thành Công",
    "reviewSuccessDesc": "Cảm ơn bạn đã chia sẻ trải nghiệm quý báu. Đánh giá của bạn đã được ghi nhận và sẽ xuất hiện trên trang web sau khi thông qua quy trình kiểm duyệt.",
    "btnPerfect": "Hoàn tất",
    "reviewTransmitting": "Đang gửi...",
    "reviewNameLabel": "Họ và Tên Đầy đủ *",
    "reviewCityLabel": "Thành phố / Quốc gia (Không bắt buộc)",
    "reviewAvatarLabel": "Hoặc nhập liên kết ảnh đại diện tùy chỉnh...",
    "reviewTitleDefault": "Khách Thăm Khu Nghỉ Dưỡng",
    "reviewErrorName": "Họ và tên là thông tin bắt buộc",
    "reviewErrorContent": "Nội dung đánh giá là thông tin bắt buộc",
    "reviewErrorRating": "Điểm đánh giá phải từ 1 đến 5 sao",
    "serviceBookBtn": "Đặt lịch Tư vấn",
    "serviceScheduleBtn": "Lên lịch Phiên Chữa lành",
    "serviceRequestBtn": "Yêu cầu Cuộc hẹn",
    "viewAllTestimonials": "Xem Tất cả Lời chứng thực",

    "closeScheduler": "Đóng Lịch hẹn",
    "bookingLoading": "Đang tải hệ thống đặt lịch khu nghỉ dưỡng...",

    "footerCtaEyebrow": "Khởi đầu hành trình tìm lại sự cân bằng",
    "footerCtaTitle": "Đã Sẵn Sàng Đón Nhận Nhịp Điệu Rung Động Nguyên Bản?",
    "footerCtaDesc": "Dù là tìm kiếm sự xoa dịu cảm xúc từ hoa Bach hay sự điều hòa sâu sắc từ Usui Reiki, các chuyên gia của chúng tôi luôn sẵn sàng đồng hành cùng bạn trên con đường tìm về bình yên nội tại. Số lượng phiên trong không gian vườn rừng thiền định rất giới hạn.",
    "footerCtaButton": "Lên lịch Phiên Trị liệu",

    "reviewModalEyebrow": "Cảm Nhận Từ Du Khách",
    "reviewModalTitle": "Chia Sẻ Trải Nghiệm Nghỉ Dưỡng Của Bạn",
    "reviewModalDesc": "Đóng góp chân thành của bạn là nguồn cảm hứng lan tỏa trong cộng đồng và sẽ được quản trị viên của chúng tôi tiếp nhận chu đáo.",

    "reviewCityPlaceholder": "vd: Stockholm, Thụy Điển",
    "reviewMessagePlaceholder": "Nội dung đánh giá*",
    "reviewPhotoPlaceholder": "Hoặc dán URL hình ảnh tùy chọn...",
    "reviewRatingSuffix": "Sao",

    "ratingTitle": "Đánh Giá Hài Lòng Tổng Hợp",

    "ratingSubtitle": "Dựa trên {count} lời chứng thực rung động chữa lành đã được xác minh.",
    "writeReview": "Viết Đánh giá",

    "aboutFounderName": "Tiến sĩ Vikranti",
    "aboutFounderRole": "Người Sáng Lập & Chuyên Gia Hòa Âm Năng Lượng",
    "aboutFounderDescription": "Vikranti là bậc thầy trị liệu thân tâm xuất thân từ truyền thống gia đình lâu đời về cân bằng trường sinh học và thảo mộc thích nghi. Tiếp thu tinh hoa từ các đạo sư cổ truyền vùng Dãy núi Tây Ghats, đồng thời được chứng nhận quốc tế về Usui Shiki Ryoho Reiki và Trị liệu hoa Edward Bach cổ điển, bà đảm nhiệm vai trò hướng dẫn linh hồn cho toàn bộ hệ thống chữa lành của DharaAveda.",
    "aboutPhilosophyQuote": "Sự chữa lành thiêng liêng là khoảng lặng tĩnh tại giữa những hành động. Chúng tôi không cưỡng ép sự khỏe mạnh từ bên ngoài; chúng tôi gột rửa những tạp âm tâm trí, sự quá tải giác quan và cặn bã sinh học để sinh lực nguyên bản của bạn tự do tuôn chảy.",

    "scrollLeftLabel": "Cuộn sang trái",
    "scrollRightLabel": "Cuộn sang phải",

    "expandedReviewImageLabel": "Xem hình ảnh đánh giá kích thước lớn",
    "closeImagePreviewLabel": "Đóng xem trước hình ảnh",
    "reviewMessageLabel": "Nội dung Đánh giá *"
  },
  "seo": {
    "homeTitle": "Nhà Cung Cấp Gia Vị Ấn Độ, Bột Khô Nông Sản, Sản Phẩm Panchgavya & Gomay | Dharaaveda",
    "homeDesc": "Dharaaveda Global Exim xuất khẩu gia vị Ấn Độ thượng hạng, bột trái cây sấy khô, sản phẩm chùm ngây, phân bón Panchgavya, tượng Gomay, đèn diya, havan samagri và nhang dhoop cho khách hàng B2B tại UAE, Hoa Kỳ, Anh, Singapore & Malaysia.",
    "exportTitle": "Nhà Cung Cấp & Xuất Khẩu Bột Trái Cây Sấy Khô Ấn Độ | Mịn, Sấy Phun & Sấy Thăng Hoa | Dharaaveda",
    "exportDesc": "Dharaaveda Global Exim cung ứng bột trái cây sấy khô, bột mịn, nguyên liệu sấy phun, sấy đông khô, bột lá chùm ngây, gia vị, sản phẩm Panchgavya & Gomay cho ngành công nghiệp thực phẩm, đồ uống và B2B toàn cầu.",
    "exportKeywords": "nhà cung cấp bột trái cây sấy khô Ấn Độ, xuất khẩu bột trái cây Ấn Độ, bột trái cây số lượng lớn, bột trái cây mịn, bột trái cây sấy phun, bột trái cây sấy thăng hoa, cung cấp chùm ngây Ấn Độ, xuất khẩu chùm ngây Ấn Độ, sản phẩm Panchgavya UAE, xuất khẩu Gomay sang Mỹ, Havan Samagri Ấn Độ, đèn diya phân bò hữu cơ, Gomay Havan Cups, nhang Dhoop tự nhiên Ấn Độ, nhà cung cấp gia vị Ấn Độ, xuất khẩu gia vị số lượng lớn",
    "wellnessTitle": "Khu Nghỉ Dưỡng & Trị Liệu Hồi Phục Lượng Tử | DharaAveda",
    "wellnessDesc": "Trải nghiệm Usui Reiki, tư vấn hoa Bach và liệu pháp thanh âm tần số 432Hz tại khu bảo tồn Wayanad thanh bình, Kerala.",
    "bookingTitle": "Đặt Lịch Phiên Cân Bằng Thân Tâm | DharaAveda",
    "bookingDesc": "Đặt lịch tư vấn riêng tư để trải nghiệm cân bằng năng lượng Reiki, liệu pháp hoa Bach hoặc chuông xoay chữa lành bằng âm thanh.",
    "contactTitle": "Liên Hệ Bàn Giao Dịch & Xuất Khẩu | Dharaaveda Global Exim",
    "contactDesc": "Liên hệ Dharaaveda Global Exim để nhận báo giá xuất khẩu số lượng lớn, quy cách đóng gói tùy chỉnh và phân phối thương mại quốc tế tại UAE, Hoa Kỳ, Anh, Singapore & Malaysia."
  },
  "products": {
    "categories": {
      "spices": {
        "title": "Gia Vị & Bột Nêm Thảo Mộc",
        "desc": "Gia Vị Nguyên Hạt • Bột Gia Vị • Dạng Vảy • Dạng Hạt Nhỏ • Bột Masala Phức Hợp • Bột Nêm Tùy Chỉnh • Cung Ứng Số Lượng Lớn & Xuất Khẩu. Các loại thảo mộc thơm chuẩn Vedas, gia vị cay nồng và bột ẩm thực phức hợp được nghiền theo các tiêu chuẩn vệ sinh vi sinh tuyệt đối."
      },
      "veg_powders": {
        "title": "Bột Rau Củ Sấy Khô",
        "desc": "Tinh Túy Tự Nhiên, Bảo Quản Hoàn Hảo\n\nDharaaveda Global Exim cung cấp dòng sản phẩm Bột Rau Củ Sấy Khô thượng hạng, được chế biến từ các loại rau củ tươi sạch nông trại chọn lọc bằng công nghệ sấy khô tiên tiến. Sản phẩm của chúng tôi giữ trọn vẹn màu sắc, hương thơm, mùi vị tự nhiên và giá trị dinh dưỡng thuần khiết, lý tưởng cho đa dạng ứng dụng chế biến thực phẩm và công nghiệp."
      },
      "fruit_powders": {
        "title": "Bột Trái Cây Sấy Khô",
        "desc": "Nhà Cung Cấp & Xuất Khẩu Bột Trái Cây Sấy Khô Hàng Đầu Ấn Độ | Siêu Mịn, Sấy Phun & Sấy Thăng Hoa\n\nDharaaveda Global Exim cung ứng bột trái cây sấy khô, bột siêu mịn, thành phần trái cây sấy phun và sấy đông khô cùng hỗn hợp sinh tố cho ngành công nghiệp thực phẩm, đồ uống và dược dinh dưỡng toàn cầu."
      },
      "moringa": {
        "title": "Các Sản Phẩm Chùm Ngây (Moringa)",
        "desc": "Nhà Cung Cấp & Xuất Khẩu Sản Phẩm Chùm Ngây Chuẩn Quốc Tế Từ Ấn Độ\n\nDharaaveda Global Exim cung ứng bột lá chùm ngây xuất khẩu, trà chùm ngây, hạt giống, bột hạt và dầu hạt chùm ngây cho khách hàng B2B toàn cầu trong các ngành thực phẩm, đồ uống, dược phẩm dinh dưỡng, thực phẩm chức năng và chăm sóc cá nhân."
      },
      "seeds": {
        "title": "Danh Mục Các Loại Hạt Nông Sản",
        "desc": "Dharaaveda Global Exim cung cấp các loại hạt nông sản xuất khẩu thượng hạng được tuyển chọn trực tiếp từ các nông trại uy tín trên khắp Ấn Độ. Mỗi lô hàng đều được làm sạch tỉ mỉ, phân loại nghiêm ngặt và đóng gói theo các tiêu chuẩn vệ sinh khắt khe, đảm bảo độ tinh khiết cao, độ tươi mới và tuân thủ các quy định xuất khẩu quốc tế cũng như chứng nhận APEDA."
      },
      "dehydrated_veg": {
        "title": "Rau Củ Sấy Khô",
        "desc": "Rau củ sấy khô chất lượng cao có nguồn gốc từ những người trồng và đơn vị chế biến uy tín tại Ấn Độ, được sấy cẩn thận để giữ trọn hương vị, màu sắc và mùi thơm tự nhiên. Thích hợp cho các nhà sản xuất thực phẩm, dịch vụ ẩm thực (HORECA), nhà bán buôn và đơn vị phân phối toàn cầu."
      },
      "dehydrated_fruits": {
        "title": "Trái Cây Sấy Khô",
        "desc": "Dharaaveda Global Exim mang đến các loại trái cây sấy khô cao cấp được tuyển chọn và xử lý cẩn thận nhằm giữ được hương vị đặc trưng, mùi thơm ngọt lành, màu sắc tươi tắn và sự tiện dụng, đồng thời kéo dài thời hạn bảo quản cho các ứng dụng thực phẩm và đồ uống."
      },
      "panchgavya": {
        "title": "Sản Phẩm Truyền Thống Panchgavya & Gomay",
        "desc": "Nhà Cung Cấp & Xuất Khẩu Sản Phẩm Panchgavya & Gomay Truyền Thống Của Ấn Độ | UAE • Hoa Kỳ • Vương Quốc Anh • Singapore • Malaysia\n\nDharaaveda Global Exim là nhà sản xuất và xuất khẩu hàng đầu các sản phẩm Panchgavya & Gomay thuần khiết bao gồm Phân Bón Phân Bò Hữu Cơ, Men Vi Sinh Bio-Enzyme, Phân Hữu Cơ Đậm Đặc, Phân Ủ Panchgavya, Tượng Gomay Thiêng Liêng, Đèn Diya Gomay, Củi Havan Gomay, Havan Samagri, Havan Samagri Panchgavya, Cốc Đốt Gomay Havan, Nhang Dhoop Tự Nhiên, Dhoop Panchgavya, Dhoop Sambrani Gomay, Nhang Cây Phân Bò, Agarbatti và Cốc Trầm Hương Sambrani. Nhận gia công bao bì theo yêu cầu, cung ứng số lượng lớn và tiêu chuẩn xuất khẩu khắt khe cho đối tác toàn cầu."
      }
    },
    "items": {
      /* ==================== 1. SPICES & SEASONINGS ==================== */
      "s-turmeric": {
        "name": "Bột Nghệ (Turmeric Powder)",
        "desc": "Dharaaveda Global Exim cung cấp Bột Nghệ Ấn Độ chất lượng vượt trội từ nguồn nguyên liệu chọn lọc với nhiều mức hàm lượng curcumin linh hoạt, hoàn toàn phù hợp cho thực phẩm, dược liệu, chăm sóc sức khỏe và nguyên liệu hữu cơ thuần khiết.",
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ (Tuyển chọn từ những vùng trồng nghệ hàng đầu)",
          "availableForms": ["Bột Mịn", "Nghệ Củ Nguyên Trái", "Nghệ Đã Đánh Bóng", "Nghệ Hạt Nhỏ", "Kích Thước Hạt Theo Yêu Cầu"],
          "packaging": "Bao 25 kg & 50 kg chuẩn an toàn thực phẩm • Bao PP có lớp lót bên trong • Túi giấy Kraft • Cung ứng số lượng lớn & Gia công nhãn riêng",
          "purity": "100% Tự Nhiên & Đạt Kiểm Nghiệm Phòng Lab với COA (Curcumin, Dư lượng thuốc trừ sâu, Kim loại nặng, Aflatoxin, Vi sinh, Độ ẩm)",
          "grade": "Tiêu Chuẩn (Curcumin 3.5%+) • Cao Cấp Hàm Lượng Curcumin Cao (Curcumin 7%+)",
          "minOrder": "100 Kilogram"
        },
        "details": {
          "about": "Bột Nghệ của chúng tôi được sản xuất từ những củ nghệ tươi chất lượng cao và được chế biến trong điều kiện vệ sinh nghiêm ngặt để lưu giữ trọn vẹn màu sắc tự nhiên, mùi thơm nồng nàn và đặc tính quý giá của nghệ.",
          "availableCurcuminGrades": "• Cấp Độ Tiêu Chuẩn: Curcumin 3.5%+\n• Cấp Độ Cao Cấp Curcumin Cao: Curcumin 7%+\n(Chỉ số curcumin chính xác có thể được xác nhận qua phiếu kiểm nghiệm phòng lab COA theo từng lô)",
          "qualityTesting": "Đối với các yêu cầu xuất khẩu, sản phẩm có thể được kiểm định cho:\n• Hàm Lượng Curcumin\n• Dư Lượng Thuốc Bảo Vệ Thực Vật\n• Kim Loại Nặng\n• Độc Tố Aflatoxin\n• Các Chỉ Số Vi Sinh\n• Độ Ẩm\n• Các tiêu chuẩn chất lượng khác theo yêu cầu của đối tác hoặc quốc gia nhập khẩu\nCác lô hàng đã qua thử nghiệm cùng chứng nhận phân tích COA và hồ sơ xuất khẩu đầy đủ sẽ được cung cấp theo yêu cầu.",
          "benefitsHighCurcumin": "Củ nghệ tự nhiên chứa các hợp chất curcuminoid, trong đó curcumin là hoạt chất sinh học chủ chốt. Bột nghệ có hàm lượng curcumin cao mang lại hiệu quả vượt trội cho sức khỏe.",
          "gradeApplications": "• Bột Nghệ Tiêu Chuẩn (Curcumin 3.5%+): Ứng dụng trong chế biến thực phẩm, bột gia vị nêm nếm, nước sốt, đồ ăn nhẹ\n• Bột Nghệ Cao Cấp Curcumin Cao (Curcumin 7%+): Thực phẩm chức năng, sản phẩm y học bổ trợ và công thức dược dinh dưỡng"
        }
      },
      "s-redchilli": {
        "name": "Bột Ớt Đỏ (Red Chilli Powder)",
        "desc": "Bột ớt đỏ Guntur Sannam mang lại sắc đỏ rực rỡ tự nhiên và độ cay nồng đậm đà có thể tùy chỉnh cho các công thức ẩm thực quốc tế.",
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Vùng Guntur, Ấn Độ",
          "availableForms": ["Bột Mịn", "Nghiền Vừa", "Nghiền Thô", "Kích Cỡ Theo Yêu Cầu"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Có Sẵn Quy Cách Đóng Gói Lẻ & Xuất Khẩu Số Lượng Lớn",
          "purity": "Không Chứa Aflatoxin & Âm Tính Với Phẩm Màu Sudan Dye",
          "grade": "Ớt Đỏ Sáng Tuyển Chọn Kashmiri",
          "minOrder": "500 Kilogram"
        }
      },
      "s-coriander": {
        "name": "Bột Ngò / Mùi Ta (Coriander Powder)",
        "desc": "Bột Ngò của chúng tôi được xay mịn từ những hạt ngò tuyển chọn thượng hạng, mang lại mùi thơm ngát dịu dàng, hương vị chân thực và độ đồng đều tuyệt đối. Được chế biến hợp vệ sinh, rất lý tưởng cho các nhà sản xuất thực phẩm, đơn vị pha trộn gia vị và các nhà nhập khẩu toàn cầu.",
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Rajasthan & Madhya Pradesh, Ấn Độ",
          "availableForms": ["Bột Mịn", "Bột Thô", "Hạt Ngò Nguyên Hạt"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Có Sẵn Quy Cách Đóng Gói Lẻ & Xuất Khẩu Số Lượng Lớn",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Trong Điều Kiện Hợp Vệ Sinh",
          "grade": "Cấp Xuất Khẩu • Làm Sạch Bằng Máy Tự Động",
          "minOrder": "500 Kilogram"
        }
      },
      "s-cumin": {
        "name": "Bột Thì Là Ai Cập / Jintan (Cumin Powder)",
        "desc": "Bột Thì Là Ai Cập của chúng tôi được nghiền mịn từ những hạt thì là chất lượng cao, đem lại hương thơm đất ấm nồng đặc trưng, vị đậm sâu và sự tươi mới tự nhiên. Chế biến vệ sinh để bảo tồn độ tinh khiết và mùi thơm, được sử dụng rộng rãi trong các hỗn hợp gia vị, nước sốt và thị trường ẩm thực toàn cầu.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Hỗn Hợp Gia Vị Masala\n• Bột Nêm Tẩm Ướp\n• Thực Phẩm Tiện Lợi Ăn Liền\n• Nước Sốt & Nước Xốt Đậm Đà\n• Đồ Ăn Vặt Snack"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Gujarat & Rajasthan, Ấn Độ",
          "availableForms": ["Bột Mịn", "Nghiền Vừa", "Kích Cỡ Theo Yêu Cầu"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Có Sẵn Đóng Gói Xuất Khẩu & Bán Lẻ Tùy Chỉnh",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Cấp Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "s-blackpepper": {
        "name": "Hạt Tiêu Đen (Black Pepper)",
        "desc": "Tiêu Đen của chúng tôi được thu hoạch từ những quả tiêu già tuyển chọn nổi tiếng với mùi thơm nồng đượm, vị cay đậm của piperine tự nhiên và hậu vị sâu lắng. Quy trình chế biến hợp vệ sinh và kiểm định chất lượng chặt chẽ cho ẩm thực, dược phẩm và xuất khẩu quốc tế.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Pha Trộn Gia Vị\n• Tẩm Ướp Thịt & Thủy Sản\n• Dược Phẩm\n• Sản Phẩm Bổ Trợ Sức Khỏe"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Kerala & Karnataka, Ấn Độ",
          "availableForms": ["Tiêu Đen Nguyên Hạt", "Tiêu Đen Giã Dập", "Bột Tiêu Đen Mịn", "Tiêu Nghiền Thô"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Số Lượng Lớn & Bao Bì Nhỏ Theo Yêu Cầu",
          "purity": "Kiểm Nghiệm Phòng Thí Nghiệm Đạt Chuẩn NABL • Độ Ẩm Đúng Chuẩn Hợp Đồng",
          "grade": "Cấp Xuất Khẩu Quốc Tế",
          "minOrder": "100 Kilogram"
        }
      },
      "s-cardamom": {
        "name": "Bạch Đậu Khấu Xanh (Green Cardamom)",
        "desc": "Bạch đậu khấu xanh hảo hạng của chúng tôi được thu hoạch tỉ mỉ từ các đồn điền gia vị nổi tiếng của Ấn Độ, sở hữu mùi thơm nồng tinh khiết, hương vị ngọt dịu thanh tao và màu xanh tự nhiên bắt mắt. Thích hợp cho ẩm thực, bánh kẹo, đồ uống, trà thảo mộc và dược liệu.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Hỗn Hợp Gia Vị Cà Phê & Trà\n• Bánh Ngọt & Pastry\n• Kẹo Ngọt\n• Đồ Uống & Trà Sữa Chai\n• Dược Liệu\n• Ayurveda"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Idukki, Kerala, Ấn Độ",
          "availableForms": ["Quả Bạch Đậu Khấu Nguyên Trái", "Hạt Bạch Đậu Khấu", "Bột Bạch Đậu Khấu"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Sỉ & Lẻ Theo Yêu Cầu",
          "purity": "Chất Lượng Xuất Khẩu Thượng Hạng • Chế Biến Hợp Vệ Sinh",
          "grade": "Bạch Đậu Khấu Trái To Tuyển Chọn (Bold Green)",
          "minOrder": "200 Kilogram"
        }
      },
      "s-cloves": {
        "name": "Đinh Hương (Cloves)",
        "desc": "Những nụ đinh hương thượng hạng của chúng tôi được lựa chọn kỹ lưỡng nhờ hương thơm nồng nàn, vị cay the ấm đặc trưng và hàm lượng tinh dầu eugenol tự nhiên dồi dào. Được chế biến hợp vệ sinh cho nhu cầu ẩm thực, dược phẩm và hương liệu xuất khẩu.",
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Kerala & Tamil Nadu, Ấn Độ",
          "availableForms": ["Bột Đinh Hương", "Nụ Đinh Hương Nguyên Bông & Dập Vừa"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Số Lượng Lớn & Nhỏ Theo Yêu Cầu",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Nụ Đinh Hương Tuyển Chọn Bằng Tay",
          "minOrder": "200 Kilogram"
        }
      },
      "s-cinnamon": {
        "name": "Quế (Cinnamon)",
        "desc": "Quế thanh thượng hạng của chúng tôi có nguồn gốc từ các vùng trồng nổi tiếng, mang hương thơm ngọt ngào tự nhiên, vị cay ấm tinh tế và chất lượng vượt trội. Rất thích hợp cho sản phẩm bánh ngọt, đồ uống, dược phẩm và thị trường xuất khẩu quốc tế.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Bánh Mì & Bánh Ngọt\n• Kẹo Bánh\n• Đồ Uống & Cà Phê\n• Hỗn Hợp Gia Vị\n• Dược Phẩm\n• Y Học Cổ Truyền Ayurveda"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Kerala & Tamil Nadu, Ấn Độ",
          "availableForms": ["Thanh Quế Cuộn Nguyên Ống (Quills)", "Quế Miếng Vỡ", "Bột Quế Mịn", "Quế Cắt Lát"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Có Sẵn Quy Cách Đóng Gói Xuất Khẩu & Bán Lẻ",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Thanh Quế Mỏng Mịn Hạng Alba",
          "minOrder": "500 Kilogram"
        }
      },
      "s-nutmeg": {
        "name": "Nhục Đậu Khấu (Nutmeg)",
        "desc": "Hạt nhục đậu khấu cao cấp của chúng tôi được thu hoạch từ những vườn gia vị màu mỡ, mang hương thơm nồng ấm phong phú, vị ngọt bùi tự nhiên và độ tươi mới vượt trội. Được chế biến hợp vệ sinh cho các món ăn Âu Á, làm bánh, chế biến đồ uống và dược dinh dưỡng.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Bánh Mì & Bánh Ngọt\n• Kẹo Ngọt\n• Đồ Uống & Rượu Mùi\n• Hỗn Hợp Gia Vị\n• Dược Phẩm\n• Ayurveda"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Kerala, Ấn Độ",
          "availableForms": ["Hạt Nhục Đậu Khấu Nguyên Hạt", "Bột Nhục Đậu Khấu", "Nhục Đậu Khấu Giã Dập"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Có Sẵn Quy Cách Đóng Gói Sỉ & Lẻ Tùy Chỉnh",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Hạt Nhục Đậu Khấu Nguyên Cấp Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "s-staranise": {
        "name": "Hoa Hồi / Đại Hồi (Star Anise)",
        "desc": "Hoa Hồi là loại gia vị thơm nồng cao cấp với hình hoa sao 8 cánh đặc trưng và vị ngọt the dịu nhẹ như cam thảo. Rất thích hợp cho các món nước dùng, phở, hầm, trà thảo mộc, đồ uống, dược phẩm và chiết xuất tinh dầu.",
        "details": {
          "applications": "• Ẩm Thực & Nước Dùng Phở\n• Hỗn Hợp Ngũ Vị Hương\n• Sản Phẩm Thảo Mộc\n• Đồ Uống & Trà Thơm\n• Dược Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Arunachal Pradesh & Đông Bắc Ấn Độ",
          "availableForms": ["Nguyên Bông Hoa", "Cánh Hoa Vỡ", "Bột Mịn"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Sỉ & Lẻ Theo Yêu Cầu",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Hoa Hồi Nguyên Bông Cấp Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "s-fennel": {
        "name": "Hạt Tiểu Hồi / Thì Là (Fennel Seeds)",
        "desc": "Hạt tiểu hồi chất lượng cao của chúng tôi có nguồn gốc từ những vùng đất trù phú nhất Ấn Độ, mang vị ngọt thanh mát tự nhiên, mùi thơm dễ chịu và màu xanh sáng đẹp. Chế biến vệ sinh cho ẩm thực, bánh kẹo, trà thảo mộc, dược phẩm và chăm sóc sức khỏe.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Hỗn Hợp Gia Vị Thơm\n• Bánh Mì & Bánh Ngọt\n• Kẹo Ngậm & Kẹo Bạc Hà\n• Đồ Uống & Trà Thanh Nhiệt\n• Sản Phẩm Thảo Dược\n• Ayurveda"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Rajasthan & Gujarat, Ấn Độ",
          "availableForms": ["Hạt Tiểu Hồi Nguyên Hạt", "Bột Tiểu Hồi", "Hạt Nghiền Thô"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Xuất Khẩu & Bán Lẻ Tùy Chỉnh",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Hạt Tiểu Hồi Xanh Cấp Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "s-mustard": {
        "name": "Hạt Mù Tạt / Hạt Cải (Mustard Seeds)",
        "desc": "Hạt mù tạt chất lượng cao của chúng tôi được tuyển chọn từ các vùng nông nghiệp trọng điểm ở Ấn Độ, mang hương thơm đặc trưng, vị cay nồng tự nhiên và chất lượng hảo hạng. Được chế biến hợp vệ sinh và đảm bảo các tiêu chuẩn an toàn.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Pha Trộn Gia Vị Cà Ri\n• Dưa Muối & Thực Phẩm Ngâm Chua\n• Sốt Chấm & Dressing\n• Ép Dầu Tự Nhiên\n• Tăng Hương Vị Nấu Nướng"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Rajasthan & Uttar Pradesh, Ấn Độ",
          "availableForms": ["Hạt Mù Tạt Nguyên Hạt", "Bột Mù Tạt", "Hạt Giã Dập"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Có Sẵn Đóng Gói Số Lượng Lớn & Bao Bì Nhỏ",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Hạt Cải Nguyên Hạt Cấp Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "s-bayleaves": {
        "name": "Lá Nguyệt Quế Ấn Độ / Tejpatta (Bay Leaves)",
        "desc": "Lá nguyệt quế Tejpatta thượng hạng của chúng tôi được chọn lọc từ các vùng đồi núi tự nhiên, mang hương thơm thanh nhã phảng phất vị quế ngọt, vị đất êm dịu và độ tươi nguyên bản. Hoàn hảo cho các món hầm, cà ri, cơm biryani và chế biến thực phẩm quốc tế.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Hỗn Hợp Gia Vị Thơm\n• Súp & Nước Hầm Xương\n• Cà Ri\n• Các Món Cơm Lễ Hội / Biryani\n• Gia Vị Nấu Nướng\n• Sản Phẩm Trà Thảo Dược"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Uttarakhand & Himachal Pradesh, Ấn Độ",
          "availableForms": ["Lá Nguyệt Quế Nguyên Lá", "Lá Vụn Thô", "Bột Lá Nguyệt Quế"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Xuất Khẩu Số Lượng Lớn",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Cấp Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "s-garammasala": {
        "name": "Bột Gia Vị Garam Masala",
        "desc": "Bột Garam Masala cao cấp của chúng tôi được các nghệ nhân phối trộn tỉ mỉ từ những loại gia vị nguyên hạt thượng hạng để tạo nên mùi thơm nồng nàn cuốn hút, vị cay ấm hài hòa và dấu ấn ẩm thực Ấn Độ chân thực. Rất phù hợp cho gia đình, nhà hàng, đơn vị cung cấp suất ăn và công nghiệp thực phẩm.",
        "details": {
          "applications": "• Nấu Nướng Hàng Ngày\n• Món Cà Ri & Xốt Đậm\n• Nước Hầm Canh\n• Ướp Thịt & Gia Cầm\n• Đồ Ăn Vặt Snack\n• Món Ăn Chế Biến Sẵn\n• Chế Biến Thực Phẩm Công Nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Bột Nghiền Vừa", "Phối Trộn Tùy Chỉnh Theo Đơn"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Sỉ & Lẻ Theo Yêu Cầu",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Hỗn Hợp Gia Vị Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "s-mixedspice": {
        "name": "Hỗn Hợp Gia Vị Phối Trộn (Mixed Spice Blends)",
        "desc": "Các loại gia vị phối trộn của chúng tôi được nghiên cứu và pha chế chuyên nghiệp từ các thành phần tự nhiên tinh khiết, mang lại hương vị đồng nhất, mùi thơm đậm đà và độ ổn định cao cho ngành công nghiệp thực phẩm, nhà hàng và bán lẻ.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Gói Gia Vị Tiện Lợi Nấu Nhanh\n• Bột Rắc Tẩm Vị\n• Nước Xốt Tẩm Ướp\n• Đồ Ăn Nhẹ Snack\n• Nước Chấm & Nước Sốt\n• Chuỗi Nhà Hàng & Bếp Trung Tâm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Hỗn Hợp Nghiền Thô", "Công Thức Tùy Biến Theo Yêu Cầu"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Nhận Đóng Gói Nhãn Hàng Riêng (Private Label)",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Hỗn Hợp Gia Vị Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "s-kalamasala": {
        "name": "Kala Masala",
        "desc": "Dharaaveda Kala Masala là hỗn hợp gia vị truyền thống trứ danh của vùng Maharashtra được chế biến từ những hạt gia vị nguyên bản chọn lọc. Được sàng lọc, làm sạch, rang thơm vừa độ và xay trộn theo tỷ lệ vàng tạo nên màu nâu sẫm cuốn hút, mùi thơm rang nướng quyến rũ và vị đậm đà không pha trộn bất kỳ tạp chất nào.",
        "details": {
          "applications": "• Món cà ri và xốt đặc trưng Maharashtra\n• Món rau củ kho, xào\n• Misal, usal & zunka\n• Vada pav & ẩm thực đường phố\n• Cơm nêm gia vị & cơm pulao\n• Món đậu Dal\n• Bếp ăn khách sạn & nhà hàng sang trọng\n• Thực phẩm tiện lợi chế biến sẵn\n• Sản xuất sốt và gia vị thực phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – Maharashtra (Nguồn gốc từ vùng gia vị truyền thống)",
          "availableForms": ["Bột Mịn", "Nghiền Vừa", "Độ Mịn Theo Yêu Cầu"],
          "packaging": "Quy Cách Bán Lẻ & Số Lượng Lớn: 20 g • 50 g • 100 g • 200 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg",
          "purity": "Hỗn Hợp Gia Vị Nguyên Chất Autentic • Không Pha Trộn Chất Độn",
          "grade": "Chuẩn Thực Phẩm Cao Cấp • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại/Công Nghiệp",
          "minOrder": "200 Kilogram"
        }
      },

      /* ==================== 2. DEHYDRATED VEGETABLE POWDERS ==================== */
      "vp-beetroot": {
        "name": "Bột Củ Dền (Beetroot Powder)",
        "desc": "Bột Củ Dền chất lượng cao của chúng tôi được làm từ những củ dền đỏ tươi mọng, mang lại sắc đỏ tím thẫm tự nhiên rực rỡ, hương vị đậm đà và chất lượng vượt trội. Được sấy và nghiền hợp vệ sinh để bảo tồn dưỡng chất quý, rất lý tưởng cho chế biến thực phẩm, đồ uống, làm bánh, dược dinh dưỡng và làm phẩm màu tự nhiên.",
        "details": {
          "applications": "• Thực Phẩm Bổ Dưỡng Sức Khỏe\n• Đồ Uống Tăng Lực & Nước Trái Cây\n• Sinh Tố Smoothie\n• Bánh Mì & Bánh Ngọt Tạo Màu Tự Nhiên\n• Công Nghiệp Chế Biến Thực Phẩm\n• Dược Dinh Dưỡng\n• Chất Tạo Màu Đỏ Tự Nhiên"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Kích Thước Hạt Tùy Chỉnh"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Có Sẵn Quy Cách Đóng Gói Sỉ & Lẻ",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-tomatopowder": {
        "name": "Bột Cà Chua (Tomato Powder)",
        "desc": "Bột Cà Chua thượng hạng được chế biến từ những quả cà chua chín mọng đỏ tươi được sấy khô và nghiền mịn nhằm lưu giữ màu đỏ tự nhiên, vị ngọt chua umami đậm đà, mùi thơm thanh mát và hàm lượng dinh dưỡng lycopene cao. Rất phù hợp cho các nhà sản xuất thực phẩm công nghiệp.",
        "details": {
          "applications": "• Súp & Nước Dùng\n• Nước Sốt & Sốt Cà Chua Đậm Đặc\n• Tương Cà Ketchup\n• Bột Nêm Rắc Gia Vị\n• Đồ Ăn Vặt Snack\n• Mì Gói & Thực Phẩm Ăn Liền\n• Nước Xốt Nấu Nướng\n• Món Ăn Đóng Hộp Chế Biến Sẵn\n• Sản Phẩm Bánh Nướng\n• Công Thức Thực Phẩm Chức Năng\n• Chế Biến Thực Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Độ Mịn Theo Đơn Đặt Hàng"],
          "packaging": "1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì tùy chỉnh",
          "purity": "100% Bột Cà Chua Nguyên Chất – Không phẩm màu nhân tạo, không hương liệu hay chất bảo quản.",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-potato": {
        "name": "Bột Khoai Tây (Potato Powder)",
        "desc": "Bột Khoai Tây cao cấp của chúng tôi được sản xuất từ những củ khoai tây chọn lọc, mang lại kết cấu tơi mịn, vị bùi tự nhiên và độ đồng đều xuất sắc. Được chế biến vệ sinh cho các món súp, sốt làm dày, snack, sản phẩm bánh nướng và xuất khẩu công nghiệp.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Súp & Nước Xốt Sánh Đặc\n• Snack & Khoai Tây Chiên\n• Bánh Mì & Pastry\n• Hỗn Hợp Bột Ăn Liền\n• Thức Ăn Tiện Lợi"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Độ Mịn Tùy Chỉnh"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Sỉ & Lẻ Theo Yêu Cầu",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-garlic": {
        "name": "Bột Tỏi (Garlic Powder)",
        "desc": "Bột Tỏi thượng hạng của chúng tôi được chế biến từ những tép tỏi thơm giòn chọn lọc, tạo nên mùi thơm nồng nàn quyến rũ, vị ngọt cay đậm đà và độ mịn màng lý tưởng. Rất thích hợp cho gia vị rắc nêm, sốt chấm, snack, bánh mì tỏi và chế biến công nghiệp.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Bột Rắc Gia Vị & Tẩm Ướp\n• Phối Trộn Bột Nêm\n• Nước Sốt & Sốt Ướp Thịt\n• Đồ Ăn Nhẹ Snack\n• Thực Phẩm Đóng Hộp Chế Biến Sẵn\n• Bánh Mì Bơ Tỏi"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Bột Hạt Thô", "Độ Mịn Theo Yêu Cầu"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Quy Cách Đóng Gói Sỉ & Lẻ Tùy Chỉnh",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-ginger": {
        "name": "Bột Gừng (Ginger Powder)",
        "desc": "Bột Gừng hảo hạng của chúng tôi được làm từ những củ gừng già tươi cay thơm, mang hương nồng ấm, vị cay tươi sảng khoái và phẩm chất tuyệt vời. Rất lý tưởng cho chế biến thực phẩm, trà gừng, bánh quy gừng, thực phẩm bổ dưỡng và y học Ayurveda.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Đồ Uống & Trà Gừng Thảo Mộc\n• Bánh Mì & Bánh Quy Gừng\n• Hỗn Hợp Bột Gia Vị\n• Gia Vị Nấu Nướng\n• Sản Phẩm Chăm Sóc Sức Khỏe\n• Ayurveda"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Bột Thô", "Kích Thước Hạt Tùy Chỉnh"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Sỉ & Lẻ Theo Yêu Cầu",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-onion": {
        "name": "Bột Hành Tây (Onion Powder)",
        "desc": "Bột Hành Tây cao cấp của chúng tôi được làm từ những củ hành tươi mọng nước, mang mùi thơm ngọt ngào tự nhiên, vị đậm đà chân thực và sự tiện lợi tối đa khi sử dụng. Chế biến hợp vệ sinh cho bột nêm rắc, hỗn hợp gia vị, súp, sốt chấm và thức ăn nhanh.",
        "details": {
          "applications": "• Chế Biến Thực Phẩm\n• Gia Vị Rắc Snack\n• Hỗn Hợp Bột Nêm\n• Súp & Canh Hầm\n• Nước Sốt & Sốt Chấm\n• Đồ Ăn Vặt Giòn\n• Món Ăn Nhanh Ăn Liền"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Bột Hạt Thô", "Kích Thước Hạt Tùy Chỉnh"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Có Sẵn Đóng Gói Sỉ & Lẻ",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-spinach": {
        "name": "Bột Rau Bina / Cải Bó Xôi (Spinach Powder)",
        "desc": "Bột Rau Bina của chúng tôi được sản xuất từ những lá rau chân vịt xanh tươi được sấy khô nhiệt độ thấp và nghiền mịn để lưu giữ sắc xanh diệp lục tự nhiên, dồi dào chất sắt, chất xơ và hương thơm thảo mộc tươi mới. Rất được ưa chuộng trong ngành dinh dưỡng, đồ uống xanh và bánh mì cao cấp.",
        "details": {
          "applications": "• Thực Phẩm Bổ Trợ Dinh Dưỡng\n• Sinh Tố Xanh & Thức Uống Tăng Cường Thể Trạng\n• Súp & Sốt Xanh\n• Sản Phẩm Bánh Bì & Bánh Nướng\n• Mì Sợi, Mì Ống & Món Ăn Tiện Lợi\n• Gia Vị Nêm Nấu\n• Hỗn Hợp Bột Ngũ Cốc Rau Củ"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Độ Mịn Theo Yêu Cầu"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Sỉ & Lẻ Theo Yêu Cầu",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-carrot": {
        "name": "Bột Cà Rốt (Carrot Powder)",
        "desc": "Bột Cà Rốt của chúng tôi được chế biến từ những củ cà rốt tươi ngon chọn lọc qua quy trình sấy nhẹ nhàng và nghiền mịn nhằm giữ nguyên sắc cam tự nhiên, vị ngọt thanh mát và hàm lượng beta-carotene dồi dào. Được ứng dụng rộng rãi trong thực phẩm, đồ uống, dinh dưỡng bổ trợ và thực phẩm cho trẻ nhỏ.",
        "details": {
          "applications": "• Thực Phẩm Bổ Sung Sức Khỏe\n• Súp & Nước Xốt Sánh\n• Bánh Ngọt & Bánh Bông Lan Cà Rốt\n• Bột Dinh Dưỡng Hòa Tan\n• Chế Biến Bột Ăn Dặm Trẻ Em\n• Sinh Tố & Nước Ép Khỏe\n• Mì Sợi & Đồ Ăn Vặt\n• Gia Vị & Đồ Hộp Chế Biến Sẵn"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Độ Mịn Theo Yêu Cầu"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Sỉ & Lẻ Theo Yêu Cầu",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-cabbage": {
        "name": "Bột Bắp Cải (Cabbage Powder)",
        "desc": "Bột Bắp Cải của chúng tôi làm từ bắp cải tươi sạch được sơ chế hợp vệ sinh, sấy khô nhẹ và nghiền mịn để bảo toàn mùi vị tươi, màu sắc nguyên bản và giá trị vi lượng. Thường được sử dụng trong bột nêm, súp, thực phẩm ăn liền và các sản phẩm dinh dưỡng lành mạnh.",
        "details": {
          "applications": "• Súp & Nước Xốt Canh\n• Hỗn Hợp Bột Nêm Gia Vị\n• Thức Ăn Tiện Lợi Ăn Liền\n• Thực Phẩm Sơ Chế Sẵn\n• Các Loại Bánh Mì Mặn\n• Đồ Ăn Nhẹ Snack\n• Công Thức Thực Phẩm Chức Năng\n• Mì Ống, Mì Gói & Chế Biến Công Nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Kích Thước Hạt Theo Đơn Hàng"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Sỉ & Lẻ Tùy Chỉnh",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-moringa": {
        "name": "Bột Trái Chùm Ngây (Drumstick Pods Powder)",
        "desc": "Bột Trái Chùm Ngây của chúng tôi được làm từ những quả chùm ngây non tươi giàu khoáng chất, sấy khô giữ nguyên màu sắc, mùi vị đặc trưng và giá trị dinh dưỡng dồi dào. Ứng dụng phổ biến trong nấu súp canh, thực phẩm bổ dưỡng và công thức chăm sóc sức khỏe.",
        "details": {
          "applications": "• Súp & Nước Canh Hầm\n• Hỗn Hợp Nêm Gia Vị\n• Bột Dinh Dưỡng Pha Sẵn\n• Món Ăn Chế Biến Sẵn\n• Bánh Nướng Dinh Dưỡng\n• Đồ Ăn Vặt Snack\n• Thực Phẩm Bổ Trợ Sức Khỏe"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Độ Mịn Theo Yêu Cầu"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Sỉ & Lẻ Theo Yêu Cầu",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-greenchilli": {
        "name": "Bột Ớt Xanh (Green Chilli Powder)",
        "desc": "Bột Ớt Xanh của chúng tôi làm từ những trái ớt xanh tươi cay nồng, sấy nhiệt thấp và nghiền mịn nhằm giữ màu xanh tươi tắn, vị cay sắc nét sảng khoái và mùi thơm nồng nàn. Rất thích hợp cho gia vị rắc đồ ăn vặt và công nghiệp thực phẩm ăn nhanh.",
        "details": {
          "applications": "• Súp & Nước Xốt Cay\n• Gia Vị Rắc Snack & Khoai Tây Chiên\n• Thực Phẩm Ăn Liền Tiện Dụng\n• Thức Ăn Sơ Chế Nấu Nhanh\n• Bánh Mì Mặn & Snack Giòn\n• Sản Xuất Đồ Ăn Nhẹ\n• Thực Phẩm Chế Biến Đông Lạnh"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Độ Mịn Theo Đơn Hàng"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Sỉ & Lẻ Theo Yêu Cầu",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-corianderleaf": {
        "name": "Bột Rau Mùi / Ngò Rí (Coriander Leaf Powder)",
        "desc": "Bột Rau Mùi của chúng tôi được chế biến từ lá ngò rí tươi sạch, sấy khô nhẹ nhàng và nghiền mịn để lưu giữ sắc xanh tự nhiên, hương thơm ngát thảo mộc thanh sạch và giá trị dinh dưỡng trọn vẹn. Rất đa dụng cho các món súp, nước sốt, món ăn đóng gói và tẩm ướp thịt cá.",
        "details": {
          "applications": "• Súp & Nước Xốt Thanh Mát\n• Phối Trộn Gia Vị Nấu Ăn\n• Thức Ăn Pha Nấu Tiện Dụng\n• Món Ăn Chế Biến Sẵn\n• Đồ Ăn Vặt Snack\n• Nước Sốt Tẩm Ướp & Salad Dressing\n• Ngành Chế Biến Thực Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Kích Thước Hạt Theo Đơn Hàng"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Đóng Gói Sỉ & Lẻ Theo Yêu Cầu",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "vp-mintpowder": {
        "name": "Bột Lá Bạc Hà (Mint Powder)",
        "desc": "Dharaaveda Mint Powder được làm từ những lá bạc hà xanh non tuyển chọn, sấy khô tự nhiên và chế biến vệ sinh nhằm lưu giữ hương thơm the mát sảng khoái, vị thanh khiết đặc trưng và tinh dầu tự nhiên quý giá. Hoàn hảo cho gia vị thực phẩm, đồ uống tươi mát, trà thảo mộc và thực phẩm chức năng.",
        "details": {
          "applications": "• Gia Vị Nêm Món Ăn\n• Hỗn Hợp Bột Gia Vị\n• Đồ Uống Giải Khát\n• Trà Thảo Mộc Thanh Nhiệt\n• Xốt Chutney Ấn Độ\n• Nước Sốt & Dressing Bạc Hà\n• Đồ Ăn Vặt Snack\n• Bánh Kẹo & Bánh Nướng\n• Sản Phẩm Chăm Sóc Sức Khỏe & Dinh Dưỡng"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Nghiền Vừa", "Độ Mịn Theo Yêu Cầu"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 10 kg • 20 kg • 25 kg • Bao bì tùy chỉnh",
          "purity": "100% Bột Bạc Hà Tự Nhiên – Không Chất Tạo Màu, Không Hương Liệu Nhân Tạo hay Chất Bảo Quản.",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      /* ==================== 3. DEHYDRATED FRUIT POWDERS ==================== */
      "fp-banana": {
        "name": "Bột Chuối (Banana Powder)",
        "desc": "Bột Chuối của chúng tôi được sản xuất từ những quả chuối chín thơm ngon được tuyển chọn, chế biến hợp vệ sinh, sấy khô nhẹ nhàng và nghiền mịn nhằm lưu giữ vị ngọt thanh tự nhiên, hương thơm trái cây quyến rũ và giá trị dinh dưỡng cao. Ứng dụng rộng rãi trong công nghiệp thực phẩm, đồ uống, làm bánh, dược dinh dưỡng và thức ăn dặm cho trẻ nhỏ.",
        "details": {
          "applications": "• Sản Phẩm Bổ Trợ Dinh Dưỡng\n• Thức Ăn Dặm Trẻ Em & Dinh Dưỡng Cho Bé\n• Sinh Tố & Đồ Uống Tăng Cường Năng Lượng\n• Sản Phẩm Bánh Mì, Bánh Ngọt & Bánh Quy\n• Sữa Trái Cây & Kem Lạnh\n• Bột Dinh Dưỡng Tiện Lợi Pha Uống\n• Ngũ Cốc Bữa Sáng\n• Chế Biến Thực Phẩm Công Nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Độ Mịn Theo Yêu Cầu"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg • Có Sẵn Quy Cách Đóng Gói Sỉ & Lẻ Tùy Chỉnh",
          "purity": "Chất Lượng Xuất Khẩu Cao Cấp • Chế Biến Hợp Vệ Sinh",
          "grade": "Chuẩn Thực Phẩm Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-mango": {
        "name": "Bột Xoài (Mango Powder)",
        "desc": "Bột Xoài của chúng tôi được sản xuất từ những trái xoài chín mọng hảo hạng được tuyển chọn, chế biến hợp vệ sinh, sấy khô cẩn thận và nghiền mịn để giữ nguyên vị ngọt đậm đà tự nhiên, hương thơm trái cây nhiệt đới quyến rũ, sắc vàng óng rực rỡ và giá trị vi chất dinh dưỡng tuyệt vời.",
        "details": {
          "applications": "• Pha Chế Thức Uống & Sinh Tố Xoài\n• Sản Phẩm Bánh Mì & Kẹo Ngọt\n• Sữa Chua, Sữa Tươi & Kem Xoài\n• Thực Phẩm Bổ Trợ Sức Khỏe\n• Hỗn Hợp Bột Dinh Dưỡng Pha Sẵn\n• Món Tráng Miệng & Món Ăn Nhanh\n• Ngũ Cốc Ăn Sáng\n• Ngành Công Nghiệp Chế Biến Thực Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Vườn Cây Ăn Quả Ratnagiri & Miền Nam Ấn Độ",
          "availableForms": ["Bột Mịn", "Độ Mịn Theo Đơn Đặt Hàng"],
          "packaging": "Túi Nhôm Hút Chân Không Trong Thùng Carton Tiêu Chuẩn",
          "purity": "Sấy Phun Từ 100% Thịt Quả Xoài Hữu Cơ Tự Nhiên",
          "grade": "Cấp Thực Phẩm & Đồ Uống Hạng A",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-pineapple": {
        "name": "Bột Dứa / Thơm (Pineapple Powder)",
        "desc": "Bột Dứa của chúng tôi được sản xuất từ những quả dứa chín ngọt thơm ngon, chế biến trong điều kiện vệ sinh chuẩn mực và sấy phun công nghệ cao để giữ trọn vị nhiệt đới chua ngọt thanh thoát, hương thơm tươi mới, sắc vàng tự nhiên và dưỡng chất. Giàu Vitamin C tự nhiên và enzyme bromelain hữu ích.",
        "details": {
          "applications": "• Hỗn Hợp Đồ Uống & Sinh Tố Dứa\n• Thực Phẩm Bổ Sung Sức Khỏe\n• Bánh Ngọt & Kẹo Trái Cây\n• Các Chế Phẩm Từ Sữa & Kem\n• Bột Dinh Dưỡng Pha Sẵn\n• Món Tráng Miệng Hương Dứa\n• Ngũ Cốc Bữa Sáng\n• Công Nghiệp Chế Biến Thực Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Kerala & Đông Bắc Ấn Độ",
          "availableForms": ["Bột Mịn Sấy Phun (Spray-Dried)", "Bột Sấy Đông Khô (Theo Yêu Cầu)", "Độ Mịn Tùy Chỉnh"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg Có Lớp Lót Poly Chuẩn Thực Phẩm • Túi Nhôm Hút Chân Không Cho Xuất Khẩu Sỉ • Có Sẵn Quy Cách Đóng Gói Sỉ & Lẻ",
          "purity": "100% Bột Quả Dứa Nguyên Chất • Không Phẩm Màu • Không Chất Bảo Quản • Không Thêm Đường",
          "grade": "Cấp Thực Phẩm & Đồ Uống Cao Cấp",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-papaya": {
        "name": "Bột Đu Đủ (Papaya Powder)",
        "desc": "Bột đu đủ sấy khô chất lượng thượng hạng được làm từ những quả đu đủ chín mọng tự nhiên. Trái cây được sơ chế vệ sinh và nghiền siêu mịn nhằm bảo tồn màu cam ấm áp, vị ngọt dịu dàng, hương thơm ngọt lịm và các enzyme papain tiêu hóa tự nhiên quý giá.",
        "details": {
          "applications": "• Công Thức Thực Phẩm & Đồ Uống\n• Sinh Tố, Sữa Lắc & Thức Uống Dinh Dưỡng\n• Bánh Ngọt & Kẹo Dẻo\n• Món Tráng Miệng & Bột Pha Sẵn\n• Nước Sốt, Dressing Salad & Hỗn Hợp Bột Gia Vị\n• Dược Dinh Dưỡng & Thực Phẩm Chức Năng\n• Nguyên Liệu Thực Phẩm Công Nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Kích Thước Hạt Tùy Chỉnh Theo Yêu Cầu", "Đóng Gói Xuất Khẩu Sỉ & Nhãn Hàng Riêng"],
          "packaging": "• Túi bán lẻ 100 g / 250 g / 500 g / 1 kg • Bao đóng gói sỉ 5 kg / 10 kg / 20 kg / 25 kg • Túi màng ghép phức hợp an toàn thực phẩm",
          "purity": "100% Bột Đu Đủ Tự Nhiên • Không Chất Tạo Màu hay Bảo Quản Nhân Tạo",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-guava": {
        "name": "Bột Ổi (Guava Powder)",
        "desc": "Bột Ổi của chúng tôi được chế biến từ những quả ổi chín thơm ngát, sơ chế hợp vệ sinh và sấy phun giữ nguyên hương vị trái cây nhiệt đới ngạt ngào, mùi thơm ngọt mát, sắc màu tự nhiên và dưỡng chất. Rất giàu Vitamin C tự nhiên và chất xơ hòa tan.",
        "details": {
          "applications": "• Pha Chế Đồ Uống & Sinh Tố\n• Thực Phẩm Bổ Sung Sức Khỏe\n• Bánh Kẹo & Mứt Ngọt\n• Sữa Trái Cây & Kem Ổi\n• Hỗn Hợp Bột Tiện Lợi Pha Nhanh\n• Món Tráng Miệng Thơm Ngon\n• Ngũ Cốc Bữa Sáng\n• Thực Phẩm Chức Năng & Chế Biến Thực Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ (Maharashtra & Andhra Pradesh)",
          "availableForms": ["Bột Mịn Sấy Phun (Spray-Dried)", "Bột Sấy Đông Khô (Theo Yêu Cầu)", "Kích Thước Hạt Theo Đơn Hàng"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg Kèm Lớp Lót Poly Food-Grade • Túi Hút Chân Không Bạc Cho Xuất Khẩu Sỉ • Đóng Gói Sỉ & Lẻ Tùy Chỉnh",
          "purity": "100% Bột Ổi Nguyên Chất • Không Phẩm Màu • Không Chất Bảo Quản • Không Thêm Đường",
          "grade": "Chuẩn Thực Phẩm & Đồ Uống Cao Cấp",
          "minOrder": "500 Kilogram"
        }
      },
      "fp-pomegranate": {
        "name": "Bột Lựu (Pomegranate Powder)",
        "desc": "Bột Lựu của chúng tôi được chiết xuất từ những trái lựu đỏ mọng chọn lọc, chế biến trong môi trường hợp vệ sinh và sấy phun để giữ nguyên màu đỏ ngọc lựu tự nhiên, vị chua ngọt thanh tao sảng khoái và thành phần dinh dưỡng giàu chất chống oxy hóa polyphenol, punicalagin và Vitamin C.",
        "details": {
          "applications": "• Pha Chế Đồ Uống & Sinh Tố Bổ Dưỡng\n• Thực Phẩm Bổ Sung Sức Khỏe & Dược Dinh Dưỡng\n• Bánh Ngọt & Kẹo Dẻo Cao Cấp\n• Sữa Chua, Kem & Các Sản Phẩm Từ Sữa\n• Bột Dinh Dưỡng Pha Sẵn Uống Ngay\n• Món Tráng Miệng Hoa Quả\n• Ngũ Cốc Dinh Dưỡng Bữa Sáng\n• Ngành Chế Biến Thực Phẩm Công Nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ (Maharashtra & Gujarat)",
          "availableForms": ["Bột Mịn Sấy Phun", "Bột Sấy Thăng Hoa (Theo Đơn Hàng)", "Độ Mịn Tùy Chỉnh"],
          "packaging": "Túi Giấy Kraft Đa Lớp 25 kg Có Lớp Lót Poly Chuẩn Thực Phẩm • Bao Nhôm Hút Chân Không Cho Xuất Khẩu Sỉ • Có Sẵn Đóng Gói Sỉ & Lẻ",
          "purity": "100% Bột Quả Lựu Nguyên Chất • Không Màu Nhân Tạo • Không Chất Bảo Quản • Không Pha Đường",
          "grade": "Chuẩn Thực Phẩm & Đồ Uống Thượng Hạng",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-amla": {
        "name": "Bột Me Rừng Amla (Amla / Indian Gooseberry Powder)",
        "desc": "Bột Me Rừng Amla sấy khô thượng hạng được làm từ những quả amla tươi mọng giàu dưỡng chất. Quả được sơ chế hợp vệ sinh và nghiền siêu mịn để duy trì màu sắc tự nhiên, vị chua chát thanh đặc trưng của amla, hương thảo mộc và hàm lượng Vitamin C tự nhiên cực kỳ đậm đặc.",
        "details": {
          "applications": "• Đồ Uống Chăm Sóc Sức Khỏe & Tăng Cường Miễn Dịch\n• Sinh Tố & Thức Uống Chức Năng\n• Công Thức Thảo Dược & Y Học Cổ Truyền Ayurveda\n• Sản Phẩm Dược Dinh Dưỡng\n• Thực Phẩm Bổ Sung Hàng Ngày\n• Chế Biến Thực Phẩm Tăng Cường Vi Chất\n• Trà Thảo Mộc Thanh Nhiệt\n• Công Thức Mỹ Phẩm Chăm Sóc Da & Tóc"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Amla Mịn", "Độ Mịn Theo Yêu Cầu", "Cung Cấp Số Lượng Lớn & Gia Công Nhãn Riêng"],
          "packaging": "Túi bán lẻ 100 g / 250 g / 500 g / 1 kg • Đóng gói sỉ 5 kg / 10 kg / 20 kg / 25 kg • Túi màng ghép phức hợp an toàn thực phẩm • Túi giấy Kraft có lớp lót bên trong",
          "purity": "100% Bột Amla Nguyên Chất — Không phẩm màu, hương liệu nhân tạo hay chất bảo quản",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu (Thông số kỹ thuật linh hoạt theo yêu cầu)",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-strawberry": {
        "name": "Bột Dâu Tây (Strawberry Powder)",
        "desc": "Bột Dâu Tây sấy khô cao cấp được sản xuất từ những trái dâu tây tươi mọng đỏ chọn lọc. Quả dâu được chế biến vệ sinh và nghiền mịn nhằm giữ trọn hương vị dâu tây thơm lừng, mùi thơm ngọt quyến rũ, màu đỏ tươi tắn tự nhiên và vị chua ngọt tươi mát.",
        "details": {
          "applications": "• Sinh Tố, Sữa Lắc Dâu & Thức Uống Bổ Dưỡng\n• Bột Hòa Tan Hương Dâu Uống Ngay\n• Bánh Nướng, Bánh Ngọt & Kẹo Ngọt\n• Bánh Quy, Bánh Kem & Món Tráng Miệng\n• Kem Lạnh, Sữa Chua & Các Chế Phẩm Sữa\n• Kẹo Socola Nhân Dâu\n• Ngũ Cốc, Granola & Sản Phẩm Dinh Dưỡng\n• Nước Sốt, Nhân Bánh & Lớp Phủ Bề Mặt\n• Công Thức Thực Phẩm Chức Năng"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ (Vùng Đồi Trồng Dâu Mahabaleshwar)",
          "availableForms": ["Bột Dâu Tây Mịn", "Độ Mịn Tùy Chỉnh Theo Đơn Hàng", "Cung Cấp Số Lượng Lớn & Nhãn Hàng Riêng"],
          "packaging": "Túi bán lẻ 100 g / 250 g / 500 g / 1 kg • Bao sỉ 5 kg / 10 kg / 20 kg / 25 kg • Túi màng ghép phức hợp thực phẩm • Túi giấy Kraft có lớp lót bên trong",
          "purity": "100% Bột Dâu Tây Tự Nhiên — Không chất tạo màu, không mùi nhân tạo, không chất bảo quản",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu (Quy cách theo yêu cầu đối tác)",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-apple": {
        "name": "Bột Táo (Apple Powder)",
        "desc": "Bột Táo sấy khô chất lượng hảo hạng được sản xuất từ những quả táo tươi giòn ngọt chọn lọc. Táo được làm sạch, sấy nhiệt độ chuẩn và nghiền mịn nhằm giữ nguyên vị ngọt thanh dịu tự nhiên, hương thơm ngát đặc trưng của táo và dưỡng chất chất xơ pectin quý báu.",
        "details": {
          "applications": "• Sinh Tố, Sữa Lắc Táo & Thức Uống Lành Mạnh\n• Sản Phẩm Bánh Nướng & Kẹo Bánh\n• Món Tráng Miệng, Kem & Sữa Chua\n• Bột Dinh Dưỡng Pha Uống Tiện Lợi\n• Ngũ Cốc Bữa Sáng, Granola Dinh Dưỡng\n• Dược Dinh Dưỡng & Thực Phẩm Chức Năng\n• Hương Liệu Tự Nhiên Cho Thực Phẩm • Nước Sốt, Nhân Bánh Táo & Đồ Nấu Nướng"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ (Vùng Táo Nổi Tiếng Himachal Pradesh & Kashmir)",
          "availableForms": ["Bột Táo Mịn", "Kích Thước Hạt Theo Đơn Đặt Hàng", "Cung Ứng Sỉ & Gia Công Bao Bì Nhãn Riêng"],
          "packaging": "Túi bán lẻ 100 g / 250 g / 500 g / 1 kg • Bao sỉ 5 kg / 10 kg / 20 kg / 25 kg • Túi nhôm phức hợp food-grade • Túi giấy Kraft có màng bảo vệ",
          "purity": "100% Bột Quả Táo Tự Nhiên Thuần Khiết",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu (Tùy biến theo tiêu chuẩn đối tác nhập khẩu)",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-orange": {
        "name": "Bột Cam (Orange Powder)",
        "desc": "Bột Cam sấy khô chất lượng vượt trội được làm từ những trái cam mọng nước thơm ngon. Được chế biến trong môi trường kiểm soát nghiêm ngặt và nghiền mịn để lưu giữ hương vị cam tươi mát tự nhiên, mùi tinh dầu cam sảng khoái và vị ngọt thanh mát giàu Vitamin C.",
        "details": {
          "applications": "• Sinh Tố, Sữa Lắc & Nước Ép Tăng Cường Thể Trạng\n• Sản Phẩm Bánh Mì & Kẹo Ngọt\n• Hỗn Hợp Bột Trái Cây Hòa Tan\n• Bánh Bông Lan, Bánh Quy & Tráng Miệng\n• Kem Lạnh, Sữa Chua & Sản Phẩm Từ Sữa\n• Nước Sốt, Dressing Salad & Món Ăn Hoa Quả\n• Bột Gia Vị Tẩm Ướp & Tăng Hương Vị Nấu Ăn\n• Công Thức Thực Phẩm Chức Năng & Dinh Dưỡng"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ (Vườn Cam Trứ Danh Nagpur)",
          "availableForms": ["Bột Cam Mịn", "Kích Thước Hạt Theo Yêu Cầu", "Cung Cấp Sỉ & Nhãn Hàng Riêng"],
          "packaging": "Túi bán lẻ 100 g / 250 g / 500 g / 1 kg • Bao sỉ 5 kg / 10 kg / 20 kg / 25 kg • Túi phức hợp chuẩn thực phẩm • Bao giấy Kraft với lớp lót trong",
          "purity": "100% Bột Quả Cam — Hoàn toàn không phẩm màu, không mùi nhân tạo hay chất bảo quản",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu (Quy cách theo yêu cầu đơn hàng)",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-lemon": {
        "name": "Bột Chanh Vàng (Lemon Powder)",
        "desc": "Bột Chanh Vàng sấy khô cao cấp được chế biến từ những quả chanh vàng tươi mọng chọn lọc. Chanh được sơ chế hợp vệ sinh và nghiền mịn nhằm giữ trọn vẹn vị chua thanh tươi mát, hương thơm tinh dầu chanh sảng khoái đánh thức mọi giác quan và độ chua tự nhiên cân bằng.",
        "details": {
          "applications": "• Thức Uống Hòa Tan, Nước Ép & Trà Chanh Tiện Dụng\n• Nước Chanh Tươi Mát & Đồ Uống Tăng Lực\n• Món Tráng Miệng, Kem Chua & Sữa Chua\n• Nước Sốt, Dressing Salad & Gia Vị Tẩm Ướp\n• Hỗn Hợp Bột Nêm Gia Vị Tăng Hương\n• Snack Ăn Vặt & Món Ăn Mặn\n• Sản Phẩm Bánh Ngọt & Kẹo Ngon"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Chanh Mịn", "Kích Thước Hạt Tùy Chỉnh", "Cung Cấp Sỉ Số Lượng Lớn & Nhãn Hàng Riêng"],
          "packaging": "Túi bán lẻ 100 g / 250 g / 500 g / 1 kg • Bao sỉ 5 kg / 10 kg / 20 kg / 25 kg • Túi phức hợp food-grade • Túi giấy Kraft có lớp lót bên trong",
          "purity": "100% Bột Chanh Nguyên Chất — Không chất tạo màu, không hương liệu nhân tạo, không chất bảo quản",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu (Thông số linh hoạt theo yêu cầu)",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-dragonfruit": {
        "name": "Bột Thanh Long (Dragon Fruit Powder)",
        "desc": "Bột Thanh Long là bột trái cây tự nhiên cao cấp được sản xuất từ những trái thanh long ruột đỏ chín mọng. Ứng dụng công nghệ sấy khô hiện đại giúp bảo toàn sắc đỏ hồng tím quyến rũ tự nhiên, vị ngọt thanh mát dịu nhẹ và hàm lượng chất chống oxy hóa tuyệt vời.",
        "details": {
          "applications": "• Sinh Tố Smoothie\n• Đồ Uống Thanh Nhiệt\n• Nước Uống Tăng Cường Sức Khỏe\n• Sản Phẩm Bánh Mì & Pastry Màu Tự Nhiên\n• Món Tráng Miệng Tinh Tế\n• Kem Lạnh\n• Kẹo Ngọt\n• Công Thức Thực Phẩm Bổ Sung\n• Chất Tạo Màu & Vị Tự Nhiên Cho Thực Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Bột Sấy Đông Khô (Freeze-Dried)"],
          "packaging": "Bao bì chuẩn an toàn thực phẩm 1 kg • 5 kg • 10 kg • 25 kg • Đóng gói tùy chỉnh theo đơn hàng xuất khẩu.",
          "purity": "100% Bột Thanh Long Nguyên Chất – Không Chất Tạo Màu, Mùi Nhân Tạo hay Chất Bảo Quản.",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-jackfruit": {
        "name": "Bột Mít (Jackfruit Powder)",
        "desc": "Bột Mít thượng hạng được làm từ những múi mít chín cây thơm lừng tự nhiên. Múi mít được làm sạch, sơ chế và sấy khô nhẹ nhàng để lưu giữ trọn vẹn hương thơm nồng nàn quyến rũ đặc trưng của mít chín, sắc vàng ấm áp và nguồn chất xơ tự nhiên dồi dào.",
        "details": {
          "applications": "• Sản Phẩm Bánh Mì & Kẹo Ngọt\n• Sinh Tố, Sữa Lắc Mít & Đồ Uống Hoa Quả\n• Món Tráng Miệng, Kem Mít & Bánh Pudding\n• Bột Dinh Dưỡng Bồi Bổ Sức Khỏe\n• Sản Phẩm Tiện Lợi Ăn Ngay"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vườn mít chất lượng cao và chế biến trong điều kiện hợp vệ sinh.",
          "availableForms": ["Bột Mịn", "Bột Sấy Đông Khô"],
          "packaging": "500 g • 1 kg • 5 kg • 25 kg • Đóng gói số lượng lớn tùy chỉnh • Đựng trong bao bì chống ẩm food-grade cho vận chuyển nội địa và quốc tế.",
          "purity": "100% Bột Mít Nguyên Chất • Không chất tạo màu nhân tạo • Không chất bảo quản • Không pha hương liệu.",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Bột Mịn • Phù hợp cho B2B và sản xuất công nghiệp.",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-chikoo": {
        "name": "Bột Sa-pô-chê / Hồng Xiêm (Chikoo / Sapota Powder)",
        "desc": "Bột Sa-pô-chê (Chikoo / Sapota) chất lượng hảo hạng được sản xuất từ những trái hồng xiêm chín ngọt tự nhiên chọn lọc. Trái cây được làm sạch, bỏ hạt và sấy khô dưới quy trình kiểm soát chặt chẽ nhằm giữ lại vị ngọt đậm đà như đường caramen tự nhiên, hương thơm dịu mát và dưỡng chất phong phú.",
        "details": {
          "applications": "• Sinh Tố Trái Cây\n• Sữa Lắc Milkshake\n• Đồ Uống Giải Khát\n• Món Tráng Miệng\n• Kem Lạnh Hương Sa-pô-chê\n• Sản Phẩm Bánh Mì & Bánh Ngọt\n• Kẹo Ngọt\n• Bột Dinh Dưỡng Bổ Sung\n• Món Ăn Tiện Lợi Ăn Liền\n• Hương Liệu Tự Nhiên Cho Thực Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ — tuyển chọn từ những vùng trồng hồng xiêm nổi tiếng và chế biến hợp vệ sinh.",
          "availableForms": ["Bột Mịn", "Bột Sấy Thăng Hoa"],
          "packaging": "500 g • 1 kg • 5 kg • 10 kg • 25 kg • Bao bì số lượng lớn tùy chỉnh.",
          "purity": "100% Bột Sa-pô-chê Tự Nhiên • Hoàn toàn không phẩm màu hay hương liệu nhân tạo.",
          "grade": "Cấp Thực Phẩm • Chất Lượng Thượng Hạng • Tiêu Chuẩn Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-coconut": {
        "name": "Bột Cơm Dừa (Coconut Powder)",
        "desc": "Bột Cơm Dừa chất lượng cao được sản xuất từ những quả dừa già dày cùi tuyển chọn. Cơm dừa được chế biến vệ sinh và xay mịn để lưu giữ vị bùi béo tự nhiên, hương thơm dừa nồng nàn, kết cấu mềm xốp và nguồn chất béo trung tính lành mạnh.",
        "details": {
          "applications": "• Sản Phẩm Bánh Mì & Làm Bánh\n• Kẹo Ngọt & Mứt Dừa\n• Bánh Kẹo Truyền Thống & Hiện Đại\n• Món Tráng Miệng Thơm Ngon\n• Sản Phẩm Socola Bọc Dừa\n• Đồ Ăn Vặt Snack\n• Cà Ri & Các Món Hầm Nước Cốt Dừa\n• Nước Sốt Kem Sánh Béo\n• Đồ Uống Hương Dừa\n• Hỗn Hợp Bột Pha Nấu Sẵn & Tiện Dụng"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vườn dừa chất lượng với phương pháp canh tác chuẩn mực.",
          "availableForms": ["Bột Mịn", "Kích thước hạt tùy chỉnh theo nhu cầu đối tác"],
          "packaging": "Bao PP an toàn thực phẩm 25 kg có lớp lót bên trong • Bao bì tùy chỉnh • Gia công nhãn riêng • Quy cách xuất khẩu số lượng lớn",
          "purity": "100% Cơm Dừa Tự Nhiên • Không phẩm màu • Không chất bảo quản • Chế biến hợp vệ sinh.",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Bột Mịn • Độ mịn tùy chỉnh theo đơn.",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-fig": {
        "name": "Bột Quả Sung Ngọt / Quả Vả (Fig Powder)",
        "desc": "Bột Quả Sung Ngọt (Quả Vả Khô) thượng hạng được chế biến từ những quả sung sấy khô tự nhiên tuyển chọn. Mang lại vị ngọt thanh sâu lắng tự nhiên, giá trị dinh dưỡng cao dồi dào chất xơ, khoáng chất và hương vị đặc trưng của sung trong một dạng bột vô cùng tiện lợi.",
        "details": {
          "applications": "• Sinh Tố Smoothie\n• Sữa Lắc Dinh Dưỡng\n• Sản Phẩm Bánh Nướng & Bánh Ngọt\n• Kẹo Ngọt\n• Món Tráng Miệng Bổ Dưỡng\n• Nước Uống Tăng Cường Thể Trạng\n• Hỗn Hợp Bột Dinh Dưỡng\n• Công Thức Bột Ăn Dặm Trẻ Nhỏ\n• Sản Phẩm Chăm Sóc Sức Khỏe & Thể Thao"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ các vùng nông trại tiêu chuẩn và chế biến trong điều kiện vệ sinh cao độ.",
          "availableForms": ["Bột Mịn", "Bột Sấy Đông Khô"],
          "packaging": "• Bao PP/HDPE chuẩn thực phẩm 25 kg có lớp màng bảo vệ bên trong cho đơn hàng sỉ • Có sẵn tùy chỉnh bao bì theo yêu cầu đối tác.",
          "purity": "• 100% Bột Quả Sung Tự Nhiên • Không Pha Đường • Không Phẩm Màu • Không Hương Liệu Nhân Tạo • Không Chất Bảo Quản",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Chế Biến Hợp Vệ Sinh • Phù Hợp Cho Ứng Dụng Công Nghiệp & Bán Lẻ",
          "minOrder": "100 Kilogram"
        }
      },
      "fp-watermelon": {
        "name": "Bột Dưa Hấu (Watermelon Powder)",
        "desc": "Bột dưa hấu 100% tự nhiên được làm từ những quả dưa hấu chín mọng nước được tuyển chọn và chế biến dưới các điều kiện sấy kiểm soát nhiệt độ nghiêm ngặt nhằm lưu giữ trọn vẹn vị ngọt thanh mát, sắc hồng tự nhiên và dưỡng chất giàu lycopene. Rất thích hợp cho thực phẩm, đồ uống, chăm sóc sức khỏe và mỹ phẩm tự nhiên.",
        "details": {
          "applications": "• Sinh Tố & Nước Ép Dưa Hấu\n• Đồ Uống Giải Khát Ngày Hè\n• Bột Uống Liền Tiện Lợi\n• Món Tráng Miệng & Kem Que\n• Bánh Ngọt & Bánh Nướng\n• Công Thức Dược Dinh Dưỡng\n• Hương Liệu Trái Cây Tự Nhiên\n• Công Thức Mỹ Phẩm Chăm Sóc Da Cấp Ẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những nông trại dưa hấu màu mỡ và chế biến hợp vệ sinh.",
          "availableForms": ["Bột Mịn", "Bột Sấy Đông Khô"],
          "packaging": "Bao bì an toàn thực phẩm 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì tùy chỉnh theo yêu cầu đối tác.",
          "purity": "100% bột dưa hấu tự nhiên, không phẩm màu nhân tạo, không chất bảo quản hay phụ gia • Độ tinh khiết ≥99% theo phân tích từng lô.",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Chế Biến Hợp Vệ Sinh • Phù Hợp Sản Xuất Công Nghiệp & Bán Lẻ",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 4. MORINGA PRODUCTS ==================== */
      "m-leaf-powder": {
        "name": "Bột Lá Chùm Ngây (Moringa Leaf Powder)",
        "desc": "Bột siêu mịn chất lượng cao được sản xuất từ những lá chùm ngây tươi sạch hữu cơ. Rất lý tưởng cho ngành thực phẩm, đồ uống chức năng, dược dinh dưỡng và các công thức thảo dược chăm sóc sức khỏe toàn diện.",
        "details": {
          "applications": "• Sinh Tố Xanh & Đồ Uống Tăng Cường Miễn Dịch\n• Bột Dinh Dưỡng Bổ Sung Hàng Ngày\n• Thực Phẩm Bổ Sung Sức Khỏe Lành Mạnh\n• Công Thức Thực Phẩm Chức Năng\n• Súp, Nước Canh & Gia Vị Rắc Món Ăn\n• Sản Phẩm Dược Dinh Dưỡng\n• Công Thức Thảo Mộc Tự Nhiên"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Siêu Mịn", "Kích Thước Hạt Tùy Chỉnh", "Bột Đóng Bao Số Lượng Lớn"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg & 25 kg",
          "purity": "100% Bột Lá Chùm Ngây Tự Nhiên Thuần Khiết",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu",
          "minOrder": "200 Kilogram"
        }
      },
      "m-leaf-flakes": {
        "name": "Lá Chùm Ngây Dạng Vảy (Moringa Leaf Flakes)",
        "desc": "Những lá chùm ngây tươi ngon được sấy khô nhẹ nhàng và làm vỡ mảnh thành dạng vảy tiện dụng, giữ trọn vẹn màu xanh tươi mát và hương thơm thảo mộc tự nhiên đặc trưng.",
        "details": {
          "applications": "• Trà Thảo Mộc Hãm Nước Uống\n• Nấu Canh Súp & Hầm Nước Dùng\n• Bột Nêm Gia Vị Rắc Món Ăn\n• Chế Biến Món Ăn Lành Mạnh\n• Sản Phẩm Dinh Dưỡng Bổ Sung\n• Sản Phẩm Dược Thảo\n• Phối Trộn Nguyên Liệu Thô"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Vảy Lá Sấy Khô", "Kích Thước Mảnh Theo Yêu Cầu"],
          "packaging": "100 g – 25 kg",
          "purity": "100% Chùm Ngây Nguyên Chất",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu",
          "minOrder": "200 Kilogram"
        }
      },
      "m-tea": {
        "name": "Trà Thảo Mộc Chùm Ngây (Moringa Tea)",
        "desc": "Lá chùm ngây sấy khô hảo hạng được tuyển chọn, cắt sấy và phân loại theo kích thước tiêu chuẩn để chuyên dùng pha trà thảo mộc tự nhiên thơm ngon giàu chất chống oxy hóa.",
        "details": {
          "applications": "• Hỗn Hợp Trà Thảo Mộc Bổ Dưỡng\n• Thức Uống Thanh Lọc Cơ Thể\n• Đóng Gói Trà Túi Lọc (Teabags)\n• Trà Lá Rời Hãm Ấm (Loose-Leaf)\n• Công Thức Thức Uống Thảo Mộc Tăng Lực"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Lá Rời Hãm Trà", "Cắt Sàng Chuẩn (Cut & Sifted)", "Chuẩn Đóng Túi Lọc (Tea-Bag Grade)"],
          "packaging": "Túi bán lẻ, hộp trà túi lọc & bao bì xuất khẩu số lượng lớn",
          "purity": "100% Chùm Ngây Nguyên Chất",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seed-powder": {
        "name": "Bột Hạt Chùm Ngây (Moringa Seed Powder / Drumstick Seed Powder)",
        "desc": "Bột hạt chùm ngây nghiền mịn chất lượng cao, rất phù hợp cho các ứng dụng thực phẩm chuyên biệt, dược dinh dưỡng và các ứng dụng công nghiệp tinh lọc theo quy cách đối tác.",
        "details": {
          "applications": "• Công Thức Dược Dinh Dưỡng\n• Ứng Dụng Thực Phẩm Chức Năng\n• Nghiên Cứu & Nguyên Liệu Dược Phẩm\n• Các Bài Thuốc Thảo Dược Chọn Lọc"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Mịn", "Độ Mịn Theo Đơn Đặt Hàng"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% Hạt Chùm Ngây Tự Nhiên",
          "grade": "Cấp Thực Phẩm / Công Nghiệp tùy mục đích ứng dụng",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seeds": {
        "name": "Hạt Chùm Ngây (Moringa Seeds)",
        "desc": "Hạt chùm ngây chất lượng cao được làm sạch và tuyển chọn kỹ lưỡng từ Ấn Độ, phục vụ cho thực phẩm, gieo trồng nông nghiệp, ép dầu tinh chất và các ứng dụng chiết xuất công nghiệp khác.",
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Hạt Nguyên Vỏ", "Hạt Sạch Đã Sàng Lọc Phân Cấp"],
          "packaging": "1 kg, 5 kg, 10 kg, 25 kg & đóng gói số lượng lớn tùy chỉnh",
          "purity": "100% Hạt Chùm Ngây Thuần Khiết",
          "grade": "Tiêu Chuẩn Xuất Khẩu",
          "minOrder": "200 Kilogram"
        }
      },
      "m-seed-oil": {
        "name": "Dầu Hạt Chùm Ngây (Moringa Seed Oil / Ben Oil)",
        "desc": "Dầu nguyên chất hảo hạng ép từ hạt chùm ngây, đặc biệt thích hợp cho mỹ phẩm làm đẹp, chăm sóc dưỡng ẩm sâu cho da và tóc, liệu pháp mát-xa và các ứng dụng công nghiệp cao cấp.",
        "details": {
          "applications": "• Mỹ Phẩm & Chăm Sóc Sắc Đẹp\n• Công Thức Chăm Sóc & Tái Tạo Làn Da\n• Sản Phẩm Dưỡng Tóc Chắc Khỏe\n• Sản Phẩm Chăm Sóc Vệ Sinh Cá Nhân\n• Tinh Dầu Pha Chế Tự Nhiên"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Dầu Đã Lọc Trong", "Dầu Tinh Chế Theo Tiêu Chuẩn Riêng"],
          "packaging": "100 ml, 250 ml, 500 ml, 1 L, 5 L & Phuy Chuyên Dụng Xuất Khẩu",
          "purity": "100% Tinh Dầu Hạt Chùm Ngây Nguyên Chất",
          "grade": "Cấp Mỹ Phẩm / Cấp Công Nghiệp",
          "minOrder": "200 Kilogram"
        }
      },
      "m-leaf-extract": {
        "name": "Chiết Xuất Lá Chùm Ngây (Moringa Leaf Extract)",
        "desc": "Chiết xuất cô đặc lá chùm ngây được chuẩn hóa hàm lượng hoạt chất, được sử dụng làm thành phần hoạt tính cao cấp trong các công thức dược dinh dưỡng, thảo dược và thực phẩm chức năng.",
        "details": {
          "applications": "• Dược Dinh Dưỡng\n• Thực Phẩm Bổ Sung Hàng Ngày\n• Thực Phẩm Chức Năng Bồi Bổ\n• Công Thức Thuốc Thảo Dược\n• Công Thức Đồ Uống Tăng Cường Thể Trạng"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bột Chiết Xuất Khô", "Tỷ Lệ Chiết Xuất Theo Yêu Cầu"],
          "packaging": "1 kg, 5 kg, 10 kg & 25 kg",
          "purity": "100% Chiết Xuất Chùm Ngây Chuẩn Hóa",
          "grade": "Cấp Thực Phẩm / Dược Dinh Dưỡng theo tiêu chuẩn",
          "minOrder": "200 Kilogram"
        }
      },
      "m-capsules": {
        "name": "Viên Nang / Viên Nén Chùm Ngây (Moringa Capsules / Tablets)",
        "desc": "Dòng thực phẩm bổ sung tiện dụng sản xuất từ bột lá chùm ngây hữu cơ nguyên chất, tuân thủ nghiêm ngặt các quy định an toàn và tiêu chuẩn chất lượng dược phẩm quốc tế.",
        "details": {
          "applications": "• Thực Phẩm Bổ Sung Sức Khỏe\n• Sản Phẩm Chăm Sóc Bản Thân Lành Mạnh\n• Gia Công Thương Hiệu Dược Dinh Dưỡng Riêng (Private Label)"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Viên Nang (Capsules)", "Viên Nén (Tablets)"],
          "packaging": "Lọ nhựa, hũ thủy tinh, thùng carton xuất khẩu",
          "purity": "100% Chùm Ngây Thuần Khiết",
          "grade": "Cấp Thực Phẩm Bổ Sung Dinh Dưỡng",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 5. SEEDS CATEGORY ==================== */
      "sd-flax": {
        "name": "Hạt Lanh (Flax Seeds / Alsi)",
        "desc": "Hạt Lanh (Linum usitatissimum), thường được biết đến với tên gọi Alsi, là loại hạt dầu dinh dưỡng thượng hạng nổi tiếng với hàm lượng dinh dưỡng dồi dào. Giàu axit béo Omega-3 (ALA), chất xơ hòa tan, protein thực vật và các khoáng chất thiết yếu, hạt lanh được sử dụng rộng rãi trong ngành thực phẩm, dược dinh dưỡng, thức ăn chăn nuôi cao cấp và ép dầu nguội. Hạt lanh của chúng tôi được sàng lọc máy, phân loại kích thước và đóng gói vệ sinh đạt chuẩn xuất khẩu quốc tế.",
        "details": {
          "applications": "• Bánh Mì & Bánh Ngọt Dinh Dưỡng\n• Ngũ Cốc Bữa Sáng & Hạt Granola\n• Thực Phẩm Dinh Dưỡng Sức Khỏe\n• Sinh Tố & Thức Uống Lành Mạnh\n• Ép Dầu Lạnh Nguyên Chất (Cold-Pressed)\n• Thức Ăn Chăn Nuôi Thú Cưng & Gia Cầm\n• Ngành Công Nghiệp Chế Biến Thực Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Hạt Lanh Nguyên Hạt", "Hạt Lanh Nâu", "Hạt Lanh Vàng Óng", "Bột Hạt Lanh Xay Mịn", "Dầu Hạt Lanh Ép Lạnh"],
          "packaging": "Bao PP 25 kg • Bao PP 50 kg • Bao màng ghép HDPE • Bao giấy thực phẩm • Túi Jumbo (500–1000 kg) • Bao bì xuất khẩu nhãn riêng",
          "purity": "• 99% – 99.99% • Độ Ẩm: Tối đa 8% (hoặc theo thỏa thuận hợp đồng)",
          "grade": "Làm Sạch Bằng Máy • Sàng Lọc Quang Học Sortex • Chuẩn Xuất Khẩu",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-pumpkin": {
        "name": "Hạt Bí Ngô / Hạt Bí Đỏ (Pumpkin Seeds / Pepitas)",
        "desc": "Hạt Bí Ngô (Pepitas) là loại hạt ăn được giàu dinh dưỡng vượt trội thu hoạch từ những quả bí đỏ chất lượng cao. Dồi dào protein thực vật, chất béo không bão hòa đơn lành mạnh, chất xơ, magie, kẽm, sắt và chất chống oxy hóa tự nhiên, hạt bí được ứng dụng rộng rãi trong thực phẩm, dược dinh dưỡng, làm bánh và đồ ăn vặt lành mạnh.",
        "details": {
          "applications": "• Món Ăn Vặt Lành Mạnh\n• Bánh Mì & Kẹo Hạt\n• Ngũ Cốc Ăn Sáng & Granola\n• Hỗn Hợp Hạt Dinh Dưỡng Trail Mix & Thanh Năng Lượng\n• Thực Phẩm Bổ Sung Sức Khỏe\n• Trộn Salad & Rắc Trang Trí Món Ăn\n• Ép Dầu Hạt Bí\n• Chế Biến Thực Phẩm Công Nghiệp",
          "keyFeatures": "• Giàu Protein Thực Vật & Chất Béo Lành Mạnh\n• Nguồn Magie & Kẽm Tự Nhiên Xuất Sắc\n• Độ Tinh Khiết Cao và Kích Cỡ Hạt Đồng Đều\n• Chế Biến Hợp Vệ Sinh Nghiêm Ngặt\n• Tiêu Chuẩn Chất Lượng Xuất Khẩu Khắt Khe\n• Nguồn Cung Ứng Lớn Kèm Bao Bì Tùy Chỉnh"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Hạt Bí Nguyên Vỏ", "Nhân Hạt Bí Tách Vỏ (Kernels)", "Hạt Bí Sống", "Hạt Bí Rang Thơm"],
          "packaging": "Túi chuẩn thực phẩm 10 kg • Bao PP 25 kg • Bao PP 50 kg • Bao ghép HDPE • Túi Jumbo (500–1000 kg) • Bao bì bán lẻ & nhãn riêng theo yêu cầu",
          "purity": "• 99% – 99.99% • Độ Ẩm: Tối đa 8%",
          "grade": "Làm Sạch Bằng Máy • Sàng Lọc Quang Học Sortex • Chuẩn Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-sesame": {
        "name": "Hạt Vừng / Mè (Sesame Seeds)",
        "desc": "Hạt Vừng (Sesamum indicum) là một trong những loại hạt có dầu lâu đời và quý giá nhất trên thế giới, được tôn vinh nhờ giá trị dinh dưỡng cao và hàm lượng tinh dầu hảo hạng. Phong phú protein, chất béo không bão hòa tốt cho tim mạch, canxi, sắt, magie, chất chống oxy hóa sesamin và chất xơ, hạt mè được ứng dụng rộng rãi trong làm bánh, bánh kẹo, làm sốt tahini, ép dầu ăn và dược dinh dưỡng.",
        "details": {
          "applications": "• Bánh Mì, Hamburger & Bánh Kẹo\n• Sản Xuất Sốt Tahini & Bơ Mè\n• Ép Dầu Mè Nguyên Chất Cho Nấu Ăn\n• Đồ Ăn Vặt Snack & Thanh Hạt Năng Lượng\n• Ngũ Cốc Bữa Sáng & Hạt Granola\n• Hỗn Hợp Bột Gia Vị & Rắc Món Ăn\n• Thực Phẩm Bổ Dưỡng Sức Khỏe\n• Ngành Công Nghiệp Chế Biến Thực Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Hạt Mè Trắng Tự Nhiên", "Hạt Mè Trắng Đã Tách Vỏ (Hulled)", "Hạt Mè Đen", "Hạt Mè Nâu", "Hạt Mè Rang Thơm", "Dầu Hạt Mè"],
          "packaging": "Túi thực phẩm 10 kg • Bao PP 25 kg • Bao PP 50 kg • Bao ghép HDPE • Túi giấy Kraft • Túi Jumbo (500–1000 kg) • Bao bì bán lẻ & gia công nhãn riêng",
          "purity": "• 99% – 99.99% • Độ Ẩm: Tối đa 8% • Tạp Chất Lẫn (Admixture): Tối đa 1%",
          "grade": "Làm Sạch Bằng Máy • Sàng Lọc Sortex • Chuẩn Xuất Khẩu",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-sunflower": {
        "name": "Hạt Hướng Dương (Sunflower Seeds)",
        "desc": "Hạt Hướng Dương (Helianthus annuus) là loại hạt ăn thượng hạng được biết đến với giá trị dinh dưỡng tuyệt vời cùng vị bùi béo tự nhiên thơm ngon. Rất giàu protein, chất béo không bão hòa đơn và đa lành mạnh, vitamin E, chất xơ hòa tan, magie, selen và chất chống oxy hóa, hạt hướng dương được sử dụng phổ biến trong ngành bánh, đồ ăn vặt và ép dầu.",
        "details": {
          "applications": "• Đồ Ăn Vặt Lành Mạnh\n• Bánh Mì & Bánh Ngọt Dinh Dưỡng\n• Ngũ Cốc Bữa Sáng & Granola\n• Hỗn Hợp Hạt Trail Mix & Thanh Năng Lượng\n• Trộn Salad & Trang Trí Bề Mặt Món Ăn\n• Ép Dầu Hướng Dương Ăn Hàng Ngày\n• Thực Phẩm Bổ Dưỡng Sức Khỏe\n• Chế Biến Thực Phẩm Công Nghiệp\n• Thức Ăn Dinh Dưỡng Cho Chim & Thú Cưng",
          "keyFeatures": "• Giàu Vitamin E & Chất Béo Lành Mạnh\n• Hàm Lượng Protein Thực Vật & Chất Xơ Cao\n• Kích Cỡ Hạt Đồng Nhất & Chất Lượng Vượt Trội\n• Chế Biến Hợp Vệ Sinh An Toàn Thực Phẩm\n• Tiêu Chuẩn Chất Lượng Xuất Khẩu Quốc Tế\n• Nguồn Cung Số Lượng Lớn Với Bao Bì Tùy Chỉnh"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Hạt Hướng Dương Nguyên Vỏ", "Nhân Hạt Hướng Dương Tách Vỏ", "Hạt Sống", "Hạt Rang Thơm", "Hạt Rang Muối", "Dầu Hạt Hướng Dương"],
          "packaging": "Túi thực phẩm 10 kg • Bao PP 25 kg • Bao PP 50 kg • Bao ghép HDPE • Túi giấy Kraft • Túi Jumbo (500–1000 kg) • Bao bì bán lẻ & nhãn riêng theo yêu cầu",
          "purity": "• 99% – 99.99% • Độ Ẩm: Tối đa 8% • Tạp chất: Tối đa 1%",
          "grade": "Làm Sạch Bằng Máy • Sàng Lọc Sortex • Chuẩn Xuất Khẩu",
          "minOrder": "500 Kilogram"
        }
      },
      "sd-chia": {
        "name": "Hạt Chia (Chia Seeds)",
        "desc": "Hạt Chia (Salvia hispanica) là siêu thực phẩm đậm đặc dưỡng chất thượng hạng nổi tiếng với những lợi ích sức khỏe phi thường. Giàu tự nhiên axit béo Omega-3 (ALA), chất xơ hòa tan, protein thực vật, canxi, magie, phốt pho và các chất chống oxy hóa mạnh mẽ, hạt chia được ứng dụng rộng rãi trong đồ uống bổ dưỡng, làm bánh, dược dinh dưỡng và chế độ ăn uống lành mạnh.",
        "details": {
          "applications": "• Thực Phẩm Bổ Dưỡng & Siêu Thực Phẩm\n• Sinh Tố & Nước Ép Thải Độc\n• Bánh Mì & Bánh Ngọt Dinh Dưỡng\n• Ngũ Cốc Bữa Sáng & Granola\n• Thanh Năng Lượng & Trail Mix\n• Bánh Pudding Hạt Chia & Món Tráng Miệng\n• Dược Dinh Dưỡng\n• Công Nghiệp Chế Biến Thực Phẩm",
          "keyFeatures": "• Dồi Dào Axit Béo Omega-3\n• Nguồn Cung Chất Xơ & Protein Thực Vật Tuyệt Vời\n• Hàm Lượng Canxi, Magie & Chất Chống Oxy Hóa Cao\n• Tự Nhiên Không Chứa Gluten\n• Chế Biến Trong Điều Kiện Hợp Vệ Sinh\n• Tiêu Chuẩn Chất Lượng Xuất Khẩu Quốc Tế\n• Cung Ứng Khối Lượng Lớn Với Bao Bì Tùy Biến"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Hạt Chia Đen Nguyên Hạt", "Hạt Chia Trắng Nguyên Hạt", "Hạt Chia Hữu Cơ", "Bột Hạt Chia Xay Mịn", "Dầu Hạt Chia"],
          "packaging": "Túi thực phẩm 10 kg • Bao PP 25 kg • Bao PP 50 kg • Bao ghép HDPE • Túi giấy Kraft • Túi Jumbo (500–1000 kg) • Đóng gói bán lẻ & gia công nhãn riêng",
          "purity": "• 99% – 99.99% • Độ Ẩm: Tối đa 8% • Tạp chất: Tối đa 1%",
          "grade": "Làm Sạch Bằng Máy • Sàng Lọc Quang Học Sortex • Chuẩn Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-watermelon": {
        "name": "Hạt Dưa Hấu / Nhân Hạt Dưa (Watermelon Seeds / Magaz)",
        "desc": "Hạt Dưa Hấu (Citrullus lanatus) là loại hạt ăn dinh dưỡng cao được trân quý nhờ hàm lượng dồi dào protein thực vật, chất béo lành mạnh, khoáng chất thiết yếu và chất chống oxy hóa. Ứng dụng phổ biến trong sản xuất bánh mì, bánh kẹo, đồ ăn vặt bổ dưỡng và các món tráng miệng truyền thống.",
        "details": {
          "applications": "• Đồ Ăn Vặt Lành Mạnh\n• Bánh Mì & Bánh Ngọt\n• Hỗn Hợp Hạt Trail Mix & Thanh Hạt Năng Lượng\n• Ngũ Cốc Ăn Sáng & Hạt Granola\n• Trộn Salad & Rắc Trang Trí\n• Bánh Kẹo & Món Tráng Miệng Truyền Thống\n• Thực Phẩm Bổ Sung Sức Khỏe\n• Ngành Công Nghiệp Chế Biến Thực Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Hạt Dưa Hấu Nguyên Vỏ", "Nhân Hạt Dưa Tách Vỏ (Magaz)", "Hạt Sống", "Hạt Rang Thơm", "Hạt Rang Muối", "Dầu Hạt Dưa Hấu"],
          "packaging": "Túi thực phẩm 10 kg • Bao PP 25 kg • Bao PP 50 kg • Bao ghép HDPE • Túi giấy Kraft • Túi Jumbo (500–1000 kg) • Đóng gói lẻ & nhãn hàng riêng",
          "purity": "• 99% – 99.99% • Độ Ẩm: Tối đa 8% • Tạp chất: Tối đa 1%",
          "grade": "Làm Sạch Bằng Máy • Sàng Lọc Sortex • Chuẩn Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      "sd-basil": {
        "name": "Hạt É / Hạt Húng Quế (Basil Seeds / Sabja)",
        "desc": "Hạt É (Ocimum basilicum), thường được biết đến với tên gọi Sabja hay Hạt Húng Quế Ngọt, rất được ưa chuộng nhờ đặc tính thanh nhiệt làm mát cơ thể tự nhiên và thành phần dinh dưỡng ấn tượng. Giàu chất xơ hòa tan trương nở, protein thực vật, chất chống oxy hóa, canxi và sắt, hạt é được sử dụng rộng rãi trong các loại đồ uống mát lạnh, món tráng miệng, thực phẩm thanh lọc cơ thể và dược dinh dưỡng.",
        "details": {
          "applications": "• Đồ Uống Giải Khát & Nước Thanh Lọc Thể Trạng\n• Chè Falooda & Món Tráng Miệng Truyền Thống\n• Sinh Tố Trái Cây & Đồ Uống Thải Độc\n• Topping Cho Kem & Sữa Chua\n• Bánh Ngọt & Bánh Nướng Dinh Dưỡng\n• Sản Phẩm Dược Dinh Dưỡng\n• Sản Phẩm Hỗ Trợ Kiểm Soát Cân Nặng\n• Công Nghiệp Chế Biến Thực Phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Hạt É Nguyên Hạt (Sabja Seeds)", "Hạt É Đen Tuyển Chọn", "Làm Sạch Bằng Máy", "Sàng Lọc Sortex", "Hạt É Hữu Cơ", "Bột Hạt É Xay Mịn"],
          "packaging": "Túi thực phẩm 10 kg • Bao PP 25 kg • Bao PP 50 kg • Bao ghép HDPE • Túi giấy Kraft • Túi Jumbo (500–1000 kg) • Đóng gói bán lẻ & gia công nhãn riêng",
          "purity": "• 99% – 99.99% • Độ Ẩm: Tối đa 8% • Tạp chất: Tối đa 1%",
          "grade": "Làm Sạch Bằng Máy • Sàng Lọc Quang Học Sortex • Chuẩn Xuất Khẩu",
          "minOrder": "100 Kilogram"
        }
      },
      /* ==================== 6. DEHYDRATED VEGETABLES ==================== */
      "dv-onion": {
        "name": "Hành Tây Sấy Khô (Dehydrated Onion)",
        "desc": "Hành tây sấy khô chất lượng thượng hạng được sản xuất từ những củ hành tây tươi ngon chọn lọc. Quá trình sấy khô tiên tiến giúp lưu giữ vị ngọt dịu đậm đà và mùi thơm nồng tự nhiên của hành tây, đồng thời kéo dài thời hạn bảo quản và mang lại sự tiện dụng tối đa trong chế biến.",
        "details": {
          "applications": "• Ứng dụng rộng rãi trong chế biến thực phẩm, đồ ăn liền, súp canh, nước xốt, nước hầm, bột nêm hỗn hợp, đồ ăn nhẹ snack, thực phẩm tiện lợi, khối ngành HORECA và sản xuất thực phẩm công nghiệp."
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vùng chuyên canh hành tây hàng đầu",
          "availableForms": ["Hành Tây Dạng Vảy (Flakes)", "Hành Tây Băm Nhỏ (Chopped)", "Hành Tây Băm Mịn (Minced)", "Hành Tây Hạt Nhỏ (Granules)", "Bột Hành Tây Mịn"],
          "packaging": "Bao bì an toàn thực phẩm 5 kg, 10 kg, 20 kg và 25 kg hoặc đóng gói xuất khẩu theo đơn hàng với lớp màng chống ẩm chuyên dụng",
          "purity": "100% Hành Tây Nguyên Chất • Giữ trọn mùi thơm & hương vị tự nhiên",
          "grade": "Cấp Thực Phẩm, Tiêu Chuẩn Xuất Khẩu • Quy cách cắt hạt tùy chỉnh theo yêu cầu",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-garlic": {
        "name": "Tỏi Sấy Khô (Dehydrated Garlic)",
        "desc": "Tỏi Sấy Khô được sản xuất từ những tép tỏi tươi chắc khỏe được làm sạch, bóc vỏ, cắt lát và sấy khô trong điều kiện vệ sinh chuẩn mực. Lưu giữ hương thơm cay nồng đặc trưng, vị đậm đà và nguồn kháng sinh thực vật allicin quý giá của tỏi tươi với thời hạn bảo quản lâu dài.",
        "details": {
          "applications": "• Công Nghiệp Chế Biến Thực Phẩm\n• Pha Trộn Bột Gia Vị & Tẩm Ướp\n• Thực Phẩm Đóng Gói Ăn Liền & Sơ Chế Sẵn\n• Súp, Canh & Nước Sốt\n• Đồ Ăn Vặt Snack & Đồ Chiên Giòn\n• Mì Gói Ăn Liền & Mì Ống\n• Sản Phẩm Chế Biến Thịt & Gia Cầm\n• Dưa Chua & Tẩm Ướp Đậm Đà\n• Dịch Vụ Khách Sạn & Bếp Trung Tâm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ (Thu hoạch từ Gujarat, Madhya Pradesh, và Rajasthan)",
          "availableForms": ["Tỏi Dạng Vảy (Flakes)", "Tỏi Băm Mịn (Minced)", "Tỏi Hạt Nhỏ (Granules)", "Bột Tỏi Mịn", "Tỏi Cắt Hạt Lựu (Chopped)", "Tỏi Miếng Vụn Kibbled"],
          "packaging": "Túi Poly chuẩn thực phẩm 10 kg • Thùng carton sóng 20 kg • Bao HDPE 25 kg • Bao giấy Kraft 25 kg có lớp lót trong • Nhận gia công nhãn riêng",
          "purity": "100% Tỏi Tự Nhiên Thuần Khiết • Chế Biến Hợp Vệ Sinh",
          "grade": "Chất Lượng Xuất Khẩu Thượng Hạng • Cấp A • Tiêu Chuẩn Quốc Tế • Quy cách theo đơn hàng",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-ginger": {
        "name": "Gừng Sấy Khô (Dehydrated Ginger)",
        "desc": "Gừng sấy khô chất lượng thượng hạng được làm từ những củ gừng già cay thơm chọn lọc. Được sơ chế và sấy khô hợp vệ sinh nhằm bảo tồn hương thơm nồng ấm, vị cay the tự nhiên, sắc màu vàng óng và các hoạt chất sinh học quý. Rất thích hợp cho các nhà sản xuất thực phẩm, đơn vị phối trộn gia vị và thị trường xuất khẩu.",
        "details": {
          "applications": "• Phối trộn gia vị masala & bột nêm xuất khẩu\n• Trà gừng & thức uống hòa tan tiện lợi\n• Súp canh, nước dùng & nước xốt hầm\n• Sản phẩm bánh quy gừng, bánh mì & bánh ngọt\n• Thức ăn chế biến sẵn & nấu nhanh tiện dụng\n• Bột rắc tẩm vị đồ ăn vặt snack\n• Công thức thảo dược tăng cường thể trạng\n• Ngành chế biến thực phẩm & chiết xuất công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ — tuyển chọn từ những vùng trồng gừng nổi tiếng và chế biến hợp vệ sinh",
          "availableForms": ["Bột Gừng Mịn", "Gừng Dạng Vảy (Flakes)", "Gừng Hạt Nhỏ (Granules)", "Gừng Thái Lát (Slices)", "Gừng Cắt Miếng Nhỏ"],
          "packaging": "1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Nhận gia công đóng gói thương hiệu riêng (Private label)",
          "purity": "Màu sắc, hương vị & mùi thơm đồng nhất • Hàm lượng ẩm cực thấp đạt chuẩn bảo quản",
          "grade": "Chất Lượng Xuất Khẩu Cao Cấp • Chuẩn Thực Phẩm • Đầy đủ chứng từ kiểm nghiệm phòng lab COA theo yêu cầu",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-tomato": {
        "name": "Cà Chua Sấy Khô (Dehydrated Tomato)",
        "desc": "Cà chua sấy khô thượng hạng được tuyển chọn từ những quả cà chua chín mọng đỏ tươi, rửa sạch, cắt lát và sấy trong môi trường nhiệt độ có kiểm soát nhằm lưu giữ sắc đỏ tự nhiên, vị chua ngọt umami đậm đà, mùi thơm thanh tao và nguồn dưỡng chất lycopene dồi dào.",
        "details": {
          "applications": "• Sử dụng trong nấu súp canh, nước sốt cà chua, nước dùng cô đặc, thực phẩm ăn liền, topping pizza, mì Ý pasta, bột nêm rắc, thức ăn nhanh, đồ ăn vặt, hỗn hợp gia vị và chế biến thực phẩm công nghiệp.",
          "shelfLifeStorage": "• Thời Hạn Sử Dụng: Thông thường từ 12–18 tháng khi được bảo quản nơi khô ráo, thoáng mát trong bao bì đóng kín.\n• Bảo Quản: Bảo quản ở nơi mát mẻ, tránh ánh nắng mặt trời trực tiếp và độ ẩm cao."
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Cà Chua Dạng Vảy (Flakes)", "Cà Chua Thái Lát (Slices)", "Cà Chua Hạt Nhỏ (Granules)", "Bột Cà Chua Mịn", "Cà Chua Cắt Khối (Chunks)"],
          "packaging": "Túi hoặc thùng carton an toàn thực phẩm 10 kg / 20 kg / 25 kg có lớp lót chống ẩm • Có sẵn bao bì tùy chỉnh",
          "purity": "100% Cà Chua Nguyên Chất • Giữ trọn vẹn màu sắc tự nhiên, mùi vị, hương thơm và giá trị vi chất",
          "grade": "Cấp Thực Phẩm / Tiêu Chuẩn Xuất Khẩu (Thông số kỹ thuật linh hoạt theo yêu cầu đối tác)",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-carrot": {
        "name": "Cà Rốt Sấy Khô (Dehydrated Carrot)",
        "desc": "Cà Rốt Sấy Khô được sản xuất từ những củ cà rốt tươi ngon chọn lọc qua các công đoạn làm sạch, cắt thái và sấy nhẹ nhàng để loại bỏ độ ẩm nhưng vẫn giữ trọn vẹn sắc cam rực rỡ, vị ngọt thanh tự nhiên và hàm lượng vitamin A, beta-carotene dồi dào. Thuận tiện lưu trữ, bảo quản lâu dài và chất lượng đồng nhất.",
        "details": {
          "applications": "• Súp canh, nước xốt & nước dùng hầm\n• Thức ăn chế biến sẵn & thực phẩm tiện lợi ăn liền\n• Bột nêm tẩm vị & hỗn hợp gia vị rau củ\n• Mì gói ăn liền, mì ống & các món nấu nhanh\n• Đồ ăn vặt snack & bánh mặn chiên giòn\n• Sản phẩm bánh mì & bánh nướng mặn\n• Chế biến thức ăn dặm cho trẻ nhỏ & bột dinh dưỡng\n• Dịch vụ suất ăn công nghiệp & sản xuất thực phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Cà Rốt Dạng Vảy (Flakes)", "Cà Rốt Hạt Nhỏ (Granules)", "Bột Cà Rốt Mịn", "Cà Rốt Cắt Lát (Slices)", "Cà Rốt Cắt Hạt Lựu (Dices)"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, bao xuất khẩu số lượng lớn 20–25 kg • Có sẵn bao bì tùy chỉnh theo yêu cầu",
          "purity": "Sấy Nhiệt Nhẹ Nhàng • Lưu Giữ Màu Sắc Tự Nhiên & Hương Vị Nguyên Bản",
          "grade": "Cấp Thực Phẩm Cao Cấp • Cấp Thực Phẩm Tiêu Chuẩn • Cấp Công Nghiệp • Nhận gia công theo đơn đặt hàng",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-beetroot": {
        "name": "Củ Dền Sấy Khô (Dehydrated Beetroot)",
        "desc": "Củ Dền Sấy Khô được làm từ những củ dền đỏ tươi mọng được làm sạch, cắt gọt và sấy trong điều kiện vệ sinh kiểm soát nghiêm ngặt nhằm tách nước nhưng vẫn bảo tồn được sắc đỏ tím thẫm kiêu sa, vị ngọt thanh đặc trưng, mùi thơm và các chất chống oxy hóa tự nhiên quý giá. Là giải pháp thay thế hoàn hảo cho củ dền tươi.",
        "details": {
          "applications": "• Chế biến thực phẩm & nước giải khát\n• Súp canh, nước xốt & súp hầm bổ dưỡng\n• Bánh nướng, bánh kem & kẹo dẻo màu tự nhiên\n• Sinh tố, nước ép dinh dưỡng & thức uống tăng lực\n• Bột nêm gia vị & hỗn hợp bột tẩm ướp\n• Chất tạo màu đỏ tự nhiên an toàn tuyệt đối\n• Thực phẩm tiện lợi ăn liền\n• Đồ ăn vặt snack giòn & đồ hộp ăn liền\n• Công thức dược dinh dưỡng & thực phẩm chức năng"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ — tuyển chọn từ những vùng chuyên canh củ dền màu mỡ và chế biến hợp vệ sinh",
          "availableForms": ["Củ Dền Dạng Vảy (Flakes)", "Bột Củ Dền Mịn", "Củ Dền Hạt Nhỏ (Granules)", "Củ Dền Thái Lát (Slices)", "Củ Dền Cắt Hạt Lựu (Dices)"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Bao xuất khẩu sỉ: Túi màng ghép phức hợp thực phẩm với bao ngoài PP/HDPE",
          "purity": "Quy Trình Chế Biến Hợp Vệ Sinh • Giữ Trọn Màu Sắc Đỏ Tự Nhiên & Mùi Thơm Thuần Khiết",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thượng Hạng sẵn sàng theo yêu cầu • Nhận gia công quy cách riêng",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-spinach": {
        "name": "Rau Bina / Cải Bó Xôi Sấy Khô (Dehydrated Spinach)",
        "desc": "Rau Bina Sấy Khô được chế biến từ những lá rau chân vịt tươi xanh được rửa sạch, chọn lọc kỹ càng, sơ chế và sấy khô nhẹ nhàng nhằm loại bỏ nước nhưng vẫn giữ lại nguyên vẹn sắc xanh diệp lục đặc trưng, vị tươi mát, hương thơm thảo mộc và nguồn khoáng chất sắt, chất xơ dồi dào.",
        "details": {
          "applications": "• Rau Bina Dạng Vảy (Spinach Flakes)\n• Rau Bina Dạng Hạt Nhỏ (Spinach Granules)\n• Bột Rau Bina Mịn (Spinach Powder)\n• Rau Bina Băm Nhỏ (Spinach Chopped)\n• Rau Bina Giã Vụn (Spinach Crushed)",
          "storage": "• Bảo quản ở nơi khô ráo, thoáng mát, tránh ánh nắng mặt trời chiếu trực tiếp và tránh nơi ẩm mốc."
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ — tuyển chọn từ các trang trại rau sạch đạt chuẩn và chế biến trong môi trường hợp vệ sinh",
          "availableForms": ["Rau Bina Dạng Vảy (Flakes)", "Rau Bina Hạt Nhỏ (Granules)", "Bột Rau Bina Mịn", "Rau Bina Băm Nhỏ (Chopped)", "Rau Bina Vụn (Crushed)"],
          "packaging": "100 g, 250 g, 500 g, 1 kg, 5 kg, 10 kg, 20 kg, 25 kg • Nhận đóng gói xuất khẩu theo đơn hàng riêng của đối tác",
          "purity": "Sắc Xanh Diệp Lục Tự Nhiên & Hương Vị Nguyên Bản Được Bảo Toàn Hoàn Hảo",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Công Nghiệp / Thương Mại • Nhận làm theo yêu cầu kỹ thuật",
          "minOrder": "100 Kilogram"
        }
      },
      "dv-cabbage": {
        "name": "Bắp Cải Sấy Khô (Dehydrated Cabbage)",
        "desc": "Bắp Cải Sấy Khô được làm từ bắp cải tươi giòn ngọt được làm sạch, cắt thái và sấy hợp vệ sinh để loại bỏ độ ẩm trong khi vẫn lưu giữ vị ngọt thanh tự nhiên, màu sắc tươi tắn và dưỡng chất vi lượng. Đem lại hạn bảo quản dài và sự tiện dụng không cần bảo quản lạnh.",
        "details": {
          "applications": "• Súp ăn liền & gói rau súp mì\n• Mì gói, mì ống & các món ăn nhanh tiện lợi\n• Dưa chua ngâm & xốt chutney\n• Bột nêm rau củ & bột gia vị tẩm ướp\n• Bột rắc tẩm vị đồ ăn nhẹ\n• Nước sốt, nước dùng hầm & gia vị cà ri\n• Sản phẩm thức ăn nhanh chế biến sẵn\n• Bánh nướng mặn & thực phẩm dinh dưỡng\n• Dịch vụ ẩm thực suất ăn & nhà máy sản xuất thực phẩm"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vùng nông trại bắp cải màu mỡ và chế biến hợp vệ sinh",
          "availableForms": ["Bắp Cải Dạng Vảy (Flakes)", "Bắp Cải Hạt Nhỏ (Granules)", "Bột Bắp Cải Mịn", "Bắp Cải Thái Sợi (Slices)", "Bắp Cải Cắt Hạt Lựu (Dices)"],
          "packaging": "5 kg, 10 kg, 20 kg, 25 kg, 50 kg • Có sẵn bao bì tùy chỉnh theo đơn hàng",
          "purity": "Làm Sạch, Cắt Thái & Sấy Tiêu Chuẩn • Lưu Giữ Vị Ngọt & Màu Sắc Tự Nhiên",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Chất Lượng Thượng Hạng • Cấp Công Nghiệp / Cung Ứng Lớn • Thông số theo đơn",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 7. DEHYDRATED FRUITS ==================== */
      "df-banana": {
        "name": "Chuối Cắt Lát Sấy Khô (Banana Slices)",
        "desc": "Chuối Sấy Khô được chế biến từ những quả chuối chín cây ngọt thơm và sấy nhẹ nhàng để giảm lượng nước nhưng vẫn giữ lại hương vị ngọt ngào tự nhiên, mùi thơm nồng nàn, màu sắc sáng và hàm lượng kali, chất xơ dồi dào. Tiện lợi, bảo quản lâu và lý tưởng cho ngành ẩm thực.",
        "details": {
          "applications": "• Ngũ cốc bữa sáng\n• Hạt dinh dưỡng Granola\n• Hỗn hợp hạt và trái cây Trail mix\n• Sản phẩm bánh mì & bánh ngọt cao cấp\n• Kẹo ngọt\n• Món ăn vặt bổ dưỡng\n• Sinh tố & đồ uống dinh dưỡng\n• Món tráng miệng thơm ngon\n• Thức ăn dặm cho trẻ em\n• Ứng dụng chế biến thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vườn chuối trù phú bậc nhất.",
          "availableForms": ["Chuối Thái Lát (Slices)", "Chuối Sấy Giòn (Chips)", "Chuối Cắt Hạt Lựu (Dices)", "Chuối Cắt Khối Nhỏ (Pieces)", "Chuối Dạng Vảy (Flakes)", "Bột Chuối"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-mango": {
        "name": "Xoài Cắt Lát Sấy Dẻo (Mango Slices)",
        "desc": "Xoài Sấy Khô được chế biến từ những quả xoài chín mọng ngọt lịm được sấy công nghệ cao để tạo ra nguyên liệu trái cây khô thơm ngon, dẻo dai và bảo quản lâu dài, lưu giữ trọn vẹn hương vị xoài nhiệt đới ngọt ngào quyến rũ, mùi thơm lừng và sắc vàng óng ả.",
        "details": {
          "applications": "• Món ăn vặt lành mạnh\n• Hỗn hợp hạt Trail mix\n• Ngũ cốc ăn sáng\n• Sản phẩm bánh mì & bánh ngọt\n• Kẹo dẻo & kẹo ngọt\n• Món tráng miệng hoa quả\n• Sinh tố & sữa lắc\n• Đồ uống thanh mát\n• Các chế phẩm từ hoa quả\n• Ứng dụng chế biến thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – tuyển chọn từ những vùng đất trồng xoài ngon nức tiếng.",
          "availableForms": ["Xoài Dạng Vảy (Flakes)", "Xoài Miếng Nhỏ (Pieces)", "Bột Xoài", "Xoài Thái Lát (Slices)", "Xoài Cắt Hạt Lựu (Dices)", "Xoài Cắt Miếng Dày (Chunks)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-pineapple": {
        "name": "Dứa / Thơm Cắt Lát Sấy Khô (Pineapple Slices)",
        "desc": "Dứa Sấy Khô được làm từ những trái dứa chín ngọt ngào qua quy trình sấy kiểm soát nhiệt độ nghiêm ngặt nhằm tạo ra nguyên liệu hoa quả khô tiện lợi với vị nhiệt đới chua ngọt hài hòa sảng khoái và mùi thơm ngào ngạt tự nhiên.",
        "details": {
          "applications": "• Sản phẩm bánh nướng & bánh kem\n• Kẹo ngọt\n• Ngũ cốc bữa sáng\n• Granola dinh dưỡng\n• Hỗn hợp hạt và trái cây sấy Trail mix\n• Món tráng miệng\n• Đồ ăn vặt trái cây\n• Đồ uống tươi mát\n• Hỗn hợp hoa quả sấy thập cẩm\n• Sản phẩm kết hợp sữa chua\n• Sản xuất thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những nông trường dứa chất lượng.",
          "availableForms": ["Dứa Dạng Vảy (Flakes)", "Dứa Khối Dày (Chunks)", "Bột Dứa", "Dứa Thái Lát (Slices)", "Dứa Cắt Hạt Lựu (Dices)", "Dứa Miếng Nhỏ (Pieces)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-apple": {
        "name": "Táo Cắt Lát Sấy Khô (Apple Slices)",
        "desc": "Táo Sấy Khô được sản xuất từ những quả táo tươi giòn ngọt được làm sạch, cắt lát và sấy cẩn thận để tạo ra nguyên liệu trái cây khô giòn dẻo, bảo quản lâu dài với hương vị táo ngọt thanh mát và mùi thơm đặc trưng.",
        "details": {
          "applications": "• Ngũ cốc ăn sáng\n• Hạt dinh dưỡng Granola\n• Sản phẩm bánh mì & bánh nướng táo\n• Kẹo ngọt\n• Hỗn hợp đồ ăn vặt\n• Trà thảo mộc hoa quả\n• Món tráng miệng\n• Hỗn hợp trái cây sấy\n• Nước sốt táo & mứt táo\n• Ứng dụng chế biến thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – tuyển chọn từ những đồn điền trồng táo chất lượng cao.",
          "availableForms": ["Táo Dạng Vảy (Flakes)", "Táo Khối Dày (Chunks)", "Bột Táo", "Táo Thái Lát (Slices)", "Táo Cắt Hạt Lựu (Dices)", "Táo Miếng Nhỏ (Pieces)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-papaya": {
        "name": "Đu Đủ Cắt Lát Sấy Dẻo (Papaya Slices)",
        "desc": "Đu Đủ Sấy Dẻo được chế biến từ những quả đu đủ chín mọng ngọt tự nhiên được sấy nhẹ nhàng để loại bỏ độ ẩm, tạo nên món hoa quả khô dẻo ngọt, thơm lừng và lưu trữ được lâu dài.",
        "details": {
          "applications": "• Sản phẩm bánh ngọt & bánh mì\n• Kẹo ngọt\n• Hỗn hợp trái cây khô\n• Ngũ cốc bữa sáng\n• Granola\n• Hỗn hợp hạt Trail mix\n• Món tráng miệng thơm ngon\n• Đồ ăn vặt bổ dưỡng\n• Thức uống giải khát\n• Sản xuất thực phẩm đóng gói"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vườn đu đủ đạt chuẩn.",
          "availableForms": ["Đu Đủ Dạng Vảy (Flakes)", "Đu Đủ Miếng Dày (Chunks)", "Bột Đu Đủ", "Đu Đủ Thái Lát (Slices)", "Đu Đủ Hạt Lựu (Dices)", "Đu Đủ Miếng Nhỏ (Pieces)", "Đu Đủ Cắt Khối Vuông (Cubes)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-strawberry": {
        "name": "Dâu Tây Cắt Lát Sấy Khô (Strawberry Slices)",
        "desc": "Dâu Tây Sấy Khô được sản xuất từ những quả dâu tây tươi mọng đỏ mọng được tuyển chọn, sấy khô cẩn thận tạo ra nguyên liệu trái cây giá trị cao với hương vị chua ngọt quyến rũ, mùi thơm ngát đắm say và màu đỏ rực rỡ tự nhiên.",
        "details": {
          "applications": "• Ngũ cốc ăn sáng\n• Hạt dinh dưỡng Granola\n• Sản phẩm bánh nướng & bánh kem dâu\n• Kẹo ngọt\n• Sản phẩm socola bọc dâu\n• Món tráng miệng\n• Sữa chua trái cây\n• Kem lạnh\n• Sinh tố smoothie\n• Hỗn hợp đồ ăn nhẹ\n• Đồ uống pha chế"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ thủ phủ dâu tây chất lượng.",
          "availableForms": ["Dâu Dạng Vảy (Flakes)", "Dâu Bổ Đôi (Halves)", "Bột Dâu", "Dâu Thái Lát (Slices)", "Dâu Cắt Hạt Lựu (Dices)", "Dâu Miếng Nhỏ (Pieces)", "Dâu Giã Vụn (Crushed)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-guava": {
        "name": "Ổi Cắt Lát Sấy Khô (Guava Slices)",
        "desc": "Ổi Sấy Khô được làm từ những quả ổi chín thơm ngát, sơ chế và sấy khô hợp vệ sinh để đem lại nguyên liệu trái cây khô thơm ngọt thanh tao, dẻo dai và bảo quản lâu bền với mùi thơm ổi nồng nàn đặc trưng của miền nhiệt đới.",
        "details": {
          "applications": "• Đồ ăn vặt trái cây\n• Hỗn hợp hoa quả sấy khô\n• Ngũ cốc ăn sáng\n• Hạt Granola\n• Sản phẩm bánh ngọt & bánh mì\n• Kẹo dẻo\n• Đồ uống tươi mát\n• Món tráng miệng\n• Sinh tố trái cây\n• Ứng dụng chế biến thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vườn ổi sạch tiêu chuẩn.",
          "availableForms": ["Ổi Dạng Vảy (Flakes)", "Ổi Miếng Dày (Chunks)", "Bột Ổi", "Ổi Thái Lát (Slices)", "Ổi Cắt Hạt Lựu (Dices)", "Ổi Miếng Nhỏ (Pieces)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Orange": {
        "name": "Cam Cắt Lát Sấy Khô (Orange Slices)",
        "desc": "Cam Sấy Khô được sản xuất từ những quả cam vàng tươi mọng nước, chế biến vệ sinh nhằm mang lại nguyên liệu cam lát sấy bảo quản lâu dài với hương vị thanh mát và hương thơm tinh dầu cam tự nhiên cuốn hút.",
        "details": {
          "applications": "• Trà thảo mộc hoa quả & trà thanh nhiệt\n• Đồ uống tươi mát & nước detox\n• Bánh nướng & pastry\n• Kẹo ngọt\n• Món tráng miệng\n• Ngũ cốc ăn sáng\n• Hỗn hợp đồ ăn nhẹ\n• Trang trí ly đồ uống cocktail & món ăn\n• Nước sốt cam & dressing\n• Bột nêm gia vị\n• Chế biến thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vườn cam nổi tiếng.",
          "availableForms": ["Cam Dạng Vảy (Flakes)", "Cam Cắt Khoanh Tròn (Wheels)", "Bột Cam", "Cam Thái Lát (Slices)", "Vỏ Cam Bào (Zest)", "Cam Miếng Nhỏ (Pieces)", "Vỏ Cam Sấy (Peel)"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Lemon": {
        "name": "Chanh Vàng Cắt Lát Sấy Khô (Lemon Slices)",
        "desc": "Chanh Vàng Sấy Khô được chế biến từ những quả chanh vàng tươi mọng chọn lọc, sấy khô cẩn thận tạo ra lát chanh sấy tiện dụng với độ chua thanh mát cùng hương thơm tinh dầu chanh sắc sảo tự nhiên.",
        "details": {
          "applications": "• Pha trà chanh & trà thảo mộc hoa quả\n• Đồ uống giải khát & nước ngâm detox\n• Bánh ngọt & bánh mì\n• Kẹo ngọt\n• Gia vị nêm nếm\n• Nước sốt chua ngọt & dressing\n• Tẩm ướp thịt cá nướng\n• Món tráng miệng\n• Trang trí ly đồ uống\n• Sản xuất thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vùng nông trại chanh vàng chất lượng.",
          "availableForms": ["Chanh Thái Lát (Slices)", "Chanh Cắt Khoanh Tròn (Wheels)", "Chanh Miếng Nhỏ (Pieces)", "Vỏ Chanh Bào (Zest)", "Vỏ Chanh Sấy (Peel)", "Chanh Dạng Vảy (Flakes)", "Bột Chanh"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Watermelon": {
        "name": "Dưa Hấu Cắt Lát Sấy Khô (Watermelon Slices)",
        "desc": "Dưa Hấu Sấy Khô được sản xuất từ những quả dưa hấu tươi ngon mọng nước qua quy trình sấy nhiệt kiểm soát nhằm tạo ra món trái cây khô ngọt mát tiện lợi, thích hợp cho đa dạng ứng dụng ẩm thực.",
        "details": {
          "applications": "• Đồ ăn vặt hoa quả lành mạnh\n• Hỗn hợp hạt Trail mix\n• Ngũ cốc bữa sáng\n• Granola\n• Kẹo ngọt\n• Bánh ngọt & pastry\n• Món tráng miệng\n• Đồ uống tươi mát\n• Hỗn hợp trái cây sấy\n• Chế biến thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những cánh đồng dưa hấu màu mỡ.",
          "availableForms": ["Dưa Hấu Thái Lát (Slices)", "Dưa Hấu Hạt Lựu (Dices)", "Dưa Hấu Cắt Khối (Cubes)", "Dưa Hấu Miếng Nhỏ (Pieces)", "Dưa Hấu Dạng Vảy (Flakes)", "Bột Dưa Hấu"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Jackfruit": {
        "name": "Mít Sấy Giòn / Sấy Dẻo (Jackfruit Slices)",
        "desc": "Mít Sấy Khô được làm từ những múi mít chín cây thơm lừng tự nhiên, sấy khô cẩn thận tạo nên món trái cây sấy lâu bền với hương vị nhiệt đới ngọt ngào quyến rũ và mùi thơm nồng nàn đặc trưng.",
        "details": {
          "applications": "• Món ăn vặt trái cây\n• Hỗn hợp hạt Trail mix\n• Ngũ cốc ăn sáng\n• Granola\n• Bánh nướng & bakery\n• Kẹo ngọt\n• Món tráng miệng\n• Hỗn hợp trái cây khô\n• Đồ uống hoa quả\n• Sản xuất thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vườn mít trĩu quả chất lượng.",
          "availableForms": ["Mít Thái Lát (Slices)", "Mít Khối Dày (Chunks)", "Mít Miếng Nhỏ (Pieces)", "Mít Cắt Hạt Lựu (Dices)", "Mít Dạng Vảy (Flakes)", "Mít Giã Vụn (Crushed)", "Bột Mít"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Amla": {
        "name": "Me Rừng Amla Sấy Khô (Amla Slices)",
        "desc": "Me Rừng Amla Sấy Khô (Indian Gooseberry) được chế biến từ những quả amla tươi giàu dưỡng chất, sấy khô cẩn thận để tạo ra nguyên liệu thực phẩm giàu Vitamin C tự nhiên với hương vị chua chát thanh độc đáo.",
        "details": {
          "applications": "• Sản phẩm thảo dược tự nhiên\n• Công thức thực phẩm chức năng\n• Đồ ăn vặt chăm sóc sức khỏe\n• Kẹo thảo mộc\n• Đồ uống bổ dưỡng\n• Trà thảo mộc thanh nhiệt\n• Thực phẩm hỗ trợ chế độ ăn kiêng\n• Hỗn hợp trái cây bồi bổ\n• Ứng dụng chế biến thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vùng trồng amla hữu cơ.",
          "availableForms": ["Amla Thái Lát (Slices)", "Amla Miếng Nhỏ (Pieces)", "Amla Cắt Hạt Lựu (Dices)", "Amla Dạng Vảy (Flakes)", "Amla Giã Vụn (Crushed)", "Bột Amla"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Coconut": {
        "name": "Cơm Dừa Sấy Khô (Dehydrated Coconut)",
        "desc": "Cơm Dừa Sấy Khô được chế biến từ những quả dừa già dày cơm chọn lọc qua quy trình sấy nhiệt kiểm soát nhằm giảm lượng nước đồng thời lưu giữ vị béo bùi tự nhiên cùng hương thơm dừa nồng nàn quyến rũ.",
        "details": {
          "applications": "• Bánh mì & tiệm bánh ngọt\n• Kẹo dừa & bánh kẹo\n• Socola nhân dừa\n• Ngũ cốc bữa sáng\n• Granola\n• Món tráng miệng\n• Món cà ri & nấu ăn mặn\n• Sản phẩm snack ăn vặt\n• Thực phẩm chế biến từ dừa\n• Sản xuất thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vùng dừa trứ danh.",
          "availableForms": ["Cơm Dừa Nạo Sấy Khô (Desiccated)", "Cơm Dừa Dạng Vảy (Flakes)", "Dừa Sấy Giòn (Chips)", "Cơm Dừa Nạo Sợi (Shreds)", "Dừa Cắt Lát (Slices)", "Dừa Cắt Hạt Lựu (Dices)", "Bột Cơm Dừa"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Kiwi": {
        "name": "Kiwi Cắt Lát Sấy Khô (Kiwi Slices)",
        "desc": "Kiwi Sấy Khô được chế biến từ những quả kiwi tươi ngon mọng nước, sấy khô cẩn thận tạo nên món trái cây sấy dẻo chua ngọt sảng khoái, màu xanh ngọc tự nhiên bắt mắt và dồi dào chất xơ.",
        "details": {
          "applications": "• Ngũ cốc ăn sáng\n• Hạt dinh dưỡng Granola\n• Hỗn hợp hạt Trail mix\n• Sản phẩm bánh ngọt & bánh mì\n• Kẹo ngọt\n• Món tráng miệng\n• Sữa chua hoa quả\n• Kem lạnh\n• Sinh tố smoothie\n• Món ăn vặt hoa quả lành mạnh\n• Ứng dụng chế biến thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những nông trại kiwi tiêu chuẩn.",
          "availableForms": ["Kiwi Thái Lát (Slices)", "Kiwi Hạt Lựu (Dices)", "Kiwi Miếng Nhỏ (Pieces)", "Kiwi Khối Dày (Chunks)", "Kiwi Dạng Vảy (Flakes)", "Kiwi Giã Vụn (Crushed)", "Bột Kiwi"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },
      "df-Pomegranate": {
        "name": "Hạt Lựu Sấy Khô (Pomegranate Arils)",
        "desc": "Hạt Lựu Sấy Khô (Arils) được làm từ những hạt lựu đỏ mọng nước được tách vỏ và sấy nhẹ nhàng nhằm cung cấp nguyên liệu trái cây khô giàu chất chống oxy hóa vượt trội với vị chua ngọt tươi mát và sắc đỏ tự nhiên.",
        "details": {
          "applications": "• Ngũ cốc bữa sáng\n• Granola\n• Hỗn hợp hạt Trail mix\n• Sản phẩm bánh nướng & bánh kem\n• Kẹo ngọt\n• Món tráng miệng\n• Đồ uống tươi mát\n• Trà thảo mộc hoa quả\n• Món ăn vặt snack\n• Các chế phẩm hoa quả\n• Sản xuất thực phẩm công nghiệp"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ – thu hoạch từ những vùng chuyên canh lựu đỏ màu mỡ.",
          "availableForms": ["Hạt Lựu Sấy Nguyên Hạt Có Màng (Arils)", "Hạt Lựu Khô", "Hạt Lựu Miếng Nhỏ (Pieces)", "Hạt Lựu Dạng Vảy (Flakes)", "Hạt Lựu Giã Vụn (Crushed)", "Bột Hạt Lựu"],
          "packaging": "100 g • 250 g • 500 g • 1 kg • 5 kg • 10 kg • 20 kg • 25 kg • Bao bì xuất khẩu số lượng lớn",
          "purity": "Hoàn Toàn Không Thêm Đường, Sulfit hay Chất Tạo Màu",
          "grade": "Cấp Thực Phẩm • Tiêu Chuẩn Xuất Khẩu • Cấp Thương Mại / Công Nghiệp",
          "minOrder": "100 Kilogram"
        }
      },

      /* ==================== 8. PANCHGAVYA & GOMAY PRODUCTS ==================== */
      "pg-ganesh": {
        "name": "Tượng Gomay Ganesha (Gomay Ganesh)",
        "desc": "Gomay Ganesha là tượng Thần Ganesha thủ công truyền thống được tạo tác từ phân bò thiêng (Gomay) cùng các nguyên liệu thảo mộc tự nhiên thân thiện với môi trường. Kết hợp giữa nét đẹp nghệ thuật thủ công truyền thống Ấn Độ với tinh thần bảo vệ thiên nhiên trong các dịp lễ hội thiêng liêng.",
        "details": {
          "applications": "• Lễ hội Ganesh Chaturthi\n• Nghi lễ Puja và thờ cúng tại gia\n• Trang trí văn phòng và không gian làm việc\n• Các dịp lễ kỷ niệm và sự kiện truyền thống\n• Quà tặng tâm linh trang trọng\n• Phong trào lễ hội xanh bảo vệ môi trường",
          "benefits": "• Lan tỏa tinh thần lễ hội xanh hòa hợp với thiên nhiên\n• Chế tác từ 100% nguyên liệu tự nhiên thuần khiết\n• Tác phẩm thủ công truyền thống mang giá trị nghệ thuật cao\n• Thích hợp làm quà tặng ý nghĩa và phương tiện thờ phụng\n• Giải pháp thay thế hoàn hảo cho các bức tượng thạch cao nhân tạo"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Chiều cao 2 Inch", "Chiều cao 3 Inch", "Chiều cao 7 Inch", "Kích thước và hoa văn thiết kế theo yêu cầu"],
          "packaging": "Hộp bảo vệ đơn chiếc • Hộp quà tặng sang trọng • Thùng carton xuất khẩu số lượng lớn",
          "purity": "Tự Nhiên • Thân Thiện Môi Trường • Chế Tác Thủ Công",
          "grade": "Cấp Truyền Thống Thượng Hạng",
          "minOrder": "100 Sản phẩm"
        }
      },
      "pg-shreeyantra": {
        "name": "Gomay Shree Yantra (Biểu Tượng Thiêng Gomay)",
        "desc": "Gomay Shree Yantra là vật phẩm tâm linh thiêng liêng được chế tác thủ công truyền thống từ chất liệu Gomay thanh khiết và các thảo mộc tự nhiên, lấy cảm hứng từ hình học vũ trụ thiêng liêng và triết lý tâm linh lâu đời của Ấn Độ.",
        "details": {
          "applications": "• Không gian phòng thờ Puja và bàn thờ gia tiên\n• Trang trí nhà cửa mang lại năng lượng bình an\n• Bàn làm việc và văn phòng công ty\n• Đền đài, chùa chiền và nơi thờ tự\n• Phòng thiền định, tĩnh tâm và yoga\n• Quà tặng tâm linh cao quý",
          "benefits": "• Vật phẩm tâm linh truyền thống thu hút vượng khí cát lành\n• Nghệ thuật thủ công từ nguyên liệu tự nhiên được chúc phúc\n• Lý tưởng cho không gian thiền định và an tĩnh nội tâm\n• Món quà văn hóa trang nhã giàu ý nghĩa tinh thần\n• Lựa chọn trang trí phong thủy xanh thân thiện môi trường"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Kích thước tiêu chuẩn", "Kiểu treo tường trang trọng", "Kiểu để bàn tinh xảo", "Kích thước và hoa văn thiết kế theo yêu cầu"],
          "packaging": "Bao bọc bảo vệ từng chiếc • Hộp quà tặng • Đóng thùng carton xuất khẩu",
          "purity": "Tự Nhiên • Thân Thiện Môi Trường • Thủ Công Tinh Xảo",
          "grade": "Cấp Truyền Thống Thượng Hạng",
          "minOrder": "100 Sản phẩm"
        }
      },
      "pg-shubhlabh": {
        "name": "Gomay Shubh Labh (Biểu Tượng May Mắn & Thịnh Vượng)",
        "desc": "Gomay Shubh Labh là vật phẩm trang trí truyền thống biểu trưng cho sự may mắn, phước lành và thịnh vượng trong văn hóa tâm linh Ấn Độ. Được chế tác tỉ mỉ bằng tay từ chất liệu Gomay tự nhiên kết hợp thảo dược.",
        "details": {
          "applications": "• Treo trang trí cửa chính ra vào ngôi nhà\n• Gian thờ Puja linh thiêng\n• Cửa hàng, tiệm kinh doanh và công ty\n• Bàn lễ tân và văn phòng\n• Lễ hội Ánh sáng Diwali\n• Quà tặng chúc mừng tân gia và lễ tết",
          "benefits": "• Vật phẩm phong thủy truyền thống nghênh đón may mắn và tài lộc\n• Thích hợp cho các dịp lễ tết và nghi thức trang trọng\n• Tác phẩm thủ công thuần tự nhiên mộc mạc\n• Món quà ý nghĩa dành tặng người thân, đối tác\n• Sản phẩm trang trí thân thiện với môi trường tự nhiên"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Bộ Shubh Labh Tiêu Chuẩn", "Kiểu treo tường", "Kiểu gắn khung cửa", "Kiểu để bàn", "Thiết kế riêng theo đơn"],
          "packaging": "Đóng gói đơn chiếc • Hộp quà tặng • Đóng bộ hoàn chỉnh • Thùng xuất khẩu",
          "purity": "Tự Nhiên • Thân Thiện Môi Trường • Thủ Công",
          "grade": "Cấp Truyền Thống Thượng Hạng",
          "minOrder": "100 Bộ"
        }
      },
      "pg-mobilestand": {
        "name": "Giá Đỡ Điện Thoại Gomay (Eco Mobile Stand)",
        "desc": "Giá Đỡ Điện Thoại Gomay là sản phẩm tiện ích xanh kết hợp khéo léo giữa chất liệu Gomay hữu cơ và đôi bàn tay khéo léo của các nghệ nhân truyền thống. Mang đến sự hòa quyện độc đáo giữa nghệ thuật thủ công cổ truyền và nhu cầu công nghệ hiện đại.",
        "details": {
          "applications": "• Giá đỡ điện thoại thông minh (smartphone)\n• Sử dụng tại gia đình\n• Đặt trên bàn làm việc văn phòng\n• Trang trí góc làm việc thêm ấm cúng\n• Bàn học tập\n• Quà tặng doanh nghiệp / quà tặng cá nhân ý nghĩa",
          "benefits": "• Vật phẩm tiện ích vững chắc cho nhu cầu sử dụng mỗi ngày\n• Thủ công từ nguyên liệu tự nhiên an toàn tuyệt đối cho người dùng\n• Thiết kế truyền thống độc đáo, tinh tế và mộc mạc\n• Tạo điểm nhấn thẩm mỹ ấm áp cho không gian sống\n• Lựa chọn quà tặng xanh lan tỏa lối sống bền vững"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Giá đỡ tiêu chuẩn", "Kiểu dáng nằm ngang", "Kiểu dáng thẳng đứng", "Khắc logo và hoa văn theo yêu cầu"],
          "packaging": "Hộp bảo vệ chống sốc đơn chiếc • Hộp quà tặng • Thùng carton xuất khẩu",
          "purity": "Tự Nhiên • Thân Thiện Môi Trường • Thủ Công",
          "grade": "Cấp Thủ Công Mỹ Nghệ Truyền Thống",
          "minOrder": "100 Sản phẩm"
        }
      },
      "pg-antiradiation": {
        "name": "Miếng Dán Gomay Hấp Thụ Bức Xạ (Gomay Anti-Radiation Chip)",
        "desc": "Miếng Dán Gomay là phụ kiện độc đáo từ thành phần Gomay tự nhiên, được thiết kế để đặt gần hoặc gắn lên các thiết bị điện tử. Định vị như một sản phẩm lối sống xanh truyền thống hỗ trợ môi trường sống trong lành.",
        "details": {
          "applications": "• Điện thoại di động\n• Máy tính xách tay & Máy tính để bàn\n• Bàn làm việc có nhiều thiết bị điện tử\n• Trang trí phòng khách và văn phòng\n• Quà tặng công nghệ xanh",
          "benefits": "• Kích thước nhỏ gọn, tinh tế và dễ dàng gắn dán\n• Sản phẩm truyền thống từ thành phần Gomay tự nhiên\n• Phù hợp với phong cách sống hướng về thiên nhiên\n• Thân thiện với môi trường và hoàn toàn tự nhiên\n• Món quà tặng ý nghĩa, độc đáo"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Hình tròn", "Hình vuông", "Hình hoa văn trang trí", "Thiết kế logo theo đơn đặt hàng"],
          "packaging": "Túi bảo quản đơn chiếc • Hộp riêng • Hộp quà tặng • Thùng carton xuất khẩu",
          "purity": "Tự Nhiên • Thân Thiện Môi Trường • Chế Tác Thủ Công",
          "grade": "Cấp Truyền Thống",
          "minOrder": "500 Sản phẩm"
        }
      },
      "pg-dhoop": {
        "name": "Nhang Trầm Dhoop Panchgavya (Panchgavya Dhoop)",
        "desc": "Panchgavya Dhoop là dòng nhang trầm thơm hương cổ truyền được điều chế từ các thành phần Panchgavya thanh sạch và nhựa cây tự nhiên quý giá. Bắt nguồn từ truyền thống thiêng liêng của Ấn Độ trong việc dùng hương thơm tự nhiên thanh tẩy không gian khi hành lễ Puja và tĩnh tâm.",
        "details": {
          "applications": "• Nghi thức thờ cúng Puja\n• Thiền định & Luyện tập Yoga\n• Không gian phòng thờ và nơi chiêm nghiệm tâm linh\n• Đền miếu và tu viện\n• Xông phòng thanh lọc không khí tự nhiên\n• Các buổi lễ tâm linh trang trọng\n• Các nghi lễ cổ truyền kinh Vệ Đà",
          "benefits": "• Đem lại trải nghiệm mùi hương thư thái, xua tan tạp khí và thanh tịnh tâm trí\n• Rất lý tưởng cho gian thờ và các không gian thiền định\n• Tiện dụng, dễ đốt và tỏa hương đều đặn\n• Sản phẩm thuần khiết bắt nguồn từ truyền thống lâu đời\n• Thích hợp làm quà tặng tâm linh và sử dụng trong các dịp lễ hội"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Dạng Que Nén (Sticks)", "Dạng Nụ / Chóp Nón (Cones)", "Dạng Cốc Xông (Cups)", "Dạng Viên Nén", "Hình dáng tùy chỉnh"],
          "packaging": "Hộp 10 cây • 20 cây • 50 cây • 100 cây • Hộp 250 g • 500 g • Thùng xuất khẩu",
          "purity": "100% Tự Nhiên • Thân Thiện Môi Trường",
          "grade": "Cấp Nghi Lễ Thiêng Liêng",
          "minOrder": "200 Hộp"
        }
      },
      "pg-diya": {
        "name": "Đèn Diya Phân Bò Hữu Cơ (Panchgavya Diya)",
        "desc": "Panchgavya Diya là đèn dầu thắp sáng truyền thống được chế tác thủ công tinh tế từ chất liệu Panchgavya tự nhiên. Rất thích hợp cho các dịp lễ hội ánh sáng, nghi lễ Puja, cầu an và bài trí không gian linh thiêng ấm cúng.",
        "details": {
          "applications": "• Lễ hội Ánh sáng Diwali\n• Nghi lễ thờ phượng Puja\n• Các buổi lễ tôn giáo trang nghiêm\n• Đền chùa và không gian thờ cúng\n• Trang trí ấm cúng trong gia đình\n• Quà tặng lễ hội trang trọng",
          "benefits": "• Phù hợp hoàn hảo cho các nghi thức và lễ hội truyền thống\n• Thủ công từ nguyên liệu tự nhiên thuần khiết\n• Giải pháp lễ hội xanh, có thể tự phân hủy sinh học trong đất\n• Món quà tặng lễ hội cao quý, trang nhã\n• Đem lại vẻ đẹp ấm áp, thiêng liêng cho gian thờ"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Đèn Diya Đơn", "Bộ Đèn Diya", "Diya Chạm Khắc Hoa Văn", "Hộp Quà Lễ Hội", "Mẫu thiết kế theo yêu cầu"],
          "packaging": "Hộp đơn • Bộ 2/4/6/12 cái • Hộp quà tặng • Thùng xuất khẩu • Đóng gói lễ hội theo đơn",
          "purity": "Tự Nhiên • Thân Thiện Môi Trường • Thủ Công",
          "grade": "Cấp Truyền Thống",
          "minOrder": "500 Chiếc"
        }
      },
      "pg-havansamagri": {
        "name": "Thảo Dược Havan Samagri Panchgavya",
        "desc": "Panchgavya Havan Samagri là hỗn hợp thảo mộc và hương liệu nghi lễ thiêng liêng cổ truyền được phối chế từ các thành phần Panchgavya, thảo mộc quý tuyển chọn và nhựa thơm tự nhiên dành riêng cho nghi lễ dâng lửa Havan, Yagna và các nghi thức thiêng liêng Vệ Đà.",
        "details": {
          "applications": "• Lễ dâng lửa Havan\n• Đại lễ Yagna\n• Nghi lễ Puja và lửa thiêng\n• Các nghi lễ tôn giáo trang nghiêm\n• Lễ cúng tại các ngôi đền\n• Nghi lễ cổ truyền kinh Vệ Đà",
          "benefits": "• Hỗn hợp thảo mộc nghi lễ chân truyền đích thực\n• Tuyển chọn từ các loại thảo dược và nhựa thơm tự nhiên thanh sạch\n• Được phối trộn chuyên biệt cho các nghi thức dâng lửa thiêng\n• Thanh lọc bầu không khí và lan tỏa mùi hương thảo mộc an lành, thiêng liêng"
        },
        "pricing": "Liên hệ Bàn Thương mại",
        "spec": {
          "origin": "Ấn Độ",
          "availableForms": ["Dạng Bột", "Dạng Hạt Thô", "Hỗn Hợp Thảo Mộc", "Công Thức Havan Cổ Truyền", "Phối Trộn Tùy Chỉnh"],
          "packaging": "Túi 500 g • 1 kg • 5 kg • Bao xuất khẩu sỉ 25 kg",
          "purity": "Tự Nhiên • Hỗn Hợp Nghi Lễ Thuần Khiết",
          "grade": "Cấp Nghi Lễ Thiêng Liêng • Chuẩn Xuất Khẩu",
          "minOrder": "200 Kilogram"
        }
      }
    }
  }
};
