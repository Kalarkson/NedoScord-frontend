import BaseServerContent from "@/components/server_content/BaseServerContent";

export default function ServerContentPage({params}: {params: Promise<{ serverId: string }>}) {
  return <BaseServerContent params={params} />;
}