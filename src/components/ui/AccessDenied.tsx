import { Lock } from "lucide-react";
import Link from "next/link";

export function AccessDenied({ message = "У вас нет доступа к этому серверу или чату" }: { message?: string }) {
  return (
    <div className="flex-1 w-full flex flex-col items-center justify-center text-center gap-3 text-zinc-200 p-4">
      <div className="size-16 rounded-full bg-red-500/10 flex items-center justify-center">
        <Lock className="size-8 text-red-500" />
      </div>
      <div className="text-xl font-bold">Нет доступа</div>
      <p className="text-sm text-zinc-400 max-w-sm">{message}</p>
      <Link
        href="/channels/@me"
        className="mt-2 px-4 py-2 bg-zinc-700 hover:bg-zinc-600 rounded-lg text-sm font-medium transition"
      >
        Вернуться в личные сообщения
      </Link>
    </div>
  );
}