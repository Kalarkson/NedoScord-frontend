import { Suspense } from "react";
import { getCurrentUser } from "@/services/auth.service";

async function UserPanelContent() {
  const user = await getCurrentUser();
  const displayName = user.displayName || user.username;

  return (
    <div className="h-14 bg-zinc-900 rounded-xl px-3 flex items-center gap-3 text-white">
      <div className="relative size-9 rounded-full bg-blue-600 flex items-center justify-center font-bold shrink-0">
        {displayName.slice(0, 1).toUpperCase()}
        <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-green-500 ring-2 ring-zinc-900" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold truncate">{displayName}</div>
        <div className="text-xs text-zinc-400 truncate">@{user.username}</div>
      </div>
    </div>
  );
}

export function UserPanel() {
  return (
    <div className="hidden md:block col-start-1 col-span-2 row-start-2 p-2 bg-green-950">
      <Suspense
        fallback={
          <div className="h-14 bg-zinc-900 rounded-xl px-3 flex items-center text-xs text-zinc-400">
            Загрузка профиля...
          </div>
        }
      >
        <UserPanelContent />
      </Suspense>
    </div>
  );
}