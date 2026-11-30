"use client";

import { aboutFacts, coreValues } from "@/lib/constants";
import { ArrowRight, Compass, Network, ShieldCheck, BookOpen } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

function getValueIcon(iconName: string) {
  switch (iconName) {
    case "network":
      return <Network className="h-5 w-5 text-signal-teal" />;
    case "compass":
      return <Compass className="h-5 w-5 text-signal-teal" />;
    case "shield-check":
      return <ShieldCheck className="h-5 w-5 text-signal-teal" />;
    case "book-open":
      return <BookOpen className="h-5 w-5 text-signal-teal" />;
    default:
      return <Network className="h-5 w-5 text-signal-teal" />;
  }
}

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-slate-50 text-navy relative overflow-hidden scroll-mt-20 border-t border-slate-200">
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Tuyên bố sứ mệnh & Tầm nhìn */}
        <div className="max-w-4xl mb-16">
          <SectionBadge>Về Synapse Codex AI</SectionBadge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy leading-tight mb-6 font-heading vietnamese-heading-safe">
            Kết nối trí tuệ con người và sức mạnh AI thành lợi thế cạnh tranh vượt trội.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-3xl">
            Tên gọi của chúng tôi kết hợp giữa <strong className="text-navy font-semibold">"Synapse"</strong> (khớp thần kinh kết nối trí tuệ) và <strong className="text-navy font-semibold">"Codex"</strong> (kho tàng tri thức chuẩn mực). Synapse Codex sinh ra để trở thành đối tác chiến lược: tư vấn bài toán thực tế, triển khai giải pháp AI chuyên sâu và đào tạo chuyển giao cho đến khi doanh nghiệp của bạn hoàn toàn tự chủ công nghệ.
          </p>
        </div>

        {/* Facts Row từ constants */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20 pb-16 border-b border-slate-200/90">
          {aboutFacts.map((f) => (
            <div key={f.label} className="border-l-2 border-petrol/40 pl-4">
              <p className="text-xs uppercase font-bold text-petrol tracking-wider mb-1 font-heading">
                {f.label}
              </p>
              <p className="text-sm sm:text-base text-navy font-bold leading-snug">{f.value}</p>
            </div>
          ))}
        </div>

        {/* 4 Giá trị cốt lõi theo Brand Brief */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h3 className="text-2xl sm:text-3xl font-black text-navy mb-4 font-heading">
              4 Giá trị cốt lõi trong mọi hành động
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8 font-normal">
              Chúng tôi không chạy theo thuật ngữ hào nhoáng hay cam kết suông. Uy tín được chứng minh qua tính chuẩn mực, kỷ luật quy trình và hiệu quả vận hành thật của khách hàng.
            </p>

            <a
              href="#case-studies"
              className="btn-cta px-7 py-3.5"
            >
              Xem ca điển hình thực tế
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {coreValues.map((item, idx) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 hover:border-petrol/40 rounded-2xl p-6 transition-all duration-200 shadow-xs hover:shadow-md group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-petrol/10 text-petrol flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {getValueIcon(item.icon)}
                  </div>
                  <span className="text-xl font-heading font-black text-petrol/30 group-hover:text-petrol transition-colors">
                    0{idx + 1}
                  </span>
                </div>
                <h4 className="font-bold text-navy text-base mb-2 font-heading group-hover:text-petrol transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
