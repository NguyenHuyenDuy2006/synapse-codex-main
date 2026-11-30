<?php
require_once __DIR__ . '/config.php';
require_method('POST');
require_admin();

$data   = read_json();
$id     = (int) ($data['id'] ?? 0);
$status = $data['status'] ?? '';

if ($id <= 0 || !in_array($status, ['new', 'contacted', 'done'], true)) {
    json_error('Dữ liệu không hợp lệ.');
}

try {
    $stmt = $pdo->prepare('UPDATE consultations SET status = ? WHERE id = ?');
    $stmt->execute([$status, $id]);
} catch (PDOException $e) {
    db_error($e);
}

json_response(['status' => true, 'message' => 'Cập nhật trạng thái thành công.']);
