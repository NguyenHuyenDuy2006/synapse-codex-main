<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/task_common.php';
require_method('POST');
require_admin();

$data = read_json();
$project_id  = (int) ($data['project_id'] ?? 0);
$assigned_to = (int) ($data['assigned_to'] ?? 0);
$title       = trim($data['title'] ?? '');
$description = trim($data['description'] ?? '');
$due_date    = trim($data['due_date'] ?? '') ?: null;

if ($project_id <= 0 || $assigned_to <= 0 || $title === '') {
    json_error('Vui lòng nhập đủ: dự án, người thực hiện và tiêu đề công việc.');
}
if (mb_strlen($title) > 255) {
    json_error('Tiêu đề tối đa 255 ký tự.');
}
if (!valid_date($due_date)) {
    json_error('Hạn hoàn thành không hợp lệ.');
}

try {
    // Task mới đã có người nhận nên bắt đầu ở cột "Đã giao".
    $stmt = $pdo->prepare(
        "INSERT INTO tasks (project_id, assigned_to, title, description, status, due_date) VALUES (?, ?, ?, ?, 'assign', ?)"
    );
    $stmt->execute([$project_id, $assigned_to, $title, $description ?: null, $due_date]);
    $task = find_task($pdo, (int) $pdo->lastInsertId());
} catch (PDOException $e) {
    // Mã 23000: vi phạm khóa ngoại (dự án hoặc thành viên không tồn tại)
    if ($e->getCode() === '23000') {
        json_error('Dự án hoặc thành viên không tồn tại.');
    }
    db_error($e);
}

json_response(['status' => true, 'message' => 'Đã tạo task.', 'data' => $task], 201);
