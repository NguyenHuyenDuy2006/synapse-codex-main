"use client";

import { useEffect, useState } from "react";
import {
  Workflow,
  FileCheck2,
  Smartphone,
  Boxes,
  BarChart3,
  GitFork,
  Check,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

interface ServiceItem {
  id: number | string;
  title: string;
  description: string;
  icon: string;
  features: string[] | string | null;
}

/**
 * 6 Phân hệ nghiệp vụ & Khả năng số hóa thực tế của Synapse Codex
 * Thay thế triệt để các dịch vụ hosting/ads cũ, đồng bộ với kiến trúc Branded House
 */
const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: "Thiết kế & Chuẩn hóa Luồng quy trình (BPMN 2.0)",
    description:
      "Khảo sát hiện trạng, gỡ rối điểm nghẽn, vẽ lại luồng công việc chuẩn mực và phân định ma trận trách nhiệm RACI trước khi lập trình.",
    icon: "workflow",
    features: [
      "Khảo sát thực tế hiện trường & văn phòng",
      "Sơ đồ quy trình TO-BE chuẩn hóa",
      "Bàn giao tài liệu đặc tả nghiệp vụ",
    ],
  },
  {
    id: 2,
    title: "Biểu mẫu số e-Form & Luân chuyển một cửa",
    description:
      "Thay thế toàn bộ giấy tờ in ấn bằng biểu mẫu điện tử thông minh, tự động kiểm tra dữ liệu và luân chuyển chính xác giữa các phòng ban.",
    icon: "file-check",
    features: [
      "Số hóa hồ sơ & đính kèm tài liệu",
      "Tự động luân chuyển theo ma trận duyệt",
      "Không còn nhập liệu lặp thủ công",
    ],
  },
  {
    id: 3,
    title: "Ký số & Phê duyệt di động đa cấp trên Smartphone",
    description:
      "Ứng dụng cho lãnh đạo phê duyệt mọi lúc mọi nơi; tích hợp chữ ký số bảo mật, xác thực sinh trắc học và lưu vết nhật ký kiểm toán.",
    icon: "smartphone",
    features: [
      "Phê duyệt 1 chạm từ xa trên điện thoại",
      "Tích hợp chữ ký số SmartCA / Token",
      "Nhật ký kiểm toán minh bạch, bất biến",
    ],
  },
  {
    id: 4,
    title: "Kiểm kho & Quản lý Hiện trường qua Tablet",
    description:
      "Ứng dụng chuyên dụng cho cán bộ công trường, nhà xưởng và kho bãi với nút bấm lớn, quét mã vạch và cơ chế lưu trữ ngoại tuyến (Offline sync).",
    icon: "boxes",
    features: [
      "Quét mã QR/Barcode vật tư siêu tốc",
      "Hoạt động ngay cả khi mất sóng internet",
      "Đồng bộ tức thời với văn phòng điều hành",
    ],
  },
  {
    id: 5,
    title: "Dashboard Chỉ số vận hành & Cảnh báo điểm nghẽn SLA",
    description:
      "Theo dõi thời gian thực từng khâu xử lý, phát hiện ngay phòng ban chậm hạn và xuất báo cáo tự động cho ban điều hành theo chỉ tiêu Đề án 06.",
    icon: "barchart",
    features: [
      "Báo cáo tiến độ & tỷ lệ xử lý đúng hạn",
      "Tự động cảnh báo trước khi trễ hạn SLA",
      "Số liệu đều cột chuẩn xác (tabular-nums)",
    ],
  },
  {
    id: 6,
    title: "Trục liên thông dữ liệu & Tích hợp cổng chuyên môn",
    description:
      "Kết nối liên thông hệ thống nội bộ với Cổng Dịch vụ công Quốc gia, phần mềm kế toán, ERP và cơ sở dữ liệu chuyên ngành an toàn, bảo mật.",
    icon: "gitfork",
    features: [
      "Tuân thủ Nghị quyết 57 và an toàn thông tin",
      "Đồng bộ hai chiều qua chuẩn RESTful API",
      "Bảo mật đa tầng theo tiêu chuẩn nhà nước",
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

function renderIcon(iconName: string) {
  const cls = "h-5 w-5";
  switch (iconName) {
    case "workflow":
      return <Workflow className={cls} />;
    case "file-check":
      return <FileCheck2 className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
    case "boxes":
      return <Boxes className={cls} />;
    case "barchart":
      return <BarChart3 className={cls} />;
    case "gitfork":
      return <GitFork className={cls} />;
    default:
      return <Workflow className={cls} />;
  }
}

export function ServicesSection() {
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch(
          "http://localhost/synapse-codex-main/backend/read.php?t=" + Date.now()
        );
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (
          mounted &&
          data.status &&
          Array.isArray(data.data) &&
          data.data.length > 0
        ) {
          setServices(data.data);
        }
      } catch {
        // Sử dụng default services chuẩn nhận diện thương hiệu
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const featureList = (item: ServiceItem) =>
    Array.isArray(item.features)
      ? item.features
      : typeof item.features === "string"
      ? item.features.split("\n").filter(Boolean)
      : [];

  return (
    <section id="services" className="py-24 bg-paper-white text-navy scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section — Kiểm tra dấu tiếng Việt an toàn */}
        <div className="max-w-3xl mb-16">
          <SectionBadge>Năng lực triển khai — Bên trong Codex Suite</SectionBadge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy leading-tight tracking-tight mb-5 font-heading">
            6 Phân hệ kỹ thuật đã triển khai thực tế,{" "}
            <span className="text-petrol">giải quyết chính xác nút thắt vận hành.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-gray leading-relaxed font-normal">
            Mỗi phân hệ là một mô-đun độc lập có thể triển khai riêng hoặc kết hợp toàn bộ. 
            Không mua sắm dàn trải — Synapse Codex tập trung giải quyết chính xác các nút thắt
            vận hành lớn nhất: từ tiếp nhận, luân chuyển hồ sơ, kiểm kho đến ký duyệt từ xa.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-16 gap-2 text-slate-400">
            <Loader2 className="h-5 w-5 animate-spin text-petrol" />
            <span className="text-sm">Đang tải danh sách phân hệ...</span>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, idx) => {
              const theme = MODULE_THEMES[idx % MODULE_THEMES.length];
              const fList = featureList(item);

              return (
                <div
                  key={item.id}
                  className={`bg-white border-2 border-slate-200/90 rounded-2xl p-7 flex flex-col shadow-sm hover:shadow-xl transition-all duration-300 group card-chamfer ${theme.accentHover}`}
                >
                  {/* Top: Icon + Number Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border shadow-xs ${theme.iconBg}`}
                    >
                      {renderIcon(item.icon)}
                    </div>
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-1 rounded-full border tabular-nums ${theme.badge}`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Title — An toàn dấu tiếng Việt */}
                  <h3 className="text-lg font-bold text-navy mb-2.5 group-hover:text-petrol transition-colors font-heading leading-snug pt-0.5">
                    {item.title}
                  </h3>

                  {/* Description — Đạt chuẩn tương phản WCAG 2 AA với text-slate-gray */}
                  <p className="text-sm text-slate-gray leading-relaxed mb-6 flex-1 font-normal">
                    {item.description}
                  </p>

                  {/* Features */}
                  {fList.length > 0 && (
                    <ul className="space-y-2.5 border-t border-slate-100 pt-5">
                      {fList.map((f, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs font-medium text-slate-700"
                        >
                          <Check className="h-4 w-4 text-teal-deep shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* CTA — Nền Teal Deep (#0E7C80) chuẩn tương phản WCAG 2 AA 5.0:1 */}
        <div className="mt-14 text-center">
          <a
            href="#contact"
            className="btn-cta px-7 py-3.5"
          >
            Tư vấn khảo sát phân hệ cho tổ chức của bạn
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}