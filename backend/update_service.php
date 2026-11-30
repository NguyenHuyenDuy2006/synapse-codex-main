<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/service_input.php';
require_method('POST');
require_admin();

$data = read_json();
$id = (int) ($data['id'] ?? 0);
if ($id <= 0) {
    json_error('ID dịch vụ không hợp lệ.');
}
$values = service_input($data);

try {
    $stmt = $pdo->prepare('UPDATE services SET title = ?, description = ?, icon = ?, features = ?, pain_point = ?, roi = ? WHERE id = ?');
    $stmt->execute([...$values, $id]);
    if ($stmt->rowCount() === 0) {
        $exists = $pdo->prepare('SELECT 1 FROM services WHERE id = ?');
        $exists->execute([$id]);
        if (!$exists->fetch()) {
            json_error('Không tìm thấy dịch vụ.', 404);
        }
    }
} catch (PDOException $e) {
    db_error($e);
}

json_response(['status' => true, 'message' => 'Cập nhật dịch vụ thành công!']);
