"use client";

import { Mail, Phone, MapPin, ArrowRight, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import { SectionBadge } from "@/components/ui/SectionBadge";

export function ContactSection() {
  const emailHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Yêu cầu khảo sát & tư vấn quy trình")}`;

  return (
    <section id="contact" className="py-24 bg-slate-50/70 text-navy scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main CTA Card */}
        <div className="bg-white border-2 border-slate-200/90 text-navy rounded-3xl p-8 sm:p-12 lg:p-14 relative overflow-hidden card-chamfer-lg shadow-xl">
          {/* Subtle top accent bar */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-deep via-petrol to-teal-deep"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-10 items-center">
            {/* Cột trái */}
            <div className="lg:col-span-7">
              <SectionBadge variant="teal-deep" className="mb-6">Khảo sát &amp; Tư vấn miễn phí</SectionBadge>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy leading-tight mb-6 font-heading">
                Bắt đầu từ việc lắng nghe bài toán vận hành của bạn.
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-8 max-w-xl">
                Chuyên gia Synapse Codex sẽ trực tiếp khảo sát hiện trạng, phác thảo sơ đồ quy trình sơ bộ và đề xuất lộ trình số hóa đo lường được hiệu quả trong vòng <span className="text-navy font-bold">24 giờ làm việc</span>.
              </p>

              {/* Cam kết */}
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-teal-deep shrink-0" />
                  <span>Không phát sinh chi phí khảo sát</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                  <ShieldCheck className="h-4 w-4 text-teal-deep shrink-0" />
                  <span>Bảo mật 100% dữ liệu nghiệp vụ</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={emailHref}
                  className="btn-cta px-8 py-4"
                >
                  <Mail className="h-4 w-4" />
                  Đặt lịch tư vấn quy trình
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="inline-flex items-center justify-center gap-3 bg-slate-100 hover:bg-slate-200 border border-slate-300/80 text-navy font-semibold px-6 py-4 rounded-xl transition text-sm shadow-xs"
                >
                  <Phone className="h-4 w-4 text-teal-deep" />
                  Hotline: {siteConfig.contact.phone}
                </a>
              </div>
            </div>

            {/* Cột phải: Thông tin trực tiếp */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200/90 rounded-2xl p-7 space-y-6 card-chamfer shadow-xs">
              <h3 className="text-base font-bold text-navy font-heading border-b border-slate-200 pb-3 flex items-center justify-between">
                <span>Kênh liên hệ trực tiếp</span>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  Phản hồi 24h
                </span>
              </h3>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0 mt-0.5 text-teal-deep">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Hòm thư chuyên gia</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-navy hover:text-teal-deep font-semibold transition text-sm"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0 mt-0.5 text-teal-deep">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Đường dây nóng hỗ trợ</p>
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="text-navy hover:text-teal-deep font-bold transition text-sm"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0 mt-0.5 text-teal-deep">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Trụ sở làm việc</p>
                    <p className="text-slate-700 text-sm leading-relaxed font-normal">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-2 border-t border-slate-200">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0 mt-0.5 text-teal-deep">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Thời gian phản hồi</p>
                    <p className="text-navy font-semibold text-sm">
                      Trong vòng 24 giờ làm việc
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
