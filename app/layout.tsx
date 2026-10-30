import type { Metadata, Viewport } from "next";
import { Montserrat, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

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
    default: "Synapse Codex — Kết nối tri thức, Vận hành thông minh",
    template: "%s | Synapse Codex",
  },
  description:
    "Synapse Codex là đối tác chuyển đổi số bắt đầu từ quy trình, không phải nhà bán phần mềm. Hiểu quy trình trước, viết phần mềm sau, và ở lại cho đến khi hệ thống thực sự được dùng.",
  keywords: [
    "chuyển đổi số",
    "tối ưu quy trình",
    "quy trình trước phần mềm sau",
    "Codex Flow",
    "Codex Web",
    "Codex Mobile",
    "Codex Care",
    "phần mềm quản trị doanh nghiệp",
    "chuyển đổi số cơ quan nhà nước",
    "Đề án 06",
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
    siteName: "Synapse Codex",
    title: "Synapse Codex — Kết nối tri thức, Vận hành thông minh",
    description:
      "Đối tác chuyển đổi số bắt đầu từ quy trình, không phải nhà bán phần mềm. Hiểu quy trình trước, viết phần mềm sau, và ở lại cho đến khi hệ thống thực sự được dùng.",
    images: [
      {
        url: "/images/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Synapse Codex — Đối tác chuyển đổi số bắt đầu từ quy trình",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Synapse Codex — Kết nối tri thức, Vận hành thông minh",
    description:
      "Đối tác chuyển đổi số bắt đầu từ quy trình, không phải nhà bán phần mềm. Hiểu quy trình trước, viết phần mềm sau, và ở lại cho đến khi hệ thống thực sự được dùng.",
    images: ["/images/og-image.svg"],
    creator: "@synapsecodex",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      </body>
    </html>
  );
}
