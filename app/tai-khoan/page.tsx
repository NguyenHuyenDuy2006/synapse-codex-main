"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, ClipboardList, GraduationCap, Loader2, Mail, Plus, User } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { api, errorMessage } from "@/lib/api";
import { useCurrentUser } from "@/lib/auth";

interface MyRequest {
  id: number;
  type: "solution" | "course";
  service_or_course: string;
  note: string | null;
  status: "new" | "contacted" | "done";
  created_at: string;
}

const STATUS_LABEL: Record<MyRequest["status"], { text: string; cls: string }> = {
  new: { text: "Đang chờ liên hệ", cls: "bg-amber-50 text-amber-700 border-amber-200" },
  contacted: { text: "Đã liên hệ", cls: "bg-blue-50 text-blue-700 border-blue-200" },
  done: { text: "Hoàn thành", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
};

function formatDateTime(value: string) {
  const d = new Date(value.replace(" ", "T"));
  return Number.isNaN(d.getTime()) ? value : d.toLocaleString("vi-VN");
}

export default function MyAccountPage() {
  const router = useRouter();
  const { user, loading } = useCurrentUser();
  const [requests, setRequests] = useState<MyRequest[]>([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    api<{ status: boolean; data: MyRequest[] }>("my_consultations.php")
      .then((res) => setRequests(res.data))
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setFetching(false));
  }, [loading, user, router]);

  return (
    <>
      <Header />
      <main className="flex-1 bg-slate-50 pt-28 pb-20 text-navy">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-petrol">Tài khoản</p>
              <h1 className="mt-1 text-3xl font-black font-heading">Yêu cầu của tôi</h1>
              <p className="mt-1 text-sm text-slate-600">
                Theo dõi trạng thái các yêu cầu tư vấn và đăng ký khóa học bạn đã gửi.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-teal-deep px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0b666a] sm:self-auto"
            >
              <Plus className="h-4 w-4" /> Gửi yêu cầu mới
            </Link>
          </div>

          {user && (
            <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-slate-200 bg-white p-5 text-sm">
              <span className="flex items-center gap-2 font-bold">
                <User className="h-4 w-4 text-petrol" /> {user.full_name}
              </span>
              <span className="flex items-center gap-2 text-slate-600">
                <Mail className="h-4 w-4 text-petrol" /> {user.email}
              </span>
              <span className="text-slate-500">Tên đăng nhập: {user.username}</span>
            </div>
          )}

          {loading || fetching ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-7 w-7 animate-spin text-petrol" />
            </div>
          ) : error ? (
            <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>
          ) : requests.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <ClipboardList className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 font-bold">Bạn chưa gửi yêu cầu nào</p>
              <p className="mt-1 text-sm text-slate-500">
                Yêu cầu gửi từ form liên hệ khi đang đăng nhập (hoặc cùng email) sẽ hiện ở đây.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {requests.map((r) => {
                const status = STATUS_LABEL[r.status];
                return (
                  <li key={r.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 rounded-lg bg-petrol/10 p-2 text-petrol">
                          {r.type === "course" ? (
                            <GraduationCap className="h-4 w-4" />
                          ) : (
                            <Building2 className="h-4 w-4" />
                          )}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-slate-500">
                            {r.type === "course" ? "Đăng ký khóa học" : "Tư vấn giải pháp"} · #{r.id}
                          </p>
                          <p className="font-bold">{r.service_or_course}</p>
                          {r.note && <p className="mt-1 text-sm text-slate-600">{r.note}</p>}
                        </div>
                      </div>
                      <span className={`rounded-full border px-3 py-1 text-xs font-bold ${status.cls}`}>
                        {status.text}
                      </span>
                    </div>
                    <p className="mt-3 text-xs text-slate-400">Gửi lúc {formatDateTime(r.created_at)}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
