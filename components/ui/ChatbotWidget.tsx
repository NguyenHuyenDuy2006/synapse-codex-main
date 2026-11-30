"use client";

import { useState, useEffect, useRef } from "react";
import { X, Send, Bot, User, ArrowRight, Zap } from "lucide-react";
import { aiCourses, siteConfig } from "@/lib/constants";

interface Message {
  id: string;
  sender: "ai" | "user";
  text: string;
  timestamp: string;
  action?: {
    label: string;
    targetId: string;
  };
}

const QUICK_OPTIONS = [
  { label: "Dịch vụ AI cho doanh nghiệp", query: "Tìm hiểu giải pháp AI doanh nghiệp" },
  { label: "Các khóa đào tạo", query: "Các khóa học AI thực chiến" },
  { label: "Chi phí & ROI", query: "Chi phí triển khai AI và tính toán ROI như thế nào?" },
  { label: "Gặp chuyên viên tư vấn", query: "Tôi muốn đặt lịch tư vấn trực tiếp" },
];

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-1",
      sender: "ai",
      text: "Xin chào! Mình là trợ lý tự động của Synapse Codex.",
      timestamp: "Vừa xong",
    },
    {
      id: "welcome-2",
      sender: "ai",
      text: "Bạn có thể hỏi về dịch vụ AI cho doanh nghiệp, các khóa đào tạo, chi phí hoặc để lại thông tin để chuyên viên liên hệ.",
      timestamp: "Vừa xong",
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [isOpen, messages, isTyping]);

  const getAiResponse = (userText: string): { reply: string; action?: { label: string; targetId: string } } => {
    const text = userText.toLowerCase();

    if (text.includes("giải pháp") || text.includes("doanh nghiệp") || text.includes("dịch vụ") || text.includes("tự động hóa") || text.includes("chatbot")) {
      return {
        reply: "Synapse Codex có các dịch vụ: AI Chatbot CSKH, tự động hóa quy trình, phân tích dữ liệu, trợ lý tra cứu tri thức nội bộ (RAG), AI Marketing và tích hợp AI theo yêu cầu. Chi tiết từng dịch vụ nằm ở mục Dịch vụ.",
        action: { label: "Xem các dịch vụ", targetId: "services" }
      };
    }

    if (text.includes("khóa học") || text.includes("đào tạo") || text.includes("học viên") || text.includes("prompt") || text.includes("academy") || text.includes("giáo trình")) {
      return {
        reply: `Hiện có ${aiCourses.length} khóa học: ${aiCourses.map((c) => `${c.code} ${c.title}`).join("; ")}. Bạn xem giáo trình từng buổi ở mục Khóa đào tạo.`,
        action: { label: "Xem các khóa đào tạo", targetId: "courses" }
      };
    }

    if (text.includes("giá") || text.includes("chi phí") || text.includes("báo giá") || text.includes("bao nhiêu") || text.includes("roi")) {
      return {
        reply: "Chi phí phụ thuộc quy mô và bài toán cụ thể. Bạn có thể dùng Bảng tính ROI trên trang để ước tính mức tiết kiệm, sau đó gửi yêu cầu để nhận báo giá chi tiết.",
        action: { label: "Mở Bảng tính ROI", targetId: "roi" }
      };
    }

    if (text.includes("tư vấn") || text.includes("chuyên gia") || text.includes("liên hệ") || text.includes("gặp") || text.includes("sđt")) {
      return {
        reply: `Bạn để lại thông tin ở form liên hệ, chuyên viên sẽ gọi lại trong vòng 24 giờ làm việc. Hoặc gọi hotline ${siteConfig.contact.phone}.`,
        action: { label: "Mở form Đăng ký tư vấn ngay", targetId: "contact" }
      };
    }

    return {
      reply: `Mình chưa hiểu câu hỏi này. Bạn thử hỏi về "dịch vụ", "khóa học" hoặc "chi phí", hoặc để lại thông tin để chuyên viên tư vấn trực tiếp (hotline ${siteConfig.contact.phone}).`,
      action: { label: "Để lại thông tin tư vấn", targetId: "contact" }
    };
  };

  // Hiện câu trả lời từng từ một (hiệu ứng gõ chữ)
  const streamAiResponse = (fullReply: string, action?: { label: string; targetId: string }) => {
    const aiMsgId = `ai-${++nextId.current}`;
    const words = fullReply.split(" ");
    let currentText = "";
    let wordIndex = 0;

    // Tạo tin nhắn trống rồi điền dần từng từ
    const initialAiMsg: Message = {
      id: aiMsgId,
      sender: "ai",
      text: "",
      timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, initialAiMsg]);

    const interval = setInterval(() => {
      if (wordIndex < words.length) {
        currentText += (wordIndex === 0 ? "" : " ") + words[wordIndex];
        wordIndex++;
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === aiMsgId ? { ...msg, text: currentText } : msg
          )
        );
      } else {
        clearInterval(interval);
        setIsTyping(false);
        // Gõ xong mới hiện nút hành động
        if (action) {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === aiMsgId ? { ...msg, action } : msg
            )
          );
        }
      }
    }, 28);
  };

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isTyping) return;

    const userMessage: Message = {
      id: `u-${++nextId.current}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    // Chờ 600ms trước khi trả lời cho tự nhiên
    setTimeout(() => {
      const responseData = getAiResponse(text);
      streamAiResponse(responseData.reply, responseData.action);
    }, 600);
  };

  const handleActionClick = (targetId: string) => {
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* Chat Window Panel */}
      {isOpen && (
        <div className="w-[370px] max-w-[calc(100vw-2rem)] h-[530px] max-h-[82vh] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden mb-3.5 transition-all duration-200 animate-in fade-in slide-in-from-bottom-4">
          {/* Header */}
          <div className="bg-gradient-to-r from-navy via-petrol to-teal-deep text-white p-3.5 px-4 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-xs flex items-center justify-center text-signal-teal border border-white/20">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-navy rounded-full" />
              </div>
              <div>
                <h3 className="text-sm font-bold flex items-center gap-1.5 leading-tight text-white font-heading">
                  Trợ lý Synapse
                  <span className="px-1.5 py-0.2 bg-signal-teal/20 text-signal-teal text-[9px] font-bold uppercase rounded border border-signal-teal/30">
                    Tự động
                  </span>
                </h3>
                <p className="text-[11px] text-white/80">Trả lời tự động · Dịch vụ, khóa học, chi phí</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition"
              title="Thu nhỏ cửa sổ chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/70 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.sender === "ai" && (
                  <div className="w-6 h-6 rounded-full bg-petrol text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div className={`max-w-[82%] space-y-1.5 ${m.sender === "user" ? "items-end" : "items-start"}`}>
                  <div
                    className={`p-3.5 rounded-2xl text-[13px] leading-relaxed shadow-xs ${
                      m.sender === "user"
                        ? "bg-petrol text-white rounded-br-2xs"
                        : "bg-white text-slate-800 border border-slate-200/80 rounded-bl-2xs"
                    }`}
                  >
                    {m.text || (
                      <span className="inline-flex items-center gap-1 text-slate-400 italic">
                        <Zap className="w-3.5 h-3.5 animate-pulse text-petrol" />
                        Đang trả lời...
                      </span>
                    )}
                  </div>

                  {m.action && (
                    <button
                      onClick={() => handleActionClick(m.action!.targetId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-signal-teal/15 hover:bg-signal-teal/25 text-teal-deep border border-signal-teal/40 rounded-xl font-semibold text-xs transition"
                    >
                      <span>{m.action.label}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}

                  <span className="text-[10px] text-slate-400 block px-1">
                    {m.timestamp}
                  </span>
                </div>

                {m.sender === "user" && (
                  <div className="w-6 h-6 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 justify-start items-center">
                <div className="w-6 h-6 rounded-full bg-petrol text-white flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white border border-slate-200 px-3.5 py-2.5 rounded-2xl rounded-bl-2xs flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                  <span className="w-1.5 h-1.5 bg-petrol rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-petrol rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-petrol rounded-full animate-bounce" />
                  <span className="ml-1 text-slate-400">Đang trả lời...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions */}
          <div className="p-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto scrollbar-none">
            {QUICK_OPTIONS.map((opt, i) => (
              <button
                key={i}
                disabled={isTyping}
                onClick={() => handleSend(opt.query)}
                className="shrink-0 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] font-medium transition disabled:opacity-50"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Input field */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Nhập câu hỏi về dịch vụ, khóa học, chi phí..."
              value={input}
              disabled={isTyping}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3.5 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-petrol/20 focus:border-petrol disabled:bg-slate-50"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="w-8 h-8 rounded-xl bg-petrol text-white flex items-center justify-center hover:bg-navy transition disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setHasUnread(false);
        }}
        className="group relative flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-navy via-petrol to-teal-deep text-white rounded-full shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 border border-white/20"
      >
        <div className="relative">
          <Bot className="w-5 h-5 text-signal-teal" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full" />
        </div>

        <span className="font-bold text-xs tracking-wide">
          {isOpen ? "Thu nhỏ" : "Hỏi trợ lý"}
        </span>

        {hasUnread && !isOpen && (
          <span className="w-2.5 h-2.5 bg-rose-500 rounded-full border border-white" />
        )}
      </button>
    </div>
  );
}
