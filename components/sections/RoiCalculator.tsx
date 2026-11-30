"use client";

import { useState, useMemo } from "react";
import { Calculator, TrendingUp, Clock, Sparkles, ArrowRight, CheckCircle } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

export function RoiCalculator() {
  const [employees, setEmployees] = useState<number>(30);
  const [avgSalary, setAvgSalary] = useState<number>(12); // triệu VNĐ
  const [repetitiveHours, setRepetitiveHours] = useState<number>(2.5); // giờ/ngày
  const [automationRate, setAutomationRate] = useState<number>(70); // % tự động hóa

  /*
   * Công thức (ước tính, dùng để tham khảo):
   * - Giờ lặp lại mỗi tháng = số nhân sự × giờ lặp lại/ngày × 22 ngày công
   * - Giờ tiết kiệm = giờ lặp lại × tỷ lệ tự động hóa
   * - Chi phí 1 giờ công = lương tháng / 176 giờ
   * - Chi phí đầu tư giả định = max(35 triệu, 1,2 triệu × số nhân sự)
   * - ROI năm đầu = (tiết kiệm 1 năm − chi phí đầu tư) / chi phí đầu tư
   * - Thời gian hoàn vốn = chi phí đầu tư / tiết kiệm mỗi tháng
   */
  const results = useMemo(() => {
    const repetitiveHoursPerMonth = employees * repetitiveHours * 22;
    const savedHoursPerMonth = Math.round(repetitiveHoursPerMonth * (automationRate / 100));
    const hourlyRate = (avgSalary * 1_000_000) / 176;
    const monthlySavings = Math.round(savedHoursPerMonth * hourlyRate);
    const yearlySavings = monthlySavings * 12;
    const investment = Math.max(35_000_000, employees * 1_200_000);
    const roiPercentage = Math.round(((yearlySavings - investment) / investment) * 100);
    const paybackMonths = monthlySavings > 0 ? investment / monthlySavings : Infinity;

    return { savedHoursPerMonth, monthlySavings, yearlySavings, investment, roiPercentage, paybackMonths };
  }, [employees, avgSalary, repetitiveHours, automationRate]);

  const paybackText =
    results.paybackMonths < 1
      ? "hoàn vốn trong chưa đầy 1 tháng"
      : results.paybackMonths <= 36
        ? `hoàn vốn sau khoảng ${Math.ceil(results.paybackMonths)} tháng`
        : "chưa hoàn vốn trong 3 năm";

  // Gửi số liệu sang form liên hệ (ContactSection lắng nghe sự kiện "roi-apply")
  const handleApplyToContact = () => {
    const note =
      `[Ước tính từ ROI Calculator] Doanh nghiệp ${employees} nhân sự, lương trung bình ${avgSalary} triệu/tháng, ` +
      `${repetitiveHours} giờ việc lặp lại mỗi ngày, muốn tự động hóa ${automationRate}%. ` +
      `Dự kiến tiết kiệm khoảng ${Math.round(results.yearlySavings / 1_000_000)} triệu VNĐ/năm ` +
      `(${results.savedHoursPerMonth} giờ/tháng). Cần tư vấn giải pháp phù hợp.`;
    window.dispatchEvent(new CustomEvent("roi-apply", { detail: { note } }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="roi" className="scroll-mt-20 py-20 bg-gradient-to-b from-white via-slate-50 to-white text-navy border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <SectionBadge>Công cụ Định lượng Kinh tế</SectionBadge>
          <h2 className="text-3xl sm:text-4xl font-black text-navy font-heading mt-3">
            Bảng tính Hiệu quả Đầu tư AI{" "}
            <span className="text-petrol">(AI ROI Calculator)</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Kéo các thanh trượt theo thực trạng doanh nghiệp để xem AI giúp bạn cắt giảm bao nhiêu giờ làm việc lãng phí và tiết kiệm bao nhiêu chi phí mỗi năm.
          </p>
        </div>

        {/* Main Box */}
        <div className="grid lg:grid-cols-12 gap-8 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-10">
          {/* Sliders Area (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-lg font-bold text-navy flex items-center gap-2 border-b border-slate-100 pb-3">
              <Calculator className="w-5 h-5 text-petrol" />
              Thông số vận hành hiện tại của doanh nghiệp
            </h3>

            {/* Slider 1: Số nhân sự */}
            <div className="space-y-2 bg-slate-50/70 p-4 rounded-2xl border border-slate-200/70">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-slate-700">Quy mô nhân sự tham gia vận hành:</span>
                <span className="px-3 py-1 bg-petrol text-white rounded-lg font-bold font-mono text-sm">
                  {employees} người
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="200"
                step="5"
                value={employees}
                onChange={(e) => setEmployees(Number(e.target.value))}
                className="w-full accent-petrol cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>5 người (Nhóm nhỏ)</span>
                <span>100 người</span>
                <span>200+ người (Doanh nghiệp lớn)</span>
              </div>
            </div>

            {/* Slider 2: Mức lương bình quân */}
            <div className="space-y-2 bg-slate-50/70 p-4 rounded-2xl border border-slate-200/70">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-slate-700">Mức lương trung bình của nhân sự:</span>
                <span className="px-3 py-1 bg-petrol text-white rounded-lg font-bold font-mono text-sm">
                  {avgSalary} triệu VNĐ / tháng
                </span>
              </div>
              <input
                type="range"
                min="7"
                max="35"
                step="1"
                value={avgSalary}
                onChange={(e) => setAvgSalary(Number(e.target.value))}
                className="w-full accent-petrol cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>7 triệu (Cơ bản)</span>
                <span>20 triệu</span>
                <span>35 triệu (Chuyên gia/Quản lý)</span>
              </div>
            </div>

            {/* Slider 3: Thời gian làm tác vụ lặp lại */}
            <div className="space-y-2 bg-slate-50/70 p-4 rounded-2xl border border-slate-200/70">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-slate-700">Thời gian làm việc thủ công, lặp lại mỗi ngày:</span>
                <span className="px-3 py-1 bg-petrol text-white rounded-lg font-bold font-mono text-sm">
                  {repetitiveHours} giờ / ngày
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="0.5"
                value={repetitiveHours}
                onChange={(e) => setRepetitiveHours(Number(e.target.value))}
                className="w-full accent-petrol cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 italic">
                * Bao gồm: Nhập liệu hóa đơn, trả lời lặp lại câu hỏi khách hàng, soạn email báo giá, tra cứu văn bản.
              </p>
            </div>

            {/* Slider 4: Tỷ lệ AI tự động hóa */}
            <div className="space-y-2 bg-slate-50/70 p-4 rounded-2xl border border-slate-200/70">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-slate-700">Tỷ lệ tác vụ muốn AI tự động hóa:</span>
                <span className="px-3 py-1 bg-signal-teal text-navy rounded-lg font-bold font-mono text-sm">
                  {automationRate}%
                </span>
              </div>
              <input
                type="range"
                min="40"
                max="90"
                step="5"
                value={automationRate}
                onChange={(e) => setAutomationRate(Number(e.target.value))}
                className="w-full accent-signal-teal cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>40% (Mức cơ bản)</span>
                <span>70% (Mức khuyến nghị)</span>
                <span>90% (Tự động hóa toàn diện)</span>
              </div>
            </div>
          </div>

          {/* Results Area (5 Cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-navy via-petrol to-navy rounded-2xl p-6 sm:p-8 text-white flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-signal-teal/15 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-signal-teal flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  Hiệu quả kinh tế dự kiến
                </span>
                <span className="text-[11px] bg-white/10 px-2 py-0.5 rounded text-slate-300">
                  Thời gian thực
                </span>
              </div>

              {/* Stat 1: Tiết kiệm mỗi năm */}
              <div className="space-y-1">
                <span className="text-xs text-slate-300 font-medium">Chi phí doanh nghiệp tiết kiệm mỗi năm:</span>
                <div className="text-3xl sm:text-4xl font-black text-signal-teal font-heading tracking-tight">
                  {(results.yearlySavings / 1000000).toLocaleString("vi-VN", { maximumFractionDigits: 0 })}{" "}
                  <span className="text-lg font-bold text-white">triệu VNĐ</span>
                </div>
                <p className="text-xs text-slate-300">
                  ≈ {(results.monthlySavings / 1000000).toLocaleString("vi-VN", { maximumFractionDigits: 1 })} triệu VNĐ / tháng
                </p>
              </div>

              {/* Stat 2: Số giờ giải phóng */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-xl border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 mb-1">
                    <Clock className="w-3.5 h-3.5 text-signal-teal" />
                    <span>Giải phóng:</span>
                  </div>
                  <div className="text-xl font-black text-white">
                    {results.savedHoursPerMonth.toLocaleString("vi-VN")}
                  </div>
                  <span className="text-[11px] text-slate-300">giờ làm việc / tháng</span>
                </div>

                <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-xl border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    <span>ROI năm đầu:</span>
                  </div>
                  <div className={`text-xl font-black ${results.roiPercentage >= 0 ? "text-emerald-300" : "text-rose-300"}`}>
                    {results.roiPercentage >= 0 ? "+" : ""}
                    {results.roiPercentage.toLocaleString("vi-VN")}%
                  </div>
                  <span className="text-[11px] text-slate-300">{paybackText}</span>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-2 text-xs text-slate-200 pt-2">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-signal-teal shrink-0 mt-0.5" />
                  <span>
                    Chi phí triển khai giả định:{" "}
                    {(results.investment / 1_000_000).toLocaleString("vi-VN")} triệu VNĐ (báo giá thực tế sau khảo sát).
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-signal-teal shrink-0 mt-0.5" />
                  <span>Nhân viên tập trung vào các công việc sáng tạo và tạo ra doanh thu.</span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="relative z-10 pt-6">
              <button
                onClick={handleApplyToContact}
                className="w-full py-3.5 px-4 rounded-xl bg-signal-teal hover:bg-teal-400 text-navy font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Nhận tư vấn triển khai theo số liệu này</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
