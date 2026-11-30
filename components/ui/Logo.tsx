interface LogoProps {
  className?: string;
  variant?: "horizontal" | "icon";
  isDarkBackground?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * Logo Synapse Codex vẽ bằng SVG: chữ S kép, mạng 7 nút "synapse" và cuốn sách mở ở đáy.
 * Màu: Navy #022451 → Petrol #046091 → Teal #14A8AC.
 */
export function Logo({
  className = "",
  variant = "horizontal",
  isDarkBackground = false,
  size = "md",
}: LogoProps) {
  const iconSizes = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-11 w-11",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Biểu tượng */}
      <svg
        className={`${iconSizes[size]} shrink-0 transition-transform duration-200 group-hover:scale-105`}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`scGradLight_${size}`} x1="15%" y1="95%" x2="85%" y2="5%">
            <stop offset="0%" stopColor="#022451" />
            <stop offset="45%" stopColor="#046091" />
            <stop offset="100%" stopColor="#14A8AC" />
          </linearGradient>

          <linearGradient id={`scGradDark_${size}`} x1="15%" y1="95%" x2="85%" y2="5%">
            <stop offset="0%" stopColor="#046091" />
            <stop offset="50%" stopColor="#14A8AC" />
            <stop offset="100%" stopColor="#38E1E5" />
          </linearGradient>

          <linearGradient id={`scCoreGlow_${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38E1E5" />
            <stop offset="100%" stopColor="#14A8AC" />
          </linearGradient>
        </defs>

        {/* Cuốn sách mở ở đáy */}
        <path
          d="M50 87 C38 84 27 79 19 72 L19 61 C27 68 38 72 50 72 C62 72 73 68 81 61 L81 72 C73 79 62 84 50 87 Z"
          stroke={isDarkBackground ? `url(#scGradDark_${size})` : `url(#scGradLight_${size})`}
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        <path
          d="M50 80 C41 78 32 74 25 67 L25 58 C32 64 41 68 50 68 C59 68 68 64 75 58 L75 67 C68 74 59 78 50 80 Z"
          stroke={isDarkBackground ? "#14A8AC" : "#046091"}
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Chữ S kép */}
        <path
          d="M71 27 L50 16 L27 27 L27 45 L50 56"
          stroke={isDarkBackground ? `url(#scGradDark_${size})` : `url(#scGradLight_${size})`}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M50 56 L73 66 L73 48 L50 37 L29 47"
          stroke={isDarkBackground ? `url(#scGradDark_${size})` : `url(#scGradLight_${size})`}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Viền ngoài */}
        <path
          d="M19 54 L19 32 L35 23"
          stroke={isDarkBackground ? "#14A8AC" : "#046091"}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M81 38 L81 60 L65 68"
          stroke={isDarkBackground ? "#14A8AC" : "#046091"}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Mạng nút synapse */}
        <g
          stroke={isDarkBackground ? "#38E1E5" : "#14A8AC"}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity={isDarkBackground ? 0.9 : 0.85}
        >
          <line x1="50" y1="12" x2="36" y2="24" />
          <line x1="50" y1="12" x2="64" y2="24" />
          <line x1="36" y1="24" x2="64" y2="24" />
          <line x1="36" y1="24" x2="50" y2="38" />
          <line x1="64" y1="24" x2="50" y2="38" />
          <line x1="50" y1="38" x2="36" y2="52" />
          <line x1="50" y1="38" x2="64" y2="52" />
          <line x1="36" y1="52" x2="64" y2="52" />
          <line x1="36" y1="52" x2="50" y2="66" />
          <line x1="64" y1="52" x2="50" y2="66" />
          <line x1="50" y1="38" x2="50" y2="66" />
        </g>

        {/* 7 Nút Synapse (Nodes) */}
        {/* Nút 1: Đỉnh tín hiệu (Signal Teal) */}
        <circle cx="50" cy="12" r="3.2" fill="#14A8AC" stroke="#ffffff" strokeWidth="1.2" />
        {/* Nút 2 & 3: Tầng trên */}
        <circle cx="36" cy="24" r="2.8" fill={isDarkBackground ? "#14A8AC" : "#046091"} stroke="#38E1E5" strokeWidth="1" />
        <circle cx="64" cy="24" r="2.8" fill="#14A8AC" stroke="#ffffff" strokeWidth="1" />
        {/* Nút 4: Tâm điểm kết nối (Core Node - lớn nhất, phát sáng) */}
        <circle cx="50" cy="38" r="4.2" fill={`url(#scCoreGlow_${size})`} stroke={isDarkBackground ? "#ffffff" : "#022451"} strokeWidth="1.4" />
        {/* Nút 5 & 6: Tầng dưới */}
        <circle cx="36" cy="52" r="2.8" fill={isDarkBackground ? "#14A8AC" : "#046091"} stroke="#38E1E5" strokeWidth="1" />
        <circle cx="64" cy="52" r="2.8" fill={isDarkBackground ? "#38E1E5" : "#022451"} stroke="#14A8AC" strokeWidth="1" />
        {/* Nút 7: Đáy tri thức Codex */}
        <circle cx="50" cy="66" r="3.4" fill={isDarkBackground ? "#046091" : "#022451"} stroke="#14A8AC" strokeWidth="1.2" />
      </svg>

      {/* Chữ SYNAPSE CODEX */}
      {variant === "horizontal" && (
        <div className={`flex items-baseline tracking-tight font-heading ${textSizes[size]}`}>
          <span
            className={`font-black uppercase tracking-tight transition-colors duration-200 ${
              isDarkBackground ? "text-white" : "text-navy"
            }`}
          >
            Synapse
          </span>
          <span
            className={`font-semibold uppercase tracking-wider ml-1.5 transition-colors duration-200 ${
              isDarkBackground ? "text-signal-teal" : "text-petrol"
            }`}
          >
            Codex
          </span>
          <span className="ml-1.5 text-[10px] font-black px-1.5 py-0.5 rounded-md bg-signal-teal/15 text-signal-teal border border-signal-teal/30 tracking-wider uppercase font-mono">
            AI
          </span>
        </div>
      )}
    </div>
  );
}
