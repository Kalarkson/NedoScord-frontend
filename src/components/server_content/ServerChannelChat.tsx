import { getChannelMessages } from "@/data/api";

export async function ServerChannelChat({serverId, channelId}: {serverId: string; channelId: string}) {
  const messages = await getChannelMessages(serverId, channelId);

  return (
    <div className="flex flex-col h-full text-white">
      <div className="border-b border-zinc-700 pb-2 mb-4 font-bold shrink-0">
        Канал: #{channelId}
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {messages.length === 0 ? (
          <p className="text-zinc-400">В этом канале пока нет сообщений.</p>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className="bg-zinc-900/60 p-3 rounded-lg">
              <p className="text-zinc-100">{msg.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}