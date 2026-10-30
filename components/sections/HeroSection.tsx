"use client";

import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileX,
  FolderOpen,
  Smartphone,
  BarChart3,
  CheckSquare,
  Users,
} from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

const STATS = [
  {
    number: "100%",
    label: "Dự án bắt đầu từ quy trình",
    desc: "Khảo sát thực tế trước khi viết code",
  },
  {
    number: "01",
    label: "Nền tảng dữ liệu thống nhất",
    desc: "Web văn phòng & Mobile hiện trường",
  },
  {
    number: "1/5",
    label: "Thời gian xử lý & ký duyệt",
    desc: "Rút ngắn từ 5 ngày xuống vài giờ",
  },
  {
    number: "100%",
    label: "Đồng hành đến khi dùng thật",
    desc: "Đào tạo tận nơi & đo lường ROI",
  },
];

const VALUE_CHECKS = [
  "Hiểu quy trình trước, viết phần mềm sau",
  "Một nền dữ liệu — Web cho văn phòng, Mobile cho hiện trường",
  "Tuân thủ chặt chẽ Đề án 06, Nghị quyết 57 và an toàn dữ liệu",
  "Ở lại đào tạo và đo lường cho đến khi hệ thống thực sự được dùng",
];

// Minh họa bài toán thực tế — TRƯỚC khi có Synapse Codex
const BEFORE_STEPS = [
  {
    icon: FileX,
    title: "Tờ trình in giấy, chờ chữ ký",
    desc: "Lãnh đạo đi công tác, hồ sơ nằm chờ 5–7 ngày",
    color: "text-rose-600",
    bg: "bg-white",
    border: "border-rose-100",
  },
  {
    icon: FolderOpen,
    title: "Mỗi phòng một file Excel riêng",
    desc: "Số liệu mâu thuẫn, không thể tổng hợp kịp thời",
    color: "text-amber-600",
    bg: "bg-white",
    border: "border-amber-100",
  },
  {
    icon: Clock,
    title: "Nhập liệu 2 lần, sai sót thường xuyên",
    desc: "Hiện trường ghi sổ tay, về văn phòng nhập lại",
    color: "text-orange-600",
    bg: "bg-white",
    border: "border-orange-100",
  },
];

// Minh họa sau khi triển khai Synapse Codex
const AFTER_STEPS = [
  {
    icon: CheckSquare,
    title: "Ký duyệt tức thì trên điện thoại",
    desc: "Lãnh đạo phê duyệt ngay — dù đang trên đường",
    color: "text-teal-deep",
    bg: "bg-teal-50/50",
    border: "border-teal-100",
    tag: "Codex Mobile",
  },
  {
    icon: BarChart3,
    title: "Báo cáo thống nhất, số liệu thật",
    desc: "Dashboard tổng hợp từ tất cả phòng ban, tức thời",
    color: "text-petrol",
    bg: "bg-petrol/5",
    border: "border-petrol/15",
    tag: "Codex Web",
  },
  {
    icon: Smartphone,
    title: "Hiện trường nhập 1 lần, đồng bộ ngay",
    desc: "Không giấy tờ, không nhập lại — dữ liệu luôn khớp",
    color: "text-signal-teal",
    bg: "bg-signal-teal/10",
    border: "border-signal-teal/20",
    tag: "Codex Web + Mobile",
  },
];

export function HeroSection() {
  return (
    <>
      <section
        id="hero"
        className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-slate-50 via-white to-slate-50/60 text-navy pt-28 pb-16 overflow-hidden"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-8 lg:py-16 w-full">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Cột trái — Thông điệp & Định vị */}
            <div className="lg:col-span-5 text-left">
              <SectionBadge className="mb-6">Quy trình trước · Phần mềm sau</SectionBadge>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-navy leading-tight mb-6 tracking-tight font-heading vietnamese-heading-safe">
                Chuyển đổi số bắt đầu từ{" "}
                <span className="text-petrol">cách bạn làm việc.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl font-normal">
                Synapse Codex không bán thêm một phần mềm có sẵn. Chúng tôi ngồi cùng
                đội ngũ của bạn, hiểu cách họ đang làm việc — rồi mới thiết kế hệ thống
                web và di động phù hợp thực tế đó.
              </p>

              <ul className="space-y-3 mb-10">
                {VALUE_CHECKS.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-signal-teal shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="#contact"
                  className="btn-cta px-7 py-3.5"
                >
                  Tư vấn khảo sát quy trình
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#solutions"
                  className="inline-flex items-center justify-center gap-2 border border-slate-300 bg-white hover:bg-slate-50 hover:border-petrol/60 text-slate-700 hover:text-petrol font-semibold px-6 py-3.5 rounded-xl transition text-sm shadow-xs"
                >
                  Khám phá Codex Suite
                </a>
              </div>
            </div>

            {/* Cột phải — Trước / Sau dạng thẻ thực tế */}
            <div className="lg:col-span-7">
              <div className="grid sm:grid-cols-2 gap-5">
                {/* Panel TRƯỚC */}
                <div className="rounded-2xl bg-rose-50/50 border border-rose-200/80 p-5 shadow-xs">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <p className="text-xs font-bold text-rose-800 uppercase tracking-wider">
                      Vận hành hiện tại
                    </p>
                  </div>
                  <div className="space-y-3">
                    {BEFORE_STEPS.map((step) => (
                      <div
                        key={step.title}
                        className={`flex items-start gap-3 p-3.5 rounded-xl ${step.bg} border ${step.border} shadow-2xs`}
                      >
                        <step.icon className={`h-5 w-5 ${step.color} shrink-0 mt-0.5`} />
                        <div>
                          <p className="text-xs font-bold text-slate-800 leading-snug">
                            {step.title}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-4 text-center italic">
                    Quy trình rời rạc, dữ liệu phân mảnh
                  </p>
                </div>

                {/* Panel SAU */}
                <div className="rounded-2xl bg-white border-2 border-teal-deep/30 p-5 shadow-lg shadow-teal-deep/5 relative overflow-hidden">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-2.5 h-2.5 rounded-full bg-signal-teal" />
                    <p className="text-xs font-bold text-teal-deep uppercase tracking-wider">
                      Sau Synapse Codex
                    </p>
                  </div>
                  <div className="space-y-3">
                    {AFTER_STEPS.map((step) => (
                      <div
                        key={step.title}
                        className={`flex items-start gap-3 p-3.5 rounded-xl ${step.bg} border ${step.border}`}
                      >
                        <step.icon className={`h-5 w-5 ${step.color} shrink-0 mt-0.5`} />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="text-xs font-bold text-navy leading-snug">
                              {step.title}
                            </p>
                            <span className="text-[10px] bg-petrol/10 text-petrol font-bold px-2 py-0.5 rounded shrink-0">
                              {step.tag}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-teal-deep font-semibold mt-4 text-center italic">
                    Một nền dữ liệu · Vận hành thông minh
                  </p>
                </div>
              </div>

              {/* Cầu nối Codex Flow */}
              <div className="hidden sm:flex items-center justify-center gap-4 mt-5">
                <div className="h-px flex-1 bg-slate-200" />
                <div className="flex items-center gap-2 bg-white border border-petrol/30 px-4 py-2 rounded-full text-xs font-bold text-navy shadow-sm">
                  <Users className="h-3.5 w-3.5 text-petrol" />
                  Codex Flow — Tư vấn & Tái thiết kế quy trình
                </div>
                <div className="h-px flex-1 bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dải chỉ số cam kết (Nền sáng) */}
      <section className="bg-slate-50 border-t border-b border-slate-200/80 py-10 text-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.label} className="text-left border-l-2 border-petrol/40 pl-5">
                <div className="text-3xl lg:text-4xl font-black mb-1 font-heading text-petrol tabular-nums">
                  {s.number}
                </div>
                <div className="text-sm font-bold text-navy mb-0.5">{s.label}</div>
                <div className="text-xs text-slate-500">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
