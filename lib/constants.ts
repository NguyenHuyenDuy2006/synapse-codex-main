export const siteConfig = {
  name: "Synapse Codex",
  legalName: "Công ty Cổ phần Giải pháp & Đào tạo AI Synapse Codex",
  tagline: "Tiên phong giải pháp Trí tuệ Nhân tạo & Đào tạo AI Doanh nghiệp",
  slogan: "Khai phá sức mạnh AI – Tối ưu vận hành doanh nghiệp",
  coreMessage: "Ứng dụng Trí tuệ Nhân tạo bắt đầu từ bài toán thực tế của bạn.",
  brandEssence: "Đột phá năng suất cùng Trí tuệ Nhân tạo.",
  description:
    "Synapse Codex là đối tác chiến lược chuyên tư vấn, triển khai giải pháp AI toàn diện cho doanh nghiệp và cung cấp các chương trình đào tạo trí tuệ nhân tạo thực chiến cho đội ngũ nhân sự.",
  url: "https://synapsecodex.vn",
  ogImage: "/images/og-image.svg",
  links: {
    github: "https://github.com/synapse-codex",
    linkedin: "https://linkedin.com/company/synapse-codex",
    facebook: "https://facebook.com/synapsecodex",
  },
  contact: {
    email: "contact@synapsecodex.com",
    phone: "+84969998796",
    address: "Tầng 1, 153Q Trần Hưng Đạo, P. Ninh Kiều, TP. Cần Thơ",
  },
};

export const navigation = [
  { label: "Giải pháp AI", href: "/#solutions" },
  { label: "Dịch vụ Doanh nghiệp", href: "/#services" },
  { label: "Khóa đào tạo AI", href: "/#courses" },
  { label: "Lộ trình triển khai", href: "/#process" },
  { label: "Dự án thực tế", href: "/#case-studies" },
  { label: "Kiến thức AI", href: "/#knowledge" },
  { label: "Về chúng tôi", href: "/#about" },
];

/**
 * 4 Trụ cột sản phẩm & Dịch vụ AI cốt lõi
 */
export const solutions = [
  {
    id: "ai-consulting",
    title: "AI Consulting — Tư vấn chiến lược & Lộ trình AI",
    shortName: "AI Consulting",
    badge: "Khởi đầu chuẩn xác",
    description:
      "Khảo sát hiện trạng, đánh giá mức độ sẵn sàng ứng dụng AI (AI Readiness), tư vấn lựa chọn mô hình và lập kế hoạch PoC chứng minh hiệu quả đầu tư (ROI).",
    features: [
      "Khảo sát & bóc tách điểm nghẽn có thể giải bằng AI",
      "Đánh giá cấu trúc dữ liệu và an toàn bảo mật thông tin",
      "Xây dựng bài toán mẫu PoC chứng minh hiệu quả trong 2 tuần",
      "Cam kết chỉ số hoàn vốn (ROI) và đo lường định lượng",
    ],
  },
  {
    id: "ai-automation",
    title: "AI Automation & Chatbot — Tự động hóa vận hành 24/7",
    shortName: "AI Automation",
    badge: "Đột phá năng suất",
    description:
      "Triển khai AI Chatbot thông minh chăm sóc khách hàng đa kênh và tự động hóa quy trình nghiệp vụ (RPA + GenAI), xử lý tài liệu và biểu mẫu tức thì.",
    features: [
      "Chatbot CSKH & tư vấn bán hàng 24/7 phản hồi dưới 3s",
      "Trích xuất và tự động xử lý hóa đơn, chứng từ (OCR AI)",
      "Tự động hóa luồng phê duyệt và báo cáo thông minh",
      "Tiết kiệm đến 70% thời gian xử lý các tác vụ lặp lại",
    ],
  },
  {
    id: "ai-knowledge",
    title: "AI Enterprise Assistant — Trợ lý tra cứu tri thức nội bộ",
    shortName: "AI Knowledge Base",
    badge: "Bảo mật & Chuẩn xác",
    description:
      "Xây dựng trợ lý AI độc quyền (RAG AI) tra cứu tài liệu, quy chế, hợp đồng và chính sách nội bộ của công ty trong vài giây mà không lo rò rỉ dữ liệu.",
    features: [
      "Hỏi đáp ngữ nghĩa tự nhiên trên toàn bộ kho tài liệu công ty",
      "Phân quyền bảo mật dữ liệu nghiêm ngặt theo từng cấp bậc",
      "Triển khai linh hoạt trên Private Cloud hoặc máy chủ riêng",
      "Trích dẫn nguồn chính xác 100%, kiểm soát thông tin chặt chẽ",
    ],
  },
  {
    id: "ai-academy",
    title: "AI Academy — Đào tạo & Chuyển giao năng lực AI",
    shortName: "AI Academy",
    badge: "Thực chiến 100%",
    description:
      "Chương trình tập huấn và đào tạo AI thực chiến theo từng phòng ban, từ kỹ năng Prompt Engineering văn phòng đến chiến lược AI cho cấp quản lý, lãnh đạo.",
    features: [
      "Chương trình may đo riêng theo đặc thù ngành nghề doanh nghiệp",
      "Thực hành cầm tay chỉ việc trên chính dữ liệu & bài toán thực tế",
      "Cung cấp thư viện Prompt và Workflow tự động hóa chuẩn mực",
      "Đồng hành hỗ trợ sau khóa học, cập nhật xu hướng AI mới nhất",
    ],
  },
];

/**
 * 2 Phân khúc khách hàng mục tiêu: Giải pháp Doanh nghiệp vs Đào tạo AI Thực chiến
 */
export const targetSegments = [
  {
    id: "business",
    tag: "Khối Doanh nghiệp & Tổ chức",
    title: "AI for Enterprise & Business",
    targetAudience: "Chủ doanh nghiệp, CEO, Giám đốc Chuyển đổi số, Trưởng phòng Vận hành",
    promise: "Đột phá năng suất, tự động hóa tác vụ lặp và nâng tầm trải nghiệm khách hàng với AI.",
    painPoints: [
      "Bộ phận CSKH quá tải, trực ca đêm tốn kém nhưng vẫn chậm trễ và sót khách hàng tiềm năng",
      "Dữ liệu phân tán, báo cáo kinh doanh thủ công mất nhiều ngày và thiếu dự báo xu hướng",
      "Muốn ứng dụng AI nhưng lo ngại rò rỉ dữ liệu mật hoặc đầu tư sai giải pháp gây lãng phí",
    ],
    solution:
      "Tư vấn giải pháp AI may đo theo bài toán riêng, triển khai hệ thống Chatbot 24/7, tự động hóa quy trình và trợ lý AI tri thức nội bộ bảo mật 100%.",
    keyValues: ["Bảo mật tuyệt đối", "Đo lường ROI rõ ràng", "Tự động hóa 24/7"],
  },
  {
    id: "academy",
    tag: "Khối Đào tạo & Nhân sự",
    title: "AI Academy — Đào tạo AI Thực chiến",
    targetAudience: "Nhân viên văn phòng, Marketing, Lập trình viên, Quản lý và Lãnh đạo",
    promise: "Làm chủ công cụ AI hiện đại, nhân x3 tốc độ làm việc chỉ sau 2-4 tuần tập huấn.",
    painPoints: [
      "Mới chỉ dùng ChatGPT cơ bản để viết lách đơn giản, chưa biết áp dụng vào công việc chuyên sâu",
      "Thiếu kỹ năng Prompt Engineering và kiến thức xây dựng quy trình làm việc tự động với AI",
      "Doanh nghiệp chưa có văn hóa và quy chuẩn dùng AI an toàn, hiệu quả cho toàn bộ nhân sự",
    ],
    solution:
      "Chương trình đào tạo thực chiến từ cơ bản đến chuyên sâu: Prompt Engineering, AI Marketing, Tự động hóa quy trình (AI Agent) và Chiến lược AI cho Lãnh đạo.",
    keyValues: ["Thực hành 80%", "Ứng dụng ngay", "Giảng viên chuyên gia"],
  },
];

/**
 * Phương pháp 4 bước triển khai & chuyển giao AI
 */
export const processSteps = [
  {
    step: "01",
    title: "Khảo sát & Đánh giá bài toán AI",
    description:
      "Lắng nghe nhu cầu nghiệp vụ, đánh giá mức độ sẵn sàng dữ liệu (AI Readiness) và bóc tách các điểm nghẽn có thể giải quyết hiệu quả bằng trí tuệ nhân tạo.",
    deliverables: ["Báo cáo đánh giá AI Readiness", "Bản đồ bài toán & cơ hội AI", "Chỉ số KPI & Dự toán ROI"],
  },
  {
    step: "02",
    title: "Thiết kế kiến trúc & Thử nghiệm PoC",
    description:
      "Lựa chọn mô hình AI tối ưu, xây dựng bản thử nghiệm (Proof of Concept) trên tập dữ liệu thực tế để chứng minh độ chính xác và hiệu quả trước khi đầu tư.",
    deliverables: ["Bản demo PoC trong 2 tuần", "Báo cáo kiểm thử độ chính xác", "Phương án kiến trúc bảo mật"],
  },
  {
    step: "03",
    title: "Triển khai & Tích hợp hệ thống",
    description:
      "Triển khai mô hình AI lên hạ tầng riêng (On-premise / Private Cloud), tích hợp vào Website, CRM, ERP, Zalo OA hay công cụ làm việc của công ty.",
    deliverables: ["Hệ thống AI hoạt động thực tế", "Tài liệu API & Kết nối hạ tầng", "Bảo mật & Kiểm toán dữ liệu"],
  },
  {
    step: "04",
    title: "Tập huấn chuyển giao & Đo lường ROI",
    description:
      "Đào tạo cầm tay chỉ việc cho đội ngũ nhân sự sử dụng thuần thục công cụ AI, đo lường tỷ lệ tiết kiệm thời gian, chi phí và liên tục tinh chỉnh mô hình.",
    deliverables: ["Chương trình đào tạo nhân sự", "Báo cáo đo lường hiệu quả ROI", "Đồng hành nâng cấp mô hình"],
  },
];

/**
 * 3 Ca điển hình (Case Studies) thực tế về giải pháp AI
 */
export const caseStudies = [
  {
    id: "case-ai-chatbot",
    segment: "Khối Bán lẻ & Thương mại điện tử",
    tabLabel: "Khối Bán lẻ & Dịch vụ",
    tabTitle: "AI Chatbot CSKH 24/7",
    headlineUppercase: "TỰ ĐỘNG HÓA CHĂM SÓC KHÁCH HÀNG & TƯ VẤN BÁN HÀNG 24/7",
    title: "Triển khai AI Chatbot thông minh phục vụ hơn 50.000 khách hàng/tháng",
    client: "Chuỗi thương mại & dịch vụ bán lẻ đa kênh",
    deviceType: "Giao diện hội thoại đa kênh",
    deviceBadge: "AI Chatbot đa kênh (Web, Fanpage, Zalo)",
    iconName: "building-2",
    painPoint:
      "Hàng nghìn tin nhắn khách hàng gửi về ngoài giờ làm việc bị chậm trễ phản hồi; tỷ lệ rơi rớt đơn hàng lên đến 35%; đội ngũ trực tổng đài ca đêm tốn kém chi phí nhưng giải đáp chưa đồng đều.",
    solution:
      "Triển khai AI Chatbot hiểu tiếng Việt tự nhiên sâu sắc, tích hợp dữ liệu tồn kho và bảng giá thời gian thực. Tự động tư vấn sản phẩm cá nhân hóa, xử lý khiếu nại và chốt đơn 24/7.",
    results: [
      { metric: "< 2s", label: "Thời gian phản hồi tức thì" },
      { metric: "+45%", label: "Tăng tỷ lệ chốt đơn ngoài giờ" },
      { metric: "-60%", label: "Tiết kiệm chi phí vận hành CSKH" },
    ],
    tags: ["AI Chatbot", "Hỗ trợ 24/7", "Đa kênh", "Tự động hóa bán hàng"],
  },
  {
    id: "case-ai-knowledge",
    segment: "Khối Tài chính & Doanh nghiệp lớn",
    tabLabel: "Khối Doanh nghiệp & Vận hành",
    tabTitle: "Trợ lý AI tri thức nội bộ",
    headlineUppercase: "TRỢ LÝ AI TRA CỨU TRI THỨC VÀ QUY CHẾ NỘI BỘ (RAG)",
    title: "Rút ngắn thời gian tra cứu hồ sơ quy chế từ 45 phút xuống 5 giây",
    client: "Tập đoàn dịch vụ tài chính quy mô 600+ nhân sự",
    deviceType: "Giao diện trợ lý nội bộ bảo mật",
    deviceBadge: "Private RAG AI Enterprise",
    iconName: "landmark",
    painPoint:
      "Hơn 10.000 văn bản chính sách, quy chế và hợp đồng mẫu nằm rải rác trong nhiều thư mục; nhân viên mới mất 3-6 tháng để học việc; tra cứu thủ công gây sai sót và chậm trễ xử lý hồ sơ.",
    solution:
      "Xây dựng trợ lý AI Enterprise Search (RAG AI) trên hạ tầng máy chủ riêng của doanh nghiệp. Nhân viên chỉ cần đặt câu hỏi bằng ngôn ngữ tự nhiên, AI trả lời kèm trích dẫn chính xác số điều khoản.",
    results: [
      { metric: "5 giây", label: "Tra cứu chính xác thay vì 45 phút" },
      { metric: "100%", label: "Trích dẫn nguồn kiểm chứng được" },
      { metric: "Tuyệt đối", label: "Bảo mật dữ liệu nội bộ on-premise" },
    ],
    tags: ["RAG AI", "Tri thức nội bộ", "Bảo mật On-premise", "Tối ưu vận hành"],
  },
  {
    id: "case-ai-training",
    segment: "Khối Đào tạo Chuyển đổi số",
    tabLabel: "Khối Đào tạo Doanh nghiệp",
    tabTitle: "Tập huấn AI toàn diện",
    headlineUppercase: "TẬP HUẤN ỨNG DỤNG AI ĐỘT PHÁ NĂNG SUẤT LÀM VIỆC",
    title: "Chương trình đào tạo chuyển đổi năng lực AI cho 250 cán bộ nhân viên",
    client: "Công ty truyền thông & công nghệ đa phòng ban",
    deviceType: "Chương trình tập huấn thực chiến",
    deviceBadge: "AI Corporate Training Workshop",
    iconName: "factory",
    painPoint:
      "Nhân viên sử dụng AI tự phát, chưa biết cách viết câu lệnh (Prompt) chuẩn, tốn nhiều thời gian chỉnh sửa lại kết quả; các phòng ban Marketing, Nhân sự, Kế toán chưa biết tự động hóa công việc.",
    solution:
      "Tổ chức chuỗi workshop đào tạo thực hành 4 tuần: Prompt Engineering chuyên sâu, AI Marketing sáng tạo nội dung đa phương tiện, và tự động hóa quy trình xử lý báo cáo với AI Tools.",
    results: [
      { metric: "3.5x", label: "Tăng năng suất sản xuất nội dung" },
      { metric: "96%", label: "Học viên tự xây được quy trình AI" },
      { metric: "-70%", label: "Giảm thời gian làm báo cáo tuần" },
    ],
    tags: ["Tập huấn AI", "Prompt Engineering", "AI Marketing", "Tăng năng suất"],
  },
];

/**
 * 4 Thông số sự thật thương hiệu (Brand Facts)
 */
export const aboutFacts = [
  { label: "Đội ngũ chuyên gia", value: "Chuyên gia AI & Kỹ sư dữ liệu" },
  { label: "Giải pháp & PoC", value: "Hơn 30+ dự án triển khai" },
  { label: "Học viên đào tạo", value: "Hơn 1.200+ nhân sự & quản lý" },
  { label: "Cam kết bảo mật", value: "100% On-premise / Private Cloud" },
];

/**
 * Giá trị cốt lõi
 */
export const coreValues = [
  {
    icon: "network",
    title: "Tiên phong công nghệ",
    desc: "Nắm bắt và làm chủ các công nghệ AI, LLM và Agentic Workflow mới nhất trên thế giới để mang lại lợi thế cạnh tranh cho khách hàng.",
  },
  {
    icon: "compass",
    title: "Thực chiến & Đo lường được",
    desc: "Nói không với thuật ngữ hoa mỹ sáo rỗng. Mọi giải pháp AI và khóa đào tạo đều phải chứng minh được giá trị định lượng và chỉ số ROI rõ ràng.",
  },
  {
    icon: "shield-check",
    title: "Bảo mật & Đạo đức AI",
    desc: "Tuyệt đối tôn trọng quyền riêng tư dữ liệu của doanh nghiệp. Đảm bảo dữ liệu khách hàng không bị rò rỉ hoặc dùng để huấn luyện mô hình công cộng.",
  },
  {
    icon: "book-open",
    title: "Đồng hành chuyển giao",
    desc: "Không chỉ cài đặt công nghệ rồi rời đi. Chúng tôi đào tạo cầm tay chỉ việc cho đến khi đội ngũ của bạn làm chủ hoàn toàn công cụ AI.",
  },
];

export const approach = coreValues.map((v) => ({
  title: v.title,
  description: v.desc,
}));

/**
 * Định hướng kiến trúc kỹ thuật AI
 */
export const technologyApproach = {
  title: "Hạ tầng AI chuyên sâu — Bảo mật, Mở rộng & Tùy biến theo doanh nghiệp",
  description:
    "Ứng dụng các mô hình ngôn ngữ lớn (LLMs) hàng đầu thế giới, kết hợp kiến trúc RAG bảo mật và hệ thống Agent tự động hóa mạnh mẽ.",
  highlights: [
    { label: "Mô hình LLMs", value: "OpenAI GPT-4o, Google Gemini, Anthropic Claude, Meta LLaMA" },
    { label: "Kiến trúc RAG", value: "Vector DB (Pinecone, Chroma, Qdrant), Hybrid Search" },
    { label: "Bảo mật dữ liệu", value: "Private Cloud / On-premise, mã hóa AES-256 đầu cuối" },
    { label: "Tích hợp đa kênh", value: "Website, Web App, Mobile, Zalo OA, Messenger, Telegram" },
  ],
  tech: [
    "OpenAI",
    "Google Gemini",
    "Claude AI",
    "LLaMA 3",
    "LangChain",
    "LlamaIndex",
    "Python",
    "Next.js",
    "FastAPI",
    "Vector Database",
  ],
};

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  level: string;
  badgeColor: string;
  targetAudience: string;
  targetRole: string;
  duration: string;
  format: string;
  description: string;
  highlights: string[];
  syllabus: { session: string; title: string; content: string }[];
  outcomes: string[];
  popular?: boolean;
}

export const aiCourses: CourseItem[] = [
  {
    id: "ai-basics",
    code: "AI-101",
    title: "AI Cơ bản & Kỹ năng số trong Kỷ nguyên Mới",
    level: "Cơ bản",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    targetAudience: "Sinh viên, người mới bắt đầu, cá nhân muốn tiếp cận AI",
    targetRole: "Người mới tiếp cận AI",
    duration: "2 tuần (4 buổi học thực hành)",
    format: "Online qua Zoom / Hybrid tương tác trực tiếp",
    description:
      "Nắm vững bản chất Generative AI, làm chủ ChatGPT, Gemini, Copilot và xây dựng tư duy ứng dụng AI vào học tập, công việc hàng ngày.",
    highlights: ["Hiểu bản chất LLM", "Thực hành ChatGPT & Gemini", "An toàn dữ liệu"],
    syllabus: [
      {
        session: "Buổi 1",
        title: "Tổng quan Trí tuệ Nhân tạo & Hệ sinh thái LLM",
        content: "Lịch sử phát triển, cách AI suy nghĩ, so sánh ChatGPT, Google Gemini và Claude.",
      },
      {
        session: "Buổi 2",
        title: "Kỹ năng đặt câu hỏi và khai thác trợ lý AI",
        content: "Cách giao tiếp ngữ nghĩa tự nhiên, cấu trúc một yêu cầu hiệu quả, tránh ảo giác thông tin.",
      },
      {
        session: "Buổi 3",
        title: "Xử lý văn bản, tóm tắt tài liệu & nghiên cứu",
        content: "Đọc file PDF, trích xuất ý chính, soạn thảo văn bản và tra cứu thông tin học tập.",
      },
      {
        session: "Buổi 4",
        title: "Đạo đức AI, bản quyền & an toàn thông tin cá nhân",
        content: "Bảo vệ thông tin cá nhân, bản quyền tác quyền và định hướng tự học AI nâng cao.",
      },
    ],
    outcomes: [
      "Xóa bỏ hoàn toàn nỗi sợ công nghệ, làm chủ các công cụ AI phổ biến nhất hiện nay",
      "Tăng gấp đôi tốc độ học tập và xử lý tác vụ soạn thảo văn bản hàng ngày",
      "Sở hữu bộ bí kíp câu lệnh mẫu (Cheat Sheet) cho người mới bắt đầu",
    ],
  },
  {
    id: "prompt-engineering",
    code: "AI-201",
    title: "Prompt Engineering Thực chiến cho Dân Văn phòng",
    level: "Trung cấp",
    badgeColor: "bg-teal-50 text-teal-700 border-teal-200",
    targetAudience: "Nhân viên văn phòng, Hành chính - Nhân sự, Kế toán, Chăm sóc khách hàng",
    targetRole: "Khối Văn phòng & Hành chính",
    duration: "3 tuần (6 buổi học chuyên sâu)",
    format: "Online Zoom + Thực hành trực tiếp trên dữ liệu thật",
    popular: true,
    description:
      "Làm chủ công thức viết Prompt 6 bước, kỹ thuật Role-playing, xử lý bảng tính Excel phức tạp, soạn thảo văn bản hành chính quy chuẩn và tự động hóa email.",
    highlights: ["Công thức Prompt 6 bước", "Tự động hóa Excel/Sheets", "Bộ 100+ Prompt mẫu"],
    syllabus: [
      {
        session: "Buổi 1",
        title: "Cấu trúc Prompt chuẩn 6 thành phần",
        content: "Context, Role, Task, Format, Constraint, Example — Bí quyết viết lệnh 1 lần hiểu ngay.",
      },
      {
        session: "Buổi 2",
        title: "Kỹ thuật Prompting nâng cao giải quyết bài toán khó",
        content: "Few-shot Prompting, Chain-of-Thought (CoT), chia nhỏ quy trình xử lý công việc phức tạp.",
      },
      {
        session: "Buổi 3",
        title: "Làm chủ Excel & Google Sheets với AI",
        content: "Viết hàm phức tạp (VLOOKUP, INDEX/MATCH, QUERY), tạo macro VBA và phân tích bảng tính bằng AI.",
      },
      {
        session: "Buổi 4",
        title: "Soạn thảo hợp đồng, công văn & tài liệu chuẩn thể thức",
        content: "Tự động tạo mẫu hợp đồng, biên bản họp, đề xuất mua sắm theo chuẩn hành chính Việt Nam.",
      },
      {
        session: "Buổi 5",
        title: "Xử lý email hàng loạt & kịch bản CSKH chuyên nghiệp",
        content: "Phân loại email, phản hồi khiếu nại, dịch thuật chuyên ngành chính xác ngữ cảnh.",
      },
      {
        session: "Buổi 6",
        title: "Xây dựng Thư viện Prompt cá nhân hóa cho từng học viên",
        content: "Thực hành dự án tốt nghiệp: đóng gói bộ Prompt phục vụ công việc hàng ngày của từng học viên.",
      },
    ],
    outcomes: [
      "Tiết kiệm từ 2 đến 3 giờ làm việc thủ công mỗi ngày trong phòng ban",
      "Thành thạo kỹ năng phân tích bảng biểu và tự động tạo công thức Excel chỉ trong vài giây",
      "Sở hữu trọn bộ thư viện 100+ Prompt chuẩn hóa cho khối văn phòng và nhân sự",
    ],
  },
  {
    id: "ai-marketing",
    code: "AI-301",
    title: "AI Marketing & Sáng tạo Nội dung Đa phương tiện",
    level: "Chuyên sâu",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    targetAudience: "Phòng Marketing, Copywriter, Content Creator, Designer, Chủ shop kinh doanh",
    targetRole: "Marketing & Sáng tạo nội dung",
    duration: "4 tuần (8 buổi học thực hành)",
    format: "Online tương tác + Workshop thực tế",
    description:
      "Sản xuất trọn gói chiến dịch Marketing: Viết bài chuẩn SEO, thiết kế hình ảnh với Midjourney/Canva AI và tạo video ngắn AI (HeyGen, CapCut) trong vài phút.",
    highlights: ["Content chuẩn SEO", "Thiết kế Midjourney", "Video AI & MC ảo"],
    syllabus: [
      {
        session: "Buổi 1",
        title: "Chiến lược Content Marketing thời kỳ GenAI & Nghiên cứu thị trường",
        content: "Phân tích chân dung khách hàng (Buyer Persona), tìm kiếm insight và đề xuất chủ đề bằng AI.",
      },
      {
        session: "Buổi 2",
        title: "Viết Content quảng cáo Facebook, TikTok & Bài chuẩn SEO",
        content: "Áp dụng công thức AIDA, PAS; viết chuỗi bài nuôi dưỡng khách hàng và bài blog chuẩn SEO.",
      },
      {
        session: "Buổi 3",
        title: "Tạo hình ảnh thương mại chất lượng cao với Midjourney & Flux",
        content: "Cú pháp Prompt tạo ảnh, ánh sáng, góc chụp sản phẩm, đồng bộ phong cách nhận diện thương hiệu.",
      },
      {
        session: "Buổi 4",
        title: "Thiết kế Banner, Poster & Infographic chuyên nghiệp",
        content: "Kết hợp Canva AI, Photoshop AI và Upscale hình ảnh sắc nét phục vụ in ấn.",
      },
      {
        session: "Buổi 5",
        title: "Sản xuất Video ngắn AI với MC ảo và lồng tiếng tự nhiên",
        content: "Dựng video với HeyGen, D-ID, lồng tiếng ElevenLabs và tự động chèn phụ đề CapCut AI.",
      },
      {
        session: "Buổi 6",
        title: "Phân tích dữ liệu chiến dịch & tối ưu chi phí quảng cáo",
        content: "Đọc báo cáo chỉ số CTR, CPC, ROAS và nhờ AI đề xuất phương án cải thiện hiệu quả.",
      },
      {
        session: "Buổi 7",
        title: "Xây dựng Trợ lý AI Content Writer riêng cho thương hiệu",
        content: "Tạo Custom GPT nạp 'giọng điệu thương hiệu' (Brand Voice) để viết bài đồng nhất.",
      },
      {
        session: "Buổi 8",
        title: "Trình bày chiến dịch Marketing tốt nghiệp",
        content: "Học viên xuất bản trọn bộ chiến dịch đa kênh và nhận phản hồi trực tiếp từ chuyên gia.",
      },
    ],
    outcomes: [
      "Tăng sản lượng bài viết và hình ảnh quảng cáo gấp 3–5 lần với chi phí tối ưu",
      "Tự sản xuất video quảng cáo và viral clip chuyên nghiệp mà không cần trường quay đắt tiền",
      "Tiết kiệm đến 70% ngân sách thuê ngoài (outsourcing) cho các hạng mục sáng tạo nội dung",
    ],
  },
  {
    id: "ai-automation",
    code: "AI-401",
    title: "AI Automation & No-Code Workflow cho Doanh nghiệp",
    level: "Kỹ thuật ứng dụng",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    targetAudience: "Chuyên viên vận hành, Kỹ thuật viên, Lập trình viên, Người quản trị quy trình",
    targetRole: "Kỹ thuật & Vận hành quy trình",
    duration: "4 tuần (8 buổi học kỹ thuật)",
    format: "Thực hành trên Lab hệ thống tự động hóa",
    description:
      "Kết nối sức mạnh của OpenAI API với các nền tảng No-Code (Make, n8n, Zapier) để tự động hóa hoàn toàn quy trình nhận đơn, bóc tách hóa đơn, gửi email và báo cáo số liệu.",
    highlights: ["Làm chủ Make & n8n", "Tích hợp OpenAI API", "Xây dựng AI Agent"],
    syllabus: [
      {
        session: "Buổi 1",
        title: "Kiến trúc hệ sinh thái No-Code & AI Automation",
        content: "Nguyên lý Webhook, API, JSON và cách kết nối các ứng dụng doanh nghiệp với nhau.",
      },
      {
        session: "Buổi 2",
        title: "Làm chủ nền tảng Make.com và n8n",
        content: "Thiết kế kịch bản tự động hóa (Scenarios), cấu hình trigger, router, filters và error handling.",
      },
      {
        session: "Buổi 3",
        title: "Tích hợp OpenAI / Claude API vào luồng công việc",
        content: "Gọi API, tinh chỉnh nhiệt độ (Temperature), thiết kế System Prompt và định dạng JSON output.",
      },
      {
        session: "Buổi 4",
        title: "Tự động hóa tiếp nhận & phản hồi email thông minh",
        content: "Tự động quét hòm thư, phân loại yêu cầu, tạo bản nháp trả lời theo mẫu và gán nhãn phụ trách.",
      },
      {
        session: "Buổi 5",
        title: "Bóc tách hóa đơn, hợp đồng (OCR AI) vào Google Sheets / CRM",
        content: "Chuyển ảnh/PDF hóa đơn thành số liệu kế toán có cấu trúc, đồng bộ tức thời lên kho dữ liệu.",
      },
      {
        session: "Buổi 6",
        title: "Tích hợp thông báo & Cảnh báo tức thời qua Zalo / Telegram",
        content: "Gửi cảnh báo đơn hàng, nhắc lịch duyệt hồ sơ và báo cáo doanh thu mỗi 18h hàng ngày.",
      },
      {
        session: "Buổi 7",
        title: "Xây dựng AI Agent tự trị (Agentic Workflow)",
        content: "AI Agent có khả năng tự tìm kiếm web, tổng hợp tin tức đối thủ và gửi báo cáo tóm tắt.",
      },
      {
        session: "Buổi 8",
        title: "Bảo vệ đồ án: Triển khai luồng tự động cho chính đơn vị học viên",
        content: "Chạy thử nghiệm hệ thống thực tế và tối ưu chi phí Token API vận hành lâu dài.",
      },
    ],
    outcomes: [
      "Tự tay thiết kế và vận hành thành thạo ít nhất 3 luồng tự động hóa quy trình nghiệp vụ",
      "Cắt giảm 80% thời gian nhập liệu thủ công giữa các phần mềm kế toán, CRM và kho bãi",
      "Nắm vững kỹ năng tích hợp API mô hình ngôn ngữ lớn vào hạ tầng công nghệ công ty",
    ],
  },
  {
    id: "ai-leaders",
    code: "AI-501",
    title: "AI for Leaders — Chiến lược & Lộ trình Ứng dụng AI cho Lãnh đạo",
    level: "Lãnh đạo / VIP",
    badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    targetAudience: "Chủ doanh nghiệp, CEO, Giám đốc Chuyển đổi số, Trưởng các khối phòng ban",
    targetRole: "Quản lý & Cấp Lãnh đạo",
    duration: "2 tuần (4 buổi Masterclass chuyên sâu)",
    format: "Executive Seminar (Trực tiếp hoặc Online VIP giới hạn sĩ số)",
    description:
      "Định hình tầm nhìn chiến lược AI, đánh giá mức độ sẵn sàng (AI Readiness), lựa chọn giải pháp khả thi, quản trị rủi ro bảo mật dữ liệu và đo lường ROI chuyển đổi số.",
    highlights: ["Ma trận AI Readiness", "Đo lường ROI bài toán AI", "Chiến lược bảo mật NDA"],
    syllabus: [
      {
        session: "Buổi 1",
        title: "Bức tranh toàn cảnh Cách mạng AI 2026 cho Doanh nghiệp",
        content: "AI đang thay đổi chuỗi giá trị ngành như thế nào? Xu hướng các tập đoàn ứng dụng AI.",
      },
      {
        session: "Buổi 2",
        title: "Ma trận đánh giá AI Readiness & Xác định bài toán ưu tiên",
        content: "Bộ chỉ số thẩm định dữ liệu, bài toán nào nên giải trước để thu hồi vốn (ROI) nhanh nhất.",
      },
      {
        session: "Buổi 3",
        title: "Quản trị rủi ro, Bảo mật dữ liệu & Đạo đức AI",
        content: "Bảo vệ bí mật kinh doanh khi dùng AI, lựa chọn Private Cloud / On-premise và quy chế nội bộ.",
      },
      {
        session: "Buổi 4",
        title: "Xây dựng Văn hóa AI & Thiết kế Lộ trình Chuyển đổi 1–3 năm",
        content: "Thúc đẩy nhân sự đón nhận AI, kế hoạch đào tạo lại (Reskilling) và bản đồ công nghệ dài hạn.",
      },
    ],
    outcomes: [
      "Nắm giữ Bản đồ Lộ trình Ứng dụng AI rõ ràng, phù hợp chính xác với tiềm lực và ngân sách công ty",
      "Tránh lãng phí hàng trăm triệu đồng vào việc mua sắm phần mềm hoặc công nghệ không thực chất",
      "Thiết lập bộ chính sách an toàn bảo mật thông tin khi nhân viên sử dụng các công cụ AI",
    ],
  },
];

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  date: string;
  tags: string[];
}

export const aiArticles: ArticleItem[] = [
  {
    id: "art-1",
    title: "Top 5 Xu hướng AI Automation & AI Agent Doanh nghiệp cần nắm bắt năm 2026",
    category: "Xu hướng AI",
    readTime: "5 phút đọc",
    summary:
      "Khám phá sự dịch chuyển từ các công cụ AI đơn lẻ sang hệ thống AI Agent tự trị có khả năng phối hợp liên phòng ban để giải quyết bài toán vận hành tự động.",
    date: "12/11/2026",
    tags: ["AI Agent", "Automation", "Xu hướng 2026"],
  },
  {
    id: "art-2",
    title: "Cẩm nang Prompt Engineering: 6 bước viết câu lệnh chuẩn cho dân văn phòng",
    category: "Hướng dẫn thực hành",
    readTime: "7 phút đọc",
    summary:
      "Hướng dẫn chi tiết công thức 6 thành phần giúp bạn giao tiếp với ChatGPT, Gemini hay Claude một cách chính xác, nhận kết quả ưng ý ngay lần thử đầu tiên.",
    date: "05/11/2026",
    tags: ["Prompt Engineering", "Văn phòng", "ChatGPT"],
  },
  {
    id: "art-3",
    title: "So sánh Private RAG vs Cloud AI: Doanh nghiệp nên chọn giải pháp nào để bảo mật?",
    category: "Kiến trúc công nghệ",
    readTime: "6 phút đọc",
    summary:
      "Phân tích ưu nhược điểm giữa việc triển khai trợ lý AI nội bộ trên hạ tầng máy chủ riêng (On-premise) so với các giải pháp đám mây công cộng.",
    date: "28/10/2026",
    tags: ["RAG AI", "Bảo mật dữ liệu", "Enterprise"],
  },
  {
    id: "art-4",
    title: "Phương pháp đo lường ROI khi triển khai Trí tuệ Nhân tạo vào hoạt động kinh doanh",
    category: "Quản trị & Chiến lược",
    readTime: "8 phút đọc",
    summary:
      "Khung đánh giá định lượng thời gian tiết kiệm, tỷ lệ tăng trưởng doanh số và chi phí vận hành giảm thiểu để chứng minh hiệu quả đầu tư AI với hội đồng quản trị.",
    date: "19/10/2026",
    tags: ["ROI", "Chiến lược AI", "Chuyển đổi số"],
  },
];

export const footerLinks = {
  solutions: [
    { label: "Tư vấn chiến lược AI", href: "/#solutions" },
    { label: "AI Chatbot & CSKH 24/7", href: "/#services" },
    { label: "Tự động hóa quy trình (AI Agent)", href: "/#services" },
    { label: "Trợ lý AI tri thức nội bộ (RAG)", href: "/#services" },
    { label: "Phân tích dữ liệu thông minh", href: "/#services" },
  ],
  segments: [
    { label: "Khóa học AI Cơ bản & Kỹ năng số", href: "/#courses" },
    { label: "Prompt Engineering Thực chiến", href: "/#courses" },
    { label: "AI Marketing & Sáng tạo nội dung", href: "/#courses" },
    { label: "AI Automation & No-Code Workflow", href: "/#courses" },
    { label: "AI for Leaders cho Lãnh đạo", href: "/#courses" },
  ],
  company: [
    { label: "Về Synapse Codex AI", href: "/#about" },
    { label: "Lộ trình triển khai 4 bước", href: "/#process" },
    { label: "Dự án thực tế & Hiệu quả", href: "/#case-studies" },
    { label: "Kiến thức & Cẩm nang AI", href: "/#knowledge" },
    { label: "Đăng ký tư vấn giải pháp AI", href: "/#contact" },
  ],
  legal: [
    { label: "Chính sách bảo mật dữ liệu AI", href: "/privacy" },
    { label: "Cam kết an toàn thông tin & NDA", href: "/security" },
    { label: "Điều khoản dịch vụ", href: "/terms" },
  ],
};
