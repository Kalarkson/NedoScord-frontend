"use client";

import { SendHorizontal } from "lucide-react";
import { useState } from "react";

interface MessageInputProps {
  placeholder: string;
  onSend: (text: string) => void;
}

export function MessageInput({ placeholder, onSend }: MessageInputProps) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    onSend(trimmed);
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="absolute bottom-0 inset-x-0 pt-4 pb-1 pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center gap-2 bg-zinc-900 rounded-xl px-4 py-2.5 border border-zinc-700/60 focus-within:border-blue-500 shadow-lg transition">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-white placeholder-zinc-400 outline-none text-sm"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="text-zinc-400 hover:text-white disabled:opacity-40 transition"
        >
          <SendHorizontal className="size-5" />
        </button>
      </div>
    </form>
  );
}