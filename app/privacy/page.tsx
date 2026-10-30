import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/lib/constants";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Chính sách Bảo mật Dữ liệu | Synapse Codex",
  description: "Chính sách bảo mật dữ liệu của Synapse Codex — cam kết bảo vệ thông tin khách hàng theo tiêu chuẩn an toàn thông tin Nhà nước.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 min-h-screen bg-paper-white text-navy pt-20">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-petrol hover:text-navy font-medium mb-10 transition">
            <ArrowLeft className="h-4 w-4" /> Về trang chủ
          </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-petrol/10 flex items-center justify-center">
            <ShieldCheck className="h-5 w-5 text-petrol" />
          </div>
          <div>
            <p className="text-xs font-bold text-petrol uppercase tracking-wider">Pháp lý</p>
            <h1 className="text-2xl font-black text-navy font-heading">Chính sách Bảo mật Dữ liệu</h1>
          </div>
        </div>

        <p className="text-sm text-slate-500 mb-10 pb-6 border-b border-slate-200">Cập nhật lần cuối: tháng 10/2026 · Áp dụng cho: {siteConfig.url}</p>

        <div className="prose prose-sm prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">

          <section>
            <h2 className="text-base font-bold text-navy mb-3">1. Thông tin chúng tôi thu thập</h2>
            <p>Khi bạn liên hệ tư vấn hoặc sử dụng dịch vụ của Synapse Codex, chúng tôi có thể thu thập: họ tên, địa chỉ email, số điện thoại, tên tổ chức/đơn vị, và nội dung bài toán vận hành bạn mô tả.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">2. Mục đích sử dụng</h2>
            <p>Thông tin thu thập được sử dụng duy nhất để: phản hồi yêu cầu tư vấn, lập đề xuất giải pháp phù hợp, và cải thiện chất lượng dịch vụ. Chúng tôi không bán, không cho thuê và không chia sẻ thông tin với bên thứ ba vì mục đích thương mại.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">3. Bảo mật thông tin nghiệp vụ</h2>
            <p>Mọi thông tin về quy trình nội bộ, dữ liệu vận hành mà bạn chia sẻ trong quá trình khảo sát đều được bảo mật nghiêm ngặt theo thỏa thuận NDA (Non-Disclosure Agreement) ký kết trước khi bắt đầu dự án. Dữ liệu được mã hóa trong quá trình truyền tải (TLS 1.3) và lưu trữ.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">4. Cookie và phân tích truy cập</h2>
            <p>Website sử dụng cookie kỹ thuật cần thiết để hoạt động. Chúng tôi có thể sử dụng công cụ phân tích ẩn danh (không nhận diện cá nhân) để cải thiện trải nghiệm người dùng.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">5. Quyền của bạn</h2>
            <p>Bạn có quyền yêu cầu truy cập, chỉnh sửa hoặc xóa dữ liệu cá nhân của mình bất kỳ lúc nào bằng cách liên hệ qua email: <a href={`mailto:${siteConfig.contact.email}`} className="text-petrol font-semibold hover:underline">{siteConfig.contact.email}</a></p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">6. Liên hệ về bảo mật</h2>
            <p>Nếu có câu hỏi hoặc khiếu nại về chính sách bảo mật, vui lòng liên hệ: <strong className="text-navy">{siteConfig.contact.email}</strong> hoặc gọi <strong className="text-navy">{siteConfig.contact.phone}</strong>.</p>
          </section>

        </div>
      </div>
    </main>
    <Footer />
  </>
  );
}
