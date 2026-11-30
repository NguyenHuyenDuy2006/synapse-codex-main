<?php
require_once __DIR__ . '/config.php';
require_admin();

try {
    $rows = $pdo->query('SELECT * FROM consultations ORDER BY created_at DESC, id DESC')->fetchAll();
} catch (PDOException $e) {
    db_error($e);
}

json_response(['status' => true, 'data' => $rows, 'total' => count($rows)]);
