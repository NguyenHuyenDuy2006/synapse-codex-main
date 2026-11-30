"use client";

import type { ReactNode } from "react";
import { solutions, targetSegments, technologyApproach } from "@/lib/constants";
import {
  Workflow,
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Building2,
  Landmark,
  Layers,
} from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

const ICON_MAP: Record<string, ReactNode> = {
  "ai-consulting": <Workflow className="h-6 w-6 text-signal-teal" />,
  "ai-automation": <LayoutDashboard className="h-6 w-6 text-petrol" />,
  "ai-knowledge": <BookOpen className="h-6 w-6 text-signal-teal" />,
  "ai-academy": <GraduationCap className="h-6 w-6 text-petrol" />,
};

const PILLAR_ACCENTS = [
  { border: "border-slate-200 hover:border-petrol/60", badge: "bg-petrol/10 text-petrol border-petrol/20", num: "bg-petrol/10 text-petrol" },
  { border: "border-slate-200 hover:border-teal-deep/60", badge: "bg-teal-deep/10 text-teal-deep border-teal-deep/20", num: "bg-teal-deep/10 text-teal-deep" },
  { border: "border-slate-200 hover:border-signal-teal/60", badge: "bg-signal-teal/15 text-navy border-signal-teal/30", num: "bg-signal-teal/15 text-navy" },
  { border: "border-slate-200 hover:border-navy/50", badge: "bg-navy/10 text-navy border-navy/20", num: "bg-navy/10 text-navy" },
];

export function SolutionsSection() {
  return (
    <section id="solutions" className="py-24 bg-paper-white text-navy relative overflow-hidden scroll-mt-20">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-navy via-petrol to-signal-teal opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <SectionBadge>Hệ sinh thái Giải pháp & Đào tạo AI toàn diện</SectionBadge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy leading-tight tracking-tight mb-5 font-heading vietnamese-heading-safe">
            4 Trụ cột cốt lõi,{" "}
            <span className="text-petrol">chuyển hóa toàn diện doanh nghiệp bằng AI.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-gray leading-relaxed font-normal">
            Từ <strong className="text-navy font-semibold">Tư vấn chiến lược AI</strong> định hình bài toán và lộ trình hoàn vốn (ROI), đến <strong className="text-navy font-semibold">AI Automation & Chatbot</strong> tự động hóa vận hành 24/7, <strong className="text-navy font-semibold">Trợ lý AI nội bộ</strong> bảo mật dữ liệu tuyệt đối, và <strong className="text-navy font-semibold">AI Academy</strong> chuyển giao năng lực thực chiến cho toàn bộ đội ngũ.
          </p>
        </div>

        {/* 4 Thẻ sản phẩm */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {solutions.map((sol, idx) => {
            const accent = PILLAR_ACCENTS[idx] || PILLAR_ACCENTS[0];
            return (
              <div
                key={sol.id}
                className={`group relative bg-white border-2 ${accent.border} p-8 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-petrol/5 rounded-2xl card-chamfer flex flex-col justify-between`}
              >
                <div>
                  {/* Header thẻ: Số thứ tự + Icon + Badge */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3.5">
                      <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black font-heading ${accent.num}`}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="w-12 h-12 rounded-xl bg-petrol/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        {ICON_MAP[sol.id] ?? <Workflow className="h-6 w-6 text-petrol" />}
                      </div>
                    </div>

                    <span className={`text-xs font-bold border px-3 py-1 rounded-full uppercase tracking-wider ${accent.badge}`}>
                      {sol.badge}
                    </span>
                  </div>

                  {/* Tên và Mô tả */}
                  <h3 className="text-xl sm:text-2xl font-black text-navy mb-3 group-hover:text-petrol transition-colors font-heading leading-snug">
                    {sol.title}
                  </h3>
                  <p className="text-sm text-slate-gray leading-relaxed mb-6 font-normal">
                    {sol.description}
                  </p>

                  {/* Danh sách năng lực then chốt */}
                  <ul className="space-y-2.5 mb-8 border-t border-slate-100 pt-5">
                    {sol.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-signal-teal shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Chân thẻ */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {sol.shortName}
                  </span>
                  <a
                    href="#services"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-petrol hover:text-signal-teal group-hover:gap-2 transition-all"
                  >
                    Xem phân hệ <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Khối đóng gói theo 2 phân khúc khách hàng */}
        <div id="segments" className="scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <SectionBadge>Giải pháp Doanh nghiệp & Đào tạo Nhân sự</SectionBadge>
            <h3 className="text-2xl sm:text-3xl font-black text-navy mt-1 font-heading vietnamese-heading-safe">
              Hai mũi nhọn song hành, đáp ứng trọn vẹn nhu cầu ứng dụng AI
            </h3>
            <p className="text-sm text-slate-gray mt-2 font-normal">
              Doanh nghiệp cần giải pháp công nghệ tự động hóa, tăng trưởng doanh thu và bảo mật dữ liệu; Nhân sự cần kỹ năng AI thực chiến để nhân bản năng suất làm việc.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {targetSegments.map((seg) => (
              <div
                key={seg.id}
                className="bg-white border-2 border-slate-200 rounded-2xl card-chamfer p-8 relative overflow-hidden shadow-sm hover:border-petrol/40 transition-all"
              >
                {/* Header phân khúc */}
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-navy text-white flex items-center justify-center shrink-0">
                    {seg.id === "business" ? (
                      <Building2 className="h-5 w-5 text-signal-teal" />
                    ) : (
                      <Landmark className="h-5 w-5 text-signal-teal" />
                    )}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-petrol uppercase tracking-wider">
                      {seg.tag}
                    </span>
                    <h4 className="text-xl font-black text-navy font-heading">{seg.title}</h4>
                  </div>
                </div>

                {/* Lời hứa thương hiệu */}
                <div className="bg-petrol/5 border-l-4 border-signal-teal p-3.5 rounded-r-xl mb-6">
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-0.5">Lời hứa</p>
                  <p className="text-sm font-bold text-navy italic">"{seg.promise}"</p>
                </div>

                {/* Nỗi đau giải quyết */}
                <div className="mb-6">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                    Bài toán cần giải quyết:
                  </p>
                  <ul className="space-y-2">
                    {seg.painPoints.map((pain, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0 mt-1.5" />
                        <span>{pain}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Giải pháp cam kết */}
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
                    {seg.solution}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {seg.keyValues.map((v, i) => (
                      <span
                        key={i}
                        className="text-xs font-semibold bg-paper-white text-navy border border-slate-200 px-2.5 py-1 rounded-md"
                      >
                        ✓ {v}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dải Kiến trúc công nghệ mở phục vụ Giám đốc CNTT & Cán bộ chuyên trách */}
          <div className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 card-chamfer shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Layers className="h-4 w-4 text-petrol" />
                  <span className="text-xs font-bold text-petrol uppercase tracking-wider">
                    Chuẩn công nghệ &amp; Kết nối liên thông
                  </span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-navy font-heading">
                  {technologyApproach.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-gray mt-1 max-w-2xl font-normal">
                  {technologyApproach.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                {technologyApproach.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-slate-50 text-slate-700 border border-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
              {technologyApproach.highlights.map((h) => (
                <div key={h.label} className="border-l-2 border-signal-teal/60 pl-3">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    {h.label}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-navy mt-0.5">
                    {h.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
