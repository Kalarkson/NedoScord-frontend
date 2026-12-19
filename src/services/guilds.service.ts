import { apiClient } from "@/lib/api-client";
import type { Guild } from "@/types/models";

export async function getServersList(): Promise<Pick<Guild, "id" | "name" | "iconUrl">[]> {
  try {
    return await apiClient<Pick<Guild, "id" | "name" | "iconUrl">[]>("/guilds");
  } catch {
    return [];
  }
}

export async function getServerAndChannels(serverId: string): Promise<Guild | null> {
  try {
    return await apiClient<Guild>(`/guilds/${serverId}`);
  } catch {
    return null;
  }
}