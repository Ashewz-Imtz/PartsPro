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
  import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
  import { PlaceHolderImages } from '@/lib/placeholder-images';
  import { format } from 'date-fns';
  import { MoreHorizontal, Download } from 'lucide-react';
  import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

  const commissionData = [
    {
      id: 'PAYOUT-001',
      salesperson: { name: 'Alia Khan', avatar: PlaceHolderImages[0]?.imageUrl },
      invoice: 'INV-88 KL',
      amount: 125.50,
      payoutDate: new Date('2025-12-20'),
      status: 'Paid',
    },
    {
      id: 'PAYOUT-002',
      salesperson: { name: 'Ben Carter', avatar: PlaceHolderImages[1]?.imageUrl },
      invoice: 'INV-87 KL',
      amount: 750.00,
      payoutDate: new Date('2025-12-20'),
      status: 'Paid',
    },
    {
      id: 'PAYOUT-003',
      salesperson: { name: 'Fatima Al-Marzouqi', avatar: PlaceHolderImages[2]?.imageUrl },
      invoice: 'INV-84 KL',
      amount: 1800.75,
      payoutDate: new Date('2026-01-15'),
      status: 'Pending',
    },
    {
      id: 'PAYOUT-004',
      salesperson: { name: 'David Chen', avatar: PlaceHolderImages[3]?.imageUrl },
      invoice: 'INV-78 KL',
      amount: 2400.00,
      payoutDate: new Date('2026-01-15'),
      status: 'Pending',
    },
    {
      id: 'PAYOUT-005',
      salesperson: { name: 'Sara Jones', avatar: PlaceHolderImages[4]?.imageUrl },
      invoice: 'INV-77 KL',
      amount: 450.25,
      payoutDate: new Date('2025-11-20'),
      status: 'Paid',
    },
    {
        id: 'PAYOUT-006',
        salesperson: { name: 'Alia Khan', avatar: PlaceHolderImages[0]?.imageUrl },
        invoice: 'INV-75 KL',
        amount: 980.00,
        payoutDate: new Date('2026-01-15'),
        status: 'Pending',
    }
  ];

  const statusVariant : {[key: string]: 'default' | 'secondary' | 'destructive' | 'outline'} = {
    'Paid': 'default',
    'Pending': 'secondary'
  }

  const statusColor : {[key: string]: string} = {
    'Paid': 'bg-green-100 text-green-800',
    'Pending': 'bg-yellow-100 text-yellow-800'
  }
  
  export default function CommissionsPage() {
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
                        <CardTitle>Commission Payouts</CardTitle>
                        <CardDescription>Review and manage commission payouts for your sales team.</CardDescription>
                    </div>
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export Report
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Salesperson</TableHead>
                                <TableHead>Invoice</TableHead>
                                <TableHead>Commission Amount</TableHead>
                                <TableHead>Payout Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {commissionData.map((commission) => (
                                <TableRow key={commission.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-9 w-9">
                                                <AvatarImage src={commission.salesperson.avatar} alt={commission.salesperson.name} />
                                                <AvatarFallback>{commission.salesperson.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{commission.salesperson.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-primary font-medium">{commission.invoice}</TableCell>
                                    <TableCell>AED {commission.amount.toFixed(2)}</TableCell>
                                    <TableCell>{format(commission.payoutDate, 'dd MMM, yyyy')}</TableCell>
                                    <TableCell>
                                        <Badge variant={statusVariant[commission.status]} className={statusColor[commission.status]}>
                                            {commission.status}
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
                                            <DropdownMenuItem>View Payout</DropdownMenuItem>
                                            {commission.status === 'Pending' && <DropdownMenuItem>Mark as Paid</DropdownMenuItem>}
                                            <DropdownMenuItem className="text-destructive">Cancel Payout</DropdownMenuItem>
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
                        Showing <strong>1-{commissionData.length}</strong> of <strong>{commissionData.length}</strong> payouts
                    </div>
                </CardFooter>
            </Card>
          </main>
        </SidebarInset>
      </SidebarProvider>
    );
  }
