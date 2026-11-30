"use client";

import { processSteps } from "@/lib/constants";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

const STEP_COLORS = [
  { num: "bg-navy text-white", line: "border-petrol/30" },
  { num: "bg-petrol text-white", line: "border-petrol/30" },
  { num: "bg-teal-deep text-white", line: "border-teal-deep/30" },
  { num: "bg-signal-teal text-white", line: "border-signal-teal/30" },
];

export function ProcessSection() {
  return (
    <section id="process" className="py-24 bg-paper-white text-navy relative overflow-hidden scroll-mt-20">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-navy via-petrol to-signal-teal opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <SectionBadge>Lộ trình Triển khai &amp; Đào tạo AI 4 Giai đoạn</SectionBadge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy leading-tight tracking-tight mb-5 font-heading vietnamese-heading-safe">
            Khảo sát chuẩn xác,{" "}
            <span className="text-petrol">chuyển giao thực chiến.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-gray leading-relaxed font-normal">
            Chúng tôi đồng hành trọn vẹn từ khảo sát bài toán thực tế, xây dựng mô hình thử nghiệm (PoC) trong 2 tuần đến tích hợp bảo mật và tập huấn nhân sự toàn diện cho đến khi hệ thống AI thực sự đem lại chỉ số ROI rõ ràng.
          </p>
        </div>

        {/* 4 Bước */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, idx) => (
            <div key={step.step} className="flex flex-col group">
              <div className="h-full bg-white border border-slate-200 hover:border-petrol/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-petrol/5 flex flex-col justify-between">
                <div>
                  {/* Số thứ tự kiểu editorial */}
                  <div className="mb-5">
                    <span
                      className={`inline-flex w-10 h-10 rounded-xl items-center justify-center text-sm font-black ${STEP_COLORS[idx].num}`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-navy mb-2.5 font-heading leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-gray leading-relaxed mb-5 font-normal">
                    {step.description}
                  </p>
                </div>

                {/* Bàn giao cụ thể */}
                <div className={`pt-4 border-t ${STEP_COLORS[idx].line}`}>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Bàn giao cụ thể:
                  </p>
                  <ul className="space-y-1.5">
                    {step.deliverables.map((d, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="h-3.5 w-3.5 text-signal-teal shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-navy text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold text-white font-heading">
              Bạn muốn bắt đầu bằng buổi đánh giá mức độ sẵn sàng AI (AI Readiness)?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Chuyên gia Synapse Codex sẽ trực tiếp khảo sát bài toán, đề xuất giải pháp AI khả thi và dự toán ROI hoàn toàn miễn phí.
            </p>
          </div>

          <a
            href="#contact"
            className="btn-cta px-6 py-3.5 shrink-0"
          >
            Đăng ký tư vấn giải pháp AI
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
