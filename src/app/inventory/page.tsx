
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
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Search, Plus, Archive, AlertTriangle, Eye, Filter } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useMemo, useState } from 'react';
import Link from 'next/link';

const inventoryItems = [
    { name: 'Toyota Camry Air Filter', code: 'TC-AF-001', category: 'Filters', subcategory: 'Air Filters', stock: 210, reserved: 20 },
    { name: 'Honda Civic Brake Pads', code: 'HC-BP-002', category: 'Brakes', subcategory: 'Brake Pads', stock: 180, reserved: 45 },
    { name: 'Ford F-150 Oil Filter', code: 'FF-OF-003', category: 'Engine', subcategory: 'Oil Filters', stock: 350, reserved: 10 },
    { name: 'Nissan Altima Spark Plug', code: 'NA-SP-004', category: 'Ignition', subcategory: 'Spark Plugs', stock: 450, reserved: 100 },
    { name: 'BMW 3-Series Battery', code: 'B3-BT-005', category: 'Electrical', subcategory: 'Batteries', stock: 95, reserved: 5 },
    { name: 'Mercedes C-Class Headlight', code: 'MC-HL-006', category: 'Lighting', subcategory: 'Headlights', stock: 75, reserved: 15 },
    { name: 'Audi A4 Wiper Blade', code: 'A4-WB-007', category: 'Wipers', subcategory: 'Wiper Blades', stock: 150, reserved: 25 },
    { name: 'Jeep Wrangler Alternator', code: 'JW-ALT-008', category: 'Electrical', subcategory: 'Alternators', stock: 60, reserved: 8 },
    { name: 'Land Rover Discovery Radiator', code: 'LRD-RAD-009', category: 'Cooling', subcategory: 'Radiators', stock: 40, reserved: 2 },
];

export default function InventoryPage() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedSubCategory, setSelectedSubCategory] = useState('all');

    const categories = useMemo(() => ['all', ...Array.from(new Set(inventoryItems.map(item => item.category)))], []);
    const subCategories = useMemo(() => {
        const allSubCategories = ['all', ...Array.from(new Set(inventoryItems.map(item => item.subcategory)))];
        if (selectedCategory === 'all') {
            return allSubCategories;
        }
        const filteredSubs = ['all', ...Array.from(new Set(inventoryItems.filter(item => item.category === selectedCategory).map(item => item.subcategory)))];
        return filteredSubs;
    }, [selectedCategory]);

    const filteredItems = useMemo(() => {
        return inventoryItems.filter(item => {
            const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;
            const subCategoryMatch = selectedSubCategory === 'all' || item.subcategory === selectedSubCategory;
            return categoryMatch && subCategoryMatch;
        });
    }, [selectedCategory, selectedSubCategory]);

    // Reset subcategory filter when category changes
    const handleCategoryChange = (value: string) => {
        setSelectedCategory(value);
        setSelectedSubCategory('all');
    }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <CardTitle>Inventory Items</CardTitle>
                            <CardDescription>Manage and track all items in your inventory.</CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline">
                                <AlertTriangle className="mr-2 h-4 w-4 text-destructive" />
                                Low Stock
                            </Button>
                            <Button variant="outline">
                                <Filter className="mr-2 h-4 w-4" />
                                Filter
                            </Button>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" />
                                Add Item
                            </Button>
                        </div>
                    </div>
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                            type="search"
                            placeholder="Search Items..."
                            className="pl-8 w-full"
                            />
                        </div>
                        <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Category" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map(category => (
                                    <SelectItem key={category} value={category}>{category === 'all' ? 'All Categories' : category}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select value={selectedSubCategory} onValueChange={setSelectedSubCategory}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Sub-Category" />
                            </SelectTrigger>
                            <SelectContent>
                                {subCategories.map(subCategory => (
                                    <SelectItem key={subCategory} value={subCategory}>{subCategory === 'all' ? 'All Sub-Categories' : subCategory}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[40px]">
                                    <Checkbox />
                                </TableHead>
                                <TableHead>Item Name</TableHead>
                                <TableHead>Item Code</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Sub-Category</TableHead>
                                <TableHead className="text-right">Stock</TableHead>
                                <TableHead className="text-right">Reserved</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredItems.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>
                                        <Checkbox />
                                    </TableCell>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell>{item.code}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{item.category}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary">{item.subcategory}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">{item.stock}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Archive className="h-4 w-4 text-muted-foreground" />
                                            <span>{item.reserved}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                                                <Link href={`/inventory/${item.code}`}>
                                                    <Eye className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
                <CardFooter className="flex justify-end items-center gap-4">
                    <div className="text-sm text-muted-foreground">
                        Showing 1 to {filteredItems.length} of {inventoryItems.length} items
                    </div>
                </CardFooter>
            </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
