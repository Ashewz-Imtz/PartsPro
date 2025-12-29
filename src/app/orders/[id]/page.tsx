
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
import {
  FileText,
  Receipt,
  CreditCard,
  ChevronLeft,
  Share2,
  Printer,
} from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ActivityTimeline } from '@/components/orders/activity-timeline';
import { QRCodeDisplay } from '@/components/orders/qr-code-display';
import { useEffect, useState } from 'react';

const orderDetails = {
  id: 'ORD-002',
  customer: 'Desert Motors',
  date: new Date('2025-12-16'),
  status: 'Order Confirmed',
  amount: 1500.5,
  items: [
    {
      id: 'ITEM-001',
      name: 'Honda Civic Brake Pads',
      sku: 'HC-BP-002',
      quantity: 2,
      price: 150.0,
    },
    {
      id: 'ITEM-002',
      name: 'Toyota Camry Air Filter',
      sku: 'TC-AF-001',
      quantity: 1,
      price: 80.5,
    },
    {
      id: 'ITEM-003',
      name: 'BMW 3-Series Battery',
      sku: 'B3-BT-005',
      quantity: 1,
      price: 1120.0,
    },
  ],
  shippingAddress: '123 Industrial Way, Musaffah, Abu Dhabi, UAE',
  billingAddress: '123 Industrial Way, Musaffah, Abu Dhabi, UAE',
  timeline: [
    {
      id: 1,
      status: 'Order Created',
      date: new Date('2025-12-16T10:30:00Z'),
      description: 'Order placed by Ben Carter.',
    },
    {
      id: 2,
      status: 'Quotation Sent',
      date: new Date('2025-12-16T11:00:00Z'),
      description: 'Quotation #QT-002 sent to customer.',
    },
    {
      id: 3,
      status: 'Order Confirmed',
      date: new Date('2025-12-16T14:00:00Z'),
      description: 'Customer approved quotation.',
    },
  ],
};

const statusVariant: { [key: string]: any } = {
  'Order Confirmed': 'secondary',
};

const statusColor: { [key: string]: string } = {
  'Order Confirmed': 'bg-green-100 text-green-800',
};

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const [orderUrl, setOrderUrl] = useState('');

  useEffect(() => {
    // This code runs only on the client, after the component has mounted.
    // This prevents a hydration mismatch error.
    setOrderUrl(`${window.location.origin}/orders/${params.id}`);
  }, [params.id]);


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
                <Link href="/orders">
                  <ChevronLeft className="h-4 w-4" />
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Order {params.id}</h1>
                <p className="text-muted-foreground">
                  From {orderDetails.customer}
                </p>
              </div>
              <Badge
                variant={statusVariant[orderDetails.status]}
                className={statusColor[orderDetails.status]}
              >
                {orderDetails.status}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <FileText className="mr-2" />
                Raise Quotation
              </Button>
              <Button variant="outline">
                <Receipt className="mr-2" />
                Create Invoice
              </Button>
              <Button>
                <CreditCard className="mr-2" />
                Record Payment
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Order Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>SKU</TableHead>
                        <TableHead className="text-center">Quantity</TableHead>
                        <TableHead className="text-right">Price</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orderDetails.items.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-medium">
                            {item.name}
                          </TableCell>
                          <TableCell>{item.sku}</TableCell>
                          <TableCell className="text-center">
                            {item.quantity}
                          </TableCell>
                          <TableCell className="text-right">
                            AED {item.price.toFixed(2)}
                          </TableCell>
                          <TableCell className="text-right">
                            AED {(item.quantity * item.price).toFixed(2)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Shipping Address</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{orderDetails.shippingAddress}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Billing Address</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{orderDetails.billingAddress}</p>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="space-y-6">
              {orderUrl && <QRCodeDisplay value={orderUrl} />}
              <ActivityTimeline activities={orderDetails.timeline} />
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
