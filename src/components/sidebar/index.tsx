import { Suspense } from "react";
import { DirectMessagesSidebar } from "./DirectMessagesSidebar";
import { ServerChannelsSidebar } from "./ServerChannelsSidebar";
export { ServersSidebar } from "./ServersSidebar";
export { UserPanel } from "./UserPanel";

async function SidebarContent({ params }: { params: Promise<{ serverId: string }> }) {
  const { serverId } = await params;
  const decodedId = decodeURIComponent(serverId);

  if (decodedId === "@me") {
    return <DirectMessagesSidebar />;
  }

  return <ServerChannelsSidebar serverId={decodedId} />;
}

export function SecondarySidebar({ params }: { params: Promise<{ serverId: string }> }) {
  return (
    <aside className="hidden md:flex col-start-2 row-start-1 bg-red-900 flex-col text-white overflow-y-auto items-center pb-3 gap-1">
      <Suspense fallback={<div className="p-2">Загрузка...</div>}>
        <SidebarContent params={params} />
      </Suspense>
    </aside>
  );
}