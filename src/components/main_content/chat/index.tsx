"use client";

import { useState } from "react";
import { MessageInput } from "./MessageInput";
import { Message, MessageList } from "./MessageList";

interface ChatBoxProps {
  initialMessages: Message[];
  placeholder: string;
}

export function ChatBox({ initialMessages, placeholder }: ChatBoxProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const handleSend = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden">
      <MessageList messages={messages} />
      <MessageInput placeholder={placeholder} onSend={handleSend} />
    </div>
  );
}
