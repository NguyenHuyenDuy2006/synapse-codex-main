import Link from "next/link";
import { FileText, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/lib/constants";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Điều khoản Dịch vụ | Synapse Codex",
  description: "Điều khoản sử dụng dịch vụ và cam kết của Synapse Codex trong quá trình triển khai giải pháp chuyển đổi số.",
};

export default function TermsPage() {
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
            <FileText className="h-5 w-5 text-petrol" />
          </div>
          <div>
            <p className="text-xs font-bold text-petrol uppercase tracking-wider">Pháp lý</p>
            <h1 className="text-2xl font-black text-navy font-heading">Điều khoản Dịch vụ</h1>
          </div>
        </div>

        <p className="text-sm text-slate-500 mb-10 pb-6 border-b border-slate-200">Cập nhật lần cuối: tháng 10/2026 · {siteConfig.legalName}</p>

        <div className="prose prose-sm prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">

          <section>
            <h2 className="text-base font-bold text-navy mb-3">1. Phạm vi dịch vụ</h2>
            <p>Synapse Codex cung cấp dịch vụ tư vấn quy trình (Codex Flow), phát triển phần mềm quản trị (Codex Web), ứng dụng di động (Codex Mobile) và dịch vụ đồng hành sau bàn giao (Codex Care). Phạm vi cụ thể của từng hợp đồng được xác định trong Phụ lục Hợp đồng ký kết giữa hai bên.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">2. Cam kết chất lượng</h2>
            <p>Synapse Codex cam kết: bàn giao sản phẩm đúng tiến độ và đặc tả đã ký duyệt; hỗ trợ kỹ thuật trong suốt thời gian bảo hành (tối thiểu 12–24 tháng tùy hợp đồng); và ở lại đào tạo cho đến khi nhân viên khách hàng tự sử dụng được hệ thống.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">3. Bảo mật thông tin dự án</h2>
            <p>Mọi thông tin về quy trình nội bộ, dữ liệu vận hành, và thông tin kinh doanh của khách hàng đều được bảo mật tuyệt đối theo Thỏa thuận Bảo mật (NDA) ký kết trước khi bắt đầu khảo sát. Synapse Codex không sử dụng thông tin này cho bất kỳ mục đích nào ngoài việc thực hiện dự án.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">4. Quyền sở hữu trí tuệ</h2>
            <p>Sau khi thanh toán đầy đủ, toàn bộ mã nguồn và tài liệu của hệ thống được bàn giao thuộc quyền sở hữu của khách hàng. Synapse Codex có thể giữ lại quyền sử dụng các thành phần thư viện mã nguồn mở (open-source) và framework cơ sở đã được tiết lộ rõ trong đặc tả kỹ thuật.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">5. Thanh toán và hủy hợp đồng</h2>
            <p>Điều khoản thanh toán theo đợt và chính sách hủy hợp đồng được quy định cụ thể trong từng Hợp đồng Kinh tế. Thông thường áp dụng mô hình: đặt cọc khởi đầu — thanh toán theo milestone — và thanh toán cuối sau nghiệm thu.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">6. Giải quyết tranh chấp</h2>
            <p>Mọi tranh chấp phát sinh sẽ được giải quyết trước tiên bằng thương lượng. Nếu không đạt được, tranh chấp sẽ được đưa ra Tòa án Nhân dân có thẩm quyền tại TP. Cần Thơ để giải quyết theo pháp luật Việt Nam.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">7. Liên hệ</h2>
            <p>Mọi câu hỏi về điều khoản dịch vụ: <a href={`mailto:${siteConfig.contact.email}`} className="text-petrol font-semibold hover:underline">{siteConfig.contact.email}</a> · {siteConfig.contact.address}</p>
          </section>

        </div>
      </div>
    </main>
    <Footer />
  </>
  );
}
