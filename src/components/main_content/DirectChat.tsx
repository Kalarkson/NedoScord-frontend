import { getCurrentUser, getUsersMap } from "@/services/auth.service";
import { getChannelMessages, getDirectMessages } from "@/services/channels.service";
import { ChatBox } from "./chat";

export async function DirectChat({ userId }: { userId: string }) {
  const [messages, dms, usersMap, currentUser] = await Promise.all([
    getChannelMessages(userId),
    getDirectMessages(),
    getUsersMap(),
    getCurrentUser(),
  ]);

  const friend = dms.find((d) => d.id === userId);
  const title = friend?.name || userId;

  return (
    <div className="flex flex-col h-full text-white">
      <div className="border-b border-zinc-700 px-4 pt-4 pb-2 font-bold shrink-0">
        @ {title}
      </div>

      <ChatBox
        channelId={userId}
        currentUserId={currentUser.id}
        initialMessages={messages}
        usersMap={usersMap}
        placeholder={`Написать @${title}...`}
      />
    </div>
  );
}