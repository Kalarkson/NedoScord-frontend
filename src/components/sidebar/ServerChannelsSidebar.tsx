import { Bug } from "lucide-react";
import Link from "next/link";
import { getServerAndChannels } from "@/services/guilds.service";

export async function ServerChannelsSidebar({ serverId }: { serverId: string }) {
  const server = await getServerAndChannels(serverId);

  if (!server) {
    return (
      <div className="flex-1 w-full flex flex-col items-center justify-center text-center gap-2 text-zinc-200">
        <Bug className="size-16 text-red-500" />
        <div className="text-lg font-medium">Сервер не найден</div>
      </div>
    );
  }

  return (
    <>
      <div className="w-full h-30 bg-green-500 p-2 font-medium shrink-0">
        {server.name}
      </div>
      {server.channels.map((channel) => (
        <Link
          key={channel.id}
          href={`/channels/${server.id}/${channel.id}`}
          className="w-[calc(100%-8px)] h-7 bg-blue-500 hover:bg-blue-400 rounded-lg px-2 flex items-center shrink-0 transition"
        >
          # {channel.name}
        </Link>
      ))}
    </>
  );
}