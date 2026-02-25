import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <div className="flex flex-1 flex-col w-full h-screen overflow-hidden">
        {/* Header con botón para colapsar en móviles */}
        <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:hidden">
          <SidebarTrigger className="-ml-1" />
          <h1 className="font-semibold text-lg">Panel de Control</h1>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-muted/20 p-4 md:p-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
}
