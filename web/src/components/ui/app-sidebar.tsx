"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { List, LogOut, Package, Tag } from "lucide-react";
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
import { signOut } from "../../../lib/auth.client";


const items = [
  { title: "Produk", href: "/dashboard/product", icon: Package },
  { title: "Brand", href: "/dashboard/brand", icon: Tag },
  { title: "Category", href: "/dashboard/category", icon: List },
];



export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();

    const handleLogout = async () => {
      signOut({
        fetchOptions:{
          onSuccess: () => router.push('/signin')
        }
      })
    }

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-3 font-semibold">
        Simple Pos
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.href} >
                  <SidebarMenuButton render={<Link href={item.href}/>} isActive={pathname === item.href}  size="lg" className="[&>svg]:size-5 text-xl font-semibold gap-y-2">
                      <item.icon/>
                      <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
        <SidebarFooter className="mb-10">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              onClick={handleLogout}
              className="[&>svg]:size-5"
            >
              <LogOut />
              <span className="text-base">Log out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}