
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
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Edit, Archive } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

const inventoryItems = [
    { name: 'Toyota Camry Air Filter', code: 'TC-AF-001', category: 'Filters', subcategory: 'Air Filters', stock: 210, reserved: 20, cost: 45.00, sellingPrice: 75.00 },
    { name: 'Honda Civic Brake Pads', code: 'HC-BP-002', category: 'Brakes', subcategory: 'Brake Pads', stock: 180, reserved: 45, cost: 90.00, sellingPrice: 150.00 },
    { name: 'Ford F-150 Oil Filter', code: 'FF-OF-003', category: 'Engine', subcategory: 'Oil Filters', stock: 350, reserved: 10, cost: 30.00, sellingPrice: 55.00 },
    { name: 'Nissan Altima Spark Plug', code: 'NA-SP-004', category: 'Ignition', subcategory: 'Spark Plugs', stock: 450, reserved: 100, cost: 15.00, sellingPrice: 25.00 },
    { name: 'BMW 3-Series Battery', code: 'B3-BT-005', category: 'Electrical', subcategory: 'Batteries', stock: 95, reserved: 5, cost: 800.00, sellingPrice: 1120.00 },
    { name: 'Mercedes C-Class Headlight', code: 'MC-HL-006', category: 'Lighting', subcategory: 'Headlights', stock: 75, reserved: 15, cost: 450.00, sellingPrice: 650.00 },
    { name: 'Audi A4 Wiper Blade', code: 'A4-WB-007', category: 'Wipers', subcategory: 'Wiper Blades', stock: 150, reserved: 25, cost: 35.00, sellingPrice: 60.00 },
    { name: 'Jeep Wrangler Alternator', code: 'JW-ALT-008', category: 'Electrical', subcategory: 'Alternators', stock: 60, reserved: 8, cost: 1200.00, sellingPrice: 1800.00 },
    { name: 'Land Rover Discovery Radiator', code: 'LRD-RAD-009', category: 'Cooling', subcategory: 'Radiators', stock: 40, reserved: 2, cost: 1500.00, sellingPrice: 2200.00 },
];

const StatDisplay = ({ label, value, valueClass }: { label: string; value: string | number; valueClass?: string }) => (
    <div className="flex flex-col">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`text-lg font-semibold ${valueClass}`}>{value}</span>
    </div>
  );

export default function InventoryItemDetailPage({ params }: { params: { id: string } }) {
  const item = inventoryItems.find(i => i.code === params.id);

  if (!item) {
    return (
      <SidebarProvider>
        <Sidebar>
          <SidebarNav />
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="p-4 lg:p-6 flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-2xl font-bold">Item not found</h1>
                <p className="text-muted-foreground">The inventory item with code {params.id} could not be found.</p>
                <Button asChild className="mt-4">
                    <Link href="/inventory">Back to Inventory</Link>
                </Button>
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    );
  }

  const availableStock = item.stock - item.reserved;

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" asChild>
                <Link href="/inventory">
                  <ChevronLeft className="h-4 w-4" />
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold">{item.name}</h1>
                <p className="text-muted-foreground">Item Code: {item.code}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Edit className="mr-2 h-4 w-4" />
                Edit Item
              </Button>
              <Button variant="destructive-outline">
                <Archive className="mr-2 h-4 w-4" />
                Archive
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Item Details</CardTitle>
              <CardDescription>
                Overview of the item's stock and pricing information.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <StatDisplay label="Category" value={item.category} />
                    <StatDisplay label="Sub-Category" value={item.subcategory} />
                    <StatDisplay label="Total Stock" value={item.stock} valueClass="text-primary" />
                    <StatDisplay label="Reserved Stock" value={item.reserved} valueClass="text-orange-600" />
                    <StatDisplay label="Available Stock" value={availableStock} valueClass="text-green-600" />
                    <StatDisplay label="Cost Price" value={`AED ${item.cost.toFixed(2)}`} />
                    <StatDisplay label="Selling Price" value={`AED ${item.sellingPrice.toFixed(2)}`} />
                </div>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
