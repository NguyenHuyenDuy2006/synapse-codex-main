# Synapse Codex — Website giải pháp & đào tạo AI cho doanh nghiệp

Đồ án 1 — Trường Đại học Kỹ thuật – Công nghệ Cần Thơ
Sinh viên thực hiện: **Nguyễn Huyền Duy** — MSSV **CNTT2411086**

Synapse Codex là website giới thiệu một công ty (giả định) chuyên tư vấn giải pháp AI và đào tạo AI cho doanh nghiệp. Website gồm trang giới thiệu cho khách hàng, khu vực tài khoản cho khách đã đăng ký và trang quản trị cho nhân viên.

## Chức năng

**Khách truy cập**
- Xem dịch vụ (lấy từ CSDL), khóa đào tạo kèm giáo trình từng buổi, dự án tiêu biểu, bài viết kiến thức.
- Bảng tính ROI: nhập quy mô nhân sự, lương, số giờ việc lặp lại → ước tính tiền tiết kiệm, ROI năm đầu và thời gian hoàn vốn; bấm một nút để chuyển số liệu sang form liên hệ.
- Gửi yêu cầu tư vấn giải pháp hoặc đăng ký khóa học (kiểm tra họ tên, số điện thoại Việt Nam, email ở cả frontend và backend).
- Trợ lý trả lời tự động theo từ khóa (dịch vụ, khóa học, chi phí, liên hệ).

**Khách có tài khoản** (`role = user`)
- Đăng ký, đăng nhập, đăng xuất.
- Form liên hệ tự điền họ tên, email.
- Trang **Yêu cầu của tôi** (`/tai-khoan`): xem trạng thái các yêu cầu đã gửi.

**Quản trị viên** (`role = admin`)
- **Tư vấn & Học viên**: tìm kiếm, lọc theo loại và trạng thái, đổi trạng thái (Mới → Đã liên hệ → Hoàn thành), xóa, xuất CSV, in phiếu.
- **Dịch vụ AI**: thêm, sửa, xóa dịch vụ hiển thị trên trang chủ (icon, mô tả, vấn đề khách hàng, hiệu quả, danh sách tính năng).
- **Dự án & Quy trình**: tạo, xóa dự án; bảng Kanban phân công task, sửa task, cập nhật tiến độ, thống kê tiến độ từng thành viên.

Luồng trạng thái task trên Kanban:

```
Chờ xử lý → Đã giao → Đang làm → Chờ duyệt → Hoàn thành
                         ↑            │
                         └─ Cần sửa ←─┘ (duyệt không đạt)
```

## Công nghệ

| Phần | Công nghệ |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3, lucide-react |
| Backend | PHP 8 (PDO, prepared statements), chạy trên Apache của XAMPP |
| CSDL | MariaDB / MySQL (InnoDB, utf8mb4, có khóa ngoại) |
| Công cụ | pnpm, ESLint 10 (flat config), Prettier |

## Cấu trúc thư mục

```
app/                  Các trang Next.js
  page.tsx            Trang chủ (ghép các section)
  login/, register/   Đăng nhập, đăng ký
  tai-khoan/          Yêu cầu của tôi (cần đăng nhập)
  admin/              Trang quản trị (layout.tsx chặn người không phải admin)
components/
  layout/             Header, Footer, AdminNav
  sections/           Các section của trang chủ
  ui/                 Logo, nút, chatbot...
lib/
  api.ts              Hàm gọi API PHP (gửi kèm cookie phiên)
  auth.ts             Lấy người dùng hiện tại từ session, đăng xuất
  constants.ts        Nội dung tĩnh: khóa học, bài viết, thông tin liên hệ
  serviceIcons.tsx    Danh sách icon dịch vụ dùng chung admin / trang chủ
backend/              API PHP, mỗi file một endpoint
  config.php          Kết nối CSDL, CORS, session, hàm kiểm tra quyền
auth_db.sql           Tạo toàn bộ CSDL kèm dữ liệu mẫu
migration.sql         Nâng cấp CSDL phiên bản cũ mà không mất dữ liệu
```

## Cài đặt và chạy

Yêu cầu: XAMPP (Apache + MySQL/MariaDB 10.4 trở lên), Node.js 20 trở lên, pnpm (`npm i -g pnpm`).

1. **Đặt mã nguồn** vào thư mục `htdocs` của XAMPP, ví dụ `D:\xampp\htdocs\synapse-codex-main`.
2. **Bật Apache và MySQL** trong XAMPP Control Panel.
3. **Tạo CSDL**: mở http://localhost/phpmyadmin → tạo database `auth_db` (collation `utf8mb4_general_ci`) → tab *Import* → chọn file `auth_db.sql`.
   - Đã có dữ liệu cũ và muốn giữ lại thì import `migration.sql` thay vì `auth_db.sql`.
4. **Cấu hình frontend**: sao chép `.env.example` thành `.env.local`. Nếu thư mục dự án không tên `synapse-codex-main`, sửa `NEXT_PUBLIC_API_URL` cho đúng.
5. **Chạy frontend**:
   ```bash
   pnpm install
   pnpm dev
   ```
   Mở http://localhost:3000 (dùng đúng `localhost`, không dùng `127.0.0.1`, để trình duyệt gửi cookie đăng nhập tới backend).

Nếu MySQL có mật khẩu hoặc tên CSDL khác, sửa hằng số trong `backend/config.php`. Nếu frontend chạy ở cổng khác 3000, thêm địa chỉ đó vào `ALLOWED_ORIGINS` trong cùng file.

### Tài khoản demo

| Vai trò | Tên đăng nhập | Mật khẩu |
|---|---|---|
| Quản trị viên | `admin` | `Admin@123` |
| Khách hàng | `demo` | `Demo@123` |

### Lệnh khác

```bash
pnpm build        # build bản production
pnpm lint         # kiểm tra code bằng ESLint
pnpm type-check   # kiểm tra kiểu TypeScript
pnpm format       # định dạng code bằng Prettier
```

## Cơ sở dữ liệu

| Bảng | Nội dung | Liên kết |
|---|---|---|
| `users` | Tài khoản, mật khẩu băm, vai trò `admin`/`user` | |
| `services` | Dịch vụ hiển thị trên trang chủ | |
| `consultations` | Yêu cầu tư vấn / đăng ký khóa học | `user_id` → `users.id` (SET NULL) |
| `projects` | Dự án nội bộ | |
| `subscribers` | Email đăng ký nhận Ebook | |
| `tasks` | Công việc trong dự án | `project_id` → `projects.id` (CASCADE), `assigned_to` → `users.id` (CASCADE) |

## API

Tất cả trả về JSON dạng `{ "status": true/false, "message": "...", ... }`. Request POST gửi body JSON.

| Endpoint | Method | Quyền | Chức năng |
|---|---|---|---|
| `login.php` | POST | Công khai | Đăng nhập, tạo session |
| `register.php` | POST | Công khai | Đăng ký tài khoản `user` |
| `logout.php` | POST | Công khai | Hủy session |
| `me.php` | GET | Công khai | Người dùng hiện tại (`user: null` nếu chưa đăng nhập) |
| `read.php` | GET | Công khai | Danh sách dịch vụ |
| `submit_consultation.php` | POST | Công khai | Gửi yêu cầu tư vấn |
| `subscribe.php` | POST | Công khai | Đăng ký email nhận Ebook |
| `my_consultations.php` | GET | Đã đăng nhập | Yêu cầu của chính mình |
| `create_service.php`, `update_service.php`, `delete_service.php` | POST | Admin | Quản lý dịch vụ |
| `get_consultations.php` | GET | Admin | Toàn bộ yêu cầu |
| `update_consultation.php`, `delete_consultation.php` | POST | Admin | Đổi trạng thái, xóa yêu cầu |
| `seed_data.php` | POST | Admin | Nạp lại yêu cầu mẫu khi bảng trống |
| `get_projects.php` | GET | Admin | Dự án kèm số task, thành viên |
| `create_project.php`, `delete_project.php` | POST | Admin | Tạo, xóa dự án |
| `get_tasks.php?project_id=` | GET | Admin | Thông tin dự án và task |
| `create_task.php`, `update_task.php`, `delete_task.php` | POST | Admin | Quản lý task |
| `get_users.php` | GET | Admin | Danh sách thành viên để phân công |

## Bảo mật đã áp dụng

- Mật khẩu băm bằng `password_hash()` / `password_verify()`, không lưu mật khẩu dạng chữ thường.
- Đăng nhập bằng **session PHP**, cookie `HttpOnly` + `SameSite=Lax`, tạo lại session id sau khi đăng nhập (chống session fixation). Frontend không lưu thông tin đăng nhập trong `localStorage`.
- Mọi API quản trị gọi `require_admin()` ở phía server; trang `/admin/*` chỉ là lớp chặn giao diện, không phải lớp bảo vệ chính.
- CORS chỉ cho phép các origin trong `ALLOWED_ORIGINS` (không dùng `*` vì có gửi cookie).
- Truy vấn dùng prepared statement (chống SQL injection); dữ liệu vào được kiểm tra độ dài, định dạng email, số điện thoại, giá trị enum.
- Lỗi CSDL chỉ ghi vào log của server, client nhận thông báo chung.

## Ghi chú

- Nội dung công ty, khách hàng, số liệu và phản hồi trên trang chủ là dữ liệu minh họa cho đồ án.
- Trợ lý chat trả lời theo từ khóa, chưa kết nối mô hình AI thật.
