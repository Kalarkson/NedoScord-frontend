import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const BACKEND_URL = process.env.BACKEND_URL;

export class ForbiddenError extends Error {
  constructor(message = "Нет доступа") {
    super(message);
    this.name = "ForbiddenError";
  }
}

interface FetchOptions extends RequestInit {
  redirectOn401?: boolean;
}

export async function apiClient<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { redirectOn401 = true, headers, ...restOptions } = options;

  const cookieStore = await cookies();
  const token = cookieStore.get("jwt_token")?.value;

  if (!token) {
    if (redirectOn401) {
      redirect("/api/auth/session");
    }
    throw new Error("Токен авторизации отсутствует");
  }

  const res = await fetch(`${BACKEND_URL}${endpoint}`, {
    ...restOptions,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...headers,
    },
  });

  if (res.status === 403) {
    throw new ForbiddenError("Нет доступа к этому разделу");
  }

  if (res.status === 401) {
    if (redirectOn401) {
      redirect("/api/auth/session");
    }
    throw new Error("Сессия истекла (401)");
  }

  if (!res.ok) {
    throw new Error(`Ошибка бэкенда [${res.status}] на ${endpoint}`);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json();
}
