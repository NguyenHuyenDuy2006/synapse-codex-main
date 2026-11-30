"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FolderKanban,
  Settings,
  ArrowLeft,
  ShieldCheck,
  Users,
  LogOut,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { logout, useCurrentUser } from "@/lib/auth";

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return parts.slice(-2).map((p) => p[0]).join("").toUpperCase();
}

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useCurrentUser();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const isProjects = pathname.startsWith("/admin/projects");
  const isServices = pathname.startsWith("/admin/services");
  const isConsultations = pathname.startsWith("/admin/consultations");

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo và các tab quản trị */}
          <div className="flex items-center gap-6 lg:gap-8">
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              title="Về trang chủ Synapse Codex"
            >
              <Logo variant="horizontal" isDarkBackground={false} />
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                <ShieldCheck className="h-3 w-3 text-petrol" />
                Admin
              </span>
            </Link>

            {/* Tab điều hướng */}
            <nav className="flex items-center gap-1">
              <Link
                href="/admin/consultations"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  isConsultations
                    ? "bg-slate-100 text-navy font-semibold shadow-2xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <Users className={`h-4 w-4 ${isConsultations ? "text-petrol" : "text-slate-400"}`} />
                Tư vấn & Học viên
              </Link>

              <Link
                href="/admin/services"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  isServices
                    ? "bg-slate-100 text-navy font-semibold shadow-2xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <Settings className={`h-4 w-4 ${isServices ? "text-petrol" : "text-slate-400"}`} />
                Dịch vụ AI
              </Link>

              <Link
                href="/admin/projects"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  isProjects
                    ? "bg-slate-100 text-navy font-semibold shadow-2xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <FolderKanban className={`h-4 w-4 ${isProjects ? "text-petrol" : "text-slate-400"}`} />
                Dự án & Quy trình
              </Link>
            </nav>
          </div>

          {/* Về website và thông tin người đăng nhập */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-navy hover:bg-slate-100 border border-slate-200 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Xem Website
            </Link>

            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center font-bold text-xs shadow-xs">
                {initials(user?.full_name ?? "Admin")}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-slate-900 leading-tight">{user?.full_name ?? "Admin"}</p>
                <p className="text-[11px] text-slate-500">Quản trị viên</p>
              </div>
              <button
                onClick={handleLogout}
                title="Đăng xuất"
                className="ml-1 rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
