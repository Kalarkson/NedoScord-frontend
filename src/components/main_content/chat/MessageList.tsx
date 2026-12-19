"use client";

import { useRef, useEffect, useMemo } from "react";
import { LoaderCircle } from "lucide-react";
import { useVirtualizer } from "@tanstack/react-virtual";
import type { Message, User } from "@/types/models";

interface MessageListProps {
  messages: Message[];
  usersMap: Record<string, User>;
  hasMore?: boolean;
  isFetching?: boolean;
  onLoadMore?: () => void;
}

export function MessageList({messages, usersMap, hasMore = false, isFetching = false, onLoadMore}: MessageListProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  const reversedMessages = useMemo(() => [...messages].reverse(), [messages]);

  const virtualizer = useVirtualizer({
    count: hasMore ? reversedMessages.length + 1 : reversedMessages.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,
    overscan: 10,
    paddingStart: 88,
    paddingEnd: 16,
  });

  const virtualItems = virtualizer.getVirtualItems();

  useEffect(() => {
    const lastItem = virtualItems[virtualItems.length - 1];
    if (!lastItem) return;

    if (
      lastItem.index >= reversedMessages.length - 1 &&
      hasMore &&
      !isFetching &&
      onLoadMore
    ) {
      onLoadMore();
    }
  }, [virtualItems, reversedMessages.length, hasMore, isFetching, onLoadMore]);

  return (
    <div
      ref={parentRef}
      className="flex-1 min-h-0 overflow-y-auto px-4"
      style={{ transform: "scaleY(-1)" }}
    >
      <div
        style={{
          height: `${virtualizer.getTotalSize()}px`,
          width: "100%",
          position: "relative",
        }}
      >
        {virtualItems.map((virtualRow) => {
          const isLoaderRow = virtualRow.index > reversedMessages.length - 1;
          const msg = reversedMessages[virtualRow.index];
          const prevMsg = reversedMessages[virtualRow.index + 1];

          const isGrouped = Boolean(
            msg && prevMsg && prevMsg.authorId === msg.authorId
          );

          const author = msg ? usersMap[msg.authorId] : undefined;
          const authorName =
            author?.displayName || author?.username || "Неизвестный";
          const avatarUrl = author?.avatarUrl;

          return (
            <div
              key={virtualRow.key}
              data-index={virtualRow.index}
              ref={virtualizer.measureElement}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${virtualRow.start}px) scaleY(-1)`,
              }}
              className={isGrouped ? "pt-0.5" : "pt-3.5"}
            >
              {isLoaderRow ? (
                <div className="flex items-center justify-center gap-2 shrink-0 py-2">
                  <LoaderCircle className="size-5 text-red-500 animate-spin" />
                  <span className="text-sm text-zinc-300">
                    Загрузка сообщений...
                  </span>
                </div>
              ) : (
                <div className="group flex items-start gap-4 hover:bg-zinc-800/40 rounded px-2 py-0.5">
                  <div className="w-10 shrink-0 flex justify-center">
                    {!isGrouped ? (
                      avatarUrl ? (
                        <img
                          src={avatarUrl}
                          alt={authorName}
                          className="size-10 rounded-full object-cover mt-0.5 select-none bg-zinc-800"
                        />
                      ) : (
                        <div className="size-10 rounded-full bg-zinc-700 flex items-center justify-center text-white font-semibold mt-0.5 select-none">
                          {authorName.slice(0, 1).toUpperCase()}
                        </div>
                      )
                    ) : (
                      <span className="text-[11px] text-zinc-500 opacity-0 group-hover:opacity-100 select-none leading-6">
                        {msg.createdAt?.split(", ")[1] ?? ""}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    {!isGrouped && (
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white hover:underline cursor-pointer">
                          {authorName}
                        </span>
                        {author?.isBot && (
                          <span className="bg-blue-600 text-[10px] font-bold px-1.5 py-0.5 rounded text-white uppercase">
                            BOT
                          </span>
                        )}
                        {msg.createdAt && (
                          <span className="text-xs text-zinc-400">
                            {msg.createdAt}
                          </span>
                        )}
                      </div>
                    )}
                    <p className="text-zinc-200 text-[15px] leading-[1.375rem] break-words whitespace-pre-wrap">
                      {msg.content}
                      {msg.editedAt && (
                        <span className="text-[11px] text-zinc-500 ml-1">
                          (изменено)
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
