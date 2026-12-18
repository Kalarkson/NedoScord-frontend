import { Suspense } from "react";
import { DirectChat } from "./DirectChat";
import { ServerChannelChat } from "./ServerChannelChat";

export { BaseServerContent } from "./BaseServerContent";

async function ChatContent({params}: {params: Promise<{ serverId: string; channelId: string }>}) {
  const { serverId, channelId } = await params;
  const decodedServerId = decodeURIComponent(serverId);

  if (decodedServerId === "@me") {
    return <DirectChat userId={channelId} />;
  }

  return <ServerChannelChat serverId={decodedServerId} channelId={channelId} />;
}

export function ChannelChat({params}: {params: Promise<{ serverId: string; channelId: string }>}) {
  return (
    <Suspense fallback={<div className="text-white">Загрузка сообщений...</div>}>
      <ChatContent params={params} />
    </Suspense>
  );
}