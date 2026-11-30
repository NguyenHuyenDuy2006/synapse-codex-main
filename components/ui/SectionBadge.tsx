import React from "react";
import { cn } from "@/lib/utils";

interface SectionBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "petrol" | "teal-deep";
  dotColor?: string;
  className?: string;
}

/** Nhãn nhỏ phía trên tiêu đề mỗi section (chữ in hoa, chấm tròn màu teal). */
export function SectionBadge({
  children,
  variant = "petrol",
  dotColor,
  className,
  ...props
}: SectionBadgeProps) {
  const variantStyles = {
    petrol: "text-petrol bg-petrol/10 border-petrol/20",
    "teal-deep": "text-teal-deep bg-teal-deep/10 border-teal-deep/20",
  };

  const defaultDot = variant === "teal-deep" ? "bg-teal-deep" : "bg-signal-teal";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider border px-3.5 py-1.5 rounded-full mb-4 select-none",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", dotColor || defaultDot)} />
      <span>{children}</span>
    </div>
  );
}
