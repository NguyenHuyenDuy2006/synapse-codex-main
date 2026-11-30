"use client";

import { useState } from "react";
import {
  GraduationCap,
  Clock,
  Laptop,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Award,
  Users,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { aiCourses } from "@/lib/constants";
import { SectionBadge } from "@/components/ui/SectionBadge";

export function CoursesSection() {
  const [selectedCourse, setSelectedCourse] = useState<string>(aiCourses[1]?.id || "prompt-engineering");
  const [expandedSyllabus, setExpandedSyllabus] = useState<string | null>(null);

  const activeCourse = aiCourses.find((c) => c.id === selectedCourse) || aiCourses[0];

  const handleRegisterClick = (courseTitle: string) => {
    // Dispatch custom event to select tab and course in contact form
    window.dispatchEvent(
      new CustomEvent("select-course-registration", { detail: { courseTitle } })
    );
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="courses" className="py-24 bg-slate-50/60 text-navy relative overflow-hidden scroll-mt-20 border-t border-slate-200">
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="max-w-3xl mb-14">
          <SectionBadge>Chương trình Đào tạo AI Thực chiến — AI Academy</SectionBadge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy leading-tight tracking-tight mb-5 font-heading vietnamese-heading-safe">
            5 Khóa học AI từ nền tảng đến chuyên sâu,{" "}
            <span className="text-petrol">thiết kế chuẩn theo từng vị trí công việc.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-gray leading-relaxed font-normal">
            Không lý thuyết hàn lâm xa rời thực tế. 100% khóa học tại <strong>Synapse Codex AI Academy</strong> tập trung vào phương pháp "Cầm tay chỉ việc" — học viên thực hành trực tiếp trên bài toán và dữ liệu thực tế của phòng ban mình.
          </p>
        </div>

        {/* Course Tabs Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {aiCourses.map((c) => {
            const isSelected = c.id === selectedCourse;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCourse(c.id)}
                className={`p-3.5 rounded-xl text-left border-2 transition-all flex flex-col justify-between relative ${
                  isSelected
                    ? "bg-navy text-white border-navy shadow-lg shadow-navy/10 scale-[1.02]"
                    : "bg-white text-slate-700 border-slate-200 hover:border-petrol/40 hover:bg-slate-50"
                }`}
              >
                {c.popular && (
                  <span className="absolute -top-2.5 right-3 bg-amber-500 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow-xs">
                    Phổ biến nhất
                  </span>
                )}
                <div className="text-[10px] font-mono font-bold tracking-wider opacity-70 mb-1">
                  {c.code}
                </div>
                <div className="text-xs sm:text-sm font-bold leading-snug mb-2 font-heading">
                  {c.title.split("—")[0]}
                </div>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-md self-start border ${
                    isSelected ? "bg-white/20 text-white border-white/30" : c.badgeColor
                  }`}
                >
                  {c.level}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detailed Course Showcase Card */}
        <div className="bg-white border-2 border-slate-200/90 rounded-3xl card-chamfer-lg p-6 sm:p-10 shadow-sm mb-16">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Cột trái: Thông tin tổng quan khóa học */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`text-xs font-bold border px-3 py-1 rounded-full uppercase tracking-wider ${activeCourse.badgeColor}`}>
                    {activeCourse.level}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    Mã khóa: {activeCourse.code}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-navy font-heading leading-snug">
                  {activeCourse.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  {activeCourse.description}
                </p>
              </div>

              {/* Thông số thời lượng & Hình thức */}
              <div className="grid sm:grid-cols-2 gap-3.5 py-4 border-y border-slate-100">
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                  <div className="w-10 h-10 rounded-lg bg-petrol/10 text-petrol flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Thời lượng</p>
                    <p className="text-xs sm:text-sm font-bold text-navy">{activeCourse.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                  <div className="w-10 h-10 rounded-lg bg-signal-teal/15 text-signal-teal flex items-center justify-center shrink-0">
                    <Laptop className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Hình thức học</p>
                    <p className="text-xs sm:text-sm font-bold text-navy">{activeCourse.format}</p>
                  </div>
                </div>
              </div>

              {/* Đối tượng mục tiêu */}
              <div className="bg-petrol/5 border-l-4 border-petrol p-4 rounded-r-xl">
                <div className="flex items-center gap-2 text-xs font-bold text-petrol uppercase tracking-wider mb-1">
                  <Users className="h-4 w-4" />
                  <span>Đối tượng phù hợp nhất:</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 font-medium">
                  {activeCourse.targetAudience}
                </p>
              </div>

              {/* Mục tiêu & Kết quả đạt được */}
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Kết quả đạt được sau khóa học:
                </p>
                <div className="space-y-2.5">
                  {activeCourse.outcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-signal-teal shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nút đăng ký */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={() => handleRegisterClick(activeCourse.title)}
                  className="btn-cta px-7 py-3.5 text-sm"
                >
                  <GraduationCap className="h-4 w-4" />
                  <span>Đăng ký nhận báo giá &amp; Lịch học</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span className="text-xs text-slate-400 text-center sm:text-left">
                  Ưu đãi 20% cho nhóm đăng ký từ 3 học viên hoặc hợp đồng đào tạo Doanh nghiệp.
                </span>
              </div>
            </div>

            {/* Cột phải: Lộ trình buổi học chi tiết (Syllabus) */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200/90 rounded-2xl p-5 sm:p-6 card-chamfer shadow-xs">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-petrol" />
                  <h4 className="text-sm font-bold text-navy font-heading">
                    Khung chương trình chi tiết ({activeCourse.syllabus.length} buổi)
                  </h4>
                </div>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  Thực hành 80%
                </span>
              </div>

              <div className="space-y-3">
                {activeCourse.syllabus.map((s, idx) => {
                  const isExpanded = expandedSyllabus === `${activeCourse.id}-${idx}`;
                  return (
                    <div
                      key={idx}
                      className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-2xs transition-all hover:border-petrol/40 cursor-pointer"
                      onClick={() =>
                        setExpandedSyllabus(isExpanded ? null : `${activeCourse.id}-${idx}`)
                      }
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-[10px] font-black bg-petrol/10 text-petrol px-2 py-0.5 rounded shrink-0 font-mono">
                            {s.session}
                          </span>
                          <p className="text-xs font-bold text-navy truncate">
                            {s.title}
                          </p>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        )}
                      </div>

                      {isExpanded && (
                        <p className="text-[11px] text-slate-600 mt-2.5 pt-2 border-t border-slate-100 leading-relaxed">
                          {s.content}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Chân thẻ lộ trình */}
              <div className="mt-5 p-3.5 bg-paper-white rounded-xl border border-slate-200 flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1.5 font-medium">
                  <Award className="h-4 w-4 text-amber-500" />
                  Cấp chứng chỉ hoàn thành khóa học
                </span>
                <span className="text-petrol font-bold font-mono">Synapse Codex AI</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dải 4 Cam kết Đào tạo Doanh nghiệp */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
            <div className="w-9 h-9 rounded-xl bg-petrol/10 text-petrol flex items-center justify-center mb-3">
              <Users className="h-4 w-4" />
            </div>
            <h5 className="text-xs sm:text-sm font-bold text-navy mb-1">May đo theo Doanh nghiệp</h5>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Khảo sát nhu cầu nghiệp vụ thực tế trước khi lên giáo án riêng cho từng công ty.
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
            <div className="w-9 h-9 rounded-xl bg-teal-deep/10 text-teal-deep flex items-center justify-center mb-3">
              <Laptop className="h-4 w-4" />
            </div>
            <h5 className="text-xs sm:text-sm font-bold text-navy mb-1">Thực hành trên dữ liệu thật</h5>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              80% thời lượng là bài tập thực chiến, học viên giải quyết công việc tồn đọng ngay tại lớp.
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
            <div className="w-9 h-9 rounded-xl bg-signal-teal/15 text-navy flex items-center justify-center mb-3">
              <Sparkles className="h-4 w-4" />
            </div>
            <h5 className="text-xs sm:text-sm font-bold text-navy mb-1">Tặng bộ 100+ Prompt AI</h5>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Cung cấp trọn bộ thư viện câu lệnh chuẩn hóa và workflow tự động hóa độc quyền.
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
            <div className="w-9 h-9 rounded-xl bg-navy/10 text-navy flex items-center justify-center mb-3">
              <Award className="h-4 w-4" />
            </div>
            <h5 className="text-xs sm:text-sm font-bold text-navy mb-1">Đồng hành sau tốt nghiệp</h5>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Hỗ trợ giải đáp nghiệp vụ và cập nhật các mô hình AI mới nhất liên tục trong 6 tháng.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
