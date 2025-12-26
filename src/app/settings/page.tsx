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
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

const commissionSlabs = [
  { id: 'A', name: 'Slab A', rate: '5%' },
  { id: 'B', name: 'Slab B', rate: '7.5%' },
  { id: 'C', name: 'Slab C', rate: '10%' },
];

const commissionModels = [
  {
    id: 'flat',
    name: 'Flat % per Invoice',
    description: 'A fixed percentage of the total invoice amount.',
  },
  {
    id: 'margin',
    name: 'Margin-Based Commission',
    description:
      'Commission calculated on the profit margin of a sale. BEST for Spare Parts.',
  },
  {
    id: 'slab',
    name: 'Slab-Based Commission',
    description: 'Commission rates increase as sales targets are met.',
  },
  {
    id: 'collection',
    name: 'Collection-Based Commission',
    description:
      'Commission is paid only after the payment has been collected from the customer. UAE Safe.',
  },
  {
    id: 'hybrid',
    name: 'Hybrid Model',
    description: 'A combination of two or more commission models. Best Practice.',
  },
];

export default function SettingsPage() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Commission Settings</CardTitle>
                  <CardDescription>
                    Manage commission slabs for your sales team.
                  </CardDescription>
                </div>
                <Button>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Slab
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Slab Name</TableHead>
                      <TableHead>Commission Rate</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {commissionSlabs.map((slab) => (
                      <TableRow key={slab.id}>
                        <TableCell className="font-medium">
                          {slab.name}
                        </TableCell>
                        <TableCell>{slab.rate}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Commission Models</CardTitle>
                <CardDescription>
                  Select the commission model that best fits your business needs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup defaultValue="slab" className="grid gap-4">
                  {commissionModels.map((model) => (
                    <Label
                      key={model.id}
                      className="flex items-start gap-4 rounded-lg border p-4 cursor-pointer hover:bg-accent/50 has-[:checked]:bg-accent/80 has-[:checked]:border-primary"
                    >
                      <RadioGroupItem value={model.id} id={model.id} className="mt-1" />
                      <div className="grid gap-1.5">
                        <div className="font-semibold">{model.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {model.description}
                        </div>
                      </div>
                    </Label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
