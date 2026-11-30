<?php
// Thông tin một dự án và toàn bộ task của dự án đó.
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/task_common.php';
require_admin();

$project_id = (int) ($_GET['project_id'] ?? 0);
if ($project_id <= 0) {
    json_error('Thiếu hoặc sai project_id.');
}

try {
    $stmt = $pdo->prepare("SELECT id, name, description, DATE_FORMAT(created_at, '%Y-%m-%d') AS created_at FROM projects WHERE id = ?");
    $stmt->execute([$project_id]);
    $project = $stmt->fetch();
    if (!$project) {
        json_error('Không tìm thấy dự án.', 404);
    }

    $stmt = $pdo->prepare(
        'SELECT t.id, t.project_id, t.assigned_to, u.full_name AS assignee_name,
                t.title, t.description, t.status, t.progress, t.due_date
         FROM tasks t JOIN users u ON u.id = t.assigned_to
         WHERE t.project_id = ?
         ORDER BY t.created_at DESC, t.id DESC'
    );
    $stmt->execute([$project_id]);
    $tasks = $stmt->fetchAll();
} catch (PDOException $e) {
    db_error($e);
}

json_response(['status' => true, 'project' => $project, 'data' => $tasks]);
