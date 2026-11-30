<?php
// Khách gửi yêu cầu tư vấn / đăng ký khóa học (công khai).
// Nếu khách đang đăng nhập thì gắn user_id để họ xem lại ở trang "Yêu cầu của tôi".
require_once __DIR__ . '/config.php';
require_method('POST');

$data = read_json();
$full_name = trim($data['full_name'] ?? '');
$phone     = trim($data['phone'] ?? '');
$email     = trim($data['email'] ?? '');
$company   = trim($data['company'] ?? '');
$type      = $data['type'] ?? 'solution';
$item      = trim($data['service_or_course'] ?? '');
$note      = trim($data['note'] ?? '');

if ($full_name === '' || $phone === '' || $email === '') {
    json_error('Vui lòng nhập đầy đủ Họ tên, Số điện thoại và Email.');
}
if (mb_strlen($full_name) > 150 || mb_strlen($company) > 200 || mb_strlen($note) > 2000) {
    json_error('Nội dung nhập quá dài.');
}
// Số điện thoại Việt Nam: bắt đầu bằng 0 hoặc +84, 9–10 chữ số sau đó (cho phép khoảng trắng, dấu chấm, gạch).
$phone_digits = preg_replace('/[\s.\-]/', '', $phone);
if (!preg_match('/^(0|\+84)\d{9,10}$/', $phone_digits)) {
    json_error('Số điện thoại không hợp lệ.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_error('Email không hợp lệ.');
}
if (!in_array($type, ['solution', 'course'], true)) {
    json_error('Loại yêu cầu không hợp lệ.');
}
if ($item === '' || mb_strlen($item) > 255) {
    json_error('Vui lòng chọn dịch vụ hoặc khóa học.');
}

$user = current_user();

try {
    $stmt = $pdo->prepare(
        'INSERT INTO consultations (user_id, full_name, phone, email, company, type, service_or_course, note)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([$user['id'] ?? null, $full_name, $phone, $email, $company ?: null, $type, $item, $note ?: null]);
} catch (PDOException $e) {
    db_error($e);
}

json_response([
    'status'  => true,
    'message' => 'Gửi yêu cầu thành công! Chúng tôi sẽ liên hệ với bạn trong vòng 24 giờ làm việc.',
    'id'      => (int) $pdo->lastInsertId(),
], 201);
