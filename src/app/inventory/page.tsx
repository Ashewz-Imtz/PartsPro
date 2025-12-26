'use client';

import Link from 'next/link';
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Upload, Download, Plus, Pencil, Trash2 } from 'lucide-react';

const inventoryItems = [
    { name: 'Accounting Services', code: '', category: '', stock: 0, price: '0.00' },
    { name: 'Apple iPhone 15 Pro', code: 'APL-IP15P-256', category: 'Electronics', stock: 12, price: '4,000.00' },
    { name: 'Dell XPS 15 Laptop', code: 'DEL-XPS15-001', category: 'Electronics', stock: 16, price: '8,999.00' },
    { name: 'Design', code: 'Design', category: '', stock: 0, price: '1,000.00' },
    { name: 'Design1', code: 'Design', category: '', stock: 0, price: '500.00' },
    { name: 'Design2', code: 'Design', category: '', stock: 0, price: '100.00' },
    { name: 'Design3', code: 'Design', category: '', stock: 0, price: '4,000.00' },
    { name: 'Design4', code: 'Design', category: '', stock: 0, price: '2,000.00' },
    { name: 'Design5', code: 'Design', category: '', stock: 0, price: '3,000.00' },
];

const bundleItems = [
    { name: 'Basic Car Service Kit', code: 'BUNDLE-SVC-01', category: 'Kits', stock: 25, price: '450.00' },
    { name: 'Premium Electronics Pack', code: 'BUNDLE-ELEC-PREM', category: 'Electronics', stock: 8, price: '12,500.00' },
    { name: 'Office Starter Pack', code: 'BUNDLE-OFFICE-01', category: 'Services', stock: 50, price: '1,500.00' },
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
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-semibold">Inventory Items</h1>
              <div className="flex items-center gap-2">
                <Button variant="outline">Items</Button>
                <Button asChild variant="outline">
                    <Link href="/delivery-challan">Delivery Challan</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/stock-adjustment">Stock Adjustment</Link>
                </Button>
                <Button asChild variant="outline">
                    <Link href="/stock-report">Stock Report</Link>
                </Button>
              </div>
            </div>
            <Tabs defaultValue="inventory-list">
              <div className="flex items-center justify-between">
                <TabsList>
                  <TabsTrigger value="inventory-list">Inventory List</TabsTrigger>
                  <TabsTrigger value="bundle-list">Bundle List</TabsTrigger>
                </TabsList>
                <div className="flex items-center gap-2">
                  <Button variant="outline"><Upload className="mr-2 h-4 w-4" />Bulk Upload</Button>
                  <Button variant="outline"><Download className="mr-2 h-4 w-4" />Export Items</Button>
                  <Button className="bg-green-600 hover:bg-green-700 text-white"><Plus className="mr-2 h-4 w-4" />Create New Item</Button>
                  <Button className="bg-green-600 hover:bg-green-700 text-white"><Plus className="mr-2 h-4 w-4" />Create Bundle</Button>
                </div>
              </div>
              <TabsContent value="inventory-list">
                <Card>
                  <CardHeader>
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Search Items" className="pl-8" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Item Name</TableHead>
                          <TableHead>Code</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Stock Qty</TableHead>
                          <TableHead>Selling Price</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {inventoryItems.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{item.name}</TableCell>
                            <TableCell>{item.code}</TableCell>
                            <TableCell>{item.category}</TableCell>
                            <TableCell>{item.stock}</TableCell>
                            <TableCell>AED {item.price}</TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                  <CardFooter className="flex justify-end items-center gap-4">
                     <div className="flex items-center gap-2 text-sm">
                        <span>Rows per page</span>
                        <Select defaultValue='10'>
                            <SelectTrigger className="w-20">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="10">10</SelectItem>
                                <SelectItem value="20">20</SelectItem>
                                <SelectItem value="50">50</SelectItem>
                            </SelectContent>
                        </Select>
                     </div>
                     <div className="text-sm text-muted-foreground">
                        1-10 of 78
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
                </Card>
              </TabsContent>
              <TabsContent value="bundle-list">
                <Card>
                  <CardHeader>
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Search Bundles" className="pl-8" />
                    </div>
                  </CardHeader>
                  <CardContent>
                  <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Bundle Name</TableHead>
                          <TableHead>Code</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Stock Qty</TableHead>
                          <TableHead>Selling Price</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {bundleItems.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{item.name}</TableCell>
                            <TableCell>{item.code}</TableCell>
                            <TableCell>{item.category}</TableCell>
                            <TableCell>{item.stock}</TableCell>
                            <TableCell>AED {item.price}</TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                  <CardFooter className="flex justify-end items-center gap-4">
                     <div className="flex items-center gap-2 text-sm">
                        <span>Rows per page</span>
                        <Select defaultValue='10'>
                            <SelectTrigger className="w-20">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="10">10</SelectItem>
                                <SelectItem value="20">20</SelectItem>
                                <SelectItem value="50">50</SelectItem>
                            </SelectContent>
                        </Select>
                     </div>
                     <div className="text-sm text-muted-foreground">
                        1-3 of 3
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
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
