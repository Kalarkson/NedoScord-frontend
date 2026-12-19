"use server";

import { apiClient } from "@/lib/api-client";
import type { Message } from "@/types/models";

export async function sendMessageAction(channelId: string, content: string): Promise<Message | null> {
  try {
    return await apiClient<Message>(`/channels/${channelId}/messages`, {
      method: "POST",
      body: JSON.stringify({ content }),
      redirectOn401: false,
    });
  } catch (error) {
    console.error("Ошибка отправки сообщения:", error);
    return null;
  }
}

export async function editMessageAction(channelId: string, messageId: string, content: string): Promise<Message | null> {
  try {
    return await apiClient<Message>(`/channels/${channelId}/messages/${messageId}`, {
      method: "PATCH",
      body: JSON.stringify({ content }),
      redirectOn401: false,
    });
  } catch (error) {
    console.error("Ошибка редактирования сообщения:", error);
    return null;
  }
}

export async function deleteMessageAction(channelId: string, messageId: string): Promise<boolean> {
  try {
    await apiClient<void>(`/channels/${channelId}/messages/${messageId}`, {
      method: "DELETE",
      redirectOn401: false,
    });
    return true;
  } catch (error) {
    console.error("Ошибка удаления сообщения:", error);
    return false;
  }
}