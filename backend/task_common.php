<?php
// Hằng số và hàm dùng chung cho các API task.
const TASK_STATUSES = ['task', 'assign', 'doing', 'review', 'error', 'done'];

/** Lấy một task kèm tên người được giao. */
function find_task(PDO $pdo, int $id): ?array
{
    $stmt = $pdo->prepare(
        'SELECT t.id, t.project_id, t.assigned_to, u.full_name AS assignee_name,
                t.title, t.description, t.status, t.progress, t.due_date
         FROM tasks t JOIN users u ON u.id = t.assigned_to
         WHERE t.id = ?'
    );
    $stmt->execute([$id]);
    return $stmt->fetch() ?: null;
}

function valid_date(?string $date): bool
{
    if ($date === null || $date === '') {
        return true;
    }
    $d = DateTime::createFromFormat('Y-m-d', $date);
    return $d && $d->format('Y-m-d') === $date;
}
