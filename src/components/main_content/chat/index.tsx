"use client";

import { useState } from "react";
import type { Message, User } from "@/types/models";
import { MessageInput } from "./MessageInput";
import { MessageList } from "./MessageList";

interface ChatBoxProps {
  channelId: string;
  currentUserId: string;
  initialMessages: Message[];
  usersMap: Record<string, User>;
  placeholder: string;
}

export function ChatBox({channelId, currentUserId, initialMessages, usersMap, placeholder}: ChatBoxProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const handleSend = (text: string) => {
    const now = new Date();
    const formattedDate = now.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const newMessage: Message = {
      id: Date.now().toString(),
      channelId,
      authorId: currentUserId,
      type: "default",
      content: text,
      createdAt: formattedDate,
    };

    setMessages((prev) => [...prev, newMessage]);
  };

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden">
      <MessageList messages={messages} usersMap={usersMap} />
      <MessageInput placeholder={placeholder} onSend={handleSend} />
    </div>
  );
}
