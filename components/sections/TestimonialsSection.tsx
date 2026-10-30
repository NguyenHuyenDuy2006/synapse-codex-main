"use client";

import { Quote } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";

const TESTIMONIALS = [
  {
    quote:
      "Trước đây mỗi hồ sơ mất 4–5 ngày luân chuyển giữa các phòng. Sau khi triển khai Codex Web, chúng tôi xử lý xong trong ngày — và lãnh đạo có thể ký duyệt ngay trên điện thoại khi đi công tác. Đây là điều chưa bao giờ xảy ra trước đó.",
    author: "Lãnh đạo phụ trách cải cách hành chính",
    org: "UBND cấp Huyện, Đồng bằng sông Cửu Long",
    tag: "Khối Cơ quan Nhà nước",
    tagColor: "bg-navy/10 text-navy border-navy/20",
  },
  {
    quote:
      "Chúng tôi đã thử 2 phần mềm khác trước đó — nhân viên đều không chịu dùng vì quá phức tạp so với cách họ làm việc thực tế. Synapse Codex làm điều ngược lại: họ ngồi cùng đội của chúng tôi 3 ngày, hiểu hết cách chúng tôi vận hành, rồi mới thiết kế. Kết quả là tỷ lệ nhân viên tự sử dụng đạt 94% chỉ sau 2 tuần.",
    author: "Giám đốc Vận hành",
    org: "Tập đoàn dịch vụ đa chi nhánh, TP. Hồ Chí Minh",
    tag: "Khối Doanh nghiệp",
    tagColor: "bg-petrol/10 text-petrol border-petrol/20",
  },
  {
    quote:
      "Điều tôi đánh giá cao nhất không phải phần mềm — mà là họ ở lại đào tạo từng nhóm nhân viên cho đến khi mọi người thực sự biết dùng. Hầu hết nhà thầu CNTT bàn giao xong là biến mất. Synapse Codex thì không.",
    author: "Trưởng phòng Công nghệ thông tin",
    org: "Sở chuyên môn, khu vực miền Tây",
    tag: "Khối Cơ quan Nhà nước",
    tagColor: "bg-navy/10 text-navy border-navy/20",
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
            Kết quả thực tế từ{" "}
            <span className="text-petrol">người dùng hệ thống.</span>
          </h2>
          <p className="text-base text-slate-gray leading-relaxed font-normal">
            Chúng tôi bảo mật danh tính khách hàng theo thỏa thuận NDA — nhưng câu chuyện
            vận hành là thật, số liệu là thật.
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
          * Danh tính khách hàng được ẩn theo thỏa thuận NDA. Tham khảo đầy đủ hồ sơ năng
          lực và danh sách khách hàng thực tế qua buổi tư vấn.
        </p>
      </div>
    </section>
  );
}
