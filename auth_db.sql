-- =====================================================================
-- Synapse Codex — Cơ sở dữ liệu đầy đủ (MariaDB 10.4+ / MySQL 8+)
-- Cách dùng: phpMyAdmin > tạo CSDL `auth_db` (utf8mb4_general_ci) > Import file này.
-- Lưu ý: file sẽ XÓA và tạo lại toàn bộ bảng. Nếu muốn giữ dữ liệu cũ, dùng migration.sql.
-- =====================================================================

SET NAMES utf8mb4;
SET time_zone = "+07:00";
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `subscribers`;
DROP TABLE IF EXISTS `tasks`;
DROP TABLE IF EXISTS `projects`;
DROP TABLE IF EXISTS `consultations`;
DROP TABLE IF EXISTS `services`;
DROP TABLE IF EXISTS `users`;

SET FOREIGN_KEY_CHECKS = 1;

-- ---------------------------------------------------------------------
-- Người dùng: role = 'admin' (quản trị) hoặc 'user' (khách có tài khoản)
-- ---------------------------------------------------------------------
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL COMMENT 'Mật khẩu băm bằng password_hash()',
  `role` enum('admin','user') NOT NULL DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_username` (`username`),
  UNIQUE KEY `uq_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Tài khoản demo: admin / Admin@123  và  demo / Demo@123
INSERT INTO `users` (`id`, `username`, `email`, `full_name`, `password`, `role`, `created_at`) VALUES
(1, 'nguyenhuyenduy4', 'nhduycntt2411086@student.ctuet.edu.vn', 'Nguyễn Huyền Duy', '$2y$10$hjuF3vw4G9RKh4vwXg8VgegBnrIDu06gfqZR8ISh.x6.0qb/tr1WW', 'admin', '2026-09-14 15:32:34'),
(3, 'nguyenhuyenduy', 'nguyenhuyenduy18022006@gmail.com', 'Nguyễn Huyền Duy (User)', '$2y$10$uUiV28cL1j7bxiHar4y1huLNPU7sPm4kjQyb0Sc2PiYkW/8B2ogtG', 'user', '2026-09-14 15:46:14'),
(5, 'admin', 'admin@synapsecodex.vn', 'Quản trị viên', '$2y$10$y5wyljvJBy/5Cb/lsB3jK./IrbeaHjgIWGEg1sVa8Z2WxWpu7Uagu', 'admin', '2026-09-15 08:00:00'),
(6, 'demo', 'demo@synapsecodex.vn', 'Trần Minh Khoa', '$2y$10$upltjdLkAwn2ssgz2xMc7OI7Xethc1QzqOYuKy8L2f2jLZcoXj2g.', 'user', '2026-09-15 08:05:00');

-- ---------------------------------------------------------------------
-- Dịch vụ hiển thị trên trang chủ (quản lý ở /admin/services)
-- features: mỗi dòng là một tính năng
-- ---------------------------------------------------------------------
CREATE TABLE `services` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `icon` varchar(50) NOT NULL DEFAULT 'workflow',
  `features` text DEFAULT NULL,
  `pain_point` text DEFAULT NULL COMMENT 'Vấn đề khách hàng đang gặp',
  `roi` varchar(255) DEFAULT NULL COMMENT 'Hiệu quả mang lại',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `services` (`id`, `title`, `description`, `icon`, `features`, `pain_point`, `roi`) VALUES
(1, 'AI Chatbot CSKH & Tư vấn bán hàng 24/7',
 'Tự động trả lời khách hàng đa kênh (Web, Fanpage, Zalo), giải đáp thắc mắc, tư vấn sản phẩm cá nhân hóa và chốt đơn liên tục không độ trễ.',
 'smartphone',
 'Hiểu tiếng Việt tự nhiên và ngữ cảnh hội thoại\nKết nối dữ liệu kho hàng, giá cả thời gian thực\nTự động chuyển cho tư vấn viên khi gặp ca phức tạp',
 'Khách nhắn tin ngoài giờ không ai trực, tỷ lệ rớt đơn cao, chi phí trực ca đêm tốn kém.',
 'Phản hồi dưới 2 giây · Tăng doanh số ngoài giờ'),
(2, 'Tự động hóa quy trình nghiệp vụ bằng AI (AI Automation)',
 'Ứng dụng AI Agent kết hợp RPA tự động hóa các chuỗi tác vụ lặp: xử lý email, bóc tách hợp đồng, tạo báo giá và luân chuyển tài liệu.',
 'workflow',
 'Trích xuất văn bản hóa đơn, chứng từ bằng OCR AI\nTự động đồng bộ số liệu giữa CRM, ERP và kế toán\nGiảm mạnh thời gian xử lý giấy tờ hành chính',
 'Nhân viên mất hàng giờ nhập liệu thủ công từ hóa đơn, hợp đồng vào phần mềm, dễ sai sót.',
 'Giảm đến 80% thời gian xử lý thủ công'),
(3, 'Phân tích dữ liệu & Báo cáo thông minh (AI Analytics)',
 'Khai thác dữ liệu kinh doanh đa nguồn, tự động tạo báo cáo trực quan, phát hiện bất thường và dự báo xu hướng doanh thu hỗ trợ ban lãnh đạo.',
 'barchart',
 'Hỏi đáp dữ liệu bằng tiếng Việt (Text-to-SQL)\nDashboard dự báo doanh thu và hành vi khách hàng\nCảnh báo rủi ro vận hành',
 'Dữ liệu phân tán nhiều file Excel, chờ báo cáo mất 2–3 ngày, không dự báo trước biến động.',
 'Báo cáo tức thì · Dự báo xu hướng kinh doanh'),
(4, 'Trợ lý AI tra cứu tri thức nội bộ (Enterprise RAG)',
 'Số hóa kho kiến thức, quy chế, sổ tay nhân viên và hợp đồng thành trợ lý AI nội bộ, giúp nhân viên tra cứu tức thì trên máy chủ riêng.',
 'file-check',
 'Tra cứu quy chế, tài liệu đào tạo nội bộ trong vài giây\nPhân quyền dữ liệu theo cấp bậc\nTrích dẫn nguồn văn bản, số điều khoản',
 'Hàng nghìn trang quy chế phân tán, nhân viên mới mất nhiều tháng học việc, tra cứu thủ công rất lâu.',
 'Tra cứu trong 3–5 giây · Có trích dẫn nguồn'),
(5, 'AI Marketing & Sáng tạo nội dung đa phương tiện',
 'Bộ công cụ AI hỗ trợ phòng Marketing sản xuất bài viết chuẩn SEO, hình ảnh quảng cáo, kịch bản video và phân tích đối thủ cạnh tranh.',
 'boxes',
 'Sản xuất bài viết, nội dung quảng cáo theo giọng thương hiệu\nTạo ảnh sản phẩm và video ngắn bằng AI\nPhân tích cảm xúc khách hàng trên mạng xã hội',
 'Chi phí sản xuất nội dung cao, cạn ý tưởng, không theo kịp tiến độ chiến dịch.',
 'Tăng sản lượng nội dung 3–5 lần'),
(6, 'Tư vấn kiến trúc & Tích hợp AI theo yêu cầu (Custom AI)',
 'Thiết kế, tinh chỉnh (fine-tuning) mô hình AI và tích hợp API vào hệ thống phần mềm sẵn có của doanh nghiệp.',
 'gitfork',
 'Triển khai On-premise hoặc Private Cloud\nTích hợp API với Website, App, ERP, CRM hiện có\nĐào tạo chuyển giao và bảo trì lâu dài',
 'Doanh nghiệp lo rò rỉ dữ liệu khi dùng AI đám mây hoặc không biết tích hợp vào hệ thống cũ.',
 'Dữ liệu nằm trên hạ tầng riêng · Vận hành độc lập');

-- ---------------------------------------------------------------------
-- Yêu cầu tư vấn / đăng ký khóa học từ form liên hệ
-- user_id: có giá trị khi khách gửi lúc đang đăng nhập
-- ---------------------------------------------------------------------
CREATE TABLE `consultations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) DEFAULT NULL,
  `full_name` varchar(150) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `email` varchar(150) NOT NULL,
  `company` varchar(200) DEFAULT NULL,
  `type` enum('solution','course') NOT NULL DEFAULT 'solution',
  `service_or_course` varchar(255) NOT NULL,
  `note` text DEFAULT NULL,
  `status` enum('new','contacted','done') NOT NULL DEFAULT 'new',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_consultations_user` (`user_id`),
  KEY `idx_consultations_email` (`email`),
  CONSTRAINT `fk_consultations_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `consultations` (`user_id`, `full_name`, `phone`, `email`, `company`, `type`, `service_or_course`, `note`, `status`, `created_at`) VALUES
(NULL, 'Nguyễn Minh Tuấn', '0912 345 678', 'tuan.nguyen@vietlogistics.com', 'Công ty CP Tiếp vận Việt Logistics', 'solution',
 'AI Chatbot CSKH & Tư vấn bán hàng 24/7', 'Khách hỏi ban đêm nhiều, cần chatbot trên Fanpage và Website để chốt đơn.', 'new', NOW() - INTERVAL 15 MINUTE),
(NULL, 'Trần Thị Thu Hà', '0988 765 432', 'ha.tran@vinapharma.vn', 'Dược phẩm VinaPharma', 'course',
 'AI for Leaders — Chiến lược & Lộ trình Ứng dụng AI cho Lãnh đạo', 'Đăng ký cho 3 thành viên Ban Giám đốc, học online cuối tuần.', 'new', NOW() - INTERVAL 2 HOUR),
(NULL, 'Lê Hoàng Nam', '0903 889 911', 'nam.le@anphattech.com', 'Tập đoàn Công nghệ An Phát', 'solution',
 'Trợ lý AI tra cứu tri thức nội bộ (Enterprise RAG)', 'Hơn 500 nhân sự, cần tra cứu quy chế nội bộ, triển khai trên máy chủ riêng.', 'contacted', NOW() - INTERVAL 1 DAY),
(NULL, 'Phạm Quỳnh Nga', '0977 123 999', 'quynhnga.mkt@agencyplus.vn', 'Agency Quảng cáo PlusMedia', 'course',
 'Prompt Engineering Thực chiến cho Dân Văn phòng', 'Quan tâm kỹ thuật Few-shot và Chain-of-Thought để viết kịch bản video.', 'contacted', NOW() - INTERVAL 2 DAY),
(NULL, 'Vũ Đình Trọng', '0934 567 890', 'trong.vu@megaretail.vn', 'Chuỗi Bán lẻ MegaRetail Việt Nam', 'solution',
 'Tự động hóa quy trình nghiệp vụ bằng AI (AI Automation)', 'Đã khảo sát quy trình xử lý hóa đơn đầu vào, chuẩn bị ký hợp đồng PoC.', 'done', NOW() - INTERVAL 5 DAY),
(6, 'Trần Minh Khoa', '0918 654 321', 'demo@synapsecodex.vn', 'FinTech Solution', 'course',
 'AI Automation & No-Code Workflow cho Doanh nghiệp', 'Đã đóng học phí khóa tháng tới, chờ cấp tài khoản học.', 'done', NOW() - INTERVAL 7 DAY);

-- ---------------------------------------------------------------------
-- Dự án nội bộ và task (Kanban ở /admin/projects)
-- ---------------------------------------------------------------------
CREATE TABLE `projects` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- status: task (chờ xử lý) → assign (đã giao) → doing → review → done; review không đạt → error
CREATE TABLE `tasks` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `project_id` int(11) NOT NULL,
  `assigned_to` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `status` enum('task','assign','doing','review','error','done') NOT NULL DEFAULT 'assign',
  `progress` tinyint(3) UNSIGNED NOT NULL DEFAULT 0,
  `due_date` date DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_tasks_project` (`project_id`),
  KEY `idx_tasks_assigned` (`assigned_to`),
  CONSTRAINT `fk_tasks_project` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_tasks_user` FOREIGN KEY (`assigned_to`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `projects` (`id`, `name`, `description`, `created_at`) VALUES
(1, 'Xây dựng Website Synapse Codex', 'Landing page, hệ thống quản trị, xác thực người dùng và quản lý dịch vụ.', '2026-09-14 09:00:00'),
(2, 'Chatbot CSKH cho Việt Logistics', 'Triển khai thử nghiệm chatbot trên Fanpage và Website cho khách hàng Việt Logistics.', '2026-10-02 09:00:00');

INSERT INTO `tasks` (`project_id`, `assigned_to`, `title`, `description`, `status`, `progress`, `due_date`) VALUES
(1, 1, 'Thiết kế Database', 'Vẽ ERD, viết script SQL cho users, services, consultations, projects, tasks.', 'done', 100, '2026-09-16'),
(1, 6, 'API đăng nhập và đăng ký', 'login.php, register.php dùng password_hash và session.', 'done', 100, '2026-09-18'),
(1, 1, 'Trang quản lý dịch vụ', 'CRUD dịch vụ với modal thêm, sửa, xóa.', 'review', 90, '2026-09-25'),
(1, 6, 'Bảng Kanban dự án', 'Hiển thị task theo cột trạng thái, chuyển cột, phân công thành viên.', 'doing', 60, '2026-10-05'),
(1, 1, 'Trang quản lý tư vấn', 'Lọc, tìm kiếm, đổi trạng thái, xuất CSV và in phiếu.', 'assign', 0, '2026-10-10'),
(1, 6, 'Responsive trên điện thoại', 'Kiểm tra giao diện ở màn hình 375px và 768px.', 'error', 40, '2026-10-12'),
(2, 1, 'Khảo sát kịch bản hỏi đáp', 'Thu thập 50 câu hỏi thường gặp từ khách hàng.', 'doing', 30, '2026-12-05'),
(2, 6, 'Kết nối Fanpage', 'Cấu hình webhook Messenger.', 'task', 0, '2026-12-15');

-- ---------------------------------------------------------------------
-- Email đăng ký nhận Ebook ở mục Kiến thức AI
-- ---------------------------------------------------------------------
CREATE TABLE `subscribers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(150) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_subscribers_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
