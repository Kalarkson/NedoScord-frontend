import { Header } from "@/components/Header";
import { ServersSidebar, UserPanel } from "@/components/sidebar";

export default function ChannelsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen overflow-hidden flex flex-col">
      <Header />

      <div className="flex-1 grid grid-cols-1 md:grid-cols-[72px_216px_1fr] grid-rows-[1fr_auto] overflow-hidden">
        <ServersSidebar />

        {children}

        <UserPanel />
      </div>
    </div>
  );
}