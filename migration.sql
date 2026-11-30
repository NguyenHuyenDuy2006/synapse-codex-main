-- =====================================================================
-- Nâng cấp CSDL `auth_db` phiên bản cũ lên phiên bản mới MÀ KHÔNG XÓA DỮ LIỆU.
-- Chỉ cần chạy khi bạn đã có dữ liệu thật và không muốn import lại auth_db.sql.
-- Chạy được nhiều lần (các lệnh đều kiểm tra IF NOT EXISTS). Yêu cầu MariaDB 10.4+ (XAMPP).
-- =====================================================================

SET NAMES utf8mb4;

-- 1. users: role chỉ nhận admin/user
UPDATE `users` SET `role` = 'user' WHERE `role` IS NULL OR `role` NOT IN ('admin', 'user');
ALTER TABLE `users` MODIFY `role` enum('admin','user') NOT NULL DEFAULT 'user';

-- 2. services: thêm cột vấn đề khách hàng và hiệu quả
ALTER TABLE `services`
  ADD COLUMN IF NOT EXISTS `pain_point` text DEFAULT NULL AFTER `features`,
  ADD COLUMN IF NOT EXISTS `roi` varchar(255) DEFAULT NULL AFTER `pain_point`;

-- 3. consultations: gắn yêu cầu với tài khoản người gửi
ALTER TABLE `consultations`
  ADD COLUMN IF NOT EXISTS `user_id` int(11) DEFAULT NULL AFTER `id`,
  ADD INDEX IF NOT EXISTS `idx_consultations_user` (`user_id`),
  ADD INDEX IF NOT EXISTS `idx_consultations_email` (`email`);
ALTER TABLE `consultations`
  ADD CONSTRAINT `fk_consultations_user` FOREIGN KEY IF NOT EXISTS (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

-- 4. projects / tasks: tạo nếu chưa có
CREATE TABLE IF NOT EXISTS `projects` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS `tasks` (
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
  KEY `idx_tasks_assigned` (`assigned_to`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

ALTER TABLE `tasks` MODIFY `progress` tinyint(3) UNSIGNED NOT NULL DEFAULT 0;

-- 5. Khóa ngoại cho tasks. Lỗi errno 150 trước đây xảy ra khi bảng cha chưa tồn tại
--    hoặc có task trỏ tới dự án / thành viên đã bị xóa, nên dọn dữ liệu mồ côi trước.
DELETE t FROM `tasks` t LEFT JOIN `projects` p ON p.id = t.project_id WHERE p.id IS NULL;
DELETE t FROM `tasks` t LEFT JOIN `users` u ON u.id = t.assigned_to WHERE u.id IS NULL;
ALTER TABLE `tasks`
  ADD CONSTRAINT `fk_tasks_project` FOREIGN KEY IF NOT EXISTS (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_tasks_user` FOREIGN KEY IF NOT EXISTS (`assigned_to`) REFERENCES `users` (`id`) ON DELETE CASCADE;

-- 6. Bảng email đăng ký nhận Ebook
CREATE TABLE IF NOT EXISTS `subscribers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(150) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_subscribers_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- 7. Sửa email gõ nhầm trong dữ liệu cũ
UPDATE IGNORE `users` SET `email` = REPLACE(`email`, '.edu.vnm', '.edu.vn') WHERE `email` LIKE '%.edu.vnm';
