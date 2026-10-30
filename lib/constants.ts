export const siteConfig = {
  name: "Synapse Codex",
  legalName: "Công ty TNHH Giải pháp số Synapse Codex",
  tagline: "Kết nối tri thức – Vận hành thông minh",
  slogan: "Quy trình trước, phần mềm sau",
  coreMessage: "Chuyển đổi số bắt đầu từ cách bạn làm việc.",
  brandEssence: "Kết nối để vận hành thông minh.",
  description:
    "Synapse Codex là đối tác chuyển đổi số bắt đầu từ quy trình, không phải nhà bán phần mềm. Chúng tôi thiết kế lại cách làm việc trước khi viết dòng code đầu tiên, đồng hành cho đến khi hệ thống thực sự được dùng.",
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
  { label: "Giải pháp", href: "/#solutions" },
  { label: "Phân hệ", href: "/#services" },
  { label: "Phân khúc", href: "/#segments" },
  { label: "Phương pháp", href: "/#process" },
  { label: "Ca điển hình", href: "/#case-studies" },
  { label: "Về chúng tôi", href: "/#about" },
];

/**
 * 4 Trụ cột sản phẩm chuẩn mô hình Branded House (Synapse Codex Brand Brief)
 */
export const solutions = [
  {
    id: "codex-flow",
    title: "Codex Flow — Tư vấn & Tối ưu quy trình",
    shortName: "Codex Flow",
    badge: "Khởi đầu mọi dự án",
    description:
      "Khảo sát hiện trạng, vẽ lại và chuẩn hóa quy trình làm việc trước khi viết dòng code đầu tiên. Loại bỏ khâu thừa, dữ liệu rời rạc và điểm nghẽn vận hành.",
    icon: "refresh-cw",
    features: [
      "Khảo sát & phỏng vấn nghiệp vụ tận nơi",
      "Vẽ lại sơ đồ dòng chảy quy trình tối ưu",
      "Chuẩn hóa biểu mẫu và luồng luân chuyển",
      "Cam kết hiệu quả vận hành trước khi viết code",
    ],
  },
  {
    id: "codex-web",
    title: "Codex Web — Nền tảng điều hành văn phòng",
    shortName: "Codex Web",
    badge: "Dữ liệu thống nhất",
    description:
      "Phần mềm quản trị và điều hành tập trung trên nền web cho văn phòng. Báo cáo số liệu thực tế, quản lý luồng tờ trình và phân quyền bảo mật nhiều tầng.",
    icon: "code",
    features: [
      "Dashboard số liệu điều hành thời gian thực",
      "Quản lý luồng duyệt tờ trình & hồ sơ",
      "Kiến trúc mở, tích hợp hệ thống hiện có",
      "Bảo mật nhiều lớp, an toàn dữ liệu cá nhân",
    ],
  },
  {
    id: "codex-mobile",
    title: "Codex Mobile — Tác nghiệp hiện trường",
    shortName: "Codex Mobile",
    badge: "Mọi lúc mọi nơi",
    description:
      "Ứng dụng di động và tablet cho cán bộ hiện trường, nhà xưởng và lãnh đạo di chuyển. Ký duyệt nhanh, nhập liệu không giấy tờ, đồng bộ tức thời với Codex Web.",
    icon: "users",
    features: [
      "Ký duyệt nhanh trên điện thoại & máy tính bảng",
      "Nhập liệu hiện trường không cần giấy tờ",
      "Giao diện nút lớn, tương phản cao ngoài trời",
      "Hỗ trợ chế độ ngoại tuyến (Offline sync)",
    ],
  },
  {
    id: "codex-care",
    title: "Codex Care — Đồng hành & Đo lường hiệu quả",
    shortName: "Codex Care",
    badge: "Đồng hành sau bàn giao",
    description:
      "Dịch vụ triển khai tận nơi, đào tạo cán bộ từng bước, hỗ trợ 24/7 và liên tục đo lường mức độ tiếp nhận cùng tỷ lệ hoàn vốn (ROI) sau khi bàn giao.",
    icon: "heart-handshake",
    features: [
      "Đào tạo cầm tay chỉ việc theo từng vai trò",
      "Hỗ trợ kỹ thuật và cam kết bảo hành lâu dài",
      "Đo lường thời gian tiết kiệm và mức độ dùng thật",
      "Cập nhật chính sách & chuẩn công nghệ mới",
    ],
  },
];

/**
 * 2 Phân khúc đối tượng mục tiêu: Doanh nghiệp tư nhân vs Cơ quan Nhà nước
 */
export const targetSegments = [
  {
    id: "business",
    tag: "Khối Doanh nghiệp tư nhân",
    title: "Codex for Business",
    targetAudience: "Chủ doanh nghiệp, CEO, Giám đốc vận hành (DN vừa và lớn)",
    promise: "Vận hành gọn hơn, quyết định nhanh hơn, dựa trên số liệu thật.",
    painPoints: [
      "Vận hành phụ thuộc vào con người, báo cáo chậm trễ và thiếu tin cậy",
      "Đã từng mua nhiều phần mềm đắt đỏ nhưng nhân viên ngại dùng, bỏ xó",
      "Dữ liệu rời rạc giữa phòng kinh doanh, kế toán và kho vận",
    ],
    solution:
      "Thiết kế lại quy trình cốt lõi, xây dựng phần mềm đúng theo cách doanh nghiệp làm việc, đảm bảo hoàn vốn đo được (ROI) và dữ liệu liên thông.",
    keyValues: ["Quy trình rõ ràng", "Số liệu thật", "Hoàn vốn đo được"],
  },
  {
    id: "government",
    tag: "Khối Cơ quan Nhà nước",
    title: "Codex for Government",
    targetAudience: "Lãnh đạo các Sở, Ban, Ngành, UBND và Cán bộ chuyên trách CNTT khu vực công",
    promise: "Chuyển đổi số đúng quy định, an toàn dữ liệu, phục vụ người dân tốt hơn.",
    painPoints: [
      "Áp lực thực hiện chỉ tiêu QĐ 749/QĐ-TTg, Đề án 06 và Nghị quyết 57-NQ/TW",
      "Thủ tục đầu tư phức tạp, rủi ro sai quy định, lo ngại nhà thầu bỏ dở giữa chừng",
      "Hệ thống chắp vá, khó tích hợp liên thông giữa các cơ quan, đơn vị",
    ],
    solution:
      "Hồ sơ năng lực đầy đủ, chuẩn an toàn thông tin, am hiểu thể thức văn bản và quy trình đầu tư công, cam kết bảo hành và đồng hành dài hạn.",
    keyValues: ["Tuân thủ tuyệt đối", "An toàn dữ liệu", "Phục vụ người dân"],
  },
];

/**
 * Phương pháp làm việc 4 bước độc quyền theo Brand Brief
 */
export const processSteps = [
  {
    step: "01",
    title: "Khảo sát hiện trạng",
    description:
      "Lắng nghe, phỏng vấn trực tiếp từng vị trí nghiệp vụ. Quan sát thực tế để tìm ra chính xác các điểm nghẽn, lãng phí thời gian và rủi ro thất thoát.",
    deliverables: ["Sơ đồ hiện trạng AS-IS", "Báo cáo điểm nghẽn vận hành", "Mục tiêu định lượng (KPI)"],
  },
  {
    step: "02",
    title: "Tối ưu & Vẽ lại quy trình",
    description:
      "Cùng khách hàng tinh gọn dòng chảy công việc, loại bỏ các khâu thừa, chuẩn hóa mẫu biểu trước khi viết bất kỳ dòng code nào.",
    deliverables: ["Sơ đồ quy trình TO-BE", "Chuẩn hóa luồng luân chuyển", "Đặc tả kiến trúc giải pháp"],
  },
  {
    step: "03",
    title: "Số hóa trên Web & Di động",
    description:
      "Xây dựng Codex Web cho văn phòng và Codex Mobile cho hiện trường trên cùng một nền tảng dữ liệu thống nhất, bảo mật và thân thiện.",
    deliverables: ["Phần mềm Codex Web", "Ứng dụng Codex Mobile", "Kịch bản kiểm thử UAT"],
  },
  {
    step: "04",
    title: "Đồng hành & Đo lường hiệu quả",
    description:
      "Đào tạo tận nơi cho nhân viên, hỗ trợ vận hành liên tục cho đến khi hệ thống trở thành thói quen làm việc thực sự và mang lại kết quả đo được.",
    deliverables: ["Bàn giao & Đào tạo chuyên sâu", "Báo cáo mức độ dùng thật", "Đồng hành Codex Care"],
  },
];

/**
 * 3 Ca điển hình (Case Studies) thực tế tại Việt Nam theo Brand Brief
 */
/**
 * 3 Ca điển hình (Case Studies) thực tế tại Việt Nam theo Brand Brief & Art Direction
 * Nguồn dữ liệu duy nhất cho trang chủ và các phân hệ minh chứng năng lực
 */
export const caseStudies = [
  {
    id: "case-mot-cua",
    segment: "Khối Cơ quan Nhà nước",
    tabLabel: "Khối Cơ quan Nhà nước",
    tabTitle: "Quản lý hồ sơ Một Cửa",
    headlineUppercase: "QUẢN LÝ HỒ SƠ MỘT CỬA",
    title: "Số hóa quy trình tiếp nhận & luân chuyển hồ sơ Một Cửa",
    client: "UBND cấp Quận/Huyện & Sở chuyên môn",
    deviceType: "Màn hình tiếp nhận công sở",
    deviceBadge: "Máy trạm Một Cửa điện tử",
    iconName: "landmark",
    painPoint:
      "Người dân phải chờ đợi lâu; cán bộ phải nhập liệu thủ công hai lần (ghi sổ giấy và gõ lại phần mềm); hồ sơ luân chuyển giữa các phòng ban dễ thất lạc; lãnh đạo khó kiểm soát hạn xử lý theo chỉ tiêu Đề án 06.",
    solution:
      "Codex Flow khảo sát chuẩn hóa quy trình tiếp nhận AS-IS ➔ TO-BE. Codex Web kết nối trực thông từ Bộ phận Một Cửa tới các phòng chuyên môn với dashboard cảnh báo trễ hạn SLA tự động.",
    results: [
      { metric: "65%", label: "Rút ngắn thời gian xử lý hồ sơ" },
      { metric: "100%", label: "Hồ sơ không nhập lặp thủ công" },
      { metric: "96%", label: "Người dân đánh giá hài lòng" },
    ],
    tags: ["Đề án 06", "Một Cửa điện tử", "Quy trình công vụ", "Codex Web"],
  },
  {
    id: "case-kiem-kho-mobile",
    segment: "Khối Sản xuất & Bán lẻ",
    tabLabel: "Khối Sản xuất & Bán lẻ",
    tabTitle: "Kiểm kho & vật tư hiện trường",
    headlineUppercase: "KIỂM KHO & VẬT TƯ HIỆN TRƯỜNG QUA TABLET",
    title: "Kiểm kho và quản lý vật tư hiện trường qua thiết bị di động",
    client: "Doanh nghiệp sản xuất & logistics (3 nhà xưởng, 12 kho)",
    deviceType: "Tablet làm việc hiện trường",
    deviceBadge: "Thiết bị di động ngoài trời",
    iconName: "factory",
    painPoint:
      "Công nhân ghi chép vật tư ra vào bằng sổ tay trong kho bãi; cuối ngày mới gõ lại máy tính; số liệu tồn kho lệch 2–3 ngày so với thực tế; thất thoát vật tư hàng trăm triệu đồng mỗi quý.",
    solution:
      "Trang bị Codex Mobile trên máy tính bảng với giao diện nút lớn, quét mã vạch và hoạt động tốt ngoài trời ngay cả khi mất sóng. Dữ liệu tự động đồng bộ hai chiều với Codex Web văn phòng điều hành.",
    results: [
      { metric: "4 giờ", label: "Kiểm kê toàn bộ thay vì 3 ngày" },
      { metric: "99.8%", label: "Độ chính xác tồn kho theo giờ" },
      { metric: "-80%", label: "Giảm tỷ lệ thất thoát vật tư" },
    ],
    tags: ["Hiện trường", "Codex Mobile", "Kiểm kho thời gian thực", "Offline sync"],
  },
  {
    id: "case-ky-duyet-nhanh",
    segment: "Vận hành Quản trị Nội bộ",
    tabLabel: "Vận hành Quản trị Nội bộ",
    tabTitle: "Ký duyệt tờ trình di động",
    headlineUppercase: "RÚT NGẮN THỜI GIAN KÝ DUYỆT TỜ TRÌNH",
    title: "Rút ngắn thời gian ký duyệt tờ trình từ 5 ngày xuống vài giờ",
    client: "Tập đoàn dịch vụ đa chi nhánh (hơn 400 nhân sự)",
    deviceType: "Điện thoại ký duyệt lãnh đạo",
    deviceBadge: "Ký số SmartCA trên Smartphone",
    iconName: "building-2",
    painPoint:
      "Mỗi tờ trình, đề xuất mua sắm phải qua 4 cấp ký duyệt giấy; khi lãnh đạo đi công tác quy trình bị 'đóng băng' 5–7 ngày; nhân viên tốn thời gian mang hồ sơ đi gõ cửa từng phòng.",
    solution:
      "Chuẩn hóa luồng phê duyệt tờ trình đa cấp bằng Codex Flow. Lãnh đạo nhận thông báo tức thời và ký duyệt 1 chạm trên điện thoại có phân quyền chặt chẽ và ghi vết nhật ký kiểm toán minh bạch.",
    results: [
      { metric: "< 3 giờ", label: "Thời gian duyệt trung bình" },
      { metric: "0", label: "Hồ sơ bị tồn đọng thất lạc" },
      { metric: "100%", label: "Lãnh đạo ký duyệt từ xa mọi nơi" },
    ],
    tags: ["Ký duyệt 1 chạm", "Codex Flow", "Phê duyệt tờ trình", "Chữ ký số"],
  },
];

/**
 * 4 Thông số sự thật thương hiệu (Brand Facts)
 */
export const aboutFacts = [
  { label: "Thành lập", value: "2024 — TP. Cần Thơ" },
  { label: "Dự án đã triển khai", value: "Hơn 12 dự án thực tế" },
  { label: "Vùng phục vụ", value: "ĐBSCL & TP. HCM" },
  { label: "Bảo hành cam kết", value: "Tối thiểu 24 tháng/dự án" },
];

/**
 * Giá trị cốt lõi theo Brand Brief (5 giá trị hành động)
 */
export const coreValues = [
  {
    icon: "network",
    title: "Kết nối",
    desc: "Không để bất kỳ dữ liệu, phòng ban hay hệ thống nào bị cô lập. Web cho văn phòng, app cho hiện trường, chung một dòng dữ liệu.",
  },
  {
    icon: "compass",
    title: "Thấu hiểu",
    desc: "Lắng nghe và vẽ lại quy trình thực tế của khách hàng trước khi đề xuất bất kỳ giải pháp hay dòng code nào.",
  },
  {
    icon: "shield-check",
    title: "Minh bạch & Tin cậy",
    desc: "Tiến độ, chi phí và rủi ro được nói rõ từ đầu. Bảo mật thông tin nghiêm ngặt và cam kết đồng hành dài hạn sau bàn giao.",
  },
  {
    icon: "book-open",
    title: "Không ngừng học",
    desc: "Như một codex — tích lũy tri thức và kinh nghiệm qua từng dự án để liên tục hoàn thiện và chia sẻ lại cho khách hàng.",
  },
];

/**
 * Tương thích ngược với các file import approach
 */
export const approach = coreValues.map((v) => ({
  title: v.title,
  description: v.desc,
}));

/**
 * Định hướng kiến trúc kỹ thuật — Phục vụ đối tượng Giám đốc CNTT & Cán bộ chuyên trách
 */
export const technologyApproach = {
  title: "Một hệ thống, mọi thiết bị — Dữ liệu liên thông trên nền tảng mở",
  description:
    "Kiến trúc mở, bảo mật chuẩn doanh nghiệp, tối ưu hiển thị mượt mà trên cả trình duyệt máy tính lẫn thiết bị di động ngoài hiện trường.",
  highlights: [
    { label: "Kiến trúc", value: "Microservices & RESTful API mở" },
    { label: "Cơ sở dữ liệu", value: "PostgreSQL tập trung, bảo mật đa lớp" },
    { label: "Đa nền tảng", value: "Web (Next.js/React) & Mobile (React Native)" },
    { label: "Hiện trường", value: "Offline sync & Quét mã vạch/QR" },
  ],
  tech: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
    "React Native",
    "Docker",
    "RESTful API",
  ],
};

export const footerLinks = {
  solutions: [
    { label: "Codex Flow (Tư vấn quy trình)", href: "/#solutions" },
    { label: "Codex Web (Quản trị văn phòng)", href: "/#solutions" },
    { label: "Codex Mobile (Tác nghiệp hiện trường)", href: "/#solutions" },
    { label: "Codex Care (Đồng hành sau bàn giao)", href: "/#solutions" },
    { label: "Phân hệ nghiệp vụ (Số hóa quy trình)", href: "/#services" },
  ],
  segments: [
    { label: "Codex for Business (Doanh nghiệp)", href: "/#segments" },
    { label: "Codex for Government (Khối công)", href: "/#segments" },
    { label: "Đề án 06 & Quyết định 749", href: "/#segments" },
    { label: "Tối ưu hóa quy trình vận hành", href: "/#process" },
  ],
  company: [
    { label: "Về Synapse Codex", href: "/#about" },
    { label: "Phương pháp 4 bước", href: "/#process" },
    { label: "Ca điển hình thực tế", href: "/#case-studies" },
    { label: "Đặt lịch tư vấn quy trình", href: "/#contact" },
  ],
  legal: [
    { label: "Chính sách bảo mật dữ liệu", href: "/privacy" },
    { label: "Cam kết an toàn thông tin", href: "/security" },
    { label: "Điều khoản dịch vụ", href: "/terms" },
  ],
};
