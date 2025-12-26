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
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';
import { format } from 'date-fns';

const adjustments = [
  {
    sku: 'INS-200-KNF',
    product: '200mm Knauf Loft Roll 44',
    current: 150,
    diff: -5,
    newQty: 145,
    impact: -272.2,
    debit: '520 - Damaged Stock Expense',
    credit: '120 - Inventory Asset',
    reason: 'Damaged Stock',
    date: new Date('2025-11-21T10:30:00'),
  },
  {
    sku: 'TIM-2X4-RED',
    product: 'Timber 2x4 Red Deal',
    current: 500,
    diff: 10,
    newQty: 510,
    impact: 125.0,
    debit: '120 - Inventory Asset',
    credit: '290 - Stock Adjustment Gain',
    reason: 'Stocktake Correction',
    date: new Date('2025-11-20T14:15:00'),
  },
];

export default function StockAdjustmentPage() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">
          <Card className="bg-white rounded-lg shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Stock Adjustments</CardTitle>
                <CardDescription>
                  Manage inventory corrections and view general ledger impacts.
                </CardDescription>
              </div>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <Plus className="mr-2 h-4 w-4" />
                New Adjustment
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader className="bg-green-50">
                  <TableRow>
                    <TableHead className="text-gray-600">SKU</TableHead>
                    <TableHead className="text-gray-600">Product</TableHead>
                    <TableHead className="text-gray-600">Current</TableHead>
                    <TableHead className="text-gray-600">Diff</TableHead>
                    <TableHead className="text-gray-600">New Qty</TableHead>
                    <TableHead className="text-gray-600">Impact (£)</TableHead>
                    <TableHead className="text-gray-600">Debit (Dr)</TableHead>
                    <TableHead className="text-gray-600">Credit (Cr)</TableHead>
                    <TableHead className="text-gray-600">Reason</TableHead>
                    <TableHead className="text-gray-600">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {adjustments.map((adj, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{adj.sku}</TableCell>
                      <TableCell>{adj.product}</TableCell>
                      <TableCell>{adj.current}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            adj.diff > 0
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }
                        >
                          {adj.diff > 0 ? `+${adj.diff}` : adj.diff}
                        </Badge>
                      </TableCell>
                      <TableCell>{adj.newQty}</TableCell>
                      <TableCell
                        className={
                          adj.impact > 0 ? 'text-green-600' : 'text-red-600'
                        }
                      >
                        {adj.impact > 0 ? '+' : '-'}£
                        {Math.abs(adj.impact).toFixed(2)}
                      </TableCell>
                      <TableCell>{adj.debit}</TableCell>
                      <TableCell>{adj.credit}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{adj.reason}</Badge>
                      </TableCell>
                      <TableCell>
                        {format(adj.date, 'yyyy-MM-dd HH:mm')}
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
