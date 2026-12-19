"use client";

import { useState } from "react";
import { sendMessageAction } from "@/actions/messages.actions";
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

export function ChatBox({channelId, initialMessages, usersMap, placeholder}: ChatBoxProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const handleSend = async (text: string) => {
    const savedMessage = await sendMessageAction(channelId, text);
    if (savedMessage) {
      setMessages((prev) => [...prev, savedMessage]);
    }
  };

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden">
      <MessageList messages={messages} usersMap={usersMap} />
      <MessageInput placeholder={placeholder} onSend={handleSend} />
    </div>
  );
}