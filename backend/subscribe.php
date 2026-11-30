<?php
// Lưu email đăng ký nhận Ebook / bản tin (công khai).
require_once __DIR__ . '/config.php';
require_method('POST');

$email = trim(read_json()['email'] ?? '');
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 150) {
    json_error('Email không hợp lệ.');
}

try {
    // Email đã đăng ký trước đó thì bỏ qua, không báo lỗi
    $stmt = $pdo->prepare('INSERT IGNORE INTO subscribers (email) VALUES (?)');
    $stmt->execute([$email]);
} catch (PDOException $e) {
    db_error($e);
}

json_response(['status' => true, 'message' => 'Đã ghi nhận email của bạn.']);
