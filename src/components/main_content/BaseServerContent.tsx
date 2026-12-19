import { Bug, Hash, MessageSquare } from "lucide-react";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getDirectMessages } from "@/services/channels.service";
import { getServerAndChannels } from "@/services/guilds.service";

async function ServerContent({ params }: { params: Promise<{ serverId: string }> }) {
  const { serverId } = await params;
  const decodedId = decodeURIComponent(serverId);

  if (decodedId === "@me") {
    const dms = await getDirectMessages();
    const firstDm = dms[0];

    if (firstDm) {
      redirect(`/channels/@me/${firstDm.id}`);
    }

    return (
      <div className="flex-1 w-full flex flex-col items-center justify-center text-center gap-2 text-zinc-200">
        <MessageSquare className="size-16 text-zinc-500" />
        <div className="text-lg font-medium">У вас пока нет личных сообщений</div>
        <p className="text-sm text-zinc-400">Найдите друзей, чтобы начать общение</p>
      </div>
    );
  }

  const server = await getServerAndChannels(decodedId);

  if (!server) {
    return (
      <div className="flex-1 w-full flex flex-col items-center justify-center text-center gap-2 text-zinc-200">
        <Bug className="size-16 text-red-500" />
        <div className="text-lg font-medium">Сервер не найден</div>
      </div>
    );
  }

  const firstChannel = server.channels[0];
  if (firstChannel) {
    redirect(`/channels/${server.id}/${firstChannel.id}`);
  }

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-center text-center gap-2 text-zinc-200">
      <Hash className="size-24 text-red-500" />
      <div className="text-lg font-medium">У вас пока нет каналов!</div>
      <button className="text-sm text-zinc-400 hover:text-zinc-200 transition">
        Создайте текстовый канал, чтобы начать общение
      </button>
    </div>
  );
}

export function BaseServerContent({ params }: { params: Promise<{ serverId: string }> }) {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center text-zinc-400">
          Загрузка...
        </div>
      }
    >
      <ServerContent params={params} />
    </Suspense>
  );
}