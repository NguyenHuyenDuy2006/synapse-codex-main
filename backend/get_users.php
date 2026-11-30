<?php
// Danh sách thành viên để phân công task (chỉ admin).
require_once __DIR__ . '/config.php';
require_admin();

try {
    $users = $pdo->query('SELECT id, username, full_name, role FROM users ORDER BY id ASC')->fetchAll();
} catch (PDOException $e) {
    db_error($e);
}

json_response(['status' => true, 'data' => $users]);
