import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from "date-fns";

type RecentSale = {
  id: string;
  customerName: string;
  salespersonName: string;
  salespersonAvatar: string;
  stage: 'Lead' | 'Quotation' | 'Sales Order' | 'Invoice';
  amount: number;
  date: Date;
};

interface RecentSalesProps {
  data: RecentSale[];
}

const stageVariant: { [key in RecentSale['stage']]: "default" | "secondary" | "outline" | "destructive" } = {
  'Invoice': 'default',
  'Sales Order': 'secondary',
  'Quotation': 'outline',
  'Lead': 'destructive'
}


export function RecentSales({ data }: RecentSalesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>
          A log of the most recent sales activities.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Salesperson</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((sale) => (
              <TableRow key={sale.id}>
                <TableCell className="font-medium">{sale.customerName}</TableCell>
                <TableCell>
                   <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                        <AvatarImage src={sale.salespersonAvatar} alt={sale.salespersonName} />
                        <AvatarFallback>{sale.salespersonName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{sale.salespersonName}</span>
                   </div>
                </TableCell>
                <TableCell>{format(sale.date, "dd MMM, yyyy")}</TableCell>
                <TableCell>
                  <Badge variant={stageVariant[sale.stage]}>{sale.stage}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  AED {sale.amount.toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
