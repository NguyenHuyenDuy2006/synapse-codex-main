/**
 * Gọi API PHP trong thư mục backend/.
 * Địa chỉ backend lấy từ biến môi trường NEXT_PUBLIC_API_URL (xem .env.example).
 */
export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost/synapse-codex-main/backend"
).replace(/\/$/, "");

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
  }
}

type ApiResponse = { status: boolean; message?: string } & Record<string, unknown>;

/**
 * Gửi request tới `${API_URL}/${path}`.
 * - credentials: "include" để trình duyệt gửi kèm cookie phiên đăng nhập (PHPSESSID).
 * - Có `body` thì gửi POST dạng JSON, không có thì GET.
 * - Ném ApiError khi mất kết nối hoặc server trả status = false.
 */
export async function api<T extends ApiResponse = ApiResponse>(
  path: string,
  body?: unknown
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/${path}`, {
      method: body === undefined ? "GET" : "POST",
      credentials: "include",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      "Không kết nối được máy chủ. Hãy kiểm tra Apache và MySQL trong XAMPP đã bật chưa.",
      0
    );
  }

  let data: T;
  try {
    data = (await res.json()) as T;
  } catch {
    throw new ApiError("Máy chủ trả về dữ liệu không hợp lệ.", res.status);
  }

  if (!res.ok || !data.status) {
    throw new ApiError(data.message || "Yêu cầu thất bại.", res.status);
  }
  return data;
}

/** Lấy thông báo lỗi để hiển thị cho người dùng. */
export function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : "Đã xảy ra lỗi không xác định.";
}
