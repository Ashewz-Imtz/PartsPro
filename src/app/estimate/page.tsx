
'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Header } from "@/components/layout/header";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { 
    Card, 
    CardHeader, 
    CardTitle, 
    CardContent, 
    CardFooter 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { 
    Select, 
    SelectContent, 
    SelectItem, 
    SelectTrigger, 
    SelectValue 
} from "@/components/ui/select";
import { 
    Pagination, 
    PaginationContent, 
    PaginationItem, 
    PaginationPrevious, 
    PaginationNext 
} from "@/components/ui/pagination";
import { Search, Upload, Download, Plus, ArrowDown, Pencil, Trash2 } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';

const estimates = [
    {
      estimateNo: 'EST-2025-001',
      customerName: 'Global Auto Parts',
      date: new Date('2025-11-20'),
      expiryDate: new Date('2025-12-20'),
      amount: 450.00,
      status: 'Sent',
    },
    {
      estimateNo: 'EST-2025-002',
      customerName: 'Desert Motors',
      date: new Date('2025-11-18'),
      expiryDate: new Date('2025-12-18'),
      amount: 1200.75,
      status: 'Accepted',
    },
    {
      estimateNo: 'EST-2025-003',
      customerName: 'Oasis Car Repair',
      date: new Date('2025-11-15'),
      expiryDate: new Date('2025-12-15'),
      amount: 300.00,
      status: 'Declined',
    },
    {
      estimateNo: 'EST-2025-004',
      customerName: 'Speedy Spares',
      date: new Date('2025-11-12'),
      expiryDate: new Date('2025-12-12'),
      amount: 750.50,
      status: 'Sent',
    },
    {
      estimateNo: 'EST-2025-005',
      customerName: 'Falcon Automotive',
      date: new Date('2025-11-10'),
      expiryDate: new Date('2025-12-10'),
      amount: 150.00,
      status: 'Draft',
    },
  ];
  
  const statusVariant: { [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' } = {
    'Sent': 'default',
    'Accepted': 'secondary',
    'Declined': 'destructive',
    'Draft': 'outline',
  };

  const statusColor: { [key: string]: string } = {
    'Sent': 'bg-blue-100 text-blue-800',
    'Accepted': 'bg-green-100 text-green-800',
    'Declined': 'bg-red-100 text-red-800',
    'Draft': 'bg-gray-100 text-gray-800',
  }

export default function EstimatePage() {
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
              <CardTitle>Estimate List</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search Estimates..."
                    className="pl-8 w-48"
                  />
                </div>
                <Button variant="outline">
                  <Upload className="mr-2 h-4 w-4" />
                  Import CSV
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  New Estimate
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[40px]">
                      <Checkbox />
                    </TableHead>
                    <TableHead>Estimate No.</TableHead>
                    <TableHead>Customer Name</TableHead>
                    <TableHead>
                      <div className="flex items-center gap-1">
                        Date
                        <ArrowDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                {estimates.length > 0 ? (
                    estimates.map((estimate) => (
                      <TableRow key={estimate.estimateNo}>
                        <TableCell>
                          <Checkbox />
                        </TableCell>
                        <TableCell className="font-medium text-primary">{estimate.estimateNo}</TableCell>
                        <TableCell>{estimate.customerName}</TableCell>
                        <TableCell>{format(estimate.date, 'dd MMM yyyy')}</TableCell>
                        <TableCell>{format(estimate.expiryDate, 'dd MMM yyyy')}</TableCell>
                        <TableCell>AED {estimate.amount.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge
                            variant={statusVariant[estimate.status]}
                            className={statusColor[estimate.status]}
                          >
                            {estimate.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Pencil className="h-4 w-4 text-blue-500" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                        <TableCell colSpan={8} className="text-center text-muted-foreground py-10">
                            No estimates found.
                        </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex justify-end items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <span>Rows per page:</span>
                <Select defaultValue="10">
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
              <div className="text-sm text-muted-foreground">1-{estimates.length} of {estimates.length}</div>
            </CardFooter>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
