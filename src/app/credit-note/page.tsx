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
} from '@/components/ui/dropdown-menu';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
} from '@/components/ui/pagination';
import {
  Search,
  Upload,
  Download,
  Plus,
  ArrowDown,
  FileText,
  Pencil,
  Trash2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

const creditNotes = [
    {
      cnNo: 'CN-2025-001',
      customerName: 'Global Auto Parts',
      date: new Date('2025-11-15'),
      creditAmount: 150.00,
      referenceInvoice: 'INV-84 KL',
      status: 'Open',
    },
    {
      cnNo: 'CN-2025-002',
      customerName: 'Desert Motors',
      date: new Date('2025-11-10'),
      creditAmount: 300.50,
      referenceInvoice: 'INV-78 KL',
      status: 'Closed',
    },
    {
      cnNo: 'CN-2025-003',
      customerName: 'Oasis Car Repair',
      date: new Date('2025-11-05'),
      creditAmount: 50.00,
      referenceInvoice: 'INV-67 KL',
      status: 'Open',
    },
    {
      cnNo: 'CN-2025-004',
      customerName: 'Speedy Spares',
      date: new Date('2025-10-28'),
      creditAmount: 220.75,
      referenceInvoice: 'INV-55 KL',
      status: 'Closed',
    },
    {
      cnNo: 'CN-2025-005',
      customerName: 'Falcon Automotive',
      date: new Date('2025-10-22'),
      creditAmount: 85.00,
      referenceInvoice: 'INV-42 KL',
      status: 'Open',
    },
  ];

export default function CreditNotePage() {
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
              <CardTitle>Credit Note List</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search..."
                    className="pl-8 w-48"
                  />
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
                  New Credit Note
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
                    <TableHead>CN No.</TableHead>
                    <TableHead>Customer Name</TableHead>
                    <TableHead>
                      <div className="flex items-center gap-1">
                        Date
                        <ArrowDown className="h-3 w-3" />
                      </div>
                    </TableHead>
                    <TableHead>Credit Amount</TableHead>
                    <TableHead>Reference Invoice</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {creditNotes.length > 0 ? (
                    creditNotes.map((note) => (
                      <TableRow key={note.cnNo}>
                        <TableCell>
                          <Checkbox />
                        </TableCell>
                        <TableCell className="font-medium text-blue-600">{note.cnNo}</TableCell>
                        <TableCell>{note.customerName}</TableCell>
                        <TableCell>{format(note.date, 'dd MMM yyyy')}</TableCell>
                        <TableCell>AED {note.creditAmount.toFixed(2)}</TableCell>
                        <TableCell>{note.referenceInvoice}</TableCell>
                        <TableCell>
                          <Badge
                            variant={note.status === 'Open' ? 'secondary' : 'default'}
                            className={note.status === 'Open' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}
                          >
                            {note.status}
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
                      <TableCell
                        colSpan={8}
                        className="text-center text-muted-foreground py-10"
                      >
                        No credit notes found.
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
              <div className="text-sm text-muted-foreground">1-{creditNotes.length} of {creditNotes.length}</div>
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
