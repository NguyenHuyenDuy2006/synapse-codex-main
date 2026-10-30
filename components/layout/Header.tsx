"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu, X, LogOut, User as UserIcon,
  LayoutDashboard, FolderKanban, Settings, ChevronDown,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { navigation } from "@/lib/constants";

interface UserProfile {
  id?: number;
  username?: string;
  full_name?: string;
  role?: string;
}

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAdminMenuOpen, setIsAdminMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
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

    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try { setCurrentUser(JSON.parse(storedUser)); } catch { /* ignore */ }
    }

    // Close admin dropdown on outside click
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

  const handleLogout = () => {
    localStorage.removeItem("user");
    setCurrentUser(null);
    setIsMobileMenuOpen(false);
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
          <nav className="hidden lg:flex items-center gap-7">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${navLinkClass}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-3">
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
                          href="/admin/projects"
                          onClick={() => setIsAdminMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-petrol/10 hover:text-petrol transition"
                        >
                          <FolderKanban className="h-4 w-4 text-petrol" />
                          Quản lý Dự án
                        </Link>
                        <Link
                          href="/admin/services"
                          onClick={() => setIsAdminMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-petrol/10 hover:text-petrol transition"
                        >
                          <Settings className="h-4 w-4 text-petrol" />
                          Quản lý Dịch vụ
                        </Link>
                      </div>
                    )}
                  </div>
                )}

                {/* User greeting */}
                <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <UserIcon className="h-4 w-4 text-signal-teal" />
                  <span>Xin chào, <span className="font-bold text-petrol">{currentUser.full_name || currentUser.username}</span></span>
                </div>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition"
                >
                  <LogOut className="h-4 w-4" />
                  Đăng xuất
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
                <a
                  href="/#contact"
                  className="btn-cta text-xs px-4 py-2.5"
                >
                  Đặt lịch tư vấn quy trình
                </a>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Đóng menu" : "Mở menu"}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute left-0 right-0 top-full bg-white border-b border-gray-200 shadow-lg px-6 py-4 space-y-1">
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

                  {/* Admin links */}
                  {currentUser.role === "admin" && (
                    <div className="bg-petrol/10 border border-petrol/20 rounded-xl p-2 space-y-1">
                      <p className="px-2 py-1 text-xs font-bold text-petrol uppercase tracking-wider">Admin Panel</p>
                      <Link
                        href="/admin/projects"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-navy hover:bg-petrol/20 transition"
                      >
                        <FolderKanban className="h-4 w-4 text-petrol" /> Quản lý Dự án
                      </Link>
                      <Link
                        href="/admin/services"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-navy hover:bg-petrol/20 transition"
                      >
                        <Settings className="h-4 w-4 text-petrol" /> Quản lý Dịch vụ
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
                  <a
                    href="/#contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="btn-cta w-full py-2.5 mb-2"
                  >
                    Đặt lịch tư vấn quy trình
                  </a>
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