"use server";

import { revalidatePath } from "next/cache";
import { apiClient } from "@/lib/api-client";
import type { Channel, ChannelType, Guild } from "@/types/models";

export async function createGuildAction(name: string): Promise<Guild | null> {
  try {
    const guild = await apiClient<Guild>("/guilds", {
      method: "POST",
      body: JSON.stringify({ name }),
      redirectOn401: false,
    });
    revalidatePath("/channels", "layout");
    return guild;
  } catch (error) {
    console.error("Ошибка создания сервера:", error);
    return null;
  }
}

export async function createChannelAction(guildId: string, name: string, type: ChannelType = "guild_text"): Promise<Channel | null> {
  try {
    const channel = await apiClient<Channel>(`/guilds/${guildId}/channels`, {
      method: "POST",
      body: JSON.stringify({ name, type }),
      redirectOn401: false,
    });
    revalidatePath(`/channels/${guildId}`, "layout");
    return channel;
  } catch (error) {
    console.error("Ошибка создания канала:", error);
    return null;
  }
}