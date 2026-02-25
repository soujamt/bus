"use client";

import { ModeToggle } from "@/components/theme-toggle";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  BusIcon,
  GlobeHemisphereWestIcon,
  MapPinIcon,
  MapTrifoldIcon,
} from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AppSidebar() {
  const pathname = usePathname();

  const navItems = [
    {
      title: "Resumen",
      url: "/dashboard",
      icon: MapTrifoldIcon,
    },
    {
      title: "Gestión de Buses",
      url: "/dashboard/buses",
      icon: BusIcon,
    },
    {
      title: "Gestión de Rutas",
      url: "/dashboard/rutas",
      icon: MapPinIcon,
    },
  ];

  return (
    <Sidebar variant="inset">
      <SidebarHeader className="h-14 flex items-center border-b px-4 mt-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-bold text-lg text-primary w-full"
        >
          <BusIcon weight="duotone" className="size-6 text-primary" />
          <span>Next Bus Admin</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Administración</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={pathname === item.url}
                    tooltip={item.title}
                  >
                    <Link
                      href={item.url}
                      className="flex items-center gap-2 w-full transition-all"
                    >
                      <item.icon
                        weight={pathname === item.url ? "fill" : "regular"}
                        className="size-[18px] shrink-0"
                      />
                      <span
                        className={
                          pathname === item.url
                            ? "font-semibold"
                            : "font-medium"
                        }
                      >
                        {item.title}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t p-4 flex flex-col gap-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <Link
                href="/"
                className="flex items-center gap-2 w-full text-muted-foreground hover:text-foreground transition-colors group"
              >
                <GlobeHemisphereWestIcon className="size-[18px] shrink-0 group-hover:text-primary transition-colors" />
                <span className="font-medium">Ir al Mapa Público</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center justify-between px-2">
          <span className="text-sm text-muted-foreground w-full font-medium">
            Tema
          </span>
          <ModeToggle />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
