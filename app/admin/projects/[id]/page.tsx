"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Plus,
  X,
  Loader2,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Clock,
  UserCircle2,
  ListTodo,
  Flame,
  SearchCheck,
  XCircle,
} from "lucide-react";
import { AdminNav } from "@/components/layout/AdminNav";

// ─── Types ────────────────────────────────────────────────────
type TaskStatus = "task" | "assign" | "doing" | "done" | "review" | "error";

interface TaskItem {
  id: number;
  project_id: number;
  assigned_to: number;
  assignee_name: string;
  title: string;
  description: string;
  status: TaskStatus;
  due_date: string;
}

interface UserItem {
  id: number;
  username: string;
}

// ─── Column Config ─────────────────────────────────────────────
const COLUMN_ORDER: TaskStatus[] = [
  "task",
  "assign",
  "doing",
  "done",
  "review",
  "error",
];

const COLUMNS: {
  key: TaskStatus;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  headerBg: string;
  headerText: string;
  countBg: string;
  countText: string;
  topBar: string;
  emptyText: string;
}[] = [
  {
    key: "task",
    label: "Task",
    sublabel: "Chờ xử lý",
    icon: <ListTodo className="h-4 w-4" />,
    headerBg: "bg-gray-100",
    headerText: "text-gray-700",
    countBg: "bg-gray-200",
    countText: "text-gray-600",
    topBar: "bg-gray-400",
    emptyText: "Chưa có task nào",
  },
  {
    key: "assign",
    label: "Assigned",
    sublabel: "Đã giao việc",
    icon: <UserCircle2 className="h-4 w-4" />,
    headerBg: "bg-blue-50",
    headerText: "text-blue-700",
    countBg: "bg-blue-100",
    countText: "text-blue-600",
    topBar: "bg-blue-400",
    emptyText: "Chưa có task được giao",
  },
  {
    key: "doing",
    label: "In Progress",
    sublabel: "Đang làm",
    icon: <Flame className="h-4 w-4" />,
    headerBg: "bg-orange-50",
    headerText: "text-orange-700",
    countBg: "bg-orange-100",
    countText: "text-orange-600",
    topBar: "bg-orange-400",
    emptyText: "Không có task đang chạy",
  },
  {
    key: "done",
    label: "Done",
    sublabel: "Hoàn thành",
    icon: <CheckCircle2 className="h-4 w-4" />,
    headerBg: "bg-green-50",
    headerText: "text-green-700",
    countBg: "bg-green-100",
    countText: "text-green-700",
    topBar: "bg-green-500",
    emptyText: "Chưa có task hoàn thành",
  },
  {
    key: "review",
    label: "Review",
    sublabel: "Đang kiểm tra",
    icon: <SearchCheck className="h-4 w-4" />,
    headerBg: "bg-purple-50",
    headerText: "text-purple-700",
    countBg: "bg-purple-100",
    countText: "text-purple-600",
    topBar: "bg-purple-400",
    emptyText: "Không có task cần review",
  },
  {
    key: "error",
    label: "Error",
    sublabel: "Cần sửa lại",
    icon: <XCircle className="h-4 w-4" />,
    headerBg: "bg-red-50",
    headerText: "text-red-700",
    countBg: "bg-red-100",
    countText: "text-red-600",
    topBar: "bg-red-500",
    emptyText: "Không có lỗi nào",
  },
];

// ─── Status Badge (dùng trong card) ───────────────────────────
const STATUS_BADGE: Record<TaskStatus, { label: string; cls: string }> = {
  task:    { label: "Todo",       cls: "bg-gray-100 text-gray-600 border-gray-200" },
  assign:  { label: "Assigned",   cls: "bg-blue-100 text-blue-700 border-blue-200" },
  doing:   { label: "In Progress",cls: "bg-orange-100 text-orange-700 border-orange-200" },
  done:    { label: "Done",       cls: "bg-green-100 text-green-700 border-green-200" },
  review:  { label: "Review",     cls: "bg-purple-100 text-purple-700 border-purple-200" },
  error:   { label: "Error",      cls: "bg-red-100 text-red-700 border-red-200" },
};

// Avatar màu phong phú hơn theo thành viên
const AVATAR_COLORS = [
  "bg-indigo-500",
  "bg-rose-500",
  "bg-teal-500",
  "bg-amber-500",
  "bg-violet-500",
  "bg-cyan-500",
];

// ─── Mock Data ────────────────────────────────────────────────
const MOCK_USERS: UserItem[] = [
  { id: 1, username: "Nguyễn Huyền Duy" },
  { id: 2, username: "Lý Giỏi" },
];

const MOCK_TASKS: TaskItem[] = [
  {
    id: 1,
    project_id: 1,
    assigned_to: 1,
    assignee_name: "Nguyễn Huyền Duy",
    title: "Xây dựng giao diện Kanban Board",
    description: "Tạo layout 6 cột, task card, modal tạo task và nút chuyển trạng thái",
    status: "doing",
    due_date: "2026-09-20",
  },
  {
    id: 2,
    project_id: 1,
    assigned_to: 2,
    assignee_name: "Lý Giỏi",
    title: "Thiết kế Database & API Tasks",
    description: "Tạo bảng projects, tasks và viết các endpoint PHP kết nối MySQL",
    status: "assign",
    due_date: "2026-09-22",
  },
  {
    id: 3,
    project_id: 1,
    assigned_to: 1,
    assignee_name: "Nguyễn Huyền Duy",
    title: "Thiết kế Header & Footer",
    description: "Responsive navigation, footer với thông tin liên hệ",
    status: "done",
    due_date: "2026-09-15",
  },
  {
    id: 4,
    project_id: 1,
    assigned_to: 2,
    assignee_name: "Lý Giỏi",
    title: "API login.php & register.php",
    description: "Authentication với bcrypt password hashing và CORS headers",
    status: "done",
    due_date: "2026-09-14",
  },
  {
    id: 5,
    project_id: 1,
    assigned_to: 1,
    assignee_name: "Nguyễn Huyền Duy",
    title: "Trang Admin Quản lý Dịch vụ",
    description: "CRUD dịch vụ với modal thêm/sửa/xóa, toast notification",
    status: "review",
    due_date: "2026-09-18",
  },
  {
    id: 6,
    project_id: 1,
    assigned_to: 2,
    assignee_name: "Lý Giỏi",
    title: "API read.php trả dữ liệu dịch vụ",
    description: "Trả về JSON, hỗ trợ features dạng text và JSON array",
    status: "done",
    due_date: "2026-09-16",
  },
  {
    id: 7,
    project_id: 1,
    assigned_to: 1,
    assignee_name: "Nguyễn Huyền Duy",
    title: "Hero Section & Animations",
    description: "Banner chính với Framer Motion animations, CTA buttons",
    status: "task",
    due_date: "2026-09-25",
  },
];

// ─── Helpers ──────────────────────────────────────────────────
function getInitials(name: string): string {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth() + 1)
    .toString()
    .padStart(2, "0")}/${d.getFullYear()}`;
}

// ─── Main Component ───────────────────────────────────────────
export default function KanbanBoardPage() {
  const params = useParams();
  const projectId = Number(params?.id ?? 1);

  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assigned_to: "",
    due_date: "",
  });

  const projectName = "Xây dựng Website Synapse Codex";

  // ─── Fetch Data ───────────────────────────────────────────
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resTasks, resUsers] = await Promise.all([
          fetch(`http://localhost/synapse-codex-main/backend/get_tasks.php?project_id=${projectId}`),
          fetch(`http://localhost/synapse-codex-main/backend/get_users.php`),
        ]);
        const dataTasks = await resTasks.json();
        const dataUsers = await resUsers.json();

        setTasks(
          dataTasks?.status && Array.isArray(dataTasks.data)
            ? dataTasks.data
            : MOCK_TASKS.filter((t) => t.project_id === projectId)
        );
        setUsers(
          dataUsers?.status && Array.isArray(dataUsers.data)
            ? dataUsers.data
            : MOCK_USERS
        );
      } catch {
        setTasks(MOCK_TASKS.filter((t) => t.project_id === projectId));
        setUsers(MOCK_USERS);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [projectId]);

  // ─── Move Task ────────────────────────────────────────────
  const moveTask = async (taskId: number, direction: "prev" | "next") => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    const currentIdx = COLUMN_ORDER.indexOf(task.status);
    const newIdx = direction === "next" ? currentIdx + 1 : currentIdx - 1;
    if (newIdx < 0 || newIdx >= COLUMN_ORDER.length) return;
    const newStatus = COLUMN_ORDER[newIdx];

    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
    try {
      await fetch("http://localhost/synapse-codex-main/backend/update_task.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: taskId, status: newStatus }),
      });
    } catch {
      // silent
    }
  };

  // ─── Delete Task ─────────────────────────────────────────
  const handleDelete = (taskId: number) => {
    if (!confirm("Bạn có chắc muốn xóa task này không?")) return;
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    fetch("http://localhost/synapse-codex-main/backend/delete_task.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: taskId }),
    }).catch(() => {});
  };

  // ─── Create Task ─────────────────────────────────────────
  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const selectedUser = users.find((u) => u.id === Number(formData.assigned_to));
    const newTaskPayload = { project_id: projectId, ...formData, status: "task" };

    try {
      const res = await fetch(
        "http://localhost/synapse-codex-main/backend/create_task.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newTaskPayload),
        }
      );
      const data = await res.json();
      setTasks((prev) => [
        ...prev,
        {
          id: data?.id ?? Date.now(),
          project_id: projectId,
          assigned_to: Number(formData.assigned_to),
          assignee_name: selectedUser?.username ?? "Thành viên",
          title: formData.title,
          description: formData.description,
          status: "task",
          due_date: formData.due_date,
        },
      ]);
    } catch {
      setTasks((prev) => [
        ...prev,
        {
          id: Date.now(),
          project_id: projectId,
          assigned_to: Number(formData.assigned_to),
          assignee_name: selectedUser?.username ?? "Thành viên",
          title: formData.title,
          description: formData.description,
          status: "task",
          due_date: formData.due_date,
        },
      ]);
    } finally {
      setFormData({ title: "", description: "", assigned_to: "", due_date: "" });
      setIsModalOpen(false);
      setSubmitting(false);
    }
  };

  // ─── Stats ────────────────────────────────────────────────
  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.status === "done").length;
  const totalProgress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const memberStats = users.map((user, idx) => {
    const userTasks = tasks.filter((t) => t.assigned_to === user.id);
    const userDone = userTasks.filter((t) => t.status === "done").length;
    return {
      ...user,
      total: userTasks.length,
      done: userDone,
      percent: userTasks.length > 0 ? Math.round((userDone / userTasks.length) * 100) : 0,
      color: AVATAR_COLORS[idx % AVATAR_COLORS.length],
    };
  });

  // ─── Render ───────────────────────────────────────────────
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

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans">
      <AdminNav />

      {/* ── Subheader ───────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-screen-2xl mx-auto px-6 py-3.5 flex items-center justify-between gap-4 flex-wrap">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <Link
              href="/admin/projects"
              className="flex items-center gap-1 text-slate-600 hover:text-petrol transition font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Dự án
            </Link>
            <span className="text-slate-300">/</span>
            <span className="font-bold text-slate-900 text-sm font-heading">{projectName}</span>
          </div>

          {/* Right side: progress + button */}
          <div className="flex items-center gap-4">
            {/* Progress pill */}
            <div className="hidden sm:flex items-center gap-2.5 bg-slate-100 border border-slate-200/80 rounded-full px-3.5 py-1 text-xs">
              <div className="w-20 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-petrol rounded-full transition-all duration-500"
                  style={{ width: `${totalProgress}%` }}
                />
              </div>
              <span className="text-slate-600 font-medium">
                {doneTasks}/{totalTasks} xong
              </span>
              <span className="font-bold text-petrol">{totalProgress}%</span>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 bg-navy hover:bg-[#033575] text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition shadow-xs cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Thêm Task
            </button>
          </div>
        </div>
      </div>

      {/* ── Kanban Board ───────────────────────────────────── */}
      <div className="overflow-x-auto px-6 pt-6 pb-4 flex-1">
        <div className="inline-flex gap-4 min-w-max pb-4 items-start">
          {COLUMNS.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.key);

            return (
              <div key={col.key} className="flex flex-col w-[260px] shrink-0">

                {/* Column Header */}
                <div className={`rounded-xl ${col.headerBg} mb-3 overflow-hidden`}>
                  {/* Top accent bar */}
                  <div className={`h-1 ${col.topBar} w-full`} />
                  <div className="px-4 py-3 flex items-center justify-between">
                    <div className={`flex items-center gap-2 font-semibold text-sm ${col.headerText}`}>
                      {col.icon}
                      <div>
                        <div>{col.label}</div>
                        <div className={`text-xs font-normal opacity-70`}>{col.sublabel}</div>
                      </div>
                    </div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${col.countBg} ${col.countText}`}>
                      {colTasks.length}
                    </span>
                  </div>
                </div>

                {/* Task list */}
                <div className="flex flex-col gap-2.5 min-h-[100px]">
                  {colTasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl py-8 text-gray-400 text-xs gap-1">
                      <span className="text-xl">📭</span>
                      {col.emptyText}
                    </div>
                  ) : (
                    colTasks.map((task) => {
                      const colIdx = COLUMN_ORDER.indexOf(task.status);
                      const canPrev = colIdx > 0;
                      const canNext = colIdx < COLUMN_ORDER.length - 1;
                      const initials = getInitials(task.assignee_name);
                      const memberIdx = users.findIndex((u) => u.id === task.assigned_to);
                      const avatarColor = AVATAR_COLORS[memberIdx >= 0 ? memberIdx % AVATAR_COLORS.length : 0];
                      const isOverdue =
                        task.due_date &&
                        new Date(task.due_date) < new Date() &&
                        task.status !== "done";
                      const badge = STATUS_BADGE[task.status];

                      return (
                        <div
                          key={task.id}
                          className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 group"
                        >
                          {/* Card top: status badge + delete */}
                          <div className="flex items-center justify-between px-3 pt-3 pb-1">
                            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${badge.cls}`}>
                              {badge.label}
                            </span>
                            <button
                              onClick={() => handleDelete(task.id)}
                              title="Xóa task"
                              className="p-1 rounded text-gray-300 hover:text-red-500 hover:bg-red-50 transition opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          {/* Card content */}
                          <div className="px-3 pb-3">
                            <h3 className="text-sm font-semibold text-gray-800 leading-snug mb-1.5">
                              {task.title}
                            </h3>
                            {task.description && (
                              <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                                {task.description}
                              </p>
                            )}

                            {/* Assignee row */}
                            <div className="flex items-center gap-2 mb-2">
                              <div
                                className={`h-6 w-6 rounded-full ${avatarColor} flex items-center justify-center text-[10px] font-bold text-white shrink-0`}
                              >
                                {initials}
                              </div>
                              <span className="text-xs text-gray-500 truncate">
                                {task.assignee_name}
                              </span>
                            </div>

                            {/* Deadline */}
                            {task.due_date && (
                              <div
                                className={`flex items-center gap-1 text-xs mb-3 ${
                                  isOverdue ? "text-red-500" : "text-gray-400"
                                }`}
                              >
                                {isOverdue ? (
                                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                ) : (
                                  <Clock className="h-3.5 w-3.5 shrink-0" />
                                )}
                                <span>
                                  {isOverdue ? "⚠ Quá hạn: " : ""}
                                  {formatDate(task.due_date)}
                                </span>
                              </div>
                            )}

                            {/* Move buttons */}
                            <div className="flex items-center gap-1.5 pt-2 border-t border-gray-100">
                              <button
                                onClick={() => moveTask(task.id, "prev")}
                                disabled={!canPrev}
                                title={canPrev ? `← Chuyển về: ${COLUMN_ORDER[colIdx - 1]}` : "Đã ở cột đầu"}
                                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                                  canPrev
                                    ? "bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300"
                                    : "bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed"
                                }`}
                              >
                                <ChevronLeft className="h-3.5 w-3.5" />
                                Lùi
                              </button>
                              <button
                                onClick={() => moveTask(task.id, "next")}
                                disabled={!canNext}
                                title={canNext ? `→ Chuyển sang: ${COLUMN_ORDER[colIdx + 1]}` : "Đã ở cột cuối"}
                                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                                  canNext
                                    ? "bg-indigo-50 border-indigo-200 text-indigo-600 hover:bg-indigo-100"
                                    : "bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed"
                                }`}
                              >
                                Tiến
                                <ChevronRight className="h-3.5 w-3.5" />
                              </button>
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

      {/* ── Member Progress ─────────────────────────────────── */}
      <div className="px-6 pb-10">
        <div className="max-w-screen-2xl mx-auto bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-bold text-gray-700 mb-5 flex items-center gap-2">
            📊 Tiến độ thành viên
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {memberStats.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100"
              >
                <div
                  className={`h-10 w-10 rounded-full ${member.color} flex items-center justify-center text-sm font-bold text-white shrink-0`}
                >
                  {getInitials(member.username)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-semibold text-gray-700 truncate">
                      {member.username}
                    </span>
                    <span className="text-xs text-gray-400 shrink-0 ml-2">
                      <span className="font-bold text-green-600">{member.done}</span>
                      /{member.total} task
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${member.color} rounded-full transition-all duration-700`}
                      style={{ width: `${member.percent}%` }}
                    />
                  </div>
                  <div className="text-right text-xs font-bold text-indigo-600 mt-0.5">
                    {member.percent}%
                  </div>
                </div>
              </div>
            ))}

            {/* Total project row */}
            <div className="sm:col-span-2 lg:col-span-3 mt-2 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-gray-700">
                  🚀 Tổng tiến độ dự án
                </span>
                <span className="text-sm font-bold text-indigo-600">
                  {doneTasks}/{totalTasks} task &bull; {totalProgress}%
                </span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                <div
                  className="h-full bg-indigo-500 rounded-full transition-all duration-700"
                  style={{ width: `${totalProgress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Create Task Modal ────────────────────────────────── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100">
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-800">✏️ Tạo Task mới</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal body */}
            <form onSubmit={handleCreateTask} className="px-6 py-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tiêu đề Task <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Thiết kế trang đăng nhập"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gán cho thành viên <span className="text-red-500">*</span>
                </label>
                <select
                  required
                  value={formData.assigned_to}
                  onChange={(e) => setFormData({ ...formData, assigned_to: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
                >
                  <option value="">-- Chọn thành viên --</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.username}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mô tả công việc
                </label>
                <textarea
                  rows={3}
                  placeholder="Chi tiết nội dung cần thực hiện..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Calendar className="inline h-3.5 w-3.5 mr-1 text-gray-400" />
                  Hạn hoàn thành
                </label>
                <input
                  type="date"
                  value={formData.due_date}
                  onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm text-gray-800 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              {/* Buttons */}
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
                  Tạo Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
