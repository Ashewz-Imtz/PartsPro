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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { getSalespeople } from '@/lib/data';
import type { Salesperson } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function SalesTeamPage() {
  const salespeople: Salesperson[] = getSalespeople();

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
                <CardTitle>Sales Team</CardTitle>
                <CardDescription>
                  Manage your sales team and their performance.
                </CardDescription>
              </div>
              <Button asChild>
                <Link href="/sales-team/new">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Salesperson
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Team</TableHead>
                    <TableHead>Commission Slab</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salespeople.map((salesperson) => (
                    <TableRow key={salesperson.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarImage
                              src={salesperson.avatarUrl}
                              alt={salesperson.name}
                            />
                            <AvatarFallback>
                              {salesperson.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="font-medium">
                            <p>{salesperson.name}</p>
                            <p className="text-sm text-muted-foreground">{salesperson.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{salesperson.team}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{`Slab ${salesperson.commissionSlab}`}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
