"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { siteConfig, footerLinks } from "@/lib/constants";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleGoToTopOrHome = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-navy text-slate-gray-100 border-t border-navy-700/50" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Top grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">

          {/* Brand */}
          <div className="lg:col-span-2">
            {/* Logo — click về đầu trang chủ */}
            <Link
              href="/"
              onClick={handleGoToTopOrHome}
              aria-label="Synapse Codex — Về đầu trang chủ"
              title="Về đầu trang chủ"
              className="inline-block mb-4 group cursor-pointer transition hover:opacity-95"
            >
              <Logo variant="horizontal" isDarkBackground={true} />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Đối tác chiến lược tư vấn, triển khai giải pháp Trí tuệ Nhân tạo (AI) toàn diện cho doanh nghiệp và cung cấp các chương trình đào tạo AI thực chiến chuẩn hóa năng lực đội ngũ.
            </p>

            {/* Contact mini */}
            <div className="mt-6 space-y-2">
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 text-sm text-gray-400 hover:text-signal-teal transition">
                <Mail className="h-4 w-4 shrink-0" />
                {siteConfig.contact.email}
              </a>
              <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-2 text-sm text-gray-400 hover:text-signal-teal transition">
                <Phone className="h-4 w-4 shrink-0" />
                {siteConfig.contact.phone}
              </a>
              <div className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Nav columns */}
          <nav aria-label="Giải pháp">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider font-heading">Giải pháp</h3>
            <ul className="space-y-2.5">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-signal-teal transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Đào tạo AI">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider font-heading">Đào tạo AI</h3>
            <ul className="space-y-2.5">
              {footerLinks.segments.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-signal-teal transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Công ty">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider font-heading">Công ty</h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-signal-teal transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider + bottom bar */}
        <div className="mt-14 pt-6 border-t border-gray-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {currentYear} {siteConfig.legalName}. Bảo lưu mọi quyền.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {footerLinks.legal.map((link) => (
              <Link key={link.label} href={link.href} className="text-xs text-gray-400 hover:text-signal-teal transition">
                {link.label}
              </Link>
            ))}

            {/* Nút bấm về đầu trang chủ */}
            <Link
              href="/"
              onClick={handleGoToTopOrHome}
              aria-label="Về đầu trang chủ"
              title="Về đầu trang chủ"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-gray-700/80 hover:border-signal-teal bg-white/5 hover:bg-signal-teal/15 text-xs font-semibold text-gray-300 hover:text-signal-teal transition-all group cursor-pointer shadow-xs"
            >
              <span>Về đầu trang chủ</span>
              <span className="w-5 h-5 rounded-md bg-signal-teal/10 text-signal-teal group-hover:bg-signal-teal group-hover:text-navy flex items-center justify-center transition-colors">
                <ArrowUp className="h-3.5 w-3.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Nút nổi (floating) cuộn mượt về đầu trang khi lướt xuống - đặt trên nút Chatbot */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Cuộn về đầu trang"
          title="Cuộn về đầu trang"
          className="fixed bottom-20 right-6 z-40 p-2.5 rounded-full bg-white border border-slate-200 text-slate-600 shadow-md hover:bg-slate-50 hover:text-navy hover:border-petrol transition-all duration-300 hover:scale-105 flex items-center justify-center cursor-pointer group"
        >
          <ArrowUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
          <span className="sr-only">Về đầu trang</span>
        </button>
      )}
    </footer>
  );
}

