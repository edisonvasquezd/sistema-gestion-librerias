"use client";

import {
  BookOpen,
  ShoppingCart,
  Package,
  Warehouse,
  LayoutDashboard,
  Users,
  Truck,
  Store,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const menuItems = [
  {
    title: "Principal",
    items: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Operaciones",
    items: [
      { title: "Punto de Venta", url: "/ventas", icon: ShoppingCart },
      { title: "Compras", url: "/compras", icon: Truck },
    ],
  },
  {
    title: "Gestión",
    items: [
      { title: "Catálogo", url: "/catalogo", icon: BookOpen },
      { title: "Inventario", url: "/inventario", icon: Warehouse },
      { title: "Clientes", url: "/clientes", icon: Users },
      { title: "Proveedores", url: "/proveedores", icon: Package },
    ],
  },
  {
    title: "Integraciones",
    items: [
      { title: "WooCommerce", url: "/woocommerce", icon: Store },
    ],
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r-0">
      <SidebarHeader className="border-b border-sidebar-border/50 px-6 py-5">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-shadow">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-sidebar-foreground">LibreríaApp</span>
            <span className="text-[10px] text-sidebar-foreground/50 flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> Sistema de Gestión
            </span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent className="px-3 py-4">
        {menuItems.map((group) => (
          <SidebarGroup key={group.title} className="mb-2">
            <SidebarGroupLabel className="text-[11px] uppercase tracking-wider text-sidebar-foreground/40 font-semibold mb-2 px-3">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        className={`rounded-xl h-11 px-4 transition-all duration-200 ${
                          isActive
                            ? "bg-gradient-to-r from-blue-500/20 to-violet-500/20 text-white shadow-lg shadow-blue-500/10"
                            : "hover:bg-sidebar-accent/50 text-sidebar-foreground/70 hover:text-sidebar-foreground"
                        }`}
                      >
                        <Link href={item.url} className="flex items-center gap-3">
                          <item.icon className={`h-[18px] w-[18px] ${isActive ? "text-blue-400" : ""}`} />
                          <span className="font-medium">{item.title}</span>
                          {isActive && (
                            <div className="ml-auto h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
