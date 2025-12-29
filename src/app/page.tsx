'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { StatsCard } from '@/components/dashboard/stats-card';
import { SalesFunnelChart } from '@/components/dashboard/sales-funnel-chart';
import { TopPerformers } from '@/components/dashboard/top-performers';
import { RecentSales } from '@/components/dashboard/recent-sales';
import {
  getDashboardStats,
  getSalesFunnelData,
  getTopPerformers,
  getRecentSales,
} from '@/lib/data';
import { Briefcase, DollarSign, Users, Shield } from 'lucide-react';
import { useUser, useDoc, useMemoFirebase } from '@/firebase';
import { doc, getFirestore } from 'firebase/firestore';
import { CommissionsOverview } from '@/components/dashboard/commissions-overview';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { InvoiceStatus } from '@/components/dashboard/invoice-status';

export default function Dashboard() {
  const stats = getDashboardStats();
  const salesFunnelData = getSalesFunnelData();
  const topPerformers = getTopPerformers();
  const recentSales = getRecentSales();
  const { user, isUserLoading } = useUser();
  const firestore = getFirestore();

  const adminRoleRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'roles_admin', user.uid);
  }, [firestore, user]);

  const { data: adminRole, isLoading: isAdminLoading } = useDoc(adminRoleRef);

  const isLoading = isUserLoading || isAdminLoading;

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-background">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle className="text-2xl">Welcome to PartsPro</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-muted-foreground">
              Please log in to access the dashboard.
            </p>
            <Button asChild>
              <Link href="/login">Login</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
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
          {adminRole && <CommissionsOverview />}
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Total Revenue"
              value={`AED ${stats.totalRevenue.toLocaleString()}`}
              icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
              change={stats.revenueChange}
            />
            {adminRole && (
              <StatsCard
                title="Admin Status"
                value="Enabled"
                icon={<Shield className="h-4 w-4 text-muted-foreground" />}
                description="You have full access"
              />
            )}
            <StatsCard
              title="Leads"
              value={stats.leads.toString()}
              icon={<Briefcase className="h-4 w-4 text-muted-foreground" />}
              change={stats.leadsChange}
            />
            <StatsCard
              title="Active Salespeople"
              value={stats.activeSalespeople.toString()}
              icon={<Users className="h-4 w-4 text-muted-foreground" />}
              description="this month"
            />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <SalesFunnelChart data={salesFunnelData} />
            <TopPerformers data={topPerformers} />
            <InvoiceStatus />
          </div>
          <div className="mt-6">
            <RecentSales data={recentSales} />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
