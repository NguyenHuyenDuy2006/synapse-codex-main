"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export interface CurrentUser {
  id: number;
  username: string;
  email: string;
  full_name: string;
  role: "admin" | "user";
}

/*
 * Trạng thái đăng nhập lấy từ session PHP (me.php), không lưu trong localStorage.
 * Kết quả được nhớ tạm trong bộ nhớ để Header và trang admin không gọi API trùng lặp.
 */
let cachedUser: CurrentUser | null | undefined;
let pending: Promise<CurrentUser | null> | null = null;
const listeners = new Set<(user: CurrentUser | null) => void>();

function notify(user: CurrentUser | null) {
  cachedUser = user;
  listeners.forEach((listener) => listener(user));
}

export function loadCurrentUser(): Promise<CurrentUser | null> {
  if (cachedUser !== undefined) return Promise.resolve(cachedUser);
  if (!pending) {
    pending = api<{ status: boolean; user: CurrentUser | null }>("me.php")
      .then((data) => data.user)
      .catch(() => null)
      .then((user) => {
        pending = null;
        notify(user);
        return user;
      });
  }
  return pending;
}

/** Gọi sau khi đăng nhập thành công. */
export function setCurrentUser(user: CurrentUser | null) {
  notify(user);
}

export async function logout() {
  try {
    await api("logout.php", {});
  } finally {
    notify(null);
  }
}

export function useCurrentUser() {
  const [user, setUser] = useState<CurrentUser | null | undefined>(cachedUser);

  useEffect(() => {
    listeners.add(setUser);
    loadCurrentUser();
    return () => {
      listeners.delete(setUser);
    };
  }, []);

  return { user: user ?? null, loading: user === undefined };
}
