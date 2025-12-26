import Image from "next/image";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type TopPerformer = {
  id: string;
  name: string;
  avatarUrl: string;
  totalSales: number;
  commission: number;
};

interface TopPerformersProps {
  data: TopPerformer[];
}

export function TopPerformers({ data }: TopPerformersProps) {
  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle>Top Performers</CardTitle>
        <CardDescription>
          Your top-performing salespeople this month.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Salesperson</TableHead>
              <TableHead className="text-right">Total Sales</TableHead>
              <TableHead className="text-right">Commission</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((performer) => (
              <TableRow key={performer.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={performer.avatarUrl} alt={performer.name} />
                      <AvatarFallback>{performer.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="font-medium">{performer.name}</div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  AED {performer.totalSales.toLocaleString()}
                </TableCell>
                <TableCell className="text-right text-green-600">
                  AED {performer.commission.toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
