import {
  BarChart3,
  Boxes,
  Code,
  FileCheck2,
  GitFork,
  RefreshCw,
  Smartphone,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/**
 * Danh sách icon dùng cho dịch vụ. Trang admin (chọn icon) và trang chủ (hiển thị) dùng chung,
 * và phải khớp với hằng SERVICE_ICONS trong backend/config.php.
 */
export const SERVICE_ICONS: { value: string; label: string; Icon: LucideIcon }[] = [
  { value: "smartphone", label: "Chatbot / Đa kênh", Icon: Smartphone },
  { value: "workflow", label: "Tự động hóa quy trình", Icon: Workflow },
  { value: "barchart", label: "Phân tích dữ liệu", Icon: BarChart3 },
  { value: "file-check", label: "Tài liệu / Tri thức", Icon: FileCheck2 },
  { value: "boxes", label: "Marketing / Nội dung", Icon: Boxes },
  { value: "gitfork", label: "Tích hợp hệ thống", Icon: GitFork },
  { value: "code", label: "Lập trình & Kỹ thuật", Icon: Code },
  { value: "users", label: "Con người / Đào tạo", Icon: Users },
  { value: "refresh-cw", label: "Vận hành & Bảo trì", Icon: RefreshCw },
];

export function ServiceIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const Icon = SERVICE_ICONS.find((i) => i.value === name)?.Icon ?? Workflow;
  return <Icon className={className} />;
}
