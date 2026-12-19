import { apiClient } from "@/lib/api-client";
import type { Channel, Message } from "@/types/models";

export async function getDirectMessages(): Promise<Channel[]> {
  try {
    return await apiClient<Channel[]>("/channels/@me");
  } catch {
    return [];
  }
}

export async function getChannelMessages(channelId: string): Promise<Message[]> {
  try {
    return await apiClient<Message[]>(`/channels/${channelId}/messages`);
  } catch {
    return [];
  }
}