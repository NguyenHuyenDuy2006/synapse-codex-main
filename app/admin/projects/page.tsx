"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Plus,
  FolderKanban,
  Users,
  CheckCircle2,
  X,
  Loader2,
  Calendar,
  Layers,
  ArrowRight,
  TrendingUp,
  Clock,
  Sparkles,
} from "lucide-react";
import { AdminNav } from "@/components/layout/AdminNav";

interface Project {
  id: number;
  name: string;
  description: string;
  taskTotal: number;
  taskDone: number;
  members: string[];
  created_at: string;
}

const MOCK_PROJECTS: Project[] = [
  {
    id: 1,
    name: "Xây dựng Website Synapse Codex",
    description:
      "Landing page, hệ thống quản trị, xác thực người dùng và quản lý dịch vụ cho công ty Synapse Codex.",
    taskTotal: 7,
    taskDone: 3,
    members: ["Nguyễn Huyền Duy", "Lý Giỏi"],
    created_at: "2026-09-14",
  },
];

export default function ProjectsListPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("http://localhost/synapse-codex-main/backend/get_projects.php");
        const json = await res.json();
        if (json.status) {
          setProjects(json.data);
        } else {
          setProjects(MOCK_PROJECTS);
        }
      } catch (err) {
        setProjects(MOCK_PROJECTS);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // Tính toán số liệu tổng quan
  const totalProjects = projects.length;
  const totalTasks = projects.reduce((acc, p) => acc + p.taskTotal, 0);
  const totalDone = projects.reduce((acc, p) => acc + p.taskDone, 0);
  const overallProgress =
    totalTasks > 0 ? Math.round((totalDone / totalTasks) * 100) : 0;

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(
        "http://localhost/synapse-codex-main/backend/create_project.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      const data = await res.json();
      if (data.status) {
        setProjects((prev) => [
          ...prev,
          {
            id: data.id || Date.now(),
            name: formData.name,
            description: formData.description,
            taskTotal: 0,
            taskDone: 0,
            members: ["Nguyễn Huyền Duy"],
            created_at: new Date().toISOString().split("T")[0],
          },
        ]);
        setFormData({ name: "", description: "" });
        setIsModalOpen(false);
      }
    } catch {
      // Fallback: cập nhật local state khi backend chưa chạy
      setProjects((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: formData.name,
          description: formData.description,
          taskTotal: 0,
          taskDone: 0,
          members: ["Nguyễn Huyền Duy"],
          created_at: new Date().toISOString().split("T")[0],
        },
      ]);
      setFormData({ name: "", description: "" });
      setIsModalOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col font-sans">
      <AdminNav />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5 font-medium">
              <Link href="/" className="hover:text-petrol transition">
                Trang chủ
              </Link>
              <span>/</span>
              <span className="text-slate-700">Quản trị</span>
              <span>/</span>
              <span className="text-petrol font-semibold">Dự án & Quy trình</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy font-heading tracking-tight">
              Quản lý Dự án & Quy trình
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Theo dõi tiến độ luồng công việc, nhiệm vụ bàn giao và phân công nhân sự thực tế
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy hover:bg-[#033575] text-white px-4 py-2.5 text-sm font-semibold shadow-xs transition cursor-pointer shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Tạo dự án mới</span>
          </button>
        </div>

        {/* Overview KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Tổng dự án</span>
              <FolderKanban className="h-4 w-4 text-slate-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-navy font-heading">{totalProjects}</span>
              <span className="text-xs text-slate-500">đang quản lý</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Tổng nhiệm vụ</span>
              <Layers className="h-4 w-4 text-slate-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-navy font-heading">{totalTasks}</span>
              <span className="text-xs text-slate-500">hạng mục việc</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Đã hoàn thành</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-emerald-700 font-heading">{totalDone}</span>
              <span className="text-xs text-slate-500">({overallProgress}% tổng số)</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200/90 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Nhân sự tham gia</span>
              <Users className="h-4 w-4 text-slate-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-navy font-heading">2</span>
              <span className="text-xs text-slate-500">thành viên nhóm</span>
            </div>
          </div>
        </div>

        {/* Project Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-slate-500">
            <Loader2 className="h-7 w-7 animate-spin text-petrol mb-3" />
            <p className="text-sm">Đang tải danh sách dự án...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20 bg-white border border-dashed border-slate-300 rounded-2xl p-8">
            <FolderKanban className="h-12 w-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 mb-1">Chưa có dự án nào</h3>
            <p className="text-sm text-slate-500 mb-5 max-w-sm mx-auto">
              Bắt đầu tạo dự án chuyển đổi số đầu tiên để theo dõi tiến độ công việc và bàn giao.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-navy text-white px-4 py-2 text-sm font-semibold hover:bg-[#033575] transition shadow-xs"
            >
              <Plus className="h-4 w-4" /> Tạo dự án đầu tiên
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => {
              const progress =
                project.taskTotal > 0
                  ? Math.round((project.taskDone / project.taskTotal) * 100)
                  : 0;

              return (
                <div
                  key={project.id}
                  className="bg-white rounded-xl border border-slate-200/90 hover:border-slate-300 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between p-6 group"
                >
                  <div>
                    {/* Header info */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Đang triển khai
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                        <Calendar className="h-3 w-3" />
                        {project.created_at}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h2 className="text-base font-bold text-slate-900 group-hover:text-petrol transition leading-snug font-heading mb-1.5">
                      {project.name}
                    </h2>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Task Counters */}
                    <div className="flex items-center gap-3 text-xs mb-4">
                      <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-700 font-medium">
                        {project.taskTotal} tasks
                      </span>
                      <span className="px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 font-medium border border-emerald-100">
                        {project.taskDone} done
                      </span>
                      <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-600 font-medium">
                        {project.members.length} người
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-5">
                      <div className="flex justify-between text-xs mb-1.5 font-medium">
                        <span className="text-slate-600 flex items-center gap-1">
                          <TrendingUp className="h-3.5 w-3.5 text-petrol" />
                          Tiến độ
                        </span>
                        <span className="text-slate-900 font-bold tabular-nums">
                          {progress}%
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-petrol rounded-full transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Members row */}
                    {project.members.length > 0 && (
                      <div className="flex items-center gap-2 mb-6 pt-3 border-t border-slate-100">
                        <div className="flex -space-x-1.5">
                          {project.members.map((name, i) => (
                            <div
                              key={i}
                              className="h-6 w-6 rounded-full bg-slate-800 text-white flex items-center justify-center text-[10px] font-bold border border-white"
                              title={name}
                            >
                              {name.charAt(0)}
                            </div>
                          ))}
                        </div>
                        <span className="text-[11px] text-slate-500 font-medium truncate">
                          {project.members.join(", ")}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Action Link */}
                  <Link
                    href={`/admin/projects/${project.id}`}
                    className="flex items-center justify-center gap-1.5 w-full rounded-lg bg-slate-100 hover:bg-navy hover:text-white text-slate-700 py-2.5 text-xs font-bold transition-all shadow-2xs group-hover:bg-petrol group-hover:text-white"
                  >
                    <span>Mở Kanban Board</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}

            {/* Quick Add Card */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 hover:border-petrol/60 hover:bg-white bg-slate-50/50 min-h-[260px] p-6 transition-all group cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full bg-white border border-slate-200 group-hover:border-petrol/30 group-hover:bg-petrol/10 text-slate-500 group-hover:text-petrol flex items-center justify-center mb-3 transition shadow-2xs">
                <Plus className="h-5 w-5" />
              </div>
              <span className="text-sm font-bold text-slate-800 group-hover:text-petrol transition">
                Tạo dự án mới
              </span>
              <span className="text-xs text-slate-500 mt-1 text-center">
                Khởi tạo quy trình và phân công nhiệm vụ
              </span>
            </button>
          </div>
        )}
      </main>

      {/* Create Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-heading">Tạo Dự án Mới</h3>
                <p className="text-xs text-slate-500 mt-0.5">Nhập thông tin cơ bản cho dự án tiếp theo</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 transition p-1 rounded-md hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Tên dự án <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Triển khai Cổng Dịch vụ công UBND Huyện"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 px-3.5 text-sm text-slate-900 placeholder-slate-400 focus:border-petrol focus:outline-hidden focus:ring-1 focus:ring-petrol transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Mô tả dự án & mục tiêu
                </label>
                <textarea
                  rows={3}
                  placeholder="Mô tả phạm vi chuyển đổi số, quy trình cần tối ưu hóa..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 px-3.5 text-sm text-slate-900 placeholder-slate-400 focus:border-petrol focus:outline-hidden focus:ring-1 focus:ring-petrol transition"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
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
                  Lưu & Khởi tạo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}