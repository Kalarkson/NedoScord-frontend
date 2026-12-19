import Link from "next/link";
import { getDirectMessages } from "@/services/channels.service";

export async function DirectMessagesSidebar() {
  const dms = await getDirectMessages();

  return (
    <>
      <div className="w-full h-30 bg-green-500 p-2 font-medium shrink-0">
        Личные сообщения
      </div>
      <div className="w-[calc(100%-8px)] text-xs text-zinc-300 px-2 pt-2">
        ЛИЧНЫЕ СООБЩЕНИЯ
      </div>
      {dms.map((dm) => (
        <Link
          key={dm.id}
          href={`/channels/@me/${dm.id}`}
          className="w-[calc(100%-8px)] h-7 bg-blue-500 hover:bg-blue-400 rounded-lg px-2 flex items-center shrink-0 transition"
        >
          {dm.name || dm.id}
        </Link>
      ))}
    </>
  );
}