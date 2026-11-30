<?php
require_once __DIR__ . '/config.php';
require_admin();

try {
    $projects = $pdo->query(
        "SELECT p.id, p.name, p.description,
                DATE_FORMAT(p.created_at, '%Y-%m-%d') AS created_at,
                COUNT(t.id) AS task_total,
                COALESCE(SUM(t.status = 'done'), 0) AS task_done,
                GROUP_CONCAT(DISTINCT u.full_name ORDER BY u.full_name SEPARATOR '||') AS members
         FROM projects p
         LEFT JOIN tasks t ON t.project_id = p.id
         LEFT JOIN users u ON u.id = t.assigned_to
         GROUP BY p.id
         ORDER BY p.id DESC"
    )->fetchAll();
} catch (PDOException $e) {
    db_error($e);
}

foreach ($projects as &$p) {
    $p['task_total'] = (int) $p['task_total'];
    $p['task_done']  = (int) $p['task_done'];
    $p['members']    = $p['members'] ? explode('||', $p['members']) : [];
}
unset($p);

json_response(['status' => true, 'data' => $projects]);
