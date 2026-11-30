<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/service_input.php';
require_method('POST');
require_admin();

$values = service_input(read_json());

try {
    $stmt = $pdo->prepare('INSERT INTO services (title, description, icon, features, pain_point, roi) VALUES (?, ?, ?, ?, ?, ?)');
    $stmt->execute($values);
} catch (PDOException $e) {
    db_error($e);
}

json_response(['status' => true, 'message' => 'Thêm dịch vụ thành công!', 'id' => (int) $pdo->lastInsertId()], 201);
