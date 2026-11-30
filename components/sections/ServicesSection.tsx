"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, ArrowRight, AlertCircle, TrendingUp } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { api } from "@/lib/api";
import { ServiceIcon } from "@/lib/serviceIcons";

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  pain_point: string | null;
  roi: string | null;
  features: string[];
}

/** Dữ liệu dự phòng, chỉ dùng khi không kết nối được backend (giống dữ liệu mẫu trong auth_db.sql). */
const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: "AI Chatbot CSKH & Tư vấn bán hàng 24/7",
    description:
      "Tự động trả lời khách hàng đa kênh (Web, Fanpage, Zalo), giải đáp thắc mắc, tư vấn sản phẩm cá nhân hóa và chốt đơn liên tục không độ trễ.",
    icon: "smartphone",
    pain_point:
      "Khách nhắn tin ngoài giờ không ai trực, tỷ lệ rớt đơn cao, chi phí trực ca đêm tốn kém.",
    roi: "Phản hồi dưới 2 giây · Tăng doanh số ngoài giờ",
    features: [
      "Hiểu tiếng Việt tự nhiên và ngữ cảnh hội thoại",
      "Kết nối dữ liệu kho hàng, giá cả thời gian thực",
      "Tự động chuyển cho tư vấn viên khi gặp ca phức tạp",
    ],
  },
  {
    id: 2,
    title: "Tự động hóa quy trình nghiệp vụ bằng AI (AI Automation)",
    description:
      "Ứng dụng AI Agent kết hợp RPA tự động hóa các chuỗi tác vụ lặp: xử lý email, bóc tách hợp đồng, tạo báo giá và luân chuyển tài liệu.",
    icon: "workflow",
    pain_point:
      "Nhân viên mất hàng giờ nhập liệu thủ công từ hóa đơn, hợp đồng vào phần mềm, dễ sai sót.",
    roi: "Giảm đến 80% thời gian xử lý thủ công",
    features: [
      "Trích xuất văn bản hóa đơn, chứng từ bằng OCR AI",
      "Tự động đồng bộ số liệu giữa CRM, ERP và kế toán",
      "Giảm mạnh thời gian xử lý giấy tờ hành chính",
    ],
  },
  {
    id: 3,
    title: "Phân tích dữ liệu & Báo cáo thông minh (AI Analytics)",
    description:
      "Khai thác dữ liệu kinh doanh đa nguồn, tự động tạo báo cáo trực quan, phát hiện bất thường và dự báo xu hướng doanh thu hỗ trợ ban lãnh đạo.",
    icon: "barchart",
    pain_point:
      "Dữ liệu phân tán nhiều file Excel, chờ báo cáo mất 2–3 ngày, không dự báo trước biến động.",
    roi: "Báo cáo tức thì · Dự báo xu hướng kinh doanh",
    features: [
      "Hỏi đáp dữ liệu bằng tiếng Việt (Text-to-SQL)",
      "Dashboard dự báo doanh thu và hành vi khách hàng",
      "Cảnh báo rủi ro vận hành",
    ],
  },
  {
    id: 4,
    title: "Trợ lý AI tra cứu tri thức nội bộ (Enterprise RAG)",
    description:
      "Số hóa kho kiến thức, quy chế, sổ tay nhân viên và hợp đồng thành trợ lý AI nội bộ, giúp nhân viên tra cứu tức thì trên máy chủ riêng.",
    icon: "file-check",
    pain_point:
      "Hàng nghìn trang quy chế phân tán, nhân viên mới mất nhiều tháng học việc, tra cứu thủ công rất lâu.",
    roi: "Tra cứu trong 3–5 giây · Có trích dẫn nguồn",
    features: [
      "Tra cứu quy chế, tài liệu đào tạo nội bộ trong vài giây",
      "Phân quyền dữ liệu theo cấp bậc",
      "Trích dẫn nguồn văn bản, số điều khoản",
    ],
  },
  {
    id: 5,
    title: "AI Marketing & Sáng tạo nội dung đa phương tiện",
    description:
      "Bộ công cụ AI hỗ trợ phòng Marketing sản xuất bài viết chuẩn SEO, hình ảnh quảng cáo, kịch bản video và phân tích đối thủ cạnh tranh.",
    icon: "boxes",
    pain_point: "Chi phí sản xuất nội dung cao, cạn ý tưởng, không theo kịp tiến độ chiến dịch.",
    roi: "Tăng sản lượng nội dung 3–5 lần",
    features: [
      "Sản xuất bài viết, nội dung quảng cáo theo giọng thương hiệu",
      "Tạo ảnh sản phẩm và video ngắn bằng AI",
      "Phân tích cảm xúc khách hàng trên mạng xã hội",
    ],
  },
  {
    id: 6,
    title: "Tư vấn kiến trúc & Tích hợp AI theo yêu cầu (Custom AI)",
    description:
      "Thiết kế, tinh chỉnh (fine-tuning) mô hình AI và tích hợp API vào hệ thống phần mềm sẵn có của doanh nghiệp.",
    icon: "gitfork",
    pain_point:
      "Doanh nghiệp lo rò rỉ dữ liệu khi dùng AI đám mây hoặc không biết tích hợp vào hệ thống cũ.",
    roi: "Dữ liệu nằm trên hạ tầng riêng · Vận hành độc lập",
    features: [
      "Triển khai On-premise hoặc Private Cloud",
      "Tích hợp API với Website, App, ERP, CRM hiện có",
      "Đào tạo chuyển giao và bảo trì lâu dài",
    ],
  },
];

const MODULE_THEMES = [
  {
    iconBg: "bg-navy/10 text-navy border-slate-200",
    badge: "bg-navy/5 text-navy border-slate-300",
    accentHover: "hover:border-petrol hover:shadow-petrol/5",
  },
  {
    iconBg: "bg-petrol/10 text-petrol border-petrol/20",
    badge: "bg-petrol/5 text-petrol border-petrol/20",
    accentHover: "hover:border-petrol hover:shadow-petrol/5",
  },
  {
    iconBg: "bg-teal-deep/10 text-teal-deep border-teal-deep/20",
    badge: "bg-teal-deep/5 text-teal-deep border-teal-deep/20",
    accentHover: "hover:border-teal-deep hover:shadow-teal-deep/5",
  },
  {
    iconBg: "bg-petrol/10 text-petrol border-petrol/20",
    badge: "bg-petrol/5 text-petrol border-petrol/20",
    accentHover: "hover:border-petrol hover:shadow-petrol/5",
  },
  {
    iconBg: "bg-navy/10 text-navy border-slate-200",
    badge: "bg-navy/5 text-navy border-slate-300",
    accentHover: "hover:border-petrol hover:shadow-petrol/5",
  },
  {
    iconBg: "bg-teal-deep/10 text-teal-deep border-teal-deep/20",
    badge: "bg-teal-deep/5 text-teal-deep border-teal-deep/20",
    accentHover: "hover:border-teal-deep hover:shadow-teal-deep/5",
  },
];

export function ServicesSection() {
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<{ status: boolean; data: ServiceItem[] }>("read.php")
      .then((res) => setServices(res.data))
      .catch(() => {
        /* backend chưa chạy: giữ dữ liệu dự phòng để trang chủ vẫn hiển thị */
      })
      .finally(() => setLoading(false));
  }, []);

  // Chọn sẵn dịch vụ này trong form liên hệ (ContactSection lắng nghe sự kiện)
  const requestService = (title: string) => {
    window.dispatchEvent(
      new CustomEvent("select-service-consultation", { detail: { serviceTitle: title } })
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="scroll-mt-20 bg-paper-white py-24 text-navy">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header Section */}
        <div className="mb-16 max-w-3xl">
          <SectionBadge>Danh mục Dịch vụ — AI Enterprise Solutions</SectionBadge>

          <h2 className="mb-5 font-heading text-3xl font-black leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
            {services.length} dịch vụ AI cho doanh nghiệp,{" "}
            <span className="text-petrol">
              giải quyết chính xác bài toán tăng trưởng &amp; vận hành.
            </span>
          </h2>

          <p className="text-base font-normal leading-relaxed text-slate-gray sm:text-lg">
            Mỗi dịch vụ được thiết kế may đo theo đặc thù từng doanh nghiệp. Chúng tôi không áp đặt
            giải pháp có sẵn mà tập trung giải quyết bài toán cốt lõi: từ tăng tốc CSKH 24/7, tự
            động hóa xử lý văn bản đến xây dựng trợ lý AI độc quyền bảo mật dữ liệu.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center gap-2 py-16 text-slate-400">
            <Loader2 className="h-5 w-5 animate-spin text-petrol" />
            <span className="text-sm">Đang tải danh sách phân hệ...</span>
          </div>
        ) : services.length === 0 ? (
          <p className="py-16 text-center text-sm text-slate-500">Hiện chưa có dịch vụ nào.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((item, idx) => {
              const theme = MODULE_THEMES[idx % MODULE_THEMES.length];
              const fList = item.features;

              return (
                <div
                  key={item.id}
                  className={`card-chamfer group flex flex-col justify-between rounded-2xl border-2 border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-7 ${theme.accentHover}`}
                >
                  <div>
                    {/* Top: Icon + Number Badge */}
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className={`shadow-xs flex h-11 w-11 items-center justify-center rounded-xl border ${theme.iconBg}`}
                      >
                        <ServiceIcon name={item.icon} />
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${theme.badge}`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mb-2.5 pt-0.5 font-heading text-lg font-bold leading-snug text-navy transition-colors group-hover:text-petrol">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mb-4 text-xs font-normal leading-relaxed text-slate-600 sm:text-sm">
                      {item.description}
                    </p>

                    {/* Nỗi đau giải quyết */}
                    {item.pain_point && (
                      <div className="mb-4 flex items-start gap-1.5 rounded-lg border border-rose-200/60 bg-rose-50/60 p-2.5 text-[11px] text-rose-800">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                        <span>
                          <strong>Vấn đề thường gặp:</strong> {item.pain_point}
                        </span>
                      </div>
                    )}

                    {/* Hiệu quả ROI */}
                    {item.roi && (
                      <div className="mb-4 flex items-start gap-1.5 rounded-lg border border-emerald-200/60 bg-emerald-50/60 p-2.5 text-[11px] font-medium text-emerald-800">
                        <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>
                          <strong>Hiệu quả:</strong> {item.roi}
                        </span>
                      </div>
                    )}

                    {/* Features List */}
                    {fList.length > 0 && (
                      <ul className="mb-4 space-y-2 border-t border-slate-100 pt-4">
                        {fList.map((f, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs font-medium text-slate-700"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-deep" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Nút yêu cầu tư vấn dịch vụ này */}
                  <div className="border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => requestService(item.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-petrol transition-colors group-hover:text-signal-teal"
                    >
                      <span>Yêu cầu tư vấn dịch vụ này</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* CTA Footer */}
        <div className="mt-14 text-center">
          <a href="#contact" className="btn-cta px-7 py-3.5">
            Đăng ký khảo sát bài toán AI cho doanh nghiệp của bạn
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
