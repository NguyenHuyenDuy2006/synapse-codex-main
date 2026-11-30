"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Plus,
  X,
  Loader2,
  ArrowLeft,
  Calendar,
  Trash2,
  Pencil,
  AlertCircle,
  CheckCircle2,
  Clock,
  UserCircle2,
  ListTodo,
  Flame,
  SearchCheck,
  XCircle,
  Inbox,
  BarChart3,
} from "lucide-react";
import { AdminNav } from "@/components/layout/AdminNav";
import { api, errorMessage } from "@/lib/api";

type TaskStatus = "task" | "assign" | "doing" | "review" | "error" | "done";

interface TaskItem {
  id: number;
  project_id: number;
  assigned_to: number;
  assignee_name: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  progress: number;
  due_date: string | null;
}

interface Project {
  id: number;
  name: string;
  description: string | null;
}

interface Member {
  id: number;
  username: string;
  full_name: string;
}

// Luồng làm việc: Chờ xử lý → Đã giao → Đang làm → Chờ duyệt → Hoàn thành.
// Ở bước Chờ duyệt, task không đạt chuyển sang "Cần sửa", sửa xong quay lại "Đang làm".
const COLUMNS: {
  key: TaskStatus;
  label: string;
  icon: React.ReactNode;
  headerBg: string;
  headerText: string;
  topBar: string;
  badge: string;
}[] = [
  { key: "task", label: "Chờ xử lý", icon: <ListTodo className="h-4 w-4" />, headerBg: "bg-gray-100", headerText: "text-gray-700", topBar: "bg-gray-400", badge: "bg-gray-200 text-gray-600" },
  { key: "assign", label: "Đã giao", icon: <UserCircle2 className="h-4 w-4" />, headerBg: "bg-blue-50", headerText: "text-blue-700", topBar: "bg-blue-400", badge: "bg-blue-100 text-blue-600" },
  { key: "doing", label: "Đang làm", icon: <Flame className="h-4 w-4" />, headerBg: "bg-orange-50", headerText: "text-orange-700", topBar: "bg-orange-400", badge: "bg-orange-100 text-orange-600" },
  { key: "review", label: "Chờ duyệt", icon: <SearchCheck className="h-4 w-4" />, headerBg: "bg-purple-50", headerText: "text-purple-700", topBar: "bg-purple-400", badge: "bg-purple-100 text-purple-600" },
  { key: "error", label: "Cần sửa", icon: <XCircle className="h-4 w-4" />, headerBg: "bg-red-50", headerText: "text-red-700", topBar: "bg-red-500", badge: "bg-red-100 text-red-600" },
  { key: "done", label: "Hoàn thành", icon: <CheckCircle2 className="h-4 w-4" />, headerBg: "bg-green-50", headerText: "text-green-700", topBar: "bg-green-500", badge: "bg-green-100 text-green-700" },
];

/** Các bước chuyển hợp lệ từ mỗi trạng thái (nút hiển thị trên thẻ task). */
const TRANSITIONS: Record<TaskStatus, { to: TaskStatus; label: string; primary?: boolean; danger?: boolean }[]> = {
  task: [{ to: "assign", label: "Giao việc", primary: true }],
  assign: [
    { to: "task", label: "Hoãn" },
    { to: "doing", label: "Bắt đầu", primary: true },
  ],
  doing: [
    { to: "assign", label: "Tạm dừng" },
    { to: "review", label: "Gửi duyệt", primary: true },
  ],
  review: [
    { to: "error", label: "Không đạt", danger: true },
    { to: "done", label: "Duyệt", primary: true },
  ],
  error: [{ to: "doing", label: "Sửa lại", primary: true }],
  done: [{ to: "review", label: "Mở lại" }],
};

const AVATAR_COLORS = ["bg-indigo-500", "bg-rose-500", "bg-teal-500", "bg-amber-500", "bg-violet-500", "bg-cyan-500"];

const EMPTY_FORM = { title: "", description: "", assigned_to: "", due_date: "", progress: 0 };

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-");
  return `${d}/${m}/${y}`;
}

function isOverdue(task: TaskItem): boolean {
  if (!task.due_date || task.status === "done") return false;
  const today = new Date().toISOString().slice(0, 10);
  return task.due_date < today;
}

export default function KanbanBoardPage() {
  const params = useParams();
  const projectId = Number(params?.id);

  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [toast, setToast] = useState("");

  // Modal dùng chung cho tạo mới và chỉnh sửa
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskItem | null>(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([
      api<{ status: boolean; project: Project; data: TaskItem[] }>(`get_tasks.php?project_id=${projectId}`),
      api<{ status: boolean; data: Member[] }>("get_users.php"),
    ])
      .then(([resTasks, resUsers]) => {
        setProject(resTasks.project);
        setTasks(resTasks.data);
        setMembers(resUsers.data);
      })
      .catch((err) => setLoadError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [projectId]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const replaceTask = (updated: TaskItem) =>
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));

  // Chuyển trạng thái: chỉ cập nhật giao diện sau khi server lưu thành công
  const moveTask = async (task: TaskItem, to: TaskStatus) => {
    try {
      const res = await api<{ status: boolean; data: TaskItem }>("update_task.php", { id: task.id, status: to });
      replaceTask(res.data);
    } catch (err) {
      showToast(errorMessage(err));
    }
  };

  const handleDelete = async (task: TaskItem) => {
    if (!confirm(`Xóa task "${task.title}"?`)) return;
    try {
      await api("delete_task.php", { id: task.id });
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    } catch (err) {
      showToast(errorMessage(err));
    }
  };

  const openCreate = () => {
    setEditingTask(null);
    setFormData(EMPTY_FORM);
    setFormError("");
    setIsModalOpen(true);
  };

  const openEdit = (task: TaskItem) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description ?? "",
      assigned_to: String(task.assigned_to),
      due_date: task.due_date ?? "",
      progress: task.progress,
    });
    setFormError("");
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");
    try {
      if (editingTask) {
        const res = await api<{ status: boolean; data: TaskItem }>("update_task.php", {
          id: editingTask.id,
          ...formData,
          assigned_to: Number(formData.assigned_to),
        });
        replaceTask(res.data);
      } else {
        const res = await api<{ status: boolean; data: TaskItem }>("create_task.php", {
          project_id: projectId,
          title: formData.title,
          description: formData.description,
          assigned_to: Number(formData.assigned_to),
          due_date: formData.due_date,
        });
        setTasks((prev) => [res.data, ...prev]);
      }
      setIsModalOpen(false);
    } catch (err) {
      setFormError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  // Thống kê
  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.status === "done").length;
  const totalProgress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
  const colorOf = (userId: number) => {
    const idx = members.findIndex((m) => m.id === userId);
    return AVATAR_COLORS[(idx >= 0 ? idx : 0) % AVATAR_COLORS.length];
  };
  const memberStats = members
    .map((m) => {
      const own = tasks.filter((t) => t.assigned_to === m.id);
      const done = own.filter((t) => t.status === "done").length;
      return {
        ...m,
        total: own.length,
        done,
        percent: own.length > 0 ? Math.round((done / own.length) * 100) : 0,
        color: colorOf(m.id),
      };
    })
    .filter((m) => m.total > 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
          <p className="text-sm text-gray-500">Đang tải bảng công việc...</p>
        </div>
      </div>
    );
  }

  if (loadError || !project) {
    return (
      <div className="min-h-screen bg-[#f8fafc]">
        <AdminNav />
        <div className="mx-auto max-w-xl px-6 py-20 text-center">
          <AlertCircle className="mx-auto h-10 w-10 text-red-500" />
          <p className="mt-3 font-semibold text-slate-800">{loadError || "Không tìm thấy dự án."}</p>
          <Link href="/admin/projects" className="mt-4 inline-block text-sm font-semibold text-petrol hover:underline">
            ← Về danh sách dự án
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans">
      <AdminNav />

      {/* Thanh tiêu đề dự án */}
      <div className="bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-screen-2xl mx-auto px-6 py-3.5 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <Link
              href="/admin/projects"
              className="flex items-center gap-1 text-slate-600 hover:text-petrol transition font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Dự án
            </Link>
            <span className="text-slate-300">/</span>
            <span className="font-bold text-slate-900 text-sm font-heading">{project.name}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2.5 bg-slate-100 border border-slate-200/80 rounded-full px-3.5 py-1 text-xs">
              <div className="w-20 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-petrol rounded-full transition-all duration-500" style={{ width: `${totalProgress}%` }} />
              </div>
              <span className="text-slate-600 font-medium">
                {doneTasks}/{totalTasks} xong
              </span>
              <span className="font-bold text-petrol">{totalProgress}%</span>
            </div>

            <button
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 bg-navy hover:bg-[#033575] text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition shadow-xs"
            >
              <Plus className="h-4 w-4" />
              Thêm task
            </button>
          </div>
        </div>
      </div>

      {toast && (
        <div className="fixed right-6 top-20 z-50 flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm text-red-700 shadow-lg">
          <AlertCircle className="h-4 w-4" /> {toast}
        </div>
      )}

      {/* Bảng Kanban */}
      <div className="overflow-x-auto px-6 pt-6 pb-4 flex-1">
        <div className="inline-flex gap-4 min-w-max pb-4 items-start">
          {COLUMNS.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.key);

            return (
              <div key={col.key} className="flex flex-col w-[260px] shrink-0">
                <div className={`rounded-xl ${col.headerBg} mb-3 overflow-hidden`}>
                  <div className={`h-1 ${col.topBar} w-full`} />
                  <div className="px-4 py-3 flex items-center justify-between">
                    <div className={`flex items-center gap-2 font-semibold text-sm ${col.headerText}`}>
                      {col.icon}
                      {col.label}
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${col.badge}`}>{colTasks.length}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 min-h-[100px]">
                  {colTasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl py-8 text-gray-400 text-xs gap-1">
                      <Inbox className="h-5 w-5" />
                      Trống
                    </div>
                  ) : (
                    colTasks.map((task) => {
                      const overdue = isOverdue(task);
                      return (
                        <div
                          key={task.id}
                          className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 group"
                        >
                          <div className="flex items-start justify-between gap-2 px-3 pt-3">
                            <h3 className="text-sm font-semibold text-gray-800 leading-snug">{task.title}</h3>
                            <div className="flex shrink-0 transition sm:opacity-0 sm:group-hover:opacity-100">
                              <button
                                onClick={() => openEdit(task)}
                                title="Sửa task"
                                className="p-1 rounded text-gray-400 hover:text-petrol hover:bg-slate-100"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleDelete(task)}
                                title="Xóa task"
                                className="p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="px-3 pb-3 pt-1.5">
                            {task.description && (
                              <p className="text-xs text-gray-500 line-clamp-2 mb-3">{task.description}</p>
                            )}

                            <div className="flex items-center gap-2 mb-2">
                              <div
                                className={`h-6 w-6 rounded-full ${colorOf(task.assigned_to)} flex items-center justify-center text-[10px] font-bold text-white shrink-0`}
                              >
                                {getInitials(task.assignee_name)}
                              </div>
                              <span className="text-xs text-gray-500 truncate">{task.assignee_name}</span>
                            </div>

                            {task.due_date && (
                              <div className={`flex items-center gap-1 text-xs mb-2 ${overdue ? "text-red-500 font-semibold" : "text-gray-400"}`}>
                                {overdue ? <AlertCircle className="h-3.5 w-3.5 shrink-0" /> : <Clock className="h-3.5 w-3.5 shrink-0" />}
                                <span>
                                  {overdue ? "Quá hạn: " : "Hạn: "}
                                  {formatDate(task.due_date)}
                                </span>
                              </div>
                            )}

                            {/* Tiến độ */}
                            <div className="mb-3 flex items-center gap-2">
                              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                                <div className="h-full rounded-full bg-petrol" style={{ width: `${task.progress}%` }} />
                              </div>
                              <span className="text-[11px] font-semibold text-gray-500">{task.progress}%</span>
                            </div>

                            {/* Nút chuyển trạng thái */}
                            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-gray-100">
                              {TRANSITIONS[task.status].map((tr) => (
                                <button
                                  key={tr.to}
                                  onClick={() => moveTask(task, tr.to)}
                                  className={`px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                                    tr.danger
                                      ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
                                      : tr.primary
                                        ? "bg-indigo-50 border-indigo-200 text-indigo-600 hover:bg-indigo-100"
                                        : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                                  }`}
                                >
                                  {tr.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tiến độ từng thành viên */}
      <div className="px-6 pb-10">
        <div className="max-w-screen-2xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-bold text-gray-700 mb-5 flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-petrol" /> Tiến độ thành viên
          </h2>

          {memberStats.length === 0 ? (
            <p className="text-sm text-gray-500">Chưa có task nào được giao.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {memberStats.map((member) => (
                <div key={member.id} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className={`h-10 w-10 rounded-full ${member.color} flex items-center justify-center text-sm font-bold text-white shrink-0`}>
                    {getInitials(member.full_name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-semibold text-gray-700 truncate">{member.full_name}</span>
                      <span className="text-xs text-gray-400 shrink-0 ml-2">
                        <span className="font-bold text-green-600">{member.done}</span>/{member.total} task
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className={`h-full ${member.color} rounded-full transition-all duration-700`} style={{ width: `${member.percent}%` }} />
                    </div>
                    <div className="text-right text-xs font-bold text-indigo-600 mt-0.5">{member.percent}%</div>
                  </div>
                </div>
              ))}

              <div className="sm:col-span-2 lg:col-span-3 mt-2 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-gray-700">Tổng tiến độ dự án</span>
                  <span className="text-sm font-bold text-indigo-600">
                    {doneTasks}/{totalTasks} task &bull; {totalProgress}%
                  </span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                  <div className="h-full bg-indigo-500 rounded-full transition-all duration-700" style={{ width: `${totalProgress}%` }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal tạo / sửa task */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-xl border border-gray-100">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-800">{editingTask ? "Sửa task" : "Tạo task mới"}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
              <div>
                <label htmlFor="task-title" className="block text-sm font-medium text-gray-700 mb-1">
                  Tiêu đề <span className="text-red-500">*</span>
                </label>
                <input
                  id="task-title"
                  type="text"
                  required
                  maxLength={255}
                  placeholder="Ví dụ: Thiết kế trang đăng nhập"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="task-assignee" className="block text-sm font-medium text-gray-700 mb-1">
                  Người thực hiện <span className="text-red-500">*</span>
                </label>
                <select
                  id="task-assignee"
                  required
                  value={formData.assigned_to}
                  onChange={(e) => setFormData({ ...formData, assigned_to: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
                >
                  <option value="">-- Chọn thành viên --</option>
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.full_name} ({m.username})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="task-desc" className="block text-sm font-medium text-gray-700 mb-1">
                  Mô tả công việc
                </label>
                <textarea
                  id="task-desc"
                  rows={3}
                  placeholder="Chi tiết nội dung cần thực hiện..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                />
              </div>

              <div>
                <label htmlFor="task-due" className="block text-sm font-medium text-gray-700 mb-1">
                  <Calendar className="inline h-3.5 w-3.5 mr-1 text-gray-400" />
                  Hạn hoàn thành
                </label>
                <input
                  id="task-due"
                  type="date"
                  value={formData.due_date}
                  onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              {editingTask && editingTask.status !== "done" && (
                <div>
                  <label htmlFor="task-progress" className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                    <span>Tiến độ</span>
                    <span className="font-bold text-petrol">{formData.progress}%</span>
                  </label>
                  <input
                    id="task-progress"
                    type="range"
                    min={0}
                    max={100}
                    step={10}
                    value={formData.progress}
                    onChange={(e) => setFormData({ ...formData, progress: Number(e.target.value) })}
                    className="w-full accent-petrol"
                  />
                </div>
              )}

              {formError && <p className="text-sm text-red-600">{formError}</p>}

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 transition"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2 rounded-lg transition disabled:opacity-60 shadow-sm"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingTask ? "Lưu thay đổi" : "Tạo task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
