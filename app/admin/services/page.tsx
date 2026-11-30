"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Layers,
  Settings,
  Database,
} from "lucide-react";
import { AdminNav } from "@/components/layout/AdminNav";
import { api, errorMessage } from "@/lib/api";
import { SERVICE_ICONS, ServiceIcon } from "@/lib/serviceIcons";

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
  pain_point: string | null;
  roi: string | null;
}

const EMPTY_FORM = { title: "", description: "", icon: "workflow", features: "", pain_point: "", roi: "" };

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState<boolean | null>(null);
  
  // State quản lý Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ServiceItem | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  // Form State
  const [formData, setFormData] = useState(EMPTY_FORM);

  // Thông báo toast
  const showNotify = (type: "success" | "error", msg: string) => {
    setNotification({ type, msg });
    setTimeout(() => setNotification(null), 3000);
  };

  // 1. Tải danh sách dịch vụ từ backend
  const loadServices = useCallback(
    () =>
      api<{ status: boolean; data: ServiceItem[] }>("read.php")
        .then((res) => {
          setServices(res.data);
          setConnected(true);
        })
        .catch((err) => {
          setConnected(false);
          setNotification({ type: "error", msg: errorMessage(err) });
        })
        .finally(() => setLoading(false)),
    []
  );

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  const fetchServices = () => {
    setLoading(true);
    loadServices();
  };

  // 2. Mở Modal Thêm mới
  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData(EMPTY_FORM);
    setIsModalOpen(true);
  };

  // 3. Mở Modal Chỉnh sửa
  const handleOpenEdit = (item: ServiceItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      description: item.description,
      icon: item.icon,
      features: item.features.join("\n"),
      pain_point: item.pain_point ?? "",
      roi: item.roi ?? "",
    });
    setIsModalOpen(true);
  };

  // 4. Đóng Modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  // 5. Xử lý Thêm / Sửa khi Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      showNotify("error", "Vui lòng điền đầy đủ tiêu đề và mô tả.");
      return;
    }

    setSubmitting(true);
    const isEdit = !!editingItem;
    try {
      await api(
        isEdit ? "update_service.php" : "create_service.php",
        isEdit ? { id: editingItem.id, ...formData } : formData
      );
      showNotify("success", isEdit ? "Cập nhật dịch vụ thành công!" : "Thêm dịch vụ mới thành công!");
      handleCloseModal();
      fetchServices();
    } catch (err) {
      showNotify("error", errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  // 6. Xử lý Xóa dịch vụ
  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Bạn có chắc chắn muốn xóa dịch vụ "${title}" không?`)) {
      return;
    }

    try {
      await api("delete_service.php", { id });
      showNotify("success", "Đã xóa dịch vụ.");
      fetchServices();
    } catch (err) {
      showNotify("error", errorMessage(err));
    }
  };

  const totalFeatures = services.reduce((acc, item) => acc + item.features.length, 0);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col font-sans">
      <AdminNav />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tiêu đề trang */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <Link href="/" className="hover:text-petrol transition">
                Trang chủ
              </Link>
              <span>/</span>
              <span className="text-slate-700">Quản trị</span>
              <span>/</span>
              <span className="text-petrol font-semibold">Phân hệ & Dịch vụ</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy font-heading tracking-tight">
              Quản lý Phân hệ & Dịch vụ
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Cấu hình các gói giải pháp, phân hệ phần mềm và tính năng hiển thị trên trang chủ
            </p>
          </div>

          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy hover:bg-[#033575] text-white px-4 py-2.5 text-sm font-semibold shadow-xs transition cursor-pointer shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Thêm dịch vụ mới</span>
          </button>
        </div>

        {/* Thẻ số liệu */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Tổng phân hệ</span>
              <Settings className="h-4 w-4 text-slate-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-navy font-heading">{services.length}</span>
              <span className="text-xs text-slate-500">dịch vụ đang cấu hình</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Tính năng nghiệp vụ</span>
              <Layers className="h-4 w-4 text-slate-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-navy font-heading">{totalFeatures}</span>
              <span className="text-xs text-slate-500">tính năng chi tiết</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Kết nối cơ sở dữ liệu</span>
              <Database className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="flex items-center gap-2">
              {connected === null ? (
                <span className="text-xs text-slate-500">Đang kiểm tra...</span>
              ) : connected ? (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Đã kết nối
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  Mất kết nối
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Thông báo */}
        {notification && (
          <div
            className={`flex items-center gap-3 p-4 mb-6 rounded-xl border shadow-xs animate-in fade-in duration-200 ${
              notification.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-rose-50 border-rose-200 text-rose-800"
            }`}
          >
            {notification.type === "success" ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
            )}
            <span className="text-sm font-medium">{notification.msg}</span>
          </div>
        )}

        {/* Bảng dịch vụ */}
        <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 text-slate-500">
              <Loader2 className="h-7 w-7 animate-spin text-petrol mb-3" />
              <p className="text-sm">Đang tải danh mục dịch vụ từ cơ sở dữ liệu...</p>
            </div>
          ) : services.length === 0 ? (
            <div className="text-center py-20 p-8">
              <Settings className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800 mb-1">Chưa có dịch vụ nào</h3>
              <p className="text-sm text-slate-500 mb-5 max-w-sm mx-auto">
                Cơ sở dữ liệu đang trống. Hãy thêm dịch vụ đầu tiên để hiển thị lên hệ thống Synapse Codex.
              </p>
              <button
                onClick={handleOpenAdd}
                className="inline-flex items-center gap-2 rounded-lg bg-navy text-white px-4 py-2 text-sm font-semibold hover:bg-[#033575] transition shadow-xs"
              >
                <Plus className="h-4 w-4" /> Thêm dịch vụ đầu tiên
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-700">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold tracking-wider">
                  <tr>
                    <th className="py-3.5 px-6 w-20">Mã</th>
                    <th className="py-3.5 px-6 min-w-[240px]">Tên Dịch vụ & Phân hệ</th>
                    <th className="py-3.5 px-6 min-w-[320px]">Mô tả giải pháp</th>
                    <th className="py-3.5 px-6 w-36">Tính năng</th>
                    <th className="py-3.5 px-6 text-center w-28">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {services.map((item) => {
                    const featureCount = item.features.length;

                    return (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-4 px-6 font-mono text-xs text-slate-400 font-semibold">
                          #{String(item.id).padStart(2, "0")}
                        </td>

                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200/80 flex items-center justify-center shrink-0">
                              <ServiceIcon name={item.icon} className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="font-bold text-slate-900 leading-snug">
                                {item.title}
                              </p>
                              <span className="text-[11px] text-slate-400 font-mono">
                                icon: {item.icon}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-6 text-xs text-slate-600 leading-relaxed max-w-md">
                          <span className="line-clamp-2">{item.description}</span>
                        </td>

                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                            {featureCount} tính năng
                          </span>
                        </td>

                        <td className="py-4 px-6">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => handleOpenEdit(item)}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:text-petrol hover:border-petrol hover:bg-petrol/5 transition cursor-pointer"
                              title="Chỉnh sửa dịch vụ"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(item.id, item.title)}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-300 hover:bg-rose-50 transition cursor-pointer"
                              title="Xóa dịch vụ"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Modal Thêm / Sửa dịch vụ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-heading">
                  {editingItem ? "Chỉnh sửa dịch vụ" : "Thêm dịch vụ mới"}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Điền các thông số dịch vụ để hiển thị trong hệ thống
                </p>
              </div>
              <button
                onClick={handleCloseModal}
                className="text-slate-400 hover:text-slate-700 transition p-1 rounded-md hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Tiêu đề dịch vụ <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Tư vấn & Tối ưu Quy trình Vận hành"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 px-3.5 text-sm text-slate-900 placeholder-slate-400 focus:border-petrol focus:outline-hidden focus:ring-1 focus:ring-petrol transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Loại biểu tượng (Icon)
                </label>
                <select
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 px-3.5 text-sm text-slate-900 focus:border-petrol focus:outline-hidden focus:ring-1 focus:ring-petrol transition"
                >
                  {SERVICE_ICONS.map((icon) => (
                    <option key={icon.value} value={icon.value}>
                      {icon.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Mô tả giải pháp <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Mô tả giá trị thực tế giải pháp đem lại cho khách hàng..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 px-3.5 text-sm text-slate-900 placeholder-slate-400 focus:border-petrol focus:outline-hidden focus:ring-1 focus:ring-petrol transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Vấn đề khách hàng đang gặp
                </label>
                <textarea
                  rows={2}
                  placeholder="Ví dụ: Khách nhắn tin ngoài giờ không ai trả lời, rớt đơn nhiều..."
                  value={formData.pain_point}
                  onChange={(e) => setFormData({ ...formData, pain_point: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 px-3.5 text-sm text-slate-900 placeholder-slate-400 focus:border-petrol focus:outline-hidden focus:ring-1 focus:ring-petrol transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Hiệu quả mang lại
                </label>
                <input
                  type="text"
                  maxLength={255}
                  placeholder="Ví dụ: Phản hồi dưới 2 giây · Tăng doanh số ngoài giờ"
                  value={formData.roi}
                  onChange={(e) => setFormData({ ...formData, roi: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 px-3.5 text-sm text-slate-900 placeholder-slate-400 focus:border-petrol focus:outline-hidden focus:ring-1 focus:ring-petrol transition"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Tính năng nghiệp vụ
                  </label>
                  <span className="text-[11px] text-slate-400">1 tính năng mỗi dòng</span>
                </div>
                <textarea
                  rows={4}
                  placeholder={"Hiểu tiếng Việt tự nhiên\nKết nối dữ liệu kho hàng\nChuyển cho nhân viên khi cần"}
                  value={formData.features}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 px-3.5 font-sans text-sm text-slate-900 placeholder-slate-400 focus:border-petrol focus:outline-hidden focus:ring-1 focus:ring-petrol transition"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-navy hover:bg-[#033575] px-5 py-2 text-sm font-bold text-white transition disabled:opacity-50 shadow-xs"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingItem ? "Lưu thay đổi" : "Thêm mới"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}