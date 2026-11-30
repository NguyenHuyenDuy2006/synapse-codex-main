<?php
require_once __DIR__ . '/config.php';
require_method('POST');

$data = read_json();
$username = trim($data['username'] ?? '');
$password = $data['password'] ?? '';

if ($username === '' || $password === '') {
    json_error('Vui lòng nhập đầy đủ tài khoản và mật khẩu.');
}

try {
    $stmt = $pdo->prepare('SELECT id, username, email, full_name, password, role FROM users WHERE username = ? LIMIT 1');
    $stmt->execute([$username]);
    $user = $stmt->fetch();
} catch (PDOException $e) {
    db_error($e);
}

// Chỉ chấp nhận mật khẩu đã băm bằng password_hash().
// Dùng chung một thông báo để không tiết lộ tài khoản nào tồn tại.
if (!$user || !password_verify($password, $user['password'])) {
    json_error('Tên đăng nhập hoặc mật khẩu không đúng.', 401);
}

unset($user['password']);
session_regenerate_id(true); // chống tấn công cố định phiên (session fixation)
$_SESSION['user'] = $user;

json_response(['status' => true, 'message' => 'Đăng nhập thành công!', 'user' => $user]);
