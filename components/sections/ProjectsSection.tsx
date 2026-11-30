"use client";

import { useState } from "react";
import {
  ArrowRight,
  Landmark,
  Factory,
  Building2,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  ChevronRight,
  Monitor,
  Smartphone,
} from "lucide-react";

import { caseStudies } from "@/lib/constants";
import { SectionBadge } from "@/components/ui/SectionBadge";

function getCaseIcon(iconName: string) {
  switch (iconName) {
    case "landmark":
      return <Landmark className="h-5 w-5 text-signal-teal" />;
    case "factory":
      return <Factory className="h-5 w-5 text-signal-teal" />;
    case "building-2":
      return <Building2 className="h-5 w-5 text-signal-teal" />;
    default:
      return <Landmark className="h-5 w-5 text-signal-teal" />;
  }
}

/**
 * Visual Mockup: Màn hình máy trạm công sở Tiếp nhận Một Cửa (Giao diện ban ngày)
 */
function WorkstationScreenMockup() {
  return (
    <div className="relative w-full rounded-2xl bg-white border-2 border-slate-200 p-4 shadow-xl text-navy overflow-hidden">
      {/* Header máy trạm AI Chatbot */}
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <Smartphone className="h-4 w-4 text-petrol shrink-0" />
          <span className="text-xs font-bold text-navy">
            AI Chatbot 24/7 — Đa kênh (Web &amp; Zalo)
          </span>
        </div>
        <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">
          Trực tuyến 100% · &lt; 2s
        </span>
      </div>

      {/* Hội thoại mẫu */}
      <div className="space-y-3">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <p className="text-[10px] text-slate-400 font-semibold mb-1">Khách hàng (Web Chat):</p>
          <p className="text-xs font-medium text-slate-800">
            "Chào bạn, bên mình đang muốn tự động hóa phản hồi khách hàng đa kênh và tích hợp báo cáo doanh thu, bên bạn có giải pháp không?"
          </p>
        </div>

        <div className="bg-petrol/5 border border-petrol/20 rounded-xl p-3">
          <div className="flex items-center justify-between text-[10px] mb-1">
            <span className="font-bold text-petrol flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-signal-teal animate-pulse" />
              Synapse AI Assistant (Trả lời tức thì):
            </span>
            <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded font-mono text-[9px]">1.2s</span>
          </div>
          <p className="text-xs font-normal text-navy leading-relaxed">
            Dạ chào anh/chị! Synapse Codex cung cấp giải pháp <strong>AI Chatbot 24/7</strong> tích hợp đa kênh (Web, Fanpage, Zalo OA) và tự động đồng bộ báo cáo doanh thu thời gian thực. Em xin phép gửi lộ trình bản demo trong 15 phút nhé ạ!
          </p>
        </div>

        {/* Khung chỉ số đo lường bot */}
        <div className="grid grid-cols-2 gap-2 text-center text-xs pt-1">
          <div className="bg-slate-50 border border-slate-200 p-2 rounded-lg">
            <p className="text-[10px] text-slate-400">Độ hiểu ngữ cảnh</p>
            <p className="font-black text-petrol">99.4%</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-2 rounded-lg">
            <p className="text-[10px] text-slate-400">Chốt đơn ngoài giờ</p>
            <p className="font-black text-emerald-600">+45%</p>
          </div>
        </div>

        {/* Chân mockup */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
          <span className="flex items-center gap-1 text-slate-600 font-medium">
            <ShieldCheck className="h-3.5 w-3.5 text-teal-deep" /> Bảo mật thông tin khách hàng
          </span>
          <span className="text-petrol font-semibold">Synapse AI</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visual Mockup: Trợ lý AI Tra cứu Tri thức Nội bộ (RAG AI)
 */
function FieldTabletMockup() {
  return (
    <div className="relative w-full rounded-2xl bg-white border-2 border-slate-200 p-4 shadow-xl text-navy overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <Monitor className="h-4 w-4 text-petrol shrink-0" />
          <span className="text-xs font-bold text-navy tracking-wide">
            Enterprise Knowledge Assistant (RAG AI)
          </span>
        </div>
        <span className="text-[10px] bg-petrol/10 text-petrol border border-petrol/20 px-2 py-0.5 rounded-full font-semibold">
          Private Server
        </span>
      </div>

      {/* Tìm kiếm ngữ nghĩa */}
      <div className="space-y-3">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div className="text-[10px] text-slate-400 font-semibold mb-1">Câu hỏi tra cứu nhân sự:</div>
          <p className="text-xs font-bold text-navy">
            "Quy trình thanh toán công tác phí và định mức khách sạn theo quy định mới nhất?"
          </p>
        </div>

        {/* Kết quả trích dẫn từ RAG */}
        <div className="bg-petrol/5 border border-petrol/20 rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-bold text-petrol">Câu trả lời tổng hợp chính xác:</span>
            <span className="text-slate-400">Thời gian tra: 3.8s</span>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            Theo <strong>Quy chế Tài chính Q3/2026</strong>, cán bộ công tác tại Hà Nội &amp; TP.HCM được định mức phòng 900.000đ/ngày. Hồ sơ thanh toán gồm hóa đơn điện tử + giấy xác nhận công tác nộp trong vòng 7 ngày làm việc.
          </p>
          <div className="p-2 bg-white rounded-lg border border-slate-200 text-[10px] text-slate-600 flex items-center justify-between">
            <span>📄 Nguồn: <em>Quy_che_Tai_chinh_2026.pdf (Điều 12, Trang 24)</em></span>
            <span className="text-emerald-700 font-bold">100% khớp</span>
          </div>
        </div>

        {/* Chân tablet */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
          <span>Hạ tầng riêng · Không rò rỉ dữ liệu</span>
          <span className="text-petrol font-semibold">On-premise RAG</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visual Mockup: Tiến độ Tập huấn & Đào tạo AI
 */
function MobileSignMockup() {
  return (
    <div className="relative max-w-[320px] mx-auto rounded-2xl bg-white border-2 border-slate-200 p-4 shadow-xl text-navy overflow-hidden">
      {/* Header App Mobile */}
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 mb-3">
        <div className="flex items-center gap-2">
          <Smartphone className="h-4 w-4 text-petrol shrink-0" />
          <span className="text-xs font-bold text-navy">AI Academy Dashboard</span>
        </div>
        <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">
          Thực hành 80%
        </span>
      </div>

      {/* Nội dung khóa học */}
      <div className="space-y-3">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div className="text-[10px] text-slate-400 uppercase font-semibold mb-1">Khóa học doanh nghiệp</div>
          <h4 className="text-xs font-bold text-navy mb-1.5 leading-snug">
            Prompt Engineering &amp; Tự động hóa công việc bằng AI
          </h4>
          <div className="text-[11px] text-slate-500 space-y-0.5">
            <p>Học viên: Toàn thể cán bộ khối Văn phòng &amp; Marketing</p>
            <p className="text-petrol font-bold">Tiến độ: Hoàn thành 4/4 buổi thực chiến</p>
          </div>
        </div>

        {/* Kết quả sau khóa học */}
        <div className="bg-petrol/5 border border-petrol/20 rounded-xl p-2.5 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-petrol/15 flex items-center justify-center text-petrol shrink-0">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div className="text-[10px]">
            <p className="font-bold text-navy">96% Học viên tự tạo Workflow AI</p>
            <p className="text-slate-500">Tăng 3.5 lần tốc độ soạn thảo &amp; báo cáo</p>
          </div>
        </div>

        {/* Nút hành động */}
        <div className="space-y-1.5">
          <div className="btn-cta w-full p-2.5 text-xs text-center justify-center">
            <span>CẤP CHỨNG CHỈ NĂNG LỰC AI</span>
          </div>
        </div>

        {/* Chân */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
          <span>Đào tạo may đo theo doanh nghiệp</span>
          <span className="text-petrol font-semibold">AI Academy</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeCase, setActiveCase] = useState<string>("case-ai-chatbot");
  const currentCase = caseStudies.find((c) => c.id === activeCase) || caseStudies[0];

  return (
    <section id="case-studies" className="py-24 bg-white text-navy scroll-mt-20">
      <div id="problems" className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="max-w-3xl mb-12">
          <SectionBadge>Dự án &amp; Minh chứng Năng lực Thực tế</SectionBadge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy leading-normal tracking-tight mb-5 font-heading vietnamese-heading-safe">
            3 Ca điển hình giải quyết bài toán AI thật cho doanh nghiệp.
          </h2>

          <p className="text-base sm:text-lg text-slate-gray leading-relaxed font-normal">
            Không sử dụng thuật ngữ viễn tưởng hay hứa hẹn xa vời. Dưới đây là 3 bài toán điển hình về CSKH tự động 24/7, trợ lý AI tri thức nội bộ và đào tạo nhân sự ứng dụng AI đem lại kết quả định lượng rõ ràng.
          </p>
        </div>

        {/* Bộ chọn 3 Ca điển hình (Tabs) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-10">
          {caseStudies.map((cs) => {
            const isActive = cs.id === activeCase;
            return (
              <button
                key={cs.id}
                onClick={() => setActiveCase(cs.id)}
                className={`p-4 rounded-xl text-left border-2 transition-all flex items-center justify-between gap-3 ${
                  isActive
                    ? "bg-navy text-white border-navy shadow-lg"
                    : "bg-paper-white text-slate-700 border-slate-200 hover:border-petrol/50"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      isActive ? "bg-petrol text-white" : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {getCaseIcon(cs.iconName)}
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        isActive ? "text-signal-teal" : "text-petrol"
                      }`}
                    >
                      {cs.tabLabel}
                    </div>
                    <div className="text-xs sm:text-sm font-bold mt-0.5 font-heading">
                      {cs.tabTitle}
                    </div>
                  </div>
                </div>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    isActive ? "rotate-90 text-signal-teal" : "text-slate-400"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Khối chi tiết ca điển hình */}
        <div className="bg-paper-white border-2 border-slate-200/90 rounded-3xl card-chamfer-lg p-6 sm:p-8 lg:p-10 mb-16 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Cột trái: Bài toán, giải pháp, kết quả */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-petrol uppercase tracking-wide bg-petrol/10 px-3 py-1 rounded-full border border-petrol/20">
                    {currentCase.tabLabel}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    Đơn vị: {currentCase.client}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-navy uppercase tracking-wide font-heading pt-1 pb-0.5 leading-normal">
                  {currentCase.headlineUppercase}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 font-medium mt-1">
                  {currentCase.title}
                </p>
              </div>

              {/* So sánh Điểm nghẽn cũ vs Giải pháp Synapse Codex */}
              <div className="space-y-3.5">
                <div className="bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-xl">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800 uppercase tracking-wider mb-1">
                    <AlertTriangle className="h-4 w-4 text-rose-600" />
                    <span>Điểm nghẽn trước đây:</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                    {currentCase.painPoint}
                  </p>
                </div>

                <div className="bg-petrol/5 border-l-4 border-signal-teal p-4 rounded-r-xl">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-petrol uppercase tracking-wider mb-1">
                    <CheckCircle2 className="h-4 w-4 text-signal-teal" />
                    <span>Giải pháp Synapse Codex:</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                    {currentCase.solution}
                  </p>
                </div>
              </div>

              {/* Chỉ số kết quả */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Hiệu quả đo lường thực tế sau bàn giao:
                </p>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {currentCase.results.map((r, idx) => (
                    <div key={idx} className="border-r last:border-r-0 border-slate-100 pr-2 last:pr-0">
                      <div className="text-xl sm:text-2xl lg:text-3xl font-black text-petrol font-heading tabular-nums">
                        {r.metric}
                      </div>
                      <div className="text-[11px] text-slate-500 leading-tight mt-1 font-medium">
                        {r.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {currentCase.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Cột phải: Hình ảnh thiết bị */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="w-full">
                {activeCase === "case-ai-chatbot" && <WorkstationScreenMockup />}
                {activeCase === "case-ai-knowledge" && <FieldTabletMockup />}
                {activeCase === "case-ai-training" && <MobileSignMockup />}
              </div>
            </div>
          </div>
        </div>

        {/* Chân section liên hệ */}
        <div className="text-center bg-paper-white border border-slate-200 p-8 sm:p-10 rounded-2xl max-w-4xl mx-auto">
          <h4 className="text-lg sm:text-xl font-bold text-navy mb-2 font-heading">
            Doanh nghiệp của bạn đang tìm kiếm giải pháp AI tương tự?
          </h4>
          <p className="text-sm text-slate-gray max-w-xl mx-auto mb-6 font-normal">
            Chúng tôi sẵn sàng cử chuyên gia tư vấn bài toán thực tế, đánh giá dữ liệu và xây dựng bản demo PoC chứng minh hiệu quả trước khi bắt đầu bất kỳ hợp đồng nào.
          </p>
          <a
            href="#contact"
            className="btn-cta px-8 py-4"
          >
            Đăng ký tư vấn giải pháp AI miễn phí
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}


