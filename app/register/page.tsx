"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, User, Mail, ShieldCheck, AlertCircle, Loader2, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { api, errorMessage } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    full_name: "",
    password: "",
    confirm_password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.full_name || !formData.password) {
      setError("Vui lòng điền đầy đủ các thông tin bắt buộc.");
      return;
    }

    if (!/^[a-zA-Z0-9_]{4,30}$/.test(formData.username)) {
      setError("Tên đăng nhập gồm 4–30 ký tự: chữ không dấu, số hoặc dấu gạch dưới.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Mật khẩu phải chứa ít nhất 6 ký tự.");
      return;
    }

    if (formData.password !== formData.confirm_password) {
      setError("Mật khẩu xác nhận không trùng khớp.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await api("register.php", {
        username: formData.username,
        email: formData.email,
        full_name: formData.full_name,
        password: formData.password,
      });
      setSuccess("Đăng ký thành công! Đang chuyển đến trang Đăng nhập...");
      setTimeout(() => router.push("/login"), 800);
    } catch (err) {
      setError(errorMessage(err));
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
            <h2 className="text-2xl font-black text-white font-heading">Đăng ký tài khoản</h2>
            <p className="mt-1.5 text-xs text-slate-300">
              Tạo tài khoản tác nghiệp và quản lý quy trình số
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

          <form className="space-y-3.5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="full_name" className="text-xs font-bold text-slate-300 uppercase tracking-wider">Họ và tên</label>
              <input
                id="full_name"
                name="full_name"
                type="text"
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Nguyễn Văn A"
                className="mt-1 w-full rounded-xl border border-slate-700 bg-[#01142f]/80 py-2.5 px-3 text-sm text-white placeholder-slate-500 focus:border-signal-teal focus:outline-none focus:ring-1 focus:ring-signal-teal transition"
              />
            </div>

            <div>
              <label htmlFor="username" className="text-xs font-bold text-slate-300 uppercase tracking-wider">Tên đăng nhập</label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Chữ cái viết liền không dấu"
                  className="w-full rounded-xl border border-slate-700 bg-[#01142f]/80 py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-signal-teal focus:outline-none focus:ring-1 focus:ring-signal-teal transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="text-xs font-bold text-slate-300 uppercase tracking-wider">Email liên hệ</label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@domain.com"
                  className="w-full rounded-xl border border-slate-700 bg-[#01142f]/80 py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-signal-teal focus:outline-none focus:ring-1 focus:ring-signal-teal transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="text-xs font-bold text-slate-300 uppercase tracking-wider">Mật khẩu</label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Tối thiểu 6 ký tự"
                  className="w-full rounded-xl border border-slate-700 bg-[#01142f]/80 py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-signal-teal focus:outline-none focus:ring-1 focus:ring-signal-teal transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="confirm_password" className="text-xs font-bold text-slate-300 uppercase tracking-wider">Xác nhận mật khẩu</label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <input
                  id="confirm_password"
                  name="confirm_password"
                  type="password"
                  value={formData.confirm_password}
                  onChange={handleChange}
                  placeholder="Nhập lại mật khẩu trên"
                  className="w-full rounded-xl border border-slate-700 bg-[#01142f]/80 py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-signal-teal focus:outline-none focus:ring-1 focus:ring-signal-teal transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-3 flex w-full items-center justify-center rounded-xl bg-teal-deep py-3 font-bold text-sm text-white transition hover:bg-[#0b666a] focus:outline-none focus:ring-2 focus:ring-signal-teal shadow-md hover:shadow-teal-deep/30 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Đăng ký tài khoản"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            Đã có tài khoản tác nghiệp?{" "}
            <Link href="/login" className="font-semibold text-signal-teal hover:underline">
              Đăng nhập ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}