"use client";

import { useState } from "react";
import {
  ArrowRight,
  Landmark,
  Factory,
  Building2,
  CheckCircle2,
  AlertTriangle,
  QrCode,
  Fingerprint,
  ShieldCheck,
  WifiOff,
  ChevronRight,
  Monitor,
  Tablet,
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
      {/* Header máy trạm nghiệp vụ */}
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <Landmark className="h-4 w-4 text-petrol shrink-0" />
          <span className="text-xs font-bold text-navy">
            Một Cửa điện tử liên thông — Đề án 06
          </span>
        </div>
        <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">
          Trực tuyến 100%
        </span>
      </div>

      {/* Thông tin hồ sơ đang xử lý */}
      <div className="space-y-3">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-petrol font-bold font-mono">HS-2026/0892-MC</span>
            <span className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded font-semibold">
              Còn 18h (SLA 24h)
            </span>
          </div>
          <p className="text-xs font-bold text-navy mb-1 leading-snug">
            Đăng ký cấp Giấy chứng nhận quyền sử dụng đất & tài sản gắn liền
          </p>
          <p className="text-[11px] text-slate-500">Công dân: Trần Văn Nam · CCCD: 00109200xxxx</p>
        </div>

        {/* 4 Bước luân chuyển hồ sơ */}
        <div className="bg-slate-50/60 border border-slate-200/80 rounded-xl p-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Tiến độ luân chuyển phòng ban:
          </p>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> 1. Tiếp nhận & Kiểm tra hồ sơ
              </span>
              <span className="text-[10px] text-slate-400 font-medium">Hoàn thành (08:30)</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> 2. Thẩm định tại Phòng chuyên môn
              </span>
              <span className="text-[10px] text-slate-400 font-medium">Hoàn thành (11:15)</span>
            </div>
            <div className="flex items-center justify-between text-xs bg-petrol/10 p-2 rounded-lg border border-petrol/20">
              <span className="flex items-center gap-1.5 text-petrol font-bold">
                <span className="w-2 h-2 rounded-full bg-signal-teal animate-pulse" /> 3. Trình Lãnh đạo ký số điện tử
              </span>
              <span className="text-[10px] text-petrol font-bold">Đang xử lý</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-full border border-slate-300 flex items-center justify-center text-[9px] text-slate-400">4</span>
                4. Trả kết quả công dân qua VNeID
              </span>
              <span className="text-[10px]">Chờ bước 3</span>
            </div>
          </div>
        </div>

        {/* Chân mockup */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
          <span className="flex items-center gap-1 text-slate-600 font-medium">
            <ShieldCheck className="h-3.5 w-3.5 text-teal-deep" /> Mã hóa chuẩn Nghị quyết 57
          </span>
          <span className="text-petrol font-semibold">Codex Web</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visual Mockup: Thiết bị Tablet làm việc ngoài hiện trường (Giao diện ban ngày)
 */
function FieldTabletMockup() {
  return (
    <div className="relative w-full rounded-2xl bg-white border-2 border-slate-200 p-4 shadow-xl text-navy overflow-hidden">
      {/* Khung viền Tablet & Trạng thái hiện trường */}
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <Tablet className="h-4 w-4 text-petrol shrink-0" />
          <span className="text-xs font-bold text-navy tracking-wide">
            Codex Mobile — Hiện trường Kho B2
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-[10px] bg-petrol/10 text-petrol border border-petrol/20 px-2 py-0.5 rounded-full font-semibold">
            <WifiOff className="h-3 w-3" /> Offline sync
          </span>
        </div>
      </div>

      {/* Màn hình quét mã & kiểm kê ngoài trời */}
      <div className="space-y-3">
        {/* Khung quét mã vạch Barcode (Viewfinder công nghiệp thực tế) */}
        <div className="relative bg-slate-50 border border-slate-200 rounded-xl p-4 text-center overflow-hidden">
          {/* 4 góc khung ngắm Viewfinder */}
          <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-teal-deep" />
          <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-teal-deep" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-teal-deep" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-teal-deep" />
          
          <div className="flex justify-center mb-2">
            <QrCode className="h-10 w-10 text-teal-deep" />
          </div>
          <p className="text-xs font-mono font-bold text-navy mb-0.5">
            MÃ VẬT TƯ: PK-CO-304-25MM
          </p>
          <p className="text-[11px] text-slate-500">
            Vị trí: Kệ B2-04 · Lô nhập: L-2026/09
          </p>
        </div>

        {/* Nút bấm lớn tương phản cao ngoài trời */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-center">
            <div className="text-[10px] uppercase font-bold text-slate-400">Tồn sổ sách</div>
            <div className="text-lg font-black text-slate-700 tabular-nums">1,420</div>
          </div>
          <div className="bg-petrol/5 border border-petrol/30 p-2.5 rounded-xl text-center">
            <div className="text-[10px] uppercase font-bold text-petrol">Đã quét thực tế</div>
            <div className="text-lg font-black text-petrol tabular-nums">1,420</div>
          </div>
        </div>

        {/* Nút hành động ngoài hiện trường */}
        <div className="bg-teal-deep text-white font-bold p-3 rounded-xl flex items-center justify-center gap-2 text-xs shadow-md">
          <CheckCircle2 className="h-4 w-4 text-signal-teal" />
          <span>XÁC NHẬN KHỚP 100% · LƯU & ĐỒNG BỘ</span>
        </div>

        {/* Chân tablet */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
          <span>Giao diện nút lớn · Chống chói ngoài trời</span>
          <span className="text-petrol font-semibold">Codex Mobile</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visual Mockup: Thiết bị Điện thoại thông minh ký duyệt di động (Giao diện ban ngày)
 */
function MobileSignMockup() {
  return (
    <div className="relative max-w-[320px] mx-auto rounded-2xl bg-white border-2 border-slate-200 p-4 shadow-xl text-navy overflow-hidden">
      {/* Header App Mobile */}
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 mb-3">
        <div className="flex items-center gap-2">
          <Smartphone className="h-4 w-4 text-petrol shrink-0" />
          <span className="text-xs font-bold text-navy">Codex Mobile · Phê duyệt</span>
        </div>
        <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200/60 px-2 py-0.5 rounded-full font-semibold">
          Cần duyệt
        </span>
      </div>

      {/* Nội dung tờ trình ký số */}
      <div className="space-y-3">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div className="text-[10px] text-slate-400 uppercase font-semibold mb-1">Tờ trình điện tử #TT-2026/104</div>
          <h4 className="text-xs font-bold text-navy mb-1.5 leading-snug">
            Phê duyệt kế hoạch triển khai vật tư dự án Quý 3/2026
          </h4>
          <div className="text-[11px] text-slate-500 space-y-0.5">
            <p>Trình bởi: Nguyễn Thị Mai (Phòng Kế hoạch)</p>
            <p className="text-petrol font-bold">Giá trị: 450.000.000 VNĐ</p>
          </div>
        </div>

        {/* Khung bảo mật chữ ký số */}
        <div className="bg-petrol/5 border border-petrol/20 rounded-xl p-2.5 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-petrol/15 flex items-center justify-center text-petrol shrink-0">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div className="text-[10px]">
            <p className="font-bold text-navy">Xác thực chứng thư số SmartCA</p>
            <p className="text-slate-500">Lưu vết kiểm toán thời gian thực</p>
          </div>
        </div>

        {/* Nút hành động 1 chạm */}
        <div className="space-y-1.5">
          <button className="btn-cta w-full p-3 text-xs">
            <Fingerprint className="h-4 w-4 text-signal-teal" />
            <span>KÝ DUYỆT 1 CHẠM TỨC THÌ</span>
          </button>
          <div className="text-center text-[10px] text-slate-400">
            Thời gian phản hồi trung bình: &lt; 3 giờ
          </div>
        </div>

        {/* Chân điện thoại */}
        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
          <span>Ký số SmartCA di động</span>
          <span className="text-petrol font-semibold">Codex Mobile</span>
        </div>
      </div>
    </div>
  );
}

export function ProblemsSection() {
  const [activeCase, setActiveCase] = useState<string>("case-mot-cua");
  const currentCase = caseStudies.find((c) => c.id === activeCase) || caseStudies[0];

  return (
    <section id="case-studies" className="py-24 bg-white text-navy scroll-mt-20">
      <div id="problems" className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="max-w-3xl mb-12">
          <SectionBadge>Minh chứng năng lực triển khai thực tế</SectionBadge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy leading-normal tracking-tight mb-5 font-heading vietnamese-heading-safe">
            3 Ca điển hình giải quyết quy trình thật tại Việt Nam.
          </h2>

          <p className="text-base sm:text-lg text-slate-gray leading-relaxed font-normal">
            Không sử dụng hình ảnh minh họa viễn tưởng hay robot xa rời thực tế. Dưới đây là 3 bài toán
            vận hành tiêu biểu và cách Synapse Codex đồng hành trực tiếp bằng công nghệ thiết thực.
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

              {/* 3 Chỉ số kết quả đo lường thật */}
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
                {activeCase === "case-mot-cua" && <WorkstationScreenMockup />}
                {activeCase === "case-kiem-kho-mobile" && <FieldTabletMockup />}
                {activeCase === "case-ky-duyet-nhanh" && <MobileSignMockup />}
              </div>
            </div>
          </div>
        </div>

        {/* Chân section liên hệ */}
        <div className="text-center bg-paper-white border border-slate-200 p-8 sm:p-10 rounded-2xl max-w-4xl mx-auto">
          <h4 className="text-lg sm:text-xl font-bold text-navy mb-2 font-heading">
            Tổ chức của bạn đang gặp phải điểm nghẽn tương tự?
          </h4>
          <p className="text-sm text-slate-gray max-w-xl mx-auto mb-6 font-normal">
            Chúng tôi sẵn sàng cử chuyên gia khảo sát hiện trạng tận nơi và lập bảng tính toán thời gian,
            chi phí tiết kiệm được trước khi bắt đầu bất kỳ hợp đồng nào.
          </p>
          <a
            href="#contact"
            className="btn-cta px-8 py-4"
          >
            Đặt lịch tư vấn khảo sát quy trình
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export { ProblemsSection as ProjectsSection };

