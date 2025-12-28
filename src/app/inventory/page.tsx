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
    { name: 'Toyota Camry Air Filter', code: 'TC-AF-001', category: 'Filters', stock: 210, image: 'https://picsum.photos/seed/tcf/400/300' },
    { name: 'Honda Civic Brake Pads', code: 'HC-BP-002', category: 'Brakes', stock: 180, image: 'https://picsum.photos/seed/hcb/400/300' },
    { name: 'Ford F-150 Oil Filter', code: 'FF-OF-003', category: 'Engine', stock: 350, image: 'https://picsum.photos/seed/ffo/400/300' },
    { name: 'Nissan Altima Spark Plug', code: 'NA-SP-004', category: 'Ignition', stock: 450, image: 'https://picsum.photos/seed/nas/400/300' },
    { name: 'BMW 3-Series Battery', code: 'B3-BT-005', category: 'Electrical', stock: 95, image: 'https://picsum.photos/seed/b3b/400/300' },
    { name: 'Mercedes C-Class Headlight', code: 'MC-HL-006', category: 'Lighting', stock: 75, image: 'https://picsum.photos/seed/mch/400/300' },
    { name: 'Audi A4 Wiper Blade', code: 'A4-WB-007', category: 'Wipers', stock: 150, image: 'https://picsum.photos/seed/a4w/400/300' },
    { name: 'Jeep Wrangler Alternator', code: 'JW-ALT-008', category: 'Electrical', stock: 60, image: 'https://picsum.photos/seed/jwa/400/300' },
    { name: 'Land Rover Discovery Radiator', code: 'LRD-RAD-009', category: 'Cooling', stock: 40, image: 'https://picsum.photos/seed/lrdr/400/300' },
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
                <div className="text-sm text-muted-foreground">
                1-9 of {inventoryItems.length}
                </div>
            </CardFooter>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
