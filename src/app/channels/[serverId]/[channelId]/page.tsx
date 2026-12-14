import { ChannelChat } from "@/components/server_content";

export default function ChannelPage({params}: {params: Promise<{ serverId: string; channelId: string }>}) {
  return <ChannelChat params={params} />;
}