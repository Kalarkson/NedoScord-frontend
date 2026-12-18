import { BaseServerContent } from "@/components/main_content";

export default function ServerContentPage({params}: {params: Promise<{ serverId: string }>}) {
  return <BaseServerContent params={params} />;
}