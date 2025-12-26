'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  ShoppingCart,
  Receipt,
  Users,
  Settings,
  Car,
  Contact,
  Warehouse,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/leads', label: 'Leads', icon: Briefcase, badge: '24' },
  { href: '/customers', label: 'Customers', icon: Contact },
  { href: '/quotations', label: 'Quotations', icon: FileText },
  { href: '/orders', label: 'Sales Orders', icon: ShoppingCart },
  { href: '/inventory', label: 'Inventory', icon: Warehouse },
  { href: '/invoices', label: 'Invoices', icon: Receipt },
  { href: '/team', label: 'Team', icon: Users },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Car className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold font-headline">PartsPro</h1>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                >
                  <item.icon />
                  <span>{item.label}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="ml-auto">
                      {item.badge}
                    </Badge>
                  )}
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/settings" legacyBehavior passHref>
              <SidebarMenuButton
                tooltip={{ children: 'Settings' }}
                isActive={pathname === '/settings'}
              >
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="flex items-center gap-3 p-2 rounded-md bg-sidebar-accent">
          <Avatar className="h-10 w-10">
            <AvatarImage
              src={PlaceHolderImages[0]?.imageUrl}
              alt="Alia Khan"
              data-ai-hint="woman portrait"
            />
            <AvatarFallback>AK</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-sm">Alia Khan</p>
            <p className="text-xs text-muted-foreground">Manager</p>
          </div>
        </div>
      </SidebarFooter>
    </>
  );
}
