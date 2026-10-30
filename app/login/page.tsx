"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, User, AlertCircle, Loader2, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.username.trim() || !formData.password.trim()) {
      setError("Vui lòng điền đầy đủ tài khoản và mật khẩu.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("http://localhost/synapse-codex-main/backend/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.status) {
        localStorage.setItem("user", JSON.stringify(data.user));
        setSuccess("Đăng nhập thành công! Đang chuyển hướng...");
        
        setTimeout(() => {
          if (data.user.role === "admin") {
            router.push("/admin/projects");
          } else {
            router.push("/");
          }
        }, 600);
      } else {
        setError(data.message || "Tài khoản hoặc mật khẩu không chính xác.");
      }
    } catch {
      setError("Không thể kết nối đến máy chủ Backend. Vui lòng kiểm tra lại dịch vụ XAMPP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#01142f] px-4 py-12 text-white relative overflow-hidden">
      {/* Background Synapse Line grid motif */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#14A8AC 1px, transparent 1px), linear-gradient(to right, #046091 1px, transparent 1px), linear-gradient(to bottom, #046091 1px, transparent 1px)`,
          backgroundSize: "40px 40px, 80px 80px, 80px 80px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-petrol/20 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-md space-y-6">
        {/* Nút quay lại trang chủ */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-signal-teal transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Về trang chủ Synapse Codex</span>
        </Link>

        <div className="rounded-2xl border border-slate-700/80 bg-navy/90 p-8 shadow-2xl backdrop-blur-md card-chamfer">
          {/* Logo & Tiêu đề */}
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <Logo variant="horizontal" isDarkBackground={true} />
            </div>
            <h2 className="text-2xl font-black text-white font-heading">Đăng nhập tài khoản</h2>
            <p className="mt-1.5 text-xs text-slate-300">
              Cổng đăng nhập hệ thống quản trị và tác nghiệp số
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300 mb-4">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-300 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{success}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Tên đăng nhập</label>
              <div className="relative mt-1.5">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Nhập tên đăng nhập"
                  className="w-full rounded-xl border border-slate-700 bg-[#01142f]/80 py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-signal-teal focus:outline-none focus:ring-1 focus:ring-signal-teal transition"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Mật khẩu</label>
              <div className="relative mt-1.5">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-700 bg-[#01142f]/80 py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-signal-teal focus:outline-none focus:ring-1 focus:ring-signal-teal transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center rounded-xl bg-teal-deep py-3 font-bold text-sm text-white transition hover:bg-[#0b666a] focus:outline-none focus:ring-2 focus:ring-signal-teal shadow-md hover:shadow-teal-deep/30 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Đăng nhập hệ thống"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            Chưa có tài khoản tác nghiệp?{" "}
            <Link href="/register" className="font-semibold text-signal-teal hover:underline">
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}