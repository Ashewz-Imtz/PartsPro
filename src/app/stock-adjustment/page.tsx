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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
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
  Upload,
  Download,
  Eye,
  Pencil,
  Trash2,
  ListFilter,
} from 'lucide-react';
import { format } from 'date-fns';

const adjustments = [
  {
    id: 'SA-00001',
    date: new Date('2024-09-12'),
    reason: 'Stocktaking',
    status: 'Adjusted',
    description: 'Annual stock count adjustment',
  },
  {
    id: 'SA-00002',
    date: new Date('2024-09-11'),
    reason: 'Damaged Goods',
    status: 'Draft',
    description: 'Forklift incident in warehouse section A',
  },
  {
    id: 'SA-00003',
    date: new Date('2024-09-10'),
    reason: 'Stock Inward',
    status: 'Adjusted',
    description: 'Receipt of new shipment from supplier',
  },
  {
    id: 'SA-00004',
    date: new Date('2024-09-09'),
    reason: 'Return to Vendor',
    status: 'Adjusted',
    description: 'Sent back faulty batch of items',
  },
];

export default function StockAdjustmentPage() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Stock Adjustments</CardTitle>
              <div className="flex items-center gap-2">
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Plus className="mr-2 h-4 w-4" />
                  New Adjustment
                </Button>
                <Button variant="outline">
                  <Upload className="mr-2 h-4 w-4" />
                  Import
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search..." className="pl-8 w-64" />
                </div>
                <div className="flex items-center gap-2">
                  <Select defaultValue="all-time">
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all-time">All Time</SelectItem>
                      <SelectItem value="this-month">This Month</SelectItem>
                      <SelectItem value="last-month">Last Month</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="icon">
                    <ListFilter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[40px]">
                      <Checkbox />
                    </TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Reference No.</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {adjustments.map((adj) => (
                    <TableRow key={adj.id}>
                      <TableCell>
                        <Checkbox />
                      </TableCell>
                      <TableCell>{format(adj.date, 'dd MMM yyyy')}</TableCell>
                      <TableCell className="font-medium">{adj.id}</TableCell>
                      <TableCell>{adj.reason}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            adj.status === 'Adjusted' ? 'default' : 'secondary'
                          }
                          className={adj.status === 'Adjusted' ? 'bg-green-600' : ''}
                        >
                          {adj.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{adj.description}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <Eye className="h-4 w-4 text-blue-500" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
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
            <CardFooter className="flex justify-between items-center">
              <div className="text-sm text-muted-foreground">
                Showing 1 to {adjustments.length} of {adjustments.length} adjustments
              </div>
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#" />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext href="#" />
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
