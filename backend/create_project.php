<?php
require_once __DIR__ . '/config.php';
require_method('POST');
require_admin();

$data = read_json();
$name = trim($data['name'] ?? '');
$description = trim($data['description'] ?? '');

if ($name === '') {
    json_error('Tên dự án không được để trống.');
}
if (mb_strlen($name) > 255) {
    json_error('Tên dự án tối đa 255 ký tự.');
}

try {
    $stmt = $pdo->prepare('INSERT INTO projects (name, description) VALUES (?, ?)');
    $stmt->execute([$name, $description ?: null]);
    $id = (int) $pdo->lastInsertId();
} catch (PDOException $e) {
    db_error($e);
}

json_response([
    'status'  => true,
    'message' => 'Tạo dự án thành công!',
    'data'    => [
        'id' => $id, 'name' => $name, 'description' => $description,
        'created_at' => date('Y-m-d'), 'task_total' => 0, 'task_done' => 0, 'members' => [],
    ],
], 201);
