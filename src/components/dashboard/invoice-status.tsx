'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const invoiceStatusData = [
  { status: 'Approved', count: 31, progress: 60, color: 'bg-blue-500' },
  { status: 'Paid', count: 18, progress: 35, color: 'bg-green-500' },
  { status: 'Partially Paid', count: 1, progress: 5, color: 'bg-yellow-400' },
  { status: 'Review', count: 1, progress: 5, color: 'bg-orange-500' },
  { status: 'Draft', count: 1, progress: 5, color: 'bg-gray-400' },
];

export function InvoiceStatus() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">Invoice Status</CardTitle>
          <Link href="/invoices" className="text-sm text-primary hover:underline">
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {invoiceStatusData.map((item) => (
          <div key={item.status}>
            <div className="flex justify-between text-sm mb-1">
              <span>{item.status}</span>
              <span className="font-medium">{item.count}</span>
            </div>
            <Progress value={item.progress} className="h-2 [&>div]:bg-card-foreground" style={{'--tw-bg-opacity': '1', backgroundColor: 'hsl(var(--muted))'} as React.CSSProperties}>
                 <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.progress}%` }}></div>
            </Progress>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
