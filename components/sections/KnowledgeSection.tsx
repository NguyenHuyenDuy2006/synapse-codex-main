"use client";

import { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  ArrowRight,
  Download,
  CheckCircle2,
  Sparkles,
  X,
  ChevronRight,
  Lightbulb,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { aiArticles, type ArticleItem } from "@/lib/constants";
import { api, errorMessage } from "@/lib/api";
import { SectionBadge } from "@/components/ui/SectionBadge";

interface ArticleDetail extends ArticleItem {
  author: string;
  authorRole: string;
  content: {
    intro: string;
    sections: {
      heading: string;
      body: string[];
      tip?: string;
    }[];
    conclusion: string;
  };
}

const ARTICLE_CONTENTS: Record<string, ArticleDetail> = {
  "art-1": {
    ...aiArticles[0],
    author: "TS. Lê Hoàng Duy",
    authorRole: "Trưởng ban Nghiên cứu Ứng dụng AI",
    content: {
      intro:
        "Năm 2026 đánh dấu bước ngoặt lớn trong cách doanh nghiệp tiếp cận trí tuệ nhân tạo. Thời kỳ nhân viên chỉ dùng AI như một công cụ hỏi đáp đơn thuần (Q&A) đã kết thúc, nhường chỗ cho kỷ nguyên của các Hệ thống AI Tự trị (Agentic AI Workflows) — nơi AI có khả năng chủ động lập kế hoạch, phối hợp liên phòng ban và thực thi các chuỗi tác vụ phức tạp.",
      sections: [
        {
          heading: "1. Từ Chatbot bị động sang AI Agent tự trị (Agentic AI)",
          body: [
            "Khác với chatbot thông thường chỉ phản hồi khi được hỏi, AI Agent năm 2026 được giao một 'Mục tiêu' (Goal) cụ thể. Agent tự động chia nhỏ mục tiêu thành các bước, tự quyết định khi nào cần tra cứu dữ liệu ERP, khi nào cần tạo file PDF và khi nào gửi email cho đối tác.",
            "Tại các doanh nghiệp tiên phong, AI Agent đã đảm nhận thay thế hoàn toàn quy trình xử lý đơn hàng và đối soát vận chuyển mà không cần con người can thiệp thủ công.",
          ],
          tip: "Doanh nghiệp không nên đầu tư thêm vào các chatbot tĩnh không có khả năng kết nối cơ sở dữ liệu và gọi API ngoài.",
        },
        {
          heading: "2. Tự động hóa kết hợp giữa AI OCR và RPA",
          body: [
            "Hóa đơn, hợp đồng scan mờ, phiếu giao hàng viết tay giờ đây được giải quyết triệt để nhờ mô hình Vision-Language Models (VLM). Tỷ lệ trích xuất chính xác đạt trên 99.4%, sau đó dữ liệu được đẩy tự động vào phần mềm SAP, Bravo hoặc Misa trong tích tắc.",
            "Thời gian hoàn tất một bộ chứng từ thanh toán được rút ngắn từ 2 ngày làm việc xuống chỉ còn dưới 3 phút.",
          ],
        },
        {
          heading: "3. Xu hướng triển khai Private RAG on-premise bảo mật",
          body: [
            "Nỗi sợ rò rỉ bí mật kinh doanh lên ChatGPT công cộng đã thúc đẩy làn sóng đầu tư vào Private RAG (Retrieval-Augmented Generation). Doanh nghiệp sở hữu trợ lý AI thông minh chạy độc lập trên máy chủ riêng hoặc Private Cloud, đảm bảo 100% dữ liệu không bị đem đi huấn luyện công khai.",
          ],
          tip: "Đây là yêu cầu bắt buộc đối với các đơn vị thuộc khối Tài chính, Ngân hàng, Y tế và Cơ quan Nhà nước.",
        },
        {
          heading: "4. Mô hình ngôn ngữ nhỏ (Small Language Models - SLM)",
          body: [
            "Thay vì dùng các mô hình khổng lồ đắt đỏ, các doanh nghiệp đang chuyển sang tinh chỉnh (Fine-tune) các mô hình nhỏ như Llama 3 8B, Gemma 2 hoặc Qwen 2.5 chuyên biệt cho bài toán nghiệp vụ riêng. Chi phí vận hành máy chủ giảm đến 75% trong khi tốc độ phản hồi tăng gấp đôi.",
          ],
        },
      ],
      conclusion:
        "Doanh nghiệp nào sớm đưa AI vào tự động hóa quy trình sẽ tạo ra khoảng cách chi phí và tốc độ vận hành không thể san lấp so với đối thủ. Hãy bắt đầu từ những quy trình lặp lại tốn nhiều nhân lực nhất để thấy ngay ROI (tỷ suất hoàn vốn) trong vòng 3 tháng đầu tiên.",
    },
  },
  "art-2": {
    ...aiArticles[1],
    author: "ThS. Nguyễn Quỳnh Anh",
    authorRole: "Chuyên gia Đào tạo AI Doanh nghiệp",
    content: {
      intro:
        "Rất nhiều nhân viên văn phòng than phiền rằng: 'AI trả lời chung chung, không đúng ý, sửa lại còn mất thời gian hơn tự làm'. Nguyên nhân 90% không phải do AI kém, mà do người dùng viết câu lệnh (Prompt) quá ngắn hoặc thiếu bối cảnh. Bài viết này hướng dẫn công thức 6 thành phần giúp bạn làm chủ mọi công cụ AI như ChatGPT, Claude hay Gemini.",
      sections: [
        {
          heading: "Công thức C.R.E.A.T.E — 6 Thành phần của một Prompt chuẩn",
          body: [
            "1. C - Context (Bối cảnh): Nói rõ hoàn cảnh hiện tại của công ty, ngành nghề và vấn đề đang cần xử lý.",
            "2. R - Role (Vai trò): Yêu cầu AI đóng vai một chuyên gia cụ thể (ví dụ: 'Bạn là Giám đốc Marketing có 15 năm kinh nghiệm trong ngành F&B...').",
            "3. E - Explicit Instruction (Mệnh lệnh dứt khoát): Nêu rõ hành động cần thực hiện (ví dụ: 'Hãy phân tích 3 điểm yếu của bản đề xuất sau và đưa ra giải pháp thay thế').",
            "4. A - Action Parameters (Tiêu chí đầu ra): Quy định rõ độ dài (khoảng 300 từ), giọng điệu (chuyên nghiệp, thuyết phục), cấu trúc (bảng so sánh hoặc gạch đầu dòng).",
            "5. T - Target Audience (Đối tượng độc giả): Ai sẽ là người đọc văn bản này (Ban Giám đốc, khách hàng khó tính hay nhân viên mới).",
            "6. E - Example (Ví dụ mẫu - Few-shot): Đưa cho AI 1 đoạn mẫu bạn ưng ý nhất để AI bắt chước chuẩn văn phong.",
          ],
          tip: "Chỉ cần bổ sung thành phần 'Role' và 'Target Audience', câu trả lời của AI sẽ tăng độ sắc bén và giảm đến 80% từ ngữ sáo rỗng.",
        },
        {
          heading: "So sánh thực tế: Prompt dở vs Prompt chuẩn",
          body: [
            "❌ Prompt dở: 'Viết cho tôi email gửi đối tác đòi công nợ.' -> Kết quả: Thư quá gay gắt hoặc quá chung chung, khó sử dụng.",
            "✅ Prompt chuẩn: 'Đóng vai Trưởng phòng Kế toán một công ty logistics. Hãy viết email lịch sự nhưng cương quyết nhắc đối tác A thanh toán công nợ quá hạn 15 ngày (số tiền 120 triệu VNĐ). Giọng điệu giữ gìn quan hệ hợp tác lâu năm, đính kèm số tài khoản và hẹn phản hồi trước 17h thứ Sáu tuần này.'",
          ],
        },
      ],
      conclusion:
        "Prompt Engineering không phải là lập trình, mà là kỹ năng giao tiếp chính xác với cỗ máy thông minh nhất nhân loại. Bất kỳ nhân sự nào làm chủ kỹ năng này đều có thể gia tăng 3 lần hiệu suất làm việc mỗi ngày.",
    },
  },
  "art-3": {
    ...aiArticles[2],
    author: "Kỹ sư Trần Đức Minh",
    authorRole: "Kiến trúc sư Trưởng Hệ thống AI",
    content: {
      intro:
        "Khi quyết định số hóa kho tài liệu nội bộ (hàng nghìn trang quy chế, hợp đồng, báo cáo tài chính), các nhà lãnh đạo thường đứng trước câu hỏi hóc búa: Nên chọn giải pháp đám mây tiện lợi (Cloud API) hay đầu tư xây dựng hệ thống Private RAG tại chỗ (On-premise)?",
      sections: [
        {
          heading: "Private RAG là gì và cơ chế hoạt động ra sao?",
          body: [
            "RAG (Retrieval-Augmented Generation) là kiến trúc kết hợp giữa việc tìm kiếm chính xác tài liệu nội bộ với khả năng hiểu ngôn ngữ của AI. Khi nhân viên đặt câu hỏi, hệ thống sẽ quét qua kho tài liệu mật của công ty, trích xuất đoạn văn liên quan nhất rồi mới đưa vào AI để sinh câu trả lời.",
            "Điểm vượt trội: AI trích dẫn chính xác số điều khoản, tên văn bản và KHÔNG BAO GIỜ bịa đặt thông tin (zero hallucination).",
          ],
        },
        {
          heading: "Bảng phân tích so sánh chuyên sâu",
          body: [
            "• Về Bảo mật dữ liệu: Private RAG đạt điểm tuyệt đối 10/10 vì dữ liệu nằm hoàn toàn sau tường lửa (Firewall) của doanh nghiệp. Cloud AI tiềm ẩn rủi ro nếu đường truyền hoặc tài khoản bị xâm nhập.",
            "• Về Chi phí khởi điểm: Cloud AI thấp hơn (trả theo lượng dùng API), trong khi Private RAG đòi hỏi chi phí đầu tư ban đầu về phần cứng hoặc máy chủ riêng.",
            "• Về Tùy biến và kiểm soát: Private RAG cho phép tùy biến sâu thuật toán tìm kiếm và phân quyền theo cấp bậc nhân sự (nhân viên chỉ xem tài liệu phòng mình, giám đốc xem toàn bộ).",
          ],
          tip: "Đối với doanh nghiệp sản xuất, bán lẻ có thể cân nhắc Hybrid RAG: Dữ liệu công khai dùng Cloud để tiết kiệm, dữ liệu tài chính & công thức cốt lõi dùng On-premise.",
        },
      ],
      conclusion:
        "Nếu tài sản quý nhất của doanh nghiệp là bí mật công nghệ và dữ liệu khách hàng, Private RAG là khoản đầu tư mang tính sống còn để đảm bảo an ninh mạng trong thập kỷ AI.",
    },
  },
  "art-4": {
    ...aiArticles[3],
    author: "Vũ Hải Đăng",
    authorRole: "Giám đốc Triển khai Dự án",
    content: {
      intro:
        "Nhiều doanh nghiệp e ngại việc triển khai AI Chatbot sẽ mất hàng tháng trời thử nghiệm và tốn kém ngân sách. Tuy nhiên, với phương pháp tiếp cận Agile 4 giai đoạn của Synapse Codex, một doanh nghiệp bán lẻ hoặc dịch vụ hoàn toàn có thể đưa Chatbot AI vào hoạt động thực chiến chỉ trong vòng 14 ngày làm việc.",
      sections: [
        {
          heading: "Lộ trình 14 ngày đưa AI Chatbot vào vận hành thực tế",
          body: [
            "• Giai đoạn 1 (Ngày 1 - 3): Chuẩn hóa kho tri thức. Thu thập 50 - 100 câu hỏi thường gặp nhất từ đội ngũ CSKH hiện tại, bảng giá sản phẩm và chính sách đổi trả.",
            "• Giai đoạn 2 (Ngày 4 - 7): Thiết lập prompt hệ thống và kịch bản phễu chốt đơn. Định hình cá tính cho Chatbot (xưng hô, giọng điệu niềm nở, xử lý khéo léo khi khách phàn nàn).",
            "• Giai đoạn 3 (Ngày 8 - 11): Tích hợp đa kênh qua Webhook vào Fanpage Facebook, Zalo OA và Livechat Website. Kết nối API kiểm tra tồn kho thời gian thực.",
            "• Giai đoạn 4 (Ngày 12 - 14): Chạy thử nghiệm nội bộ, A/B Testing và chính thức công bố. Bàn giao bảng điều khiển theo dõi hội thoại cho quản lý.",
          ],
          tip: "Bí quyết thành công: Không cố gắng để Chatbot giải quyết 100% mọi vấn đề ngay từ đầu. Hãy tập trung làm thật xuất sắc 80% các câu hỏi lặp lại, 20% ca khó tự động chuyển cho nhân viên.",
        },
        {
          heading: "Kết quả đo lường sau 30 ngày vận hành",
          body: [
            "Tại một chuỗi thẩm mỹ viện đối tác, sau 1 tháng triển khai: Tỷ lệ khách hàng nhận phản hồi trong vòng 3 giây đạt 98%, số lượng lịch hẹn đặt thành công ngoài giờ hành chính (22h - 7h sáng) tăng 47%, chi phí trực tổng đài giảm 40 triệu VNĐ/tháng.",
          ],
        },
      ],
      conclusion:
        "Tốc độ là lợi thế cạnh tranh số một. Khách hàng nhắn tin hỏi mua hàng mà sau 5 phút không có ai trả lời sẽ lập tức tìm sang đối thủ. Một hệ thống AI Chatbot 24/7 chính là nhân viên kinh doanh không bao giờ ngủ của doanh nghiệp bạn.",
    },
  },
};

export function KnowledgeSection() {
  const [downloadEmail, setDownloadEmail] = useState("");
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<ArticleDetail | null>(null);

  // Đóng modal khi bấm ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedArticle(null);
    };
    if (selectedArticle) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedArticle]);

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribing(true);
    setSubscribeError("");
    try {
      await api("subscribe.php", { email: downloadEmail });
      setIsDownloaded(true);
    } catch (err) {
      setSubscribeError(errorMessage(err));
    } finally {
      setSubscribing(false);
    }
  };

  const openArticle = (id: string) => {
    const detail = ARTICLE_CONTENTS[id] || {
      ...aiArticles.find((a) => a.id === id)!,
      author: "Ban Biên tập AI",
      authorRole: "Synapse Codex Research",
      content: {
        intro: "Nội dung bài viết chi tiết đang được cập nhật...",
        sections: [],
        conclusion: "Cảm ơn bạn đã quan tâm đến chuyên mục Kiến thức AI.",
      },
    };
    setSelectedArticle(detail);
  };

  return (
    <section id="knowledge" className="py-24 bg-white text-navy scroll-mt-20 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="max-w-3xl mb-14">
          <SectionBadge>Kiến thức &amp; Xu hướng Công nghệ AI</SectionBadge>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy leading-tight tracking-tight mb-5 font-heading vietnamese-heading-safe">
            Cẩm nang Ứng dụng AI,{" "}
            <span className="text-petrol">đón đầu xu thế vận hành thông minh.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-gray leading-relaxed font-normal">
            Chúng tôi liên tục cập nhật những phân tích chuyên sâu, hướng dẫn viết Prompt chuẩn hóa và phương pháp luận ứng dụng AI thực tế giúp bạn tối ưu hóa công việc hàng ngày.
          </p>
        </div>

        {/* 4 Article Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {aiArticles.map((art) => (
            <article
              key={art.id}
              onClick={() => openArticle(art.id)}
              className="group cursor-pointer bg-paper-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-petrol/60 hover:shadow-xl hover:shadow-petrol/10 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium mb-3">
                  <span className="text-petrol font-bold uppercase tracking-wider bg-petrol/10 px-2.5 py-0.5 rounded-md">
                    {art.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {art.readTime}
                  </span>
                </div>

                <h3 className="text-base font-bold text-navy group-hover:text-petrol transition-colors font-heading leading-snug mb-3">
                  {art.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed font-normal mb-5 line-clamp-3">
                  {art.summary}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {art.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium bg-white text-slate-500 border border-slate-200 px-2 py-0.5 rounded-full"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-bold text-petrol group-hover:text-signal-teal transition-colors">
                  <span className="flex items-center gap-1 text-[11px] text-slate-400 font-normal">
                    <Calendar className="h-3 w-3" />
                    {art.date}
                  </span>
                  <span className="flex items-center gap-1">
                    Đọc bài viết <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Đăng ký nhận Ebook */}
        <div className="rounded-3xl bg-gradient-to-br from-navy via-petrol to-navy p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-signal-teal/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-signal-teal bg-signal-teal/10 border border-signal-teal/20 px-3 py-1 rounded-full">
                <Sparkles className="h-3.5 w-3.5" />
                Tài liệu Miễn phí dành cho Doanh nghiệp
              </span>

              <h3 className="text-2xl sm:text-3xl font-black text-white font-heading leading-snug">
                Nhận Ebook "100+ Prompt AI cho Doanh nghiệp"
              </h3>

              <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed font-normal">
                Tổng hợp các mẫu câu lệnh thực chiến cho phòng Ban Giám đốc, Marketing, Nhân sự, Bán hàng và Kỹ thuật giúp nhân x3 năng suất làm việc tức thì.
              </p>

              <div className="flex flex-wrap gap-4 text-xs text-slate-300 pt-1">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-signal-teal" /> File PDF 48 trang
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-signal-teal" /> 100% tiếng Việt chuẩn
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-signal-teal" /> Cập nhật mô hình mới 2026
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              {isDownloaded ? (
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-center space-y-2">
                  <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="text-base font-bold text-white font-heading">
                    Đăng ký thành công!
                  </h4>
                  <p className="text-xs text-slate-200">
                    Chúng tôi đã ghi nhận email <strong>{downloadEmail}</strong> và sẽ gửi Ebook tới hộp thư của bạn.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleDownload}
                  className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl space-y-3.5"
                >
                  <label className="block text-xs font-bold text-white uppercase tracking-wider">
                    Nhận Ebook qua Email:
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="email"
                      required
                      placeholder="Nhập email của bạn (ví dụ: ceo@company.vn)..."
                      value={downloadEmail}
                      onChange={(e) => setDownloadEmail(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-xl bg-white text-navy text-xs sm:text-sm placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-signal-teal font-medium"
                    />
                    <button
                      type="submit"
                      disabled={subscribing}
                      className="disabled:opacity-60 px-6 py-3 rounded-xl bg-signal-teal hover:bg-teal-400 text-navy font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 shrink-0 shadow-md"
                    >
                      {subscribing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                      Nhận Ebook
                    </button>
                  </div>
                  {subscribeError && <p className="text-xs font-semibold text-rose-200">{subscribeError}</p>}
                  <p className="text-[11px] text-slate-300 italic text-center sm:text-left">
                    * Email chỉ dùng để gửi tài liệu, không gửi thư rác.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ARTICLE DETAIL MODAL */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-navy/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-slate-200 relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header */}
            <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider bg-petrol/10 text-petrol px-2.5 py-1 rounded-md">
                  {selectedArticle.category}
                </span>
                <span className="text-slate-300">•</span>
                <span className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedArticle.readTime}
                </span>
              </div>

              <button
                onClick={() => setSelectedArticle(null)}
                className="w-8 h-8 rounded-full bg-white hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition border border-slate-200"
                title="Đóng cửa sổ (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className="p-6 sm:p-10 overflow-y-auto space-y-6 text-slate-700">
              {/* Title & Author Info */}
              <div className="space-y-4 border-b border-slate-100 pb-6">
                <h1 className="text-2xl sm:text-3xl font-black text-navy font-heading leading-tight">
                  {selectedArticle.title}
                </h1>

                <div className="flex items-center justify-between flex-wrap gap-4 text-xs text-slate-500">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-navy to-petrol text-white flex items-center justify-center font-bold text-sm shadow-xs">
                      {selectedArticle.author.slice(-2)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{selectedArticle.author}</p>
                      <p className="text-slate-400">{selectedArticle.authorRole}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Ngày đăng: {selectedArticle.date}</span>
                  </div>
                </div>
              </div>

              {/* Intro paragraph */}
              <div className="p-4 rounded-2xl bg-petrol/5 border-l-4 border-petrol text-sm text-slate-800 font-medium leading-relaxed italic">
                "{selectedArticle.content.intro}"
              </div>

              {/* Sections list */}
              <div className="space-y-8 pt-2">
                {selectedArticle.content.sections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-3">
                    <h2 className="text-lg sm:text-xl font-bold text-navy font-heading flex items-center gap-2">
                      <ChevronRight className="w-5 h-5 text-petrol shrink-0" />
                      {sec.heading}
                    </h2>

                    <div className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-600 pl-7">
                      {sec.body.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>

                    {sec.tip && (
                      <div className="ml-7 mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm text-amber-900 flex items-start gap-2.5">
                        <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-bold text-amber-800">Lời khuyên chuyên gia:</strong>{" "}
                          <span>{sec.tip}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Conclusion Callout */}
              <div className="mt-8 p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="text-base font-bold text-navy font-heading flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  Lời kết & Hành động tiếp theo
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {selectedArticle.content.conclusion}
                </p>
              </div>

              {/* Action Banner inside Modal */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-navy to-petrol text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-bold font-heading">
                    Bạn muốn ứng dụng giải pháp này cho doanh nghiệp?
                  </h4>
                  <p className="text-xs text-slate-200 mt-1">
                    Đội ngũ chuyên gia Synapse Codex sẵn sàng khảo sát và demo thực tế.
                  </p>
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2.5 rounded-xl bg-signal-teal hover:bg-teal-400 text-navy font-bold text-xs uppercase tracking-wider shrink-0 transition shadow-md"
                >
                  Đăng ký tư vấn ngay
                </a>
              </div>
            </div>

            {/* Modal Bottom Footer */}
            <div className="bg-slate-50 border-t border-slate-200 px-6 py-3.5 flex items-center justify-between text-xs text-slate-400">
              <span>Synapse Codex Knowledge Hub</span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold transition"
              >
                Đóng bài viết
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
