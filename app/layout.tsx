import type { Metadata, Viewport } from "next";
import { Montserrat, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { ChatbotWidget } from "@/components/ui/ChatbotWidget";

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F8FA" },
    { media: "(prefers-color-scheme: dark)", color: "#022451" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://synapsecodex.vn"),
  title: {
    default: "Synapse Codex — Giải pháp AI Doanh nghiệp & Đào tạo Trí tuệ Nhân tạo",
    template: "%s | Synapse Codex AI",
  },
  description:
    "Đơn vị tiên phong cung cấp giải pháp AI thực chiến cho doanh nghiệp: AI Chatbot CSKH 24/7, AI Agentic Automation, Enterprise RAG tra cứu tri thức và các khóa đào tạo nhân sự AI.",
  keywords: [
    "AI Doanh nghiệp",
    "giải pháp AI",
    "đào tạo AI",
    "AI Chatbot",
    "Prompt Engineering",
    "AI Agent",
    "Enterprise RAG",
    "Synapse Codex",
  ],
  authors: [{ name: "Synapse Codex" }],
  creator: "Synapse Codex",
  publisher: "Synapse Codex",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://synapsecodex.vn",
    siteName: "Synapse Codex AI",
    title: "Synapse Codex — Giải pháp AI Doanh nghiệp & Đào tạo Trí tuệ Nhân tạo",
    description:
      "Tối ưu vận hành và nhân 3-5x năng suất doanh nghiệp với hệ sinh thái AI toàn diện: AI Chatbot 24/7, Tự động hóa quy trình, Trợ lý tri thức nội bộ và Đào tạo AI.",
    images: [
      {
        url: "/images/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Synapse Codex AI Solutions & Training",
      },
    ],
  },
  icons: {
    icon: "/icons/favicon.svg",
    shortcut: "/icons/favicon.svg",
    apple: "/icons/icon-192.svg",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${montserrat.variable}`}
    >
      <body className="min-h-screen flex flex-col font-sans bg-paper-white text-navy antialiased">
        {children}
        <ChatbotWidget />
      </body>
    </html>
  );
}
