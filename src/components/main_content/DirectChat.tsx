import { getChannelMessages, getDirectMessages } from "@/data/api";
import { ChatBox } from "./chat";

export async function DirectChat({ userId }: { userId: string }) {
  const [messages, dms] = await Promise.all([
    getChannelMessages("@me", userId),
    getDirectMessages(),
  ]);

  const friend = dms.find((d) => d.id === userId);
  const title = friend ? friend.userName : userId;

  return (
    <div className="flex flex-col h-full text-white">
      <div className="border-b border-zinc-700 pb-2 mb-4 font-bold shrink-0">
        @ {title}
      </div>

      <ChatBox
        initialMessages={messages}
        placeholder={`Написать @${title}...`}
      />
    </div>
  );
}