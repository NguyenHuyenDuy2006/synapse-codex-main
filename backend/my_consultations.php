<?php
// Danh sách yêu cầu của chính người dùng đang đăng nhập.
// Gồm yêu cầu gửi khi đã đăng nhập (user_id) và yêu cầu gửi trước đó bằng cùng email.
require_once __DIR__ . '/config.php';
$user = require_login();

try {
    $stmt = $pdo->prepare(
        'SELECT id, type, service_or_course, note, status, created_at
         FROM consultations
         WHERE user_id = ? OR email = ?
         ORDER BY created_at DESC, id DESC'
    );
    $stmt->execute([$user['id'], $user['email']]);
    $rows = $stmt->fetchAll();
} catch (PDOException $e) {
    db_error($e);
}

json_response(['status' => true, 'data' => $rows]);
