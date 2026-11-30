<?php
// Cập nhật task: chỉ các trường có gửi lên mới được thay đổi.
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/task_common.php';
require_method('POST');
require_admin();

$data = read_json();
$id = (int) ($data['id'] ?? 0);
if ($id <= 0) {
    json_error('ID task không hợp lệ.');
}

try {
    $task = find_task($pdo, $id);
} catch (PDOException $e) {
    db_error($e);
}
if (!$task) {
    json_error('Không tìm thấy task.', 404);
}

$old_status = $task['status'];

if (array_key_exists('title', $data)) {
    $task['title'] = trim((string) $data['title']);
    if ($task['title'] === '' || mb_strlen($task['title']) > 255) {
        json_error('Tiêu đề không hợp lệ.');
    }
}
if (array_key_exists('description', $data)) {
    $task['description'] = trim((string) $data['description']) ?: null;
}
if (array_key_exists('assigned_to', $data)) {
    $task['assigned_to'] = (int) $data['assigned_to'];
}
if (array_key_exists('due_date', $data)) {
    $task['due_date'] = trim((string) $data['due_date']) ?: null;
    if (!valid_date($task['due_date'])) {
        json_error('Hạn hoàn thành không hợp lệ.');
    }
}
if (array_key_exists('status', $data)) {
    if (!in_array($data['status'], TASK_STATUSES, true)) {
        json_error('Trạng thái không hợp lệ.');
    }
    $task['status'] = $data['status'];
}
if (array_key_exists('progress', $data)) {
    $task['progress'] = max(0, min(100, (int) $data['progress']));
}
// Task hoàn thành thì tiến độ luôn là 100%.
if ($task['status'] === 'done') {
    $task['progress'] = 100;
} elseif ($old_status === 'done' && !array_key_exists('progress', $data)) {
    $task['progress'] = 90; // mở lại task đã xong thì không còn 100%
}

try {
    $stmt = $pdo->prepare(
        'UPDATE tasks SET title = ?, description = ?, assigned_to = ?, due_date = ?, status = ?, progress = ? WHERE id = ?'
    );
    $stmt->execute([
        $task['title'], $task['description'], $task['assigned_to'],
        $task['due_date'], $task['status'], $task['progress'], $id,
    ]);
    $task = find_task($pdo, $id);
} catch (PDOException $e) {
    if ($e->getCode() === '23000') {
        json_error('Thành viên không tồn tại.');
    }
    db_error($e);
}

json_response(['status' => true, 'message' => 'Đã cập nhật task.', 'data' => $task]);
