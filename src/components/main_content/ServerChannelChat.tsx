import { getChannelMessages, getServerAndChannels } from "@/data/api";
import { ChatBox } from "./chat";

export async function ServerChannelChat({serverId, channelId}: {serverId: string; channelId: string}) {
  const [messages, server] = await Promise.all([
    getChannelMessages(serverId, channelId),
    getServerAndChannels(serverId),
  ]);

  const channel = server?.channels.find((c) => c.id === channelId);
  const title = channel ? channel.name : channelId;

  return (
    <div className="flex flex-col h-full text-white bg-red-700">
      <div className="border-b border-zinc-700 pb-2 mb-4 font-bold shrink-0">
        # {title}
      </div>

      <ChatBox
        initialMessages={messages}
        placeholder={`Написать в #${title}...`}
      />
    </div>
  );
}