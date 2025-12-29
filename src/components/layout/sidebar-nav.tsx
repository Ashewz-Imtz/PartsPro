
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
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
  ChevronDown,
  DollarSign,
  FileBarChart,
  StickyNote,
  CreditCard,
  Shield,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useState } from 'react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin', label: 'Admin', icon: Shield },
  { href: '/commissions', label: 'Commissions', icon: DollarSign },
  { href: '/customers', label: 'Customers', icon: Contact },
  { href: '/inventory', label: 'Inventory', icon: Warehouse },
  { href: '/leads', label: 'Leads', icon: Briefcase, badge: '24' },
];

const salesNavItems = [
    { href: '/quotations', label: 'Quotations', icon: FileText },
    { href: '/invoices', label: 'Invoices', icon: Receipt },
    { href: '/settings', label: 'Invoice Settings', icon: Settings },
    { href: '/estimate', label: 'Estimate', icon: StickyNote },
    { href: '/credit-note', label: 'Credit Note', icon: CreditCard },
];

export function SidebarNav() {
  const pathname = usePathname();
  const [isSalesOpen, setIsSalesOpen] = useState(true);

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
              <Link href={item.href}>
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
           <SidebarMenuItem>
                <Link href="/team">
                    <SidebarMenuButton
                    isActive={pathname === '/team'}
                    tooltip={{ children: 'Team' }}
                    >
                    <Users />
                    <span>Team</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
          <Collapsible open={isSalesOpen} onOpenChange={setIsSalesOpen}>
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <ShoppingCart />
                        <span>Sales Orders</span>
                        <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${isSalesOpen ? 'rotate-180' : ''}`} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
            </SidebarMenuItem>
            <CollapsibleContent>
                <SidebarMenuSub>
                    {salesNavItems.map((item) => (
                         <SidebarMenuSubItem key={item.href}>
                            <Link href={item.href} passHref>
                                <SidebarMenuSubButton asChild isActive={pathname === item.href}>
                                    <span className="flex items-center gap-2">
                                        <item.icon />
                                        <span>{item.label}</span>
                                        {item.badge && (
                                            <Badge variant="secondary" className="ml-auto">
                                            {item.badge}
                                            </Badge>
                                        )}
                                    </span>
                                </SidebarMenuSubButton>
                            </Link>
                         </SidebarMenuSubItem>
                    ))}
                </SidebarMenuSub>
            </CollapsibleContent>
          </Collapsible>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/settings">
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
