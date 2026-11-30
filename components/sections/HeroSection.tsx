"use client";

import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  MessageSquareX,
  FileSpreadsheet,
  AlertCircle,
  Headphones,
  BarChart3,
  Database,
} from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

const STATS = [
  {
    number: "80%",
    label: "Tự động hóa tác vụ lặp",
    desc: "Tiết kiệm thời gian xử lý thủ công & CSKH",
  },
  {
    number: "24/7",
    label: "Phản hồi khách hàng tức thì",
    desc: "AI Chatbot chăm sóc không gián đoạn",
  },
  {
    number: "3-5x",
    label: "Tăng tốc độ ra quyết định",
    desc: "Phân tích dữ liệu & Báo cáo thông minh",
  },
  {
    number: "100%",
    label: "Đồng hành đào tạo & chuyển giao",
    desc: "Nhân sự làm chủ công nghệ thực chiến",
  },
];

const VALUE_CHECKS = [
  "Tư vấn lộ trình ứng dụng AI phù hợp với bài toán riêng của từng doanh nghiệp",
  "Triển khai AI Chatbot 24/7, Tự động hóa quy trình & Phân tích dữ liệu thông minh",
  "Xây dựng Trợ lý AI tra cứu tri thức nội bộ bảo mật 100% trên máy chủ riêng",
  "Đào tạo thực chiến cầm tay chỉ việc, chuẩn hóa năng lực AI cho toàn bộ nhân sự",
];

// Minh họa bài toán thực tế — TRƯỚC khi ứng dụng AI
const BEFORE_STEPS = [
  {
    icon: MessageSquareX,
    title: "CSKH quá tải, sót khách ban đêm",
    desc: "Phản hồi chậm trễ 4–8 tiếng, chi phí trực ca cao, dễ mất khách",
    color: "text-rose-600",
    bg: "bg-white",
    border: "border-rose-100",
  },
  {
    icon: FileSpreadsheet,
    title: "Báo cáo thủ công, dữ liệu phân tán",
    desc: "Mất nhiều ngày tổng hợp Excel, số liệu chậm, khó ra quyết định",
    color: "text-amber-600",
    bg: "bg-white",
    border: "border-amber-100",
  },
  {
    icon: AlertCircle,
    title: "Nhân sự dùng AI tự phát, rủi ro bảo mật",
    desc: "Chưa biết viết Prompt chuẩn, dễ để lộ dữ liệu mật của công ty",
    color: "text-orange-600",
    bg: "bg-white",
    border: "border-orange-100",
  },
];

// Minh họa sau khi triển khai Synapse Codex AI
const AFTER_STEPS = [
  {
    icon: Headphones,
    title: "AI Chatbot phản hồi 24/7 tức thì",
    desc: "Phản hồi dưới 2 giây, tự động tư vấn và chốt đơn đa kênh",
    color: "text-teal-deep",
    bg: "bg-teal-50/50",
    border: "border-teal-100",
    tag: "AI Chatbot",
  },
  {
    icon: BarChart3,
    title: "Báo cáo & Phân tích tự động 5s",
    desc: "Trực quan hóa tức thời, dự báo xu hướng kinh doanh chuẩn xác",
    color: "text-petrol",
    bg: "bg-petrol/5",
    border: "border-petrol/15",
    tag: "AI Analytics",
  },
  {
    icon: Database,
    title: "Trợ lý nội bộ & Đội ngũ thạo AI",
    desc: "Tra cứu quy chế trong 5s, bảo mật 100%, năng suất nhân 3",
    color: "text-signal-teal",
    bg: "bg-signal-teal/10",
    border: "border-signal-teal/20",
    tag: "RAG AI & Academy",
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
              <SectionBadge className="mb-6">Giải pháp AI Doanh nghiệp · Đào tạo AI Thực chiến</SectionBadge>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black text-navy leading-tight mb-6 tracking-tight font-heading vietnamese-heading-safe">
                Khai phá sức mạnh AI –{" "}
                <span className="text-petrol">Tối ưu vận hành doanh nghiệp.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl font-normal">
                Synapse Codex đồng hành cùng doanh nghiệp tư vấn chiến lược, triển khai giải pháp AI chuyên sâu và đào tạo chuyển giao công nghệ — biến Trí tuệ Nhân tạo thành đòn bẩy tăng trưởng thực tế.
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
                  Đăng ký tư vấn giải pháp AI
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#segments"
                  className="inline-flex items-center justify-center gap-2 border border-slate-300 bg-white hover:bg-slate-50 hover:border-petrol/60 text-slate-700 hover:text-petrol font-semibold px-6 py-3.5 rounded-xl transition text-sm shadow-xs"
                >
                  Khám phá khóa đào tạo AI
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
                      Trước khi ứng dụng AI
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
                    Vận hành thủ công, dữ liệu phân tán & chậm trễ
                  </p>
                </div>

                {/* Panel SAU */}
                <div className="rounded-2xl bg-white border-2 border-teal-deep/30 p-5 shadow-lg shadow-teal-deep/5 relative overflow-hidden">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-2.5 h-2.5 rounded-full bg-signal-teal" />
                    <p className="text-xs font-bold text-teal-deep uppercase tracking-wider">
                      Sau giải pháp Synapse Codex AI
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
                    Tự động hóa 24/7 · Năng suất bứt phá
                  </p>
                </div>
              </div>

              {/* Cầu nối AI Solutions & Academy */}
              <div className="hidden sm:flex items-center justify-center gap-4 mt-5">
                <div className="h-px flex-1 bg-slate-200" />
                <div className="flex items-center gap-2 bg-white border border-petrol/30 px-4 py-2 rounded-full text-xs font-bold text-navy shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-petrol" />
                  AI Solutions & Academy — Tư vấn chiến lược & Đào tạo thực chiến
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
