"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Building2,
  GraduationCap,
  Send,
  Loader2,
  Sparkles,
} from "lucide-react";
import { siteConfig, aiCourses } from "@/lib/constants";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { api, errorMessage } from "@/lib/api";
import { useCurrentUser } from "@/lib/auth";

// Danh sách dự phòng khi chưa tải được dịch vụ từ CSDL
const FALLBACK_SERVICES = [
  "AI Chatbot CSKH & Tư vấn bán hàng 24/7",
  "Tự động hóa quy trình nghiệp vụ bằng AI (AI Automation)",
  "Phân tích dữ liệu & Báo cáo thông minh (AI Analytics)",
  "Trợ lý AI tra cứu tri thức nội bộ (Enterprise RAG)",
  "AI Marketing & Sáng tạo nội dung đa phương tiện",
  "Tư vấn kiến trúc & Tích hợp AI theo yêu cầu (Custom AI)",
];

export function ContactSection() {
  const [formType, setFormType] = useState<"solution" | "course">("solution");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [serviceOptions, setServiceOptions] = useState<string[]>(FALLBACK_SERVICES);
  const [selectedService, setSelectedService] = useState(FALLBACK_SERVICES[0]);
  const [selectedCourse, setSelectedCourse] = useState(aiCourses[1]?.title || aiCourses[0].title);
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formError, setFormError] = useState("");
  const { user } = useCurrentUser();

  // Đã đăng nhập thì điền sẵn họ tên và email (chỉ làm một lần cho mỗi tài khoản)
  const [prefilledFor, setPrefilledFor] = useState<number | null>(null);
  if (user && prefilledFor !== user.id) {
    setPrefilledFor(user.id);
    setFullName((v) => v || user.full_name);
    setEmail((v) => v || user.email);
  }

  // Lấy danh sách dịch vụ hiện có trong CSDL
  useEffect(() => {
    api<{ status: boolean; data: { title: string }[] }>("read.php")
      .then((res) => {
        const titles = res.data.map((s) => s.title);
        if (titles.length > 0) {
          setServiceOptions(titles);
          setSelectedService((cur) => (titles.includes(cur) ? cur : titles[0]));
        }
      })
      .catch(() => {});
  }, []);

  // Lắng nghe sự kiện từ CourseSection khi người dùng nhấn "Đăng ký khóa học này"
  useEffect(() => {
    const handleCourseSelect = (e: Event) => {
      const customEvent = e as CustomEvent<{ courseTitle: string }>;
      if (customEvent.detail?.courseTitle) {
        setFormType("course");
        setSubmitSuccess(false);
        setSelectedCourse(customEvent.detail.courseTitle);
      }
    };

    // Nút "Yêu cầu tư vấn dịch vụ này" ở mục Dịch vụ
    const handleServiceSelect = (e: Event) => {
      const title = (e as CustomEvent<{ serviceTitle: string }>).detail?.serviceTitle;
      if (title) {
        setFormType("solution");
        setSubmitSuccess(false);
        setServiceOptions((opts) => (opts.includes(title) ? opts : [title, ...opts]));
        setSelectedService(title);
      }
    };
    // Nút "Nhận tư vấn theo số liệu này" ở ROI Calculator
    const handleRoiApply = (e: Event) => {
      const roiNote = (e as CustomEvent<{ note: string }>).detail?.note;
      if (roiNote) {
        setFormType("solution");
        setSubmitSuccess(false);
        setNote(roiNote);
      }
    };
    window.addEventListener("select-course-registration", handleCourseSelect);
    window.addEventListener("select-service-consultation", handleServiceSelect);
    window.addEventListener("roi-apply", handleRoiApply);
    return () => {
      window.removeEventListener("select-course-registration", handleCourseSelect);
      window.removeEventListener("select-service-consultation", handleServiceSelect);
      window.removeEventListener("roi-apply", handleRoiApply);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError("");

    try {
      await api("submit_consultation.php", {
        full_name: fullName,
        phone,
        email,
        company,
        type: formType,
        service_or_course: formType === "solution" ? selectedService : selectedCourse,
        note,
      });
      setSubmitSuccess(true);
    } catch (err) {
      setFormError(errorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50/70 text-navy scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main CTA Card */}
        <div className="bg-white border-2 border-slate-200/90 text-navy rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden card-chamfer-lg shadow-xl">
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-deep via-petrol to-signal-teal"
          />

          {/* Section Header */}
          <div className="max-w-3xl mb-10">
            <SectionBadge variant="teal-deep" className="mb-4">
              Tư vấn Giải pháp &amp; Đăng ký Đào tạo AI
            </SectionBadge>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy leading-tight mb-4 font-heading">
              Sẵn sàng ứng dụng AI vào doanh nghiệp của bạn?
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Hãy để lại thông tin hoặc chọn khóa học bạn quan tâm. Chuyên gia Synapse Codex AI sẽ trực tiếp phân tích bài toán và liên hệ tư vấn trong vòng <span className="text-navy font-bold">24 giờ làm việc</span>.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Cột trái: Form tương tác trực tiếp */}
            <div className="lg:col-span-7 bg-slate-50/80 border border-slate-200 rounded-2xl p-6 sm:p-8 card-chamfer shadow-xs">
              {/* Tabs chuyển đổi Form */}
              <div className="flex rounded-xl bg-slate-200/70 p-1 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setFormType("solution");
                    setSubmitSuccess(false);
                  }}
                  className={`flex-1 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 ${
                    formType === "solution"
                      ? "bg-white text-navy shadow-sm"
                      : "text-slate-600 hover:text-navy"
                  }`}
                >
                  <Building2 className="h-4 w-4 text-petrol" />
                  <span>Tư vấn Giải pháp Doanh nghiệp</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFormType("course");
                    setSubmitSuccess(false);
                  }}
                  className={`flex-1 py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 ${
                    formType === "course"
                      ? "bg-white text-navy shadow-sm"
                      : "text-slate-600 hover:text-navy"
                  }`}
                >
                  <GraduationCap className="h-4 w-4 text-signal-teal" />
                  <span>Đăng ký Khóa học AI</span>
                </button>
              </div>

              {submitSuccess ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-navy font-heading">
                    Gửi yêu cầu thành công!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Cảm ơn bạn <strong>{fullName}</strong>. Chúng tôi đã nhận yêu cầu và sẽ liên hệ qua số <strong>{phone}</strong> trong vòng 24 giờ làm việc.
                  </p>
                  {user && (
                    <Link href="/tai-khoan" className="block text-xs font-semibold text-teal-deep hover:underline">
                      Theo dõi trạng thái ở trang Yêu cầu của tôi
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      setSubmitSuccess(false);
                      setFullName(user?.full_name ?? "");
                      setPhone("");
                      setEmail(user?.email ?? "");
                      setCompany("");
                      setNote("");
                    }}
                    className="inline-flex items-center gap-2 text-xs font-bold text-petrol hover:underline pt-2"
                  >
                    Gửi thêm yêu cầu khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Họ và tên <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ví dụ: Nguyễn Văn An"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-navy focus:outline-hidden focus:ring-2 focus:ring-petrol/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Số điện thoại <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        pattern="(0|\+84)[0-9 .\-]{9,13}"
                        title="Số điện thoại bắt đầu bằng 0 hoặc +84, gồm 10–11 chữ số"
                        placeholder="Ví dụ: 0912 345 678"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-navy focus:outline-hidden focus:ring-2 focus:ring-petrol/50"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email liên hệ <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="Ví dụ: an.nguyen@company.vn"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-navy focus:outline-hidden focus:ring-2 focus:ring-petrol/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        {formType === "solution" ? "Tên Doanh nghiệp / Tổ chức" : "Đơn vị công tác / Trường"}
                      </label>
                      <input
                        type="text"
                        placeholder="Ví dụ: Công ty Cổ phần ABC"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-navy focus:outline-hidden focus:ring-2 focus:ring-petrol/50"
                      />
                    </div>
                  </div>

                  {/* Mục chọn dịch vụ hoặc khóa học */}
                  {formType === "solution" ? (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Giải pháp AI quan tâm:
                      </label>
                      <select
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-navy focus:outline-hidden focus:ring-2 focus:ring-petrol/50 font-medium"
                      >
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Khóa đào tạo AI muốn đăng ký:
                      </label>
                      <select
                        value={selectedCourse}
                        onChange={(e) => setSelectedCourse(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-navy focus:outline-hidden focus:ring-2 focus:ring-petrol/50 font-medium"
                      >
                        {aiCourses.map((c) => (
                          <option key={c.id} value={c.title}>
                            [{c.code}] {c.title} ({c.level})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {formType === "solution"
                        ? "Mô tả bài toán hoặc nhu cầu vận hành hiện tại:"
                        : "Ghi chú thêm (Số lượng học viên, mong muốn riêng):"}
                    </label>
                    <textarea
                      name="note"
                      rows={3}
                      placeholder={
                        formType === "solution"
                          ? "Ví dụ: Bên mình cần tự động hóa phân loại email và tích hợp chatbot trả lời fanpage ngoài giờ..."
                          : "Ví dụ: Cần đào tạo cho 15 nhân viên phòng Marketing & Hành chính tại văn phòng công ty..."
                      }
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-navy focus:outline-hidden focus:ring-2 focus:ring-petrol/50 leading-relaxed"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-rose-600 font-medium">{formError}</p>
                  )}

                  {/* Nút gửi */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-cta w-full py-3.5 text-xs sm:text-sm justify-center shadow-md cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Đang gửi yêu cầu...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>
                            {formType === "solution"
                              ? "GỬI YÊU CẦU TƯ VẤN MIỄN PHÍ"
                              : "ĐĂNG KÝ NHẬN LỊCH HỌC & BÁO GIÁ"}
                          </span>
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-slate-400 text-center mt-2">
                      Thông tin của bạn chỉ dùng để liên hệ tư vấn.
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Cột phải: Thông tin liên hệ trực tiếp & Cam kết */}
            <div className="lg:col-span-5 space-y-6">
              {/* 3 Cam kết bảo chứng */}
              <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 space-y-3.5 card-chamfer shadow-xs">
                <h4 className="text-xs font-bold text-petrol uppercase tracking-wider font-heading">
                  Cam kết dịch vụ từ Synapse Codex AI
                </h4>
                <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-signal-teal shrink-0 mt-0.5" />
                    <span>Khảo sát bài toán &amp; đánh giá AI Readiness hoàn toàn miễn phí.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-signal-teal shrink-0 mt-0.5" />
                    <span>Cam kết bảo mật 100% dữ liệu doanh nghiệp và ký kết thỏa thuận NDA.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="h-4 w-4 text-signal-teal shrink-0 mt-0.5" />
                    <span>Bản thử nghiệm PoC chứng minh hiệu quả thực tế trong vòng 2 tuần.</span>
                  </div>
                </div>
              </div>

              {/* Thông tin trực tiếp */}
              <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 space-y-4 card-chamfer shadow-xs">
                <h4 className="text-xs font-bold text-navy uppercase tracking-wider font-heading border-b border-slate-200 pb-2.5 flex items-center justify-between">
                  <span>Kênh liên hệ trực tiếp</span>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    SLA Phản hồi 24h
                  </span>
                </h4>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0 mt-0.5 text-petrol">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400 font-medium">Email ban chuyên gia</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-navy hover:text-petrol font-semibold transition"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0 mt-0.5 text-petrol">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400 font-medium">Hotline tư vấn nhanh</p>
                      <a
                        href={`tel:${siteConfig.contact.phone}`}
                        className="text-navy hover:text-petrol font-bold transition"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0 mt-0.5 text-petrol">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400 font-medium">Trụ sở làm việc</p>
                      <p className="text-slate-700 font-medium leading-relaxed">
                        {siteConfig.contact.address}
                      </p>
                    </div>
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
