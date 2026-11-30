<?php
require_once __DIR__ . '/config.php';
require_method('POST');
require_admin();

$id = (int) (read_json()['id'] ?? 0);
if ($id <= 0) {
    json_error('ID dịch vụ không hợp lệ.');
}

try {
    $stmt = $pdo->prepare('DELETE FROM services WHERE id = ?');
    $stmt->execute([$id]);
} catch (PDOException $e) {
    db_error($e);
}

if ($stmt->rowCount() === 0) {
    json_error('Không tìm thấy dịch vụ.', 404);
}
json_response(['status' => true, 'message' => 'Đã xóa dịch vụ.']);
