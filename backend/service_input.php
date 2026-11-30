<?php
// Đọc và kiểm tra dữ liệu dịch vụ gửi lên (dùng chung cho thêm và sửa).
function service_input(array $data): array
{
    $title       = trim($data['title'] ?? '');
    $description = trim($data['description'] ?? '');
    $icon        = trim($data['icon'] ?? 'workflow');
    $pain_point  = trim($data['pain_point'] ?? '');
    $roi         = trim($data['roi'] ?? '');
    $features    = $data['features'] ?? '';
    if (is_array($features)) {
        $features = implode("\n", $features);
    }
    $features = trim((string) $features);

    if ($title === '' || $description === '') {
        json_error('Vui lòng nhập đầy đủ tiêu đề và mô tả dịch vụ.');
    }
    if (mb_strlen($title) > 255 || mb_strlen($roi) > 255) {
        json_error('Tiêu đề và hiệu quả tối đa 255 ký tự.');
    }
    if (!in_array($icon, SERVICE_ICONS, true)) {
        json_error('Biểu tượng không hợp lệ.');
    }

    return [$title, $description, $icon, $features, $pain_point ?: null, $roi ?: null];
}
