"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";
import { useCurrentUser } from "@/lib/auth";

/**
 * Chặn mọi trang /admin/*: chưa đăng nhập thì chuyển sang /login,
 * đăng nhập bằng tài khoản thường thì báo không có quyền.
 * Đây chỉ là lớp bảo vệ giao diện; API PHP vẫn tự kiểm tra quyền admin ở mỗi request.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, loading } = useCurrentUser();

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-petrol" />
      </div>
    );
  }

  if (user.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-6 text-center text-navy">
        <ShieldAlert className="h-12 w-12 text-red-500" />
        <h1 className="text-2xl font-black font-heading">Bạn không có quyền truy cập</h1>
        <p className="max-w-md text-sm text-slate-600">
          Khu vực quản trị chỉ dành cho tài khoản admin. Bạn đang đăng nhập bằng tài khoản{" "}
          <strong>{user.username}</strong>.
        </p>
        <Link
          href="/"
          className="rounded-xl bg-teal-deep px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0b666a]"
        >
          Về trang chủ
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
