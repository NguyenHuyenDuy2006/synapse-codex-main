"use client";

import { useCallback, useEffect, useState, useMemo } from "react";
import {
  Users,
  Search,
  Filter,
  RefreshCw,
  Trash2,
  CheckCircle2,
  Clock,
  CheckCircle,
  PhoneCall,
  Mail,
  Building,
  GraduationCap,
  Sparkles,
  AlertCircle,
  Loader2,
  Calendar,
  Printer,
  Eye,
  X,
  FileSpreadsheet
} from "lucide-react";
import { AdminNav } from "@/components/layout/AdminNav";
import { api, errorMessage } from "@/lib/api";

interface Consultation {
  id: number;
  full_name: string;
  phone: string;
  email: string;
  company: string | null;
  type: "solution" | "course";
  service_or_course: string;
  note: string | null;
  status: "new" | "contacted" | "done";
  created_at: string;
}

export default function AdminConsultationsPage() {
  const [items, setItems] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "solution" | "course">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "new" | "contacted" | "done">("all");
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [notification, setNotification] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  
  // State xem & in phiếu
  const [selectedRecord, setSelectedRecord] = useState<Consultation | null>(null);

  const notify = (type: "success" | "error", msg: string) => {
    setNotification({ type, msg });
    setTimeout(() => setNotification(null), 3000);
  };

  const loadConsultations = useCallback(
    () =>
      api<{ status: boolean; data: Consultation[] }>("get_consultations.php")
        .then((res) => setItems(res.data))
        .catch((err) => setNotification({ type: "error", msg: errorMessage(err) }))
        .finally(() => setLoading(false)),
    []
  );

  useEffect(() => {
    loadConsultations();
  }, [loadConsultations]);

  const fetchConsultations = () => {
    setLoading(true);
    loadConsultations();
  };

  const handleStatusChange = async (id: number, newStatus: Consultation["status"]) => {
    setUpdatingId(id);
    try {
      await api("update_consultation.php", { id, status: newStatus });
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item)));
      setSelectedRecord((rec) => (rec && rec.id === id ? { ...rec, status: newStatus } : rec));
      notify("success", "Cập nhật trạng thái thành công!");
    } catch (err) {
      notify("error", errorMessage(err));
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Bạn có chắc chắn muốn xóa đăng ký của "${name}" không?`)) return;
    try {
      await api("delete_consultation.php", { id });
      setItems((prev) => prev.filter((item) => item.id !== id));
      setSelectedRecord((rec) => (rec?.id === id ? null : rec));
      notify("success", "Đã xóa đăng ký.");
    } catch (err) {
      notify("error", errorMessage(err));
    }
  };

  // Xuất file CSV (Tương thích Microsoft Excel với UTF-8 BOM)
  const handleExportCSV = () => {
    if (items.length === 0) {
      alert("Không có dữ liệu để xuất file!");
      return;
    }

    const headers = ["STT", "Họ và tên", "Số điện thoại", "Email", "Công ty / Đơn vị", "Loại yêu cầu", "Dịch vụ / Khóa học", "Ghi chú chi tiết", "Trạng thái", "Thời gian gửi"];
    
    const rows = items.map((item, index) => [
      index + 1,
      `"${(item.full_name || "").replace(/"/g, '""')}"`,
      `"${item.phone || ""}"`,
      `"${item.email || ""}"`,
      `"${(item.company || "").replace(/"/g, '""')}"`,
      item.type === "course" ? "Đăng ký Khóa học" : "Tư vấn Giải pháp",
      `"${(item.service_or_course || "").replace(/"/g, '""')}"`,
      `"${(item.note || "").replace(/"/g, '""')}"`,
      item.status === "new" ? "Mới (Chờ phản hồi)" : item.status === "contacted" ? "Đã liên hệ" : "Hoàn thành",
      `"${item.created_at || ""}"`
    ]);

    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(r => r.join(","))].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `DS_DangKy_SynapseCodex_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered Items
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        item.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.service_or_course?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = typeFilter === "all" || item.type === typeFilter;
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [items, searchTerm, typeFilter, statusFilter]);

  // Statistics
  const stats = useMemo(() => {
    return {
      total: items.length,
      newCount: items.filter((i) => i.status === "new").length,
      contactedCount: items.filter((i) => i.status === "contacted").length,
      doneCount: items.filter((i) => i.status === "done").length,
      courseCount: items.filter((i) => i.type === "course").length,
      solutionCount: items.filter((i) => i.type === "solution").length,
    };
  }, [items]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <AdminNav />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-navy flex items-center gap-2.5">
              <Users className="w-7 h-7 text-petrol" />
              Quản lý Yêu cầu Tư vấn & Đăng ký Học viên
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Hệ thống tiếp nhận, phân loại và chuyển đổi khách hàng tiềm năng AI
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold transition shadow-xs"
              title="Xuất dữ liệu mở bằng Microsoft Excel"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Xuất Excel (CSV)
            </button>

            <button
              onClick={fetchConsultations}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-white text-slate-700 hover:text-navy border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition shadow-xs"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-petrol" : ""}`} />
              Làm mới
            </button>
          </div>
        </div>

        {/* Notifications */}
        {notification && (
          <div
            className={`mb-6 p-4 rounded-xl flex items-center gap-3 border text-sm font-medium transition animate-in fade-in ${
              notification.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-rose-50 border-rose-200 text-rose-800"
            }`}
          >
            {notification.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            )}
            <span>{notification.msg}</span>
          </div>
        )}

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Tổng yêu cầu
              </span>
              <span className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 text-xs font-bold">
                {stats.total}
              </span>
            </div>
            <p className="text-2xl font-extrabold text-navy mt-2">{stats.total}</p>
            <p className="text-xs text-slate-400 mt-1">
              {stats.solutionCount} tư vấn · {stats.courseCount} khóa học
            </p>
          </div>

          <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200/80 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                Chờ phản hồi (Mới)
              </span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <p className="text-2xl font-extrabold text-amber-900 mt-2">{stats.newCount}</p>
            <p className="text-xs text-amber-600 mt-1">Cần liên hệ sớm</p>
          </div>

          <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-200/80 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Đang xử lý / Đã liên hệ
              </span>
              <PhoneCall className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-2xl font-extrabold text-blue-900 mt-2">{stats.contactedCount}</p>
            <p className="text-xs text-blue-600 mt-1">Đã kết nối qua Zalo/Phone</p>
          </div>

          <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-200/80 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Hoàn tất
              </span>
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-extrabold text-emerald-900 mt-2">{stats.doneCount}</p>
            <p className="text-xs text-emerald-600 mt-1">Đã chốt hợp đồng / Nhập học</p>
          </div>
        </div>

        {/* Filters and search bar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs mb-6 flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm theo họ tên, SĐT, email, công ty, dịch vụ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-petrol/20 focus:border-petrol"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-600">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span>Loại:</span>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as "all" | "solution" | "course")}
                className="bg-transparent font-medium text-navy focus:outline-none cursor-pointer"
              >
                <option value="all">Tất cả</option>
                <option value="solution">Tư vấn Giải pháp</option>
                <option value="course">Đăng ký Khóa học</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-600">
              <span>Trạng thái:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as "all" | "new" | "contacted" | "done")}
                className="bg-transparent font-medium text-navy focus:outline-none cursor-pointer"
              >
                <option value="all">Tất cả</option>
                <option value="new">Mới</option>
                <option value="contacted">Đã liên hệ</option>
                <option value="done">Hoàn thành</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin text-petrol mb-3" />
              <p className="text-sm font-medium">Đang tải danh sách đăng ký...</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="py-16 text-center text-slate-500">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-base font-semibold text-slate-700">Chưa có dữ liệu nào</p>
              <p className="text-sm text-slate-400 mt-1 max-w-sm mx-auto">
                Khi khách hàng gửi form tại trang chủ hoặc đăng ký khóa học, thông tin sẽ xuất hiện tại đây.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4 w-12 text-center">#</th>
                    <th className="py-3.5 px-4">Khách hàng / Học viên</th>
                    <th className="py-3.5 px-4">Liên hệ</th>
                    <th className="py-3.5 px-4">Loại yêu cầu</th>
                    <th className="py-3.5 px-4">Dịch vụ / Khóa học</th>
                    <th className="py-3.5 px-4 min-w-[180px]">Ghi chú</th>
                    <th className="py-3.5 px-4">Thời gian</th>
                    <th className="py-3.5 px-4">Trạng thái</th>
                    <th className="py-3.5 px-4 text-center w-24">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredItems.map((item, index) => (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3.5 px-4 text-center text-xs font-bold text-slate-400">
                        {index + 1}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900">{item.full_name}</div>
                        {item.company ? (
                          <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                            <Building className="w-3 h-3 text-slate-400 shrink-0" />
                            <span>{item.company}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400 italic">Cá nhân</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="space-y-0.5 text-xs">
                          {item.phone && (
                            <div className="flex items-center gap-1.5 text-slate-700 font-mono">
                              <PhoneCall className="w-3 h-3 text-petrol shrink-0" />
                              <a href={`tel:${item.phone}`} className="hover:underline">
                                {item.phone}
                              </a>
                            </div>
                          )}
                          {item.email && (
                            <div className="flex items-center gap-1.5 text-slate-500">
                              <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                              <a href={`mailto:${item.email}`} className="hover:underline truncate max-w-[150px]">
                                {item.email}
                              </a>
                            </div>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        {item.type === "course" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                            <GraduationCap className="w-3 h-3" />
                            Học viên AI
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                            <Sparkles className="w-3 h-3" />
                            Giải pháp DN
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 font-medium text-slate-800 text-xs">
                        {item.service_or_course || (
                          <span className="text-slate-400 italic">Tư vấn tổng quan</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        {item.note ? (
                          <div className="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100 line-clamp-2 max-w-xs" title={item.note}>
                            {item.note}
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400 italic">Không có ghi chú</span>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>
                            {item.created_at
                              ? new Date(item.created_at).toLocaleString("vi-VN", {
                                  day: "2-digit",
                                  month: "2-digit",
                                  year: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })
                              : "—"}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="relative">
                          {updatingId === item.id ? (
                            <div className="flex items-center gap-1 text-xs text-slate-500 py-1">
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-petrol" />
                              <span>Lưu...</span>
                            </div>
                          ) : (
                            <select
                              value={item.status}
                              onChange={(e) =>
                                handleStatusChange(
                                  item.id,
                                  e.target.value as "new" | "contacted" | "done"
                                )
                              }
                              className={`text-xs font-semibold rounded-lg px-2.5 py-1 border focus:outline-none cursor-pointer transition ${
                                item.status === "new"
                                  ? "bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100"
                                  : item.status === "contacted"
                                  ? "bg-blue-50 text-blue-800 border-blue-300 hover:bg-blue-100"
                                  : "bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100"
                              }`}
                            >
                              <option value="new">🟡 Mới</option>
                              <option value="contacted">🔵 Đã liên hệ</option>
                              <option value="done">🟢 Hoàn tất</option>
                            </select>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          {/* Nút Xem chi tiết & In phiếu */}
                          <button
                            onClick={() => setSelectedRecord(item)}
                            title="Xem chi tiết & In phiếu tiếp nhận"
                            className="p-1.5 text-slate-500 hover:text-petrol hover:bg-slate-100 rounded-lg transition"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Nút Xóa */}
                          <button
                            onClick={() => handleDelete(item.id, item.full_name)}
                            title="Xóa bản ghi này"
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* MODAL XEM CHI TIẾT & IN PHIẾU TIẾP NHẬN */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 bg-navy/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8">
            {/* Header Dialog */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-petrol/10 text-petrol flex items-center justify-center font-bold text-sm">
                  #{selectedRecord.id}
                </span>
                <div>
                  <h3 className="text-base font-bold text-navy">Phiếu Tiếp nhận Yêu cầu Dịch vụ AI</h3>
                  <p className="text-xs text-slate-400">Mã hồ sơ: SC-AI-{String(selectedRecord.id).padStart(5, "0")}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  In phiếu
                </button>
                <button
                  onClick={() => setSelectedRecord(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chi tiết nội dung phiếu */}
            <div className="space-y-4 text-sm text-slate-700">
              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    Họ và tên khách hàng:
                  </span>
                  <p className="font-bold text-slate-900 text-base">{selectedRecord.full_name}</p>
                </div>

                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    Công ty / Tổ chức:
                  </span>
                  <p className="font-semibold text-slate-800">{selectedRecord.company || "Khách hàng cá nhân"}</p>
                </div>

                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    Số điện thoại:
                  </span>
                  <p className="font-mono font-medium text-slate-800">{selectedRecord.phone}</p>
                </div>

                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    Email liên hệ:
                  </span>
                  <p className="font-medium text-slate-800">{selectedRecord.email || "Chưa cung cấp"}</p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                      Hạng mục quan tâm:
                    </span>
                    <p className="font-bold text-petrol mt-0.5">{selectedRecord.service_or_course}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    selectedRecord.type === "course" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"
                  }`}>
                    {selectedRecord.type === "course" ? "🎓 Đào tạo AI" : "🏢 Giải pháp DN"}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    Nội dung ghi chú & Bài toán cụ thể:
                  </span>
                  <div className="p-3 bg-white rounded-lg border border-slate-200 text-slate-800 leading-relaxed text-xs">
                    {selectedRecord.note || "Không có ghi chú thêm."}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-200/60">
                  <span>Thời gian tiếp nhận: {selectedRecord.created_at}</span>
                  <span className="font-medium">
                    Tình trạng:{" "}
                    <strong className={selectedRecord.status === "new" ? "text-amber-600" : selectedRecord.status === "contacted" ? "text-blue-600" : "text-emerald-600"}>
                      {selectedRecord.status === "new" ? "Chờ liên hệ" : selectedRecord.status === "contacted" ? "Đã liên hệ" : "Đã hoàn thành"}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Footer Modal */}
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
