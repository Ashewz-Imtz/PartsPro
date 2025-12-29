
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
import { ChevronLeft, Edit, Archive, Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { getCustomerById } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const DetailItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string | undefined }) => (
    value ? (
        <div className="flex items-start gap-3">
            <Icon className="h-5 w-5 text-muted-foreground mt-1" />
            <div className="flex flex-col">
                <span className="text-sm text-muted-foreground">{label}</span>
                <span className="font-medium">{value}</span>
            </div>
        </div>
    ) : null
);


export default function CustomerDetailPage({ params }: { params: { id: string } }) {
  const customer = getCustomerById(params.id);

  if (!customer) {
    return (
      <SidebarProvider>
        <Sidebar>
          <SidebarNav />
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="p-4 lg:p-6 flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-2xl font-bold">Customer not found</h1>
                <p className="text-muted-foreground">The customer with ID {params.id} could not be found.</p>
                <Button asChild className="mt-4">
                    <Link href="/customers">Back to Customers</Link>
                </Button>
            </div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    );
  }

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
                <Link href="/customers">
                  <ChevronLeft className="h-4 w-4" />
                </Link>
              </Button>
              <div className="flex items-center gap-4">
                 <Avatar className="h-12 w-12">
                    <AvatarImage src={customer.avatarUrl} alt={customer.name} />
                    <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <h1 className="text-2xl font-bold">{customer.name}</h1>
                    <p className="text-muted-foreground">Customer ID: {customer.id}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Edit className="mr-2 h-4 w-4" />
                Edit Customer
              </Button>
              <Button variant="destructive-outline">
                <Archive className="mr-2 h-4 w-4" />
                Archive
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Customer Summary</CardTitle>
              <CardDescription>
                Overview of the customer's information.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="flex flex-col space-y-4">
                        <DetailItem icon={Mail} label="Email" value={customer.email} />
                        <DetailItem icon={Phone} label="Phone" value={customer.phone} />
                    </div>
                     <div className="flex flex-col space-y-4">
                        <DetailItem icon={MapPin} label="Address" value={customer.address} />
                    </div>
                    <div className="flex flex-col space-y-4">
                        <div className="flex flex-col">
                            <span className="text-sm text-muted-foreground">Status</span>
                            <Badge
                                variant={customer.status === 'Active' ? 'default' : 'secondary'}
                                className={`mt-1 w-fit ${customer.status === 'Active' ? 'bg-green-600' : ''}`}
                            >
                                {customer.status}
                            </Badge>
                        </div>
                    </div>
                </div>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
