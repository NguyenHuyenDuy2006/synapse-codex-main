-- Chạy script này trong phpMyAdmin để tạo thêm bảng cho chức năng quản lý dự án & task
-- Lưu ý: Đã bỏ FOREIGN KEY để tránh lỗi errno 150 trên MariaDB/XAMPP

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
  `status` enum('task','assign','doing','done','review','error') NOT NULL DEFAULT 'task',
  `progress` int(11) NOT NULL DEFAULT 0,
  `due_date` date DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_project_id` (`project_id`),
  KEY `idx_assigned_to` (`assigned_to`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Thêm dự án mẫu để test
INSERT IGNORE INTO `projects` (`id`, `name`, `description`) VALUES
(1, 'Xây dựng Website Synapse Codex', 'Landing page, hệ thống quản trị và quản lý dịch vụ');

-- Thêm task mẫu (project_id=1, assigned_to=1)
INSERT IGNORE INTO `tasks` (`project_id`, `assigned_to`, `title`, `description`, `status`, `progress`, `due_date`) VALUES
(1, 1, 'Thiết kế Database', 'Tạo sơ đồ ERD và viết script SQL', 'done', 100, '2026-09-20');
