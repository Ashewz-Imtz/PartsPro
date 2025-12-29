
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
    CardFooter
  } from '@/components/ui/card';
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
  import { Badge } from '@/components/ui/badge';
  import { Button } from '@/components/ui/button';
  import { format } from 'date-fns';
  import { MoreHorizontal, Download } from 'lucide-react';
  import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

  const orderData = [
    { id: 'ORD-001', customer: 'Global Auto Parts', date: new Date('2025-12-17'), status: 'Quotation', amount: 250.00 },
    { id: 'ORD-002', customer: 'Desert Motors', date: new Date('2025-12-16'), status: 'Order Confirmed', amount: 1500.50 },
    { id: 'ORD-003', customer: 'Oasis Car Repair', date: new Date('2025-12-15'), status: 'Back Order', amount: 300.00 },
    { id: 'ORD-004', customer: 'Speedy Spares', date: new Date('2025-12-14'), status: 'Pending / On Hold', amount: 750.00 },
    { id: 'ORD-005', customer: 'Falcon Automotive', date: new Date('2025-12-13'), status: 'Packed', amount: 120.00 },
    { id: 'ORD-006', customer: 'Global Auto Parts', date: new Date('2025-12-12'), status: 'Dispatched', amount: 850.00 },
    { id: 'ORD-007', customer: 'Desert Motors', date: new Date('2025-12-11'), status: 'Delivered', amount: 450.00 },
    { id: 'ORD-008', customer: 'Oasis Car Repair', date: new Date('2025-12-10'), status: 'Invoices Sent', amount: 1200.00 },
    { id: 'ORD-009', customer: 'Speedy Spares', date: new Date('2025-12-09'), status: 'Payment Pending', amount: 50.00 },
    { id: 'ORD-010', customer: 'Falcon Automotive', date: new Date('2025-12-08'), status: 'Payment Received', amount: 180.00 },
    { id: 'ORD-011', customer: 'Global Auto Parts', date: new Date('2025-12-07'), status: 'Returned', amount: 95.00 },
    { id: 'ORD-012', customer: 'Desert Motors', date: new Date('2025-12-06'), status: 'Replacement', amount: 320.00 },
    { id: 'ORD-013', customer: 'Oasis Car Repair', date: new Date('2025-12-05'), status: 'Warranty Claim', amount: 500.00 },
    { id: 'ORD-014', customer: 'Speedy Spares', date: new Date('2025-12-04'), status: 'Credit Note Issued', amount: 150.00 },
    { id: 'ORD-015', customer: 'Falcon Automotive', date: new Date('2025-12-03'), status: 'Cancelled', amount: 40.00 },
  ];

  const statusVariant : {[key: string]: 'default' | 'secondary' | 'destructive' | 'outline'} = {
    'Quotation': 'outline',
    'Order Confirmed': 'secondary',
    'Back Order': 'secondary',
    'Pending / On Hold': 'secondary',
    'Packed': 'secondary',
    'Dispatched': 'secondary',
    'Delivered': 'default',
    'Invoices Sent': 'default',
    'Payment Pending': 'secondary',
    'Payment Received': 'default',
    'Returned': 'destructive',
    'Replacement': 'outline',
    'Warranty Claim': 'outline',
    'Credit Note Issued': 'outline',
    'Cancelled': 'destructive',
  }

  const statusColor : {[key: string]: string} = {
    'Quotation': 'bg-blue-100 text-blue-800',
    'Order Confirmed': 'bg-green-100 text-green-800',
    'Back Order': 'bg-orange-100 text-orange-800',
    'Pending / On Hold': 'bg-yellow-100 text-yellow-800',
    'Packed': 'bg-blue-100 text-blue-800',
    'Dispatched': 'bg-blue-100 text-blue-800',
    'Delivered': 'bg-green-100 text-green-800',
    'Invoices Sent': 'bg-green-100 text-green-800',
    'Payment Pending': 'bg-yellow-100 text-yellow-800',
    'Payment Received': 'bg-green-100 text-green-800',
    'Returned': 'bg-red-100 text-red-800',
    'Replacement': 'bg-purple-100 text-purple-800',
    'Warranty Claim': 'bg-purple-100 text-purple-800',
    'Credit Note Issued': 'bg-gray-100 text-gray-800',
    'Cancelled': 'bg-red-100 text-red-800',
  }
  
  export default function OrdersPage() {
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
                    <div>
                        <CardTitle>Orders</CardTitle>
                        <CardDescription>Track and manage all customer orders.</CardDescription>
                    </div>
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Order ID</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orderData.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell className="font-medium">{order.id}</TableCell>
                                    <TableCell>{order.customer}</TableCell>
                                    <TableCell>{format(order.date, 'dd MMM, yyyy')}</TableCell>
                                    <TableCell>AED {order.amount.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <Badge variant={statusVariant[order.status]} className={statusColor[order.status]}>
                                            {order.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                            <span className="sr-only">Open menu</span>
                                            <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem>View Order</DropdownMenuItem>
                                            <DropdownMenuItem>Update Status</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive">Cancel Order</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
                <CardFooter>
                    <div className="text-xs text-muted-foreground">
                        Showing <strong>1-{orderData.length}</strong> of <strong>{orderData.length}</strong> orders
                    </div>
                </CardFooter>
            </Card>
          </main>
        </SidebarInset>
      </SidebarProvider>
    );
  }
