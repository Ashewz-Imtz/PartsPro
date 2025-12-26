import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Header } from "@/components/layout/header";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { StatsCard } from "@/components/dashboard/stats-card";
import { SalesFunnelChart } from "@/components/dashboard/sales-funnel-chart";
import { TopPerformers } from "@/components/dashboard/top-performers";
import { RecentSales } from "@/components/dashboard/recent-sales";
import {
  getDashboardStats,
  getSalesFunnelData,
  getTopPerformers,
  getRecentSales,
} from "@/lib/data";
import {
  Activity,
  Briefcase,
  DollarSign,
  Users,
} from "lucide-react";

export default function Dashboard() {
  const stats = getDashboardStats();
  const salesFunnelData = getSalesFunnelData();
  const topPerformers = getTopPerformers();
  const recentSales = getRecentSales();

  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <Sidebar>
          <SidebarNav />
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="p-4 lg:p-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <StatsCard
                title="Total Revenue"
                value={`AED ${stats.totalRevenue.toLocaleString()}`}
                icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
                change={stats.revenueChange}
              />
              <StatsCard
                title="Leads"
                value={stats.leads.toString()}
                icon={<Briefcase className="h-4 w-4 text-muted-foreground" />}
                change={stats.leadsChange}
              />
              <StatsCard
                title="Conversion Rate"
                value={`${stats.conversionRate.toFixed(1)}%`}
                icon={<Activity className="h-4 w-4 text-muted-foreground" />}
                change={stats.conversionRateChange}
              />
              <StatsCard
                title="Active Salespeople"
                value={stats.activeSalespeople.toString()}
                icon={<Users className="h-4 w-4 text-muted-foreground" />}
                description="in the last month"
              />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <SalesFunnelChart data={salesFunnelData} />
              <TopPerformers data={topPerformers} />
            </div>
            <div className="mt-6">
              <RecentSales data={recentSales} />
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
