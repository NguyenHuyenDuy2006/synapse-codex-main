<?php
// Danh sách dịch vụ (công khai, dùng cho trang chủ và form liên hệ).
require_once __DIR__ . '/config.php';

try {
    $services = $pdo->query('SELECT id, title, description, icon, features, pain_point, roi FROM services ORDER BY id ASC')->fetchAll();
} catch (PDOException $e) {
    db_error($e);
}

foreach ($services as &$service) {
    // features lưu dạng văn bản, mỗi dòng một tính năng
    $lines = preg_split('/\r?\n/', (string) $service['features']);
    $service['features'] = array_values(array_filter(array_map('trim', $lines), 'strlen'));
}
unset($service);

json_response(['status' => true, 'data' => $services]);
