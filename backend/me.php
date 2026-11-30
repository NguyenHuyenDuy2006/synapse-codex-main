<?php
// Trả về người dùng của phiên hiện tại (user = null nếu chưa đăng nhập).
// Frontend dùng để hiển thị Header và chặn trang admin.
require_once __DIR__ . '/config.php';

json_response(['status' => true, 'user' => current_user()]);
