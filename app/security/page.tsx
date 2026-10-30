import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/lib/constants";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Cam kết An toàn Thông tin | Synapse Codex",
  description: "Cam kết an toàn thông tin và tiêu chuẩn bảo mật trong triển khai giải pháp phần mềm của Synapse Codex.",
};

export default function SecurityPage() {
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
            <Lock className="h-5 w-5 text-petrol" />
          </div>
          <div>
            <p className="text-xs font-bold text-petrol uppercase tracking-wider">Pháp lý</p>
            <h1 className="text-2xl font-black text-navy font-heading">Cam kết An toàn Thông tin</h1>
          </div>
        </div>

        <p className="text-sm text-slate-500 mb-10 pb-6 border-b border-slate-200">Cập nhật lần cuối: tháng 10/2026 · Áp dụng cho toàn bộ dự án triển khai bởi Synapse Codex</p>

        <div className="prose prose-sm prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">

          <section>
            <h2 className="text-base font-bold text-navy mb-3">1. Nguyên tắc thiết kế bảo mật</h2>
            <p>Toàn bộ giải pháp Synapse Codex tuân thủ nguyên tắc <strong className="text-navy">Security by Design</strong>: bảo mật được tích hợp từ giai đoạn thiết kế kiến trúc, không phải vá sau khi hoàn thành. Mọi điểm kết nối dữ liệu đều được kiểm tra, mã hóa và kiểm soát phân quyền.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">2. Tiêu chuẩn kỹ thuật áp dụng</h2>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>Mã hóa dữ liệu truyền tải: <strong className="text-navy">TLS 1.3</strong></li>
              <li>Mã hóa dữ liệu lưu trữ: AES-256</li>
              <li>Xác thực đa yếu tố (2FA/MFA) cho tài khoản quản trị</li>
              <li>Phân quyền theo vai trò (RBAC — Role-Based Access Control)</li>
              <li>Nhật ký kiểm toán (Audit Log) bất biến cho mọi thao tác quan trọng</li>
              <li>Tích hợp chữ ký số SmartCA / Token theo tiêu chuẩn Bộ TT&TT</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">3. Tuân thủ quy định pháp luật</h2>
            <p>Synapse Codex cam kết tuân thủ đầy đủ:</p>
            <ul className="list-disc list-inside space-y-2 text-sm mt-3">
              <li>Luật An toàn thông tin mạng 2015 và Nghị định 85/2016/NĐ-CP</li>
              <li>Luật Giao dịch điện tử 2023</li>
              <li>Đề án 06/CP về phát triển ứng dụng dân cư và định danh điện tử</li>
              <li>Nghị quyết 57-NQ/TW về phát triển khoa học và công nghệ</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">4. Quy trình ứng phó sự cố</h2>
            <p>Trong trường hợp phát hiện lỗ hổng bảo mật hoặc sự cố, Synapse Codex cam kết thông báo cho khách hàng trong vòng <strong className="text-navy">4 giờ</strong> và có biện pháp xử lý tạm thời trong vòng <strong className="text-navy">24 giờ</strong>.</p>
          </section>

          <section>
            <h2 className="text-base font-bold text-navy mb-3">5. Báo cáo lỗ hổng bảo mật</h2>
            <p>Nếu bạn phát hiện lỗ hổng trong hệ thống, vui lòng báo cáo có trách nhiệm qua: <a href={`mailto:${siteConfig.contact.email}`} className="text-petrol font-semibold hover:underline">{siteConfig.contact.email}</a></p>
          </section>

        </div>
      </div>
    </main>
    <Footer />
  </>
  );
}
