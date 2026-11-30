"use client";

import { Quote } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

const TESTIMONIALS = [
  {
    quote:
      "Trước đây mỗi tháng chúng tôi bỏ lỡ hàng trăm khách hàng nhắn tin ban đêm hoặc cuối tuần. Sau khi triển khai AI Chatbot thông minh của Synapse Codex, khách nhắn lúc nào cũng được trả lời ngay, doanh thu ngoài giờ tăng rõ rệt mà không cần tuyển thêm nhân sự trực đêm.",
    author: "Giám đốc Kinh doanh",
    org: "Chuỗi thương mại & dịch vụ bán lẻ, TP. Hồ Chí Minh",
    tag: "AI Chatbot & CSKH 24/7",
    tagColor: "bg-petrol/10 text-petrol border-petrol/20",
  },
  {
    quote:
      "Kho văn bản và hợp đồng hơn 10 năm của công ty trước đây tìm kiếm rất vất vả. Trợ lý AI tra cứu nội bộ (RAG) do Synapse Codex xây dựng trên máy chủ riêng giúp nhân viên hỏi đáp và tìm thấy căn cứ điều khoản chỉ trong 5 giây. Độ bảo mật và độ chính xác thực sự ấn tượng.",
    author: "Giám đốc Vận hành & Pháp chế",
    org: "Tập đoàn đầu tư & tài chính đa ngành",
    tag: "Trợ lý AI Nội bộ (RAG)",
    tagColor: "bg-navy/10 text-navy border-navy/20",
  },
  {
    quote:
      "Khóa tập huấn AI của Synapse Codex thay đổi hoàn toàn tư duy làm việc của cả công ty. Không lý thuyết suông, giảng viên hướng dẫn nhân sự thực hành Prompt Engineering và tự động hóa báo cáo trên chính dữ liệu thật. Năng suất phòng Marketing và Hành chính tăng gấp 3 lần ngay sau khóa học.",
    author: "Trưởng phòng Nhân sự & Đào tạo",
    org: "Công ty truyền thông & công nghệ số, Cần Thơ",
    tag: "Khóa đào tạo AI Doanh nghiệp",
    tagColor: "bg-signal-teal/15 text-navy border-signal-teal/30",
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-slate-50 border-t border-slate-200 text-navy scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <SectionBadge>Khách hàng nói gì</SectionBadge>
          <h2 className="text-3xl sm:text-4xl font-black text-navy leading-tight tracking-tight mt-4 mb-4 font-heading vietnamese-heading-safe">
            Phản hồi từ{" "}
            <span className="text-petrol">khách hàng và học viên.</span>
          </h2>
          <p className="text-base text-slate-gray leading-relaxed font-normal">
            Một số phản hồi tiêu biểu sau khi triển khai giải pháp và khóa đào tạo.
          </p>
        </div>

        {/* 3 Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-2xl p-7 flex flex-col shadow-sm hover:shadow-md hover:border-petrol/30 transition-all duration-200"
            >
              {/* Tag phân khúc */}
              <span
                className={`self-start text-[11px] font-bold border px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-5 ${t.tagColor}`}
              >
                {t.tag}
              </span>

              {/* Quote icon */}
              <Quote className="h-6 w-6 text-signal-teal/50 mb-3 shrink-0" />

              {/* Quote text */}
              <p className="text-sm text-slate-700 leading-relaxed font-normal flex-1 italic mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="border-t border-slate-100 pt-4">
                <p className="text-sm font-bold text-navy">{t.author}</p>
                <p className="text-xs text-slate-500 mt-0.5">{t.org}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust note */}
        <p className="text-center text-xs text-slate-400 mt-8 max-w-xl mx-auto">
          * Nội dung phản hồi mang tính minh họa trong phạm vi đồ án.
        </p>
      </div>
    </section>
  );
}
