import {CURRENT_USER_ID, getChannelMessages, getServerAndChannels, getUsersMap} from "@/data/api";
import { ChatBox } from "./chat";

export async function ServerChannelChat({serverId, channelId}: {serverId: string; channelId: string}) {
  const [messages, server, usersMap] = await Promise.all([
    getChannelMessages(serverId, channelId),
    getServerAndChannels(serverId),
    getUsersMap(),
  ]);

  const channel = server?.channels.find((c) => c.id === channelId);
  const title = channel ? channel.name || channelId : channelId;

  return (
    <div className="flex flex-col h-full text-white">
      <div className="border-b border-zinc-700 px-4 pt-4 pb-2 font-bold shrink-0">
        # {title}
      </div>

      <ChatBox
        channelId={channelId}
        currentUserId={CURRENT_USER_ID}
        initialMessages={messages}
        usersMap={usersMap}
        placeholder={`Написать в #${title}...`}
      />
    </div>
  );
}
