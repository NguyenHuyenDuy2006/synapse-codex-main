<?php
/**
 * File cấu hình và hàm dùng chung cho toàn bộ API.
 * Mọi endpoint chỉ cần: require_once __DIR__ . '/config.php';
 */

// ---------- Cấu hình ----------
const DB_HOST = 'localhost';
const DB_NAME = 'auth_db';
const DB_USER = 'root';
const DB_PASS = '';

// Các địa chỉ frontend được phép gọi API (Next.js dev chạy ở cổng 3000).
// Không dùng "*" vì API cần gửi kèm cookie phiên đăng nhập.
const ALLOWED_ORIGINS = [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
];

// Danh sách icon hợp lệ cho dịch vụ (phải khớp với lib/serviceIcons.tsx ở frontend).
const SERVICE_ICONS = ['smartphone', 'workflow', 'barchart', 'file-check', 'boxes', 'gitfork', 'code', 'users', 'refresh-cw'];

// ---------- CORS ----------
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ALLOWED_ORIGINS, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header('Access-Control-Allow-Credentials: true');
    header('Vary: Origin');
}
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit();
}

// ---------- Phiên đăng nhập ----------
// Cookie HttpOnly: JavaScript phía trình duyệt không đọc được nên không bị lộ qua XSS.
session_set_cookie_params([
    'lifetime' => 0,
    'path'     => '/',
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

// ---------- Hàm tiện ích ----------
function json_response(array $data, int $code = 200): void
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit();
}

function json_error(string $message, int $code = 400): void
{
    json_response(['status' => false, 'message' => $message], $code);
}

/** Đọc body JSON của request, trả về mảng rỗng nếu không hợp lệ. */
function read_json(): array
{
    $data = json_decode(file_get_contents('php://input'), true);
    return is_array($data) ? $data : [];
}

function require_method(string $method): void
{
    if ($_SERVER['REQUEST_METHOD'] !== $method) {
        json_error('Phương thức không được hỗ trợ.', 405);
    }
}

/** Trả về thông tin người dùng đang đăng nhập hoặc null. */
function current_user(): ?array
{
    return $_SESSION['user'] ?? null;
}

function require_login(): array
{
    $user = current_user();
    if (!$user) {
        json_error('Bạn cần đăng nhập để thực hiện thao tác này.', 401);
    }
    return $user;
}

function require_admin(): array
{
    $user = require_login();
    if (($user['role'] ?? '') !== 'admin') {
        json_error('Bạn không có quyền quản trị.', 403);
    }
    return $user;
}

/** Ghi lỗi chi tiết vào log của server, chỉ trả thông báo chung cho client. */
function db_error(Throwable $e): void
{
    error_log('[synapse-codex] ' . $e->getMessage());
    json_error('Lỗi máy chủ, vui lòng thử lại sau.', 500);
}

// ---------- Kết nối CSDL ----------
try {
    $pdo = new PDO(
        'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]
    );
} catch (PDOException $e) {
    db_error($e);
}
