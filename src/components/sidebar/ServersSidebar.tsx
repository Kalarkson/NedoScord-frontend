import Link from "next/link";
import { Suspense } from "react";
import { getServersList } from "@/services/guilds.service";

async function ServersSidebarContent() {
  const servers = await getServersList();

  return (
    <>
      {servers.map((server) => (
        <Link
          key={server.id}
          href={`/channels/${server.id}`}
          className="size-12 shrink-0 flex bg-blue-500 hover:bg-blue-400 rounded-lg items-center justify-center text-xs text-center px-1 transition"
        >
          {server.name}
        </Link>
      ))}
    </>
  );
}

export function ServersSidebar() {
  return (
    <aside className="hidden md:flex col-start-1 row-start-1 bg-green-900 flex-col items-center py-3 gap-2 text-white overflow-y-auto">
      <Link
        href="/channels/@me"
        className="size-12 shrink-0 flex bg-blue-500 rounded-lg items-center justify-center"
      >
        фото
      </Link>
      <div className="w-full h-[1px] shrink-0 bg-zinc-700 rounded-full" />

      <Suspense fallback={<div className="text-xs text-zinc-300">...</div>}>
        <ServersSidebarContent />
      </Suspense>
    </aside>
  );
}