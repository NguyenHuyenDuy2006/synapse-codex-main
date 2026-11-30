<?php
// Nạp lại dữ liệu mẫu cho bảng consultations khi bảng đang trống (chỉ admin, phục vụ demo).
// Dữ liệu mẫu đầy đủ nằm trong auth_db.sql; file này chỉ dùng khi đã lỡ xóa hết đăng ký.
require_once __DIR__ . '/config.php';
require_method('POST');
require_admin();

$samples = [
    ['Nguyễn Minh Tuấn', '0912 345 678', 'tuan.nguyen@vietlogistics.com', 'Công ty CP Tiếp vận Việt Logistics', 'solution',
     'AI Chatbot CSKH & Tư vấn bán hàng 24/7', 'Khách hỏi ban đêm nhiều, cần chatbot trên Fanpage và Website để chốt đơn.', 'new'],
    ['Trần Thị Thu Hà', '0988 765 432', 'ha.tran@vinapharma.vn', 'Dược phẩm VinaPharma', 'course',
     'AI for Leaders — Chiến lược & Lộ trình Ứng dụng AI cho Lãnh đạo', 'Đăng ký cho 3 thành viên Ban Giám đốc, học online cuối tuần.', 'new'],
    ['Lê Hoàng Nam', '0903 889 911', 'nam.le@anphattech.com', 'Tập đoàn Công nghệ An Phát', 'solution',
     'Trợ lý AI tra cứu tri thức nội bộ (Enterprise RAG)', 'Hơn 500 nhân sự, cần tra cứu quy chế nội bộ, triển khai trên máy chủ riêng.', 'contacted'],
];

try {
    $count = (int) $pdo->query('SELECT COUNT(*) FROM consultations')->fetchColumn();
    if ($count > 0) {
        json_response(['status' => true, 'message' => "Bảng đã có $count đăng ký, không cần nạp mẫu.", 'inserted' => 0]);
    }
    $stmt = $pdo->prepare(
        'INSERT INTO consultations (full_name, phone, email, company, type, service_or_course, note, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    );
    foreach ($samples as $row) {
        $stmt->execute($row);
    }
} catch (PDOException $e) {
    db_error($e);
}

json_response(['status' => true, 'message' => 'Đã nạp ' . count($samples) . ' đăng ký mẫu.', 'inserted' => count($samples)], 201);
