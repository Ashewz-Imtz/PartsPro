'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
} from '@/components/ui/pagination';
import {
  Search,
  Plus,
  ArrowUp,
  Filter,
  Download,
  Upload,
  Eye,
  Pencil,
  Trash2,
} from 'lucide-react';
import { format } from 'date-fns';

const challans = [
  {
    id: 'DLY-00001',
    customerName: 'John Doe',
    deliveryDate: new Date('2024-09-11'),
    nature: 'Goods sent for Job Work',
  },
  {
    id: 'DLY-00002',
    customerName: 'Jane Smith',
    deliveryDate: new Date('2024-09-11'),
    nature: 'Goods sent for Approval',
  },
  {
    id: 'DLY-00003',
    customerName: 'Jane Smith',
    deliveryDate: new Date('2024-09-11'),
    nature: 'Stock transfers between branches',
  },
  {
    id: 'DLY-00004',
    customerName: 'Jane Smith',
    deliveryDate: new Date('2024-09-11'),
    nature: 'Exhibition or Demonstration',
  },
  {
    id: 'DLY-00005',
    customerName: 'Jane Smith',
    deliveryDate: new Date('2024-09-11'),
    nature: 'Return of Goods',
  },
  {
    id: 'DLY-00006',
    customerName: 'John Doe',
    deliveryDate: new Date('2024-09-10'),
    nature: 'Supply on Approval',
  },
  {
    id: 'DLY-00007',
    customerName: 'Jane Smith',
    deliveryDate: new Date('2024-09-10'),
    nature: 'Goods sent for Job Work',
  },
  {
    id: 'DLY-00008',
    customerName: 'Adam Johnson',
    deliveryDate: new Date('2024-09-09'),
    nature: 'Goods sent for Approval',
  },
];

export default function DeliveryChallanPage() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">
          <Card>
            <div className="flex items-center justify-between p-6">
              <h1 className="text-2xl font-semibold">Delivery Challan</h1>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search..." className="pl-8 w-48" />
                </div>
                <Select defaultValue="this-month">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="this-month">Sort by: This Month</SelectItem>
                    <SelectItem value="last-month">Last Month</SelectItem>
                    <SelectItem value="this-year">This Year</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Plus className="mr-2 h-4 w-4" />
                  New Delivery Challan
                </Button>
              </div>
            </div>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[40px]">
                      <Checkbox />
                    </TableHead>
                    <TableHead>
                      <div className="flex items-center gap-1">
                        Delivery No.
                        <ArrowUp className="h-3 w-3" />
                        <Filter className="h-3 w-3 text-muted-foreground" />
                      </div>
                    </TableHead>
                    <TableHead>
                      <div className="flex items-center gap-1">
                        Customer Name
                        <Filter className="h-3 w-3 text-muted-foreground" />
                      </div>
                    </TableHead>
                    <TableHead>
                      <div className="flex items-center gap-1">
                        Delivery Date
                        <Filter className="h-3 w-3 text-muted-foreground" />
                      </div>
                    </TableHead>
                    <TableHead>
                      <div className="flex items-center gap-1">
                        Nature
                        <Filter className="h-3 w-3 text-muted-foreground" />
                      </div>
                    </TableHead>
                    <TableHead>Download / Share</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {challans.map((challan) => (
                    <TableRow key={challan.id}>
                      <TableCell>
                        <Checkbox />
                      </TableCell>
                      <TableCell className="font-medium">{challan.id}</TableCell>
                      <TableCell>{challan.customerName}</TableCell>
                      <TableCell>
                        {format(challan.deliveryDate, 'dd MMM yyyy')}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className="bg-green-100 text-green-800"
                        >
                          {challan.nature}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2 text-green-600">
                          <Download className="h-4 w-4 cursor-pointer" />
                          <Upload className="h-4 w-4 cursor-pointer" />
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Eye className="h-4 w-4 text-blue-500" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Pencil className="h-4 w-4 text-orange-500" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                          >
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
                <span>Rows per page:</span>
                <Select defaultValue="8">
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="8">8</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="text-sm text-muted-foreground">
                1-{challans.length} of {challans.length}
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
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
