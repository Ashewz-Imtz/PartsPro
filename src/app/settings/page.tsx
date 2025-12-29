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
  CardFooter,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PlusCircle, Edit, Trash2, Plus, X } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { getSalespeople } from '@/lib/data';
import type { Salesperson } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';

const commissionPlanSchema = z.object({
  planName: z.string().min(2, 'Plan name must be at least 2 characters.'),
  salespeople: z.array(z.string()).min(1, 'At least one salesperson is required.'),
  commissionModel: z.string({ required_error: 'Please select a commission model.' }),
  flatRate: z.number().optional(),
  slabs: z.array(z.object({
    from: z.number(),
    to: z.number(),
    rate: z.number(),
  })).optional(),
});

type CommissionPlanValues = z.infer<typeof commissionPlanSchema>;


const salesBasedCommissions = [
    { id: 'flat', name: 'Flat (Straight) Commission' },
    { id: 'slab', name: 'Slab / Tier-based Commission' },
    { id: 'target', name: 'Target-based Commission' },
    { id: 'accelerator', name: 'Accelerator Commission' },
    { id: 'variable', name: 'Target-based Variable Commission' },
    { id: 'inventory', name: 'Inventory-based Sales Commission' },
    { id: 'margin', name: 'Gross Margin (Sales - Cost) Based Commission' },
    { id: 'referral-sales', name: 'Referral Commission' },
    { id: 'hybrid', name: 'Hybrid Commission' },
];

const internalControlCommissions = [
    { id: 'fixed-plus', name: 'Fixed Salary + Commission' },
    { id: 'profit-based', name: 'Profit-based Commission' },
    { id: 'gross-margin-internal', name: 'Gross Margin Commission' },
    { id: 'draw', name: 'Draw Against Commission' },
    { id: 'team', name: 'Team Commission' },
    { id: 'referral-internal', name: 'Referral Commission (Internal)' },
];

const mockPlans = [
    {
        id: 'plan-1',
        name: 'Dubai Team - Standard',
        model: 'Slab / Tier-based Commission',
        salespeople: ['SP001', 'SP003'],
    },
    {
        id: 'plan-2',
        name: 'Abu Dhabi - High Margin',
        model: 'Gross Margin (Sales - Cost) Based Commission',
        salespeople: ['SP002', 'SP005'],
    },
    {
        id: 'plan-3',
        name: 'Sharjah - Flat Rate',
        model: 'Flat (Straight) Commission',
        salespeople: ['SP004'],
    },
];

const allUsers = [
    ...getSalespeople(),
    { id: 'ADMIN01', name: 'Alia Khan', email: 'alia.khan@partspro.ae', avatarUrl: 'https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2NjY1MjE4M3ww&ixlib=rb-4.1.0&q=80&w=1080', team: 'Management', role: 'Admin' },
];


function CommissionModelForm({ control }: { control: any }) {
    const commissionModel = useWatch({
      control,
      name: "commissionModel",
    });

    const [slabs, setSlabs] = useState([{ from: 0, to: 10000, rate: 5 }]);

    const addSlab = () => {
        const lastSlab = slabs[slabs.length - 1];
        setSlabs([...slabs, { from: lastSlab.to + 1, to: lastSlab.to + 10001, rate: lastSlab.rate + 1 }]);
    }

    const removeSlab = (index: number) => {
        setSlabs(slabs.filter((_, i) => i !== index));
    }
  
    switch (commissionModel) {
      case 'flat':
        return (
            <Card className="bg-muted/50 p-4">
                <h4 className="font-medium mb-2">Flat Rate Commission Details</h4>
                <FormField
                    control={control}
                    name="flatRate"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Commission Rate (%)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g., 5" {...field} onChange={e => field.onChange(parseInt(e.target.value))} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </Card>
        );
      case 'slab':
        return (
            <Card className="bg-muted/50 p-4">
                 <h4 className="font-medium mb-4">Slab / Tier-based Commission</h4>
                 <div className="space-y-4">
                    {slabs.map((slab, index) => (
                        <div key={index} className="grid grid-cols-7 gap-2 items-center">
                            <div className="col-span-2">
                                <FormLabel>From (AED)</FormLabel>
                                <Input type="number" value={slab.from} readOnly />
                            </div>
                            <div className="col-span-2">
                                <FormLabel>To (AED)</FormLabel>
                                <Input type="number" defaultValue={slab.to} />
                            </div>
                            <div className="col-span-2">
                                <FormLabel>Rate (%)</FormLabel>
                                <Input type="number" defaultValue={slab.rate} />
                            </div>
                            <div className="col-span-1 self-end">
                                <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => removeSlab(index)}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                    <Button type="button" variant="outline" onClick={addSlab}>
                        <Plus className="h-4 w-4 mr-2" /> Add Tier
                    </Button>
                 </div>
            </Card>
        );
        case 'target':
            return <Card className="bg-muted/50 p-4"><h4 className="font-medium mb-2">Target-based Commission</h4><p className="text-sm text-muted-foreground">Configuration UI for this model will be here.</p></Card>
        case 'accelerator':
            return <Card className="bg-muted/50 p-4"><h4 className="font-medium mb-2">Accelerator Commission</h4><p className="text-sm text-muted-foreground">Configuration UI for this model will be here.</p></Card>
        case 'variable':
            return <Card className="bg-muted/50 p-4"><h4 className="font-medium mb-2">Target-based Variable Commission</h4><p className="text-sm text-muted-foreground">Configuration UI for this model will be here.</p></Card>
        case 'inventory':
            return <Card className="bg-muted/50 p-4"><h4 className="font-medium mb-2">Inventory-based Sales Commission</h4><p className="text-sm text-muted-foreground">Configuration UI for this model will be here.</p></Card>
        case 'margin':
            return <Card className="bg-muted/50 p-4"><h4 className="font-medium mb-2">Gross Margin Based Commission</h4><p className="text-sm text-muted-foreground">Configuration UI for this model will be here.</p></Card>
        case 'referral-sales':
            return <Card className="bg-muted/50 p-4"><h4 className="font-medium mb-2">Referral Commission</h4><p className="text-sm text-muted-foreground">Configuration UI for this model will be here.</p></Card>
        case 'hybrid':
            return <Card className="bg-muted/50 p-4"><h4 className="font-medium mb-2">Hybrid Commission</h4><p className="text-sm text-muted-foreground">Configuration UI for this model will be here.</p></Card>
      default:
        return null;
    }
}

export default function SettingsPage() {
    const salespeople = getSalespeople();
    const form = useForm<CommissionPlanValues>({
        resolver: zodResolver(commissionPlanSchema),
        defaultValues: {
            planName: '',
            salespeople: [],
            commissionModel: '',
            flatRate: undefined,
            slabs: [],
        }
    });

    function onSubmit(data: CommissionPlanValues) {
        console.log(data);
    }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">
            <Tabs defaultValue="commissions">
                <TabsList className="mb-4">
                    <TabsTrigger value="commissions">Commission Plans</TabsTrigger>
                    <TabsTrigger value="roles">Roles &amp; Permissions</TabsTrigger>
                </TabsList>
                <TabsContent value="commissions">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Commission Plans</CardTitle>
                            <CardDescription>
                            Create and manage commission structures for your sales team.
                            </CardDescription>
                        </div>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button>
                                    <PlusCircle className="mr-2 h-4 w-4" />
                                    Create Plan
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-2xl">
                                <DialogHeader>
                                    <DialogTitle>Create a New Commission Plan</DialogTitle>
                                    <DialogDescription>Define the structure and assign salespeople to this plan.</DialogDescription>
                                </DialogHeader>
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                    <FormField
                                        control={form.control}
                                        name="planName"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Plan Name</FormLabel>
                                            <FormControl>
                                            <Input placeholder="e.g., Q1 High Performers Plan" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="salespeople"
                                        render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Assign Salespeople</FormLabel>
                                            <Select onValueChange={(value) => field.onChange([...(field.value || []), value])} defaultValue="">
                                            <FormControl>
                                                <SelectTrigger>
                                                <SelectValue placeholder="Select salespeople to add to this plan" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {salespeople.map((sp) => (
                                                <SelectItem key={sp.id} value={sp.id} disabled={field.value?.includes(sp.id)}>
                                                    {sp.name}
                                                </SelectItem>
                                                ))}
                                            </SelectContent>
                                            </Select>
                                            <div className="flex flex-wrap gap-2 pt-2">
                                                {field.value.map((id) => {
                                                    const person = salespeople.find(sp => sp.id === id);
                                                    return person ? (
                                                        <Badge key={id} variant="secondary" className="flex items-center gap-2">
                                                            {person.name}
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-4 w-4"
                                                                onClick={() => field.onChange(field.value.filter(spId => spId !== id))}
                                                            >
                                                                <Trash2 className="h-3 w-3"/>
                                                            </Button>
                                                        </Badge>
                                                    ) : null
                                                })}
                                            </div>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="commissionModel"
                                        render={({ field }) => (
                                        <FormItem className="space-y-3">
                                            <FormLabel>Commission Model</FormLabel>
                                            <FormControl>
                                            <RadioGroup
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                                className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4"
                                            >
                                                <div>
                                                    <h4 className="font-medium text-sm mb-2">Sales Based Commission</h4>
                                                    {salesBasedCommissions.map((model) => (
                                                        <FormItem key={model.id} className="flex items-center space-x-3 space-y-0 p-2 rounded-md hover:bg-muted/50">
                                                            <FormControl>
                                                                <RadioGroupItem value={model.id} />
                                                            </FormControl>
                                                            <FormLabel className="font-normal w-full cursor-pointer">{model.name}</FormLabel>
                                                        </FormItem>
                                                    ))}
                                                </div>
                                                <div>
                                                    <h4 className="font-medium text-sm mb-2">Internal Control Based Commission</h4>
                                                    {internalControlCommissions.map((model) => (
                                                        <FormItem key={model.id} className="flex items-center space-x-3 space-y-0 p-2 rounded-md hover:bg-muted/50">
                                                            <FormControl>
                                                                <RadioGroupItem value={model.id} />
                                                            </FormControl>
                                                            <FormLabel className="font-normal w-full cursor-pointer">{model.name}</FormLabel>
                                                        </FormItem>
                                                    ))}
                                                </div>
                                            </RadioGroup>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                        )}
                                    />
                                    <CommissionModelForm control={form.control} />
                                    <DialogFooter>
                                        <Button type="submit">Save Plan</Button>
                                    </DialogFooter>
                                    </form>
                                </Form>
                            </DialogContent>
                        </Dialog>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Plan Name</TableHead>
                                        <TableHead>Commission Model</TableHead>
                                        <TableHead>Assigned Salespeople</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {mockPlans.map((plan) => (
                                        <TableRow key={plan.id}>
                                            <TableCell className="font-medium">{plan.name}</TableCell>
                                            <TableCell>{plan.model}</TableCell>
                                            <TableCell>
                                                <div className="flex -space-x-2">
                                                    {plan.salespeople.map(spId => {
                                                        const person = salespeople.find(p => p.id === spId);
                                                        return person ? (
                                                            <Avatar key={spId} className="h-8 w-8 border-2 border-background">
                                                                <AvatarImage src={person.avatarUrl} alt={person.name} />
                                                                <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                                                            </Avatar>
                                                        ) : null;
                                                    })}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="roles">
                <Card>
                    <CardHeader>
                        <CardTitle>Roles &amp; Permissions</CardTitle>
                        <CardDescription>
                            Manage user roles and what they can see and do in the app.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Team</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {allUsers.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                        <Avatar className="h-9 w-9">
                                            <AvatarImage
                                            src={user.avatarUrl}
                                            alt={user.name}
                                            />
                                            <AvatarFallback>
                                            {user.name.charAt(0)}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="font-medium">
                                            <p>{user.name}</p>
                                            <p className="text-sm text-muted-foreground">{user.email}</p>
                                        </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={user.role === 'Admin' ? 'destructive' : 'secondary'}>{user.role || 'Salesperson'}</Badge>
                                    </TableCell>
                                    <TableCell>{user.team}</TableCell>
                                    <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">
                                        Edit
                                    </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                </TabsContent>
            </Tabs>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
