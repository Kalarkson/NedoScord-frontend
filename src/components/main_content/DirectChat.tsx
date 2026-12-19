import {CURRENT_USER_ID, getChannelMessages, getDirectMessages, getUsersMap} from "@/data/api";
import { ChatBox } from "./chat";

export async function DirectChat({ userId }: { userId: string }) {
  const [messages, dms, usersMap] = await Promise.all([
    getChannelMessages("@me", userId),
    getDirectMessages(),
    getUsersMap(),
  ]);

  const friend = dms.find((d) => d.id === userId);
  const title = friend ? friend.userName : userId;

  return (
    <div className="flex flex-col h-full text-white">
      <div className="border-b border-zinc-700 px-4 pt-4 pb-2 font-bold shrink-0">
        @ {title}
      </div>

      <ChatBox
        channelId={userId}
        currentUserId={CURRENT_USER_ID}
        initialMessages={messages}
        usersMap={usersMap}
        placeholder={`Написать @${title}...`}
      />
    </div>
  );
}
