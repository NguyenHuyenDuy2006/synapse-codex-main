"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu, X, LogOut, User as UserIcon,
  LayoutDashboard, FolderKanban, Settings, ChevronDown, Users, ClipboardList
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { navigation } from "@/lib/constants";
import { logout, useCurrentUser } from "@/lib/auth";

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAdminMenuOpen, setIsAdminMenuOpen] = useState(false);
  const { user: currentUser } = useCurrentUser();
  const adminMenuRef = useRef<HTMLDivElement>(null);

  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Đóng menu admin khi bấm ra ngoài
    const handleClickOutside = (e: MouseEvent) => {
      if (adminMenuRef.current && !adminMenuRef.current.contains(e.target as Node)) {
        setIsAdminMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    setIsMobileMenuOpen(false);
    await logout();
    router.push("/login");
  };

  // Light frosted header
  const headerBg = isScrolled
    ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80"
    : "bg-white/80 backdrop-blur-md border-b border-slate-100";

  const navLinkClass = "text-slate-700 hover:text-petrol font-medium";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`} role="banner">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* Logo */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className="group transition cursor-pointer"
            aria-label="Synapse Codex — Về trang chủ"
          >
            <Logo variant="horizontal" isDarkBackground={false} />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-4 2xl:gap-6">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-sm font-medium transition ${navLinkClass}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden xl:flex items-center gap-3 whitespace-nowrap">
            {currentUser ? (
              <div className="flex items-center gap-3">
                {/* Admin dropdown */}
                {currentUser.role === "admin" && (
                  <div className="relative" ref={adminMenuRef}>
                    <button
                      onClick={() => setIsAdminMenuOpen((v) => !v)}
                      className="flex items-center gap-1.5 text-sm font-semibold px-3.5 py-2 rounded-lg bg-petrol hover:bg-navy text-white transition"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Admin
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isAdminMenuOpen ? "rotate-180" : ""}`} />
                    </button>

                    {isAdminMenuOpen && (
                      <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-gray-200 rounded-xl shadow-xl z-50 py-1 overflow-hidden">
                        <div className="px-3 py-2 border-b border-gray-100">
                          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Admin Panel</p>
                        </div>
                        <Link
                          href="/admin/consultations"
                          onClick={() => setIsAdminMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-petrol/10 hover:text-petrol transition font-medium"
                        >
                          <Users className="h-4 w-4 text-petrol" />
                          Tư vấn & Học viên
                        </Link>
                        <Link
                          href="/admin/services"
                          onClick={() => setIsAdminMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-petrol/10 hover:text-petrol transition font-medium"
                        >
                          <Settings className="h-4 w-4 text-petrol" />
                          Dịch vụ AI
                        </Link>
                        <Link
                          href="/admin/projects"
                          onClick={() => setIsAdminMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-petrol/10 hover:text-petrol transition font-medium"
                        >
                          <FolderKanban className="h-4 w-4 text-petrol" />
                          Dự án & Quy trình
                        </Link>
                      </div>
                    )}
                  </div>
                )}

                {/* User greeting */}
                <Link
                  href="/tai-khoan"
                  title="Yêu cầu của tôi"
                  className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
                >
                  <UserIcon className="h-4 w-4 text-signal-teal" />
                  <span className="hidden 2xl:inline">Xin chào, <span className="font-bold text-petrol">{currentUser.full_name.trim().split(/\s+/).pop()}</span></span>
                </Link>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  title="Đăng xuất"
                  className="flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden 2xl:inline">Đăng xuất</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="text-xs font-semibold px-3.5 py-2 rounded-lg text-slate-700 hover:text-navy hover:bg-slate-100 transition"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/#contact"
                  className="btn-cta text-xs px-4 py-2.5"
                >
                  Đăng ký tư vấn AI
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Đóng menu" : "Mở menu"}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="xl:hidden absolute left-0 right-0 top-full bg-white border-b border-gray-200 shadow-lg px-6 py-4 space-y-1">
            {/* Nav links */}
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-slate-50 hover:text-petrol transition"
              >
                {item.label}
              </Link>
            ))}

            <div className="border-t border-gray-100 pt-3 mt-3 space-y-2">
              {currentUser ? (
                <>
                  {/* User info */}
                  <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600">
                    <UserIcon className="h-4 w-4 text-signal-teal" />
                    Xin chào, <span className="font-bold text-petrol">{currentUser.full_name || currentUser.username}</span>
                  </div>
                  <Link
                    href="/tai-khoan"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 rounded-lg hover:bg-slate-100"
                  >
                    <ClipboardList className="h-4 w-4 text-petrol" /> Yêu cầu của tôi
                  </Link>

                  {/* Admin links */}
                  {currentUser.role === "admin" && (
                    <div className="bg-petrol/10 border border-petrol/20 rounded-xl p-2 space-y-1">
                      <p className="px-2 py-1 text-xs font-bold text-petrol uppercase tracking-wider">Admin Panel</p>
                      <Link
                        href="/admin/consultations"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-navy hover:bg-petrol/20 transition font-medium"
                      >
                        <Users className="h-4 w-4 text-petrol" /> Tư vấn & Học viên
                      </Link>
                      <Link
                        href="/admin/services"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-navy hover:bg-petrol/20 transition font-medium"
                      >
                        <Settings className="h-4 w-4 text-petrol" /> Dịch vụ AI
                      </Link>
                      <Link
                        href="/admin/projects"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-navy hover:bg-petrol/20 transition font-medium"
                      >
                        <FolderKanban className="h-4 w-4 text-petrol" /> Dự án & Quy trình
                      </Link>
                    </div>
                  )}

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition"
                  >
                    <LogOut className="h-4 w-4" /> Đăng xuất
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/#contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="btn-cta w-full py-2.5 mb-2"
                  >
                    Đăng ký tư vấn AI
                  </Link>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-center py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:border-petrol transition"
                    >
                      Đăng nhập
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-center py-2 text-xs font-semibold bg-petrol hover:bg-navy text-white rounded-lg transition"
                    >
                      Đăng ký
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}