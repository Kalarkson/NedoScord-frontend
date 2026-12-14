import { SecondarySidebar } from "@/components/sidebar";

export default function ServerLayout({children, params}: {children: React.ReactNode; params: Promise<{ serverId: string }>}) {
  return (
    <>
      <SecondarySidebar params={params} />

      <main className="col-start-1 md:col-start-3 row-start-1 row-span-2 flex flex-col p-4 overflow-y-auto min-w-0 bg-zinc-800">
        {children}
      </main>
    </>
  );
}