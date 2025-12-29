
'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { DollarSign, TrendingUp, Users } from 'lucide-react';
import { StatsCard } from './stats-card';

export function CommissionsOverview() {
  // Mock data for commissions - in a real app, this would come from your backend
  const commissionStats = {
    totalPaid: 12530.5,
    paidChange: 8.2,
    topEarner: {
      name: 'Fatima Al-Marzouqi',
      amount: 2850.75,
    },
    pendingPayouts: 4200.0,
  };

  return (
    <Card className="mb-6 bg-primary/5 border-primary/20">
      <CardHeader>
        <CardTitle>Admin Commissions Overview</CardTitle>
        <CardDescription>
          A summary of commission payouts across the team.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <StatsCard
            title="Total Commission Paid"
            value={`AED ${commissionStats.totalPaid.toLocaleString()}`}
            icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
            change={commissionStats.paidChange}
            description="this month"
          />
          <StatsCard
            title="Top Earner"
            value={commissionStats.topEarner.name}
            icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
            description={`AED ${commissionStats.topEarner.amount.toLocaleString()}`}
          />
          <StatsCard
            title="Pending Payouts"
            value={`AED ${commissionStats.pendingPayouts.toLocaleString()}`}
            icon={<Users className="h-4 w-4 text-muted-foreground" />}
            description="for next cycle"
          />
        </div>
      </CardContent>
    </Card>
  );
}

