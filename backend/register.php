<?php
require_once __DIR__ . '/config.php';
require_method('POST');

$data = read_json();
$username  = trim($data['username'] ?? '');
$email     = trim($data['email'] ?? '');
$full_name = trim($data['full_name'] ?? '');
$password  = $data['password'] ?? '';

if ($username === '' || $email === '' || $full_name === '' || $password === '') {
    json_error('Vui lòng nhập đầy đủ các trường thông tin.');
}
if (!preg_match('/^[a-zA-Z0-9_]{4,30}$/', $username)) {
    json_error('Tên đăng nhập gồm 4–30 ký tự: chữ không dấu, số hoặc dấu gạch dưới.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_error('Email không hợp lệ.');
}
if (mb_strlen($full_name) > 100) {
    json_error('Họ tên tối đa 100 ký tự.');
}
if (strlen($password) < 6) {
    json_error('Mật khẩu phải có ít nhất 6 ký tự.');
}

try {
    $check = $pdo->prepare('SELECT id FROM users WHERE username = ? OR email = ? LIMIT 1');
    $check->execute([$username, $email]);
    if ($check->fetch()) {
        json_error('Tên đăng nhập hoặc email đã tồn tại.', 409);
    }

    // Tài khoản tự đăng ký luôn có quyền 'user'; quyền admin chỉ cấp trong CSDL.
    $stmt = $pdo->prepare("INSERT INTO users (username, email, full_name, password, role) VALUES (?, ?, ?, ?, 'user')");
    $stmt->execute([$username, $email, $full_name, password_hash($password, PASSWORD_DEFAULT)]);
} catch (PDOException $e) {
    db_error($e);
}

json_response(['status' => true, 'message' => 'Đăng ký tài khoản thành công!'], 201);
