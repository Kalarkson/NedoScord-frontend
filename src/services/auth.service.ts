import { apiClient } from "@/lib/api-client";
import type { User } from "@/types/models";

export async function getCurrentUser(): Promise<User> {
  return apiClient<User>("/profile");
}

export async function getUsersMap(): Promise<Record<string, User>> {
  try {
    const users = await apiClient<User[]>("/users");
    return Object.fromEntries(users.map((u) => [u.id, u]));
  } catch {
    return {};
  }
}