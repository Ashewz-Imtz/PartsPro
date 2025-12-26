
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
  CardContent,
  CardFooter,
  CardHeader,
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
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu";
import {
  Search,
  Upload,
  Download,
  Plus,
  Pencil,
  ArrowDown,
  Wallet,
  FileText,
} from 'lucide-react';
import { format } from 'date-fns';

const invoices = [
  {
    invoiceNo: 'INV-88 KL',
    customerName: 'Bottleneck',
    date: new Date('2025-12-17'),
    dueDate: new Date('2025-12-17'),
    amount: 200,
    status: 'Approved',
  },
  {
    invoiceNo: 'INV-87 KL',
    customerName: 'Bottleneck',
    date: new Date('2025-12-12'),
    dueDate: new Date('2025-12-12'),
    amount: 130014,
    status: 'Approved',
  },
  {
    invoiceNo: 'INV-84 KL',
    customerName: 'Bottleneck',
    date: new Date('2025-12-12'),
    dueDate: new Date('2025-12-12'),
    amount: 247510,
    status: 'Approved',
  },
  {
    invoiceNo: 'INV-83 KL',
    customerName: 'Bottleneck',
    date: new Date('2025-12-12'),
    dueDate: new Date('2025-12-12'),
    amount: 13914,
    status: 'Approved',
  },
  {
    invoiceNo: 'INV-78 KL',
    customerName: 'Bottleneck',
    date: new Date('2025-12-12'),
    dueDate: new Date('2025-12-12'),
    amount: 294976,
    status: 'Paid',
  },
  {
    invoiceNo: 'INV-82 KL',
    customerName: 'Chip & Dale',
    date: new Date('2025-12-12'),
    dueDate: new Date('2025-12-12'),
    amount: 13015,
    status: 'Paid',
  },
  {
    invoiceNo: 'INV-77 KL',
    customerName: 'Chip & Dale',
    date: new Date('2025-12-10'),
    dueDate: new Date('2025-12-10'),
    amount: 32515,
    status: 'Approved',
  },
  {
    invoiceNo: 'INV-75 KL',
    customerName: 'Central Medicals',
    date: new Date('2025-12-10'),
    dueDate: new Date('2026-03-15'),
    amount: 35140,
    status: 'Paid',
  },
  {
    invoiceNo: 'INV-68 KL',
    customerName: 'Fisky',
    date: new Date('2025-12-10'),
    dueDate: new Date('2026-03-05'),
    amount: 26011,
    status: 'Paid',
  },
  {
    invoiceNo: 'INV-67 KL',
    customerName: 'Fisky',
    date: new Date('2025-12-10'),
    dueDate: new Date('2026-03-05'),
    amount: 537,
    status: 'Approved',
  },
];

export default function InvoicesPage() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-semibold">Sales Invoices</h1>
              <div className="flex items-center gap-2">
                <Button>Invoice</Button>
                <Button asChild variant="outline">
                    <Link href="/estimate">Estimate</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/credit-note">Credit Note</Link>
                </Button>
                <Button variant="outline">Other Platform</Button>
              </div>
            </div>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <h2 className="font-semibold">Invoice List</h2>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search..." className="pl-8 w-48" />
                  </div>
                  <Button variant="outline">
                    <Upload className="mr-2 h-4 w-4" />
                    Import CSV
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem>
                        <FileText className="mr-2 h-4 w-4" />
                        Export to CSV
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <FileText className="mr-2 h-4 w-4" />
                        Export to PDF
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="mr-2 h-4 w-4" />
                        Download Sample CSV
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    New Invoice
                  </Button>
                  <Button variant="secondary">
                    <Wallet className="mr-2 h-4 w-4" />
                    Record Payment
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
                      <TableHead>Invoice No.</TableHead>
                      <TableHead>Customer Name</TableHead>
                      <TableHead>
                        <div className="flex items-center gap-1">
                          Date
                          <ArrowDown className="h-3 w-3" />
                        </div>
                      </TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Invoice Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoices.map((invoice, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Checkbox />
                        </TableCell>
                        <TableCell className="font-medium text-blue-600">
                          {invoice.invoiceNo}
                        </TableCell>
                        <TableCell>{invoice.customerName}</TableCell>
                        <TableCell>
                          {format(invoice.date, 'dd MMM yyyy')}
                        </TableCell>
                        <TableCell>
                          {format(invoice.dueDate, 'dd MMM yyyy')}
                        </TableCell>
                        <TableCell>
                          ₹{invoice.amount.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              invoice.status === 'Paid'
                                ? 'default'
                                : 'secondary'
                            }
                            className={
                              invoice.status === 'Paid'
                                ? 'bg-green-600 text-white'
                                : 'bg-green-100 text-green-800'
                            }
                          >
                            {invoice.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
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
                <div className="text-sm text-muted-foreground">
                  1-10 of 25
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
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
