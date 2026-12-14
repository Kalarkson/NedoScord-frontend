import { getChannelMessages } from "@/data/api";

export async function DirectChat({ userId }: { userId: string }) {
  const messages = await getChannelMessages("@me", userId);

  return (
    <div className="flex flex-col h-full text-white">
      <div className="border-b border-zinc-700 pb-2 mb-4 font-bold shrink-0">
        Личный чат с пользователем: {userId}
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {messages.length === 0 ? (
          <p className="text-zinc-400">В этой переписке пока нет сообщений.</p>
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