'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Pencil, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

const inventoryItems = [
    { name: 'Brake Pads', code: 'BP-001', category: 'Brakes', stock: 150, image: 'https://picsum.photos/seed/bp/400/300' },
    { name: 'Oil Filter', code: 'OF-002', category: 'Engine', stock: 300, image: 'https://picsum.photos/seed/of/400/300' },
    { name: 'Air Filter', code: 'AF-003', category: 'Filters', stock: 250, image: 'https://picsum.photos/seed/af/400/300' },
    { name: 'Spark Plug', code: 'SP-004', category: 'Ignition', stock: 500, image: 'https://picsum.photos/seed/sp/400/300' },
    { name: 'Battery', code: 'BT-005', category: 'Electrical', stock: 80, image: 'https://picsum.photos/seed/bt/400/300' },
    { name: 'Headlight Bulb', code: 'HL-006', category: 'Lighting', stock: 120, image: 'https://picsum.photos/seed/hl/400/300' },
    { name: 'Wiper Blade', code: 'WB-007', category: 'Wipers', stock: 200, image: 'https://picsum.photos/seed/wb/400/300' },
    { name: 'Alternator', code: 'ALT-008', category: 'Electrical', stock: 45, image: 'https://picsum.photos/seed/alt/400/300' },
    { name: 'Radiator', code: 'RAD-009', category: 'Cooling', stock: 30, image: 'https://picsum.photos/seed/rad/400/300' },
];

export default function InventoryPage() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold tracking-tight">Inventory Items</h1>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search Items..." className="pl-10 w-64 bg-card" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {inventoryItems.map((item, index) => (
                <Card key={index} className="group overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 shadow-md hover:shadow-lg">
                  <CardContent className="p-0">
                    <div className="relative">
                      <Image 
                        src={item.image} 
                        alt={item.name} 
                        width={400} 
                        height={300} 
                        className="object-cover w-full h-40 group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint="auto part"
                      />
                      <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <Button variant="outline" size="icon" className="h-8 w-8 bg-background/80 backdrop-blur-sm">
                            <Pencil className="h-4 w-4" />
                         </Button>
                         <Button variant="destructive" size="icon" className="h-8 w-8">
                            <Trash2 className="h-4 w-4" />
                         </Button>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-semibold mb-1">{item.name}</h3>
                      <div className="flex justify-between items-center text-sm text-muted-foreground mb-2">
                        <span>{item.code}</span>
                        <Badge variant="outline">{item.category}</Badge>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold">{item.stock}</span>
                        <span className="text-xs text-muted-foreground"> in stock</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <CardFooter className="flex justify-end items-center gap-4 mt-6">
                <div className="flex items-center gap-2 text-sm">
                <span>Rows per page</span>
                <Select defaultValue='12'>
                    <SelectTrigger className="w-20">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="12">12</SelectItem>
                        <SelectItem value="24">24</SelectItem>
                        <SelectItem value="48">48</SelectItem>
                    </SelectContent>
                </Select>
                </div>
                <div className="text-sm text-muted-foreground">
                1-9 of {inventoryItems.length}
                </div>
            <Pagination>
                <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious href="#" size="icon" />
                </PaginationItem>
                <PaginationItem>
                    <PaginationNext href="#" size="icon" />
                </PaginationItem>
                </PaginationContent>
            </Pagination>
            </CardFooter>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
