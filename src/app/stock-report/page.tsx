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
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
import {
  Scale,
  LineChart,
  ShoppingCart,
  Receipt,
  Tag,
  ArrowRightLeft,
  Crown,
  Building,
} from 'lucide-react';
import { format } from 'date-fns';

const valuationData = [
  {
    method: 'FIFO VALUATION',
    value: 330800,
    icon: <LineChart className="h-6 w-6 text-green-500" />,
  },
  {
    method: 'LIFO VALUATION',
    value: 2064206,
    icon: <LineChart className="h-6 w-6 text-green-500" />,
  },
  {
    method: 'WEIGHTED AVG',
    value: 1218022.53,
    icon: <Scale className="h-6 w-6 text-orange-500" />,
  },
];

const summaryData = [
  {
    label: 'TOTAL SPEND',
    value: '$2,370,206.00',
    icon: <ShoppingCart className="h-6 w-6" />,
  },
  { label: 'TOTAL SALES', value: '50 Txns', icon: <Receipt className="h-6 w-6" /> },
  {
    label: 'AVG PURCHASE PRICE',
    value: '$32,919.53',
    icon: <Tag className="h-6 w-6" />,
  },
  {
    label: 'NET MOVEMENT',
    value: '-18 Units',
    icon: <ArrowRightLeft className="h-6 w-6" />,
  },
  {
    label: 'HIGHEST COST',
    value: '$1,000,003.00',
    icon: <Crown className="h-6 w-6" />,
  },
  {
    label: 'STOCK LOCATIONS',
    value: 'N/A (28)',
    icon: <Building className="h-6 w-6" />,
  },
];

const transactions = [
    { date: '13/11/2025', type: 'Sale', itemName: 'Accounting Services', ref: 'GNINV-9/30-31', warehouse: 'N/A', qty: -1, price: 25000, total: 25000 },
    { date: '13/11/2025', type: 'Sale', itemName: 'Accounting Services', ref: 'GBT14WT', warehouse: 'N/A', qty: -1, price: 25000, total: 25000 },
    { date: '14/11/2025', type: 'Sale', itemName: 'Accounting Services', ref: 'INV-54 KL', warehouse: 'N/A', qty: -1, price: 25000, total: 25000 },
    { date: '15/11/2025', type: 'Sale', itemName: 'Apple MagIo xmas offer', ref: 'GBT15WT', warehouse: 'N/A', qty: -1, price: 350001, total: 350001 },
    { date: '18/11/2025', type: 'Sale', itemName: 'Accounting Services', ref: 'INV-55 KL', warehouse: 'N/A', qty: -1, price: 25000, total: 25000 },
    { date: '19/11/2025', type: 'Sale', itemName: 'Apple iPhone 16 Pro', ref: 'INV-59 KL', warehouse: 'Ernakulam', qty: -10, price: 134900, total: 1349000 },
    { date: '23/11/2025', type: 'Purchase', itemName: 'coffe oup', ref: 'GNINV-10/30-31', warehouse: 'N/A', unit: 'box,pcs', qty: 10, price: 200, total: 2000 },
    { date: '23/11/2025', type: 'Purchase', itemName: 'Rolex Watoh', ref: 'GNINV-10/30-31', warehouse: 'N/A', qty: 2, price: 1000003, total: 2000006 },
    { date: '23/11/2025', type: 'Purchase', itemName: 'Parle-G Bisoults', ref: 'GNINV-10/30-31', warehouse: 'N/A', unit: 'Packet', qty: 20, price: 10, total: 200 },
    { date: '23/11/2025', type: 'Purchase', itemName: 'Mouse', ref: 'GNINV-10/30-31', warehouse: 'N/A', qty: 20, price: 12400, total: 248000 },
    { date: '23/11/2025', type: 'Purchase', itemName: 'DesignB8', ref: 'GNINV-10/30-31', warehouse: 'N/A', qty: 10, price: 2000, total: 20000 },
];

export default function StockReportPage() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6 bg-gray-50/50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <Scale /> Inventory Valuation
              </h1>
              <p className="text-muted-foreground">
                Detailed analysis from Invoices & Expenses
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border mb-6 flex items-center gap-4">
            <Select>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Select an item to filter..." />
              </SelectTrigger>
              <SelectContent>
                {/* Add items here */}
              </SelectContent>
            </Select>
            <Select defaultValue="compare">
              <SelectTrigger className="w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="compare">Compare All Methods</SelectItem>
              </SelectContent>
            </Select>
            <Button className="bg-green-600 hover:bg-green-700">
              Refresh
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card className="bg-green-600 text-white flex flex-col justify-between">
              <CardHeader>
                <CardTitle className="text-sm font-normal text-green-100">
                  TOTAL AGGREGATE STOCK
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-5xl font-bold">0</div>
                <div className="flex justify-between mt-4 text-sm text-green-200">
                  <span>Total In: 72</span>
                  <span>Total Out: 90</span>
                </div>
              </CardContent>
            </Card>
            {valuationData.map((item, index) => (
              <Card key={index} className="relative overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-sm font-normal text-muted-foreground">
                    {item.method}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">
                    ${item.value.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Ending Inventory Value
                  </p>
                </CardContent>
                <div className="absolute top-4 right-4">{item.icon}</div>
                <div className="absolute -bottom-10 -right-10 opacity-10">
                    <LineChart className="h-32 w-32" />
                </div>
              </Card>
            ))}
          </div>
          
          <Card className="mb-6">
            <CardHeader>
                <CardTitle className='text-base'>Report Summary</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {summaryData.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                    <div className="p-3 rounded-full bg-gray-100 text-gray-600">
                        {item.icon}
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">{item.label}</p>
                        <p className="font-semibold">{item.value}</p>
                    </div>
                </div>
                ))}
            </CardContent>
          </Card>


          <Card>
            <CardHeader className='flex-row items-center justify-between'>
              <div>
                <CardTitle className='text-base'>Item Transactions</CardTitle>
                <CardDescription>Source: Invoices & Expenses</CardDescription>
              </div>
              <Button variant="outline">Detailed Report</Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>DATE</TableHead>
                    <TableHead>TYPE</TableHead>
                    <TableHead>ITEM NAME</TableHead>
                    <TableHead>REF/BILL #</TableHead>
                    <TableHead>WAREHOUSE</TableHead>
                    <TableHead>UNIT</TableHead>
                    <TableHead>QTY</TableHead>
                    <TableHead>PRICE/COST</TableHead>
                    <TableHead className="text-right">TOTAL</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((tx, index) => (
                    <TableRow key={index}>
                      <TableCell>{tx.date}</TableCell>
                      <TableCell>
                        <Badge
                          variant={tx.type === 'Sale' ? 'destructive' : 'default'}
                          className={`${
                            tx.type === 'Sale'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-green-100 text-green-700'
                          } border-none`}
                        >
                          {tx.type}
                        </Badge>
                      </TableCell>
                      <TableCell>{tx.itemName}</TableCell>
                      <TableCell>{tx.ref}</TableCell>
                      <TableCell>{tx.warehouse}</TableCell>
                      <TableCell>{tx.unit}</TableCell>
                      <TableCell className={tx.qty > 0 ? 'text-green-600' : 'text-red-600'}>{tx.qty > 0 ? `+${tx.qty}`: tx.qty}</TableCell>
                      <TableCell>${tx.price.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-semibold">${tx.total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</TableCell>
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
