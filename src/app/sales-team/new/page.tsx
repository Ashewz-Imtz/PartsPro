
'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { format } from 'date-fns';
import { ArrowLeft, Calendar as CalendarIcon } from 'lucide-react';
import Link from 'next/link';

import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Header } from '@/components/layout/header';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Stepper } from '@/components/sales/stepper';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  CardDescription,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

const staffFormSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  employeeId: z
    .string()
    .regex(/^EMP-\d{4}$/, 'Format must be EMP-XXXX')
    .optional()
    .or(z.literal('')),
  mobile: z.string().regex(/^\d{10}$/, 'Must be a 10-digit number'),
  email: z.string().email('Invalid email address'),
  joiningDate: z.date({
    required_error: 'A joining date is required.',
  }),
  department: z.string().optional(),
  designation: z.string().optional(),
  reimbursementClaimsEnabled: z.boolean().default(false),
  isSalesAgent: z.boolean().default(false),
  addToPayroll: z.boolean().default(false),
});

type StaffFormValues = z.infer<typeof staffFormSchema>;

function StaffInformationStep({ form }: { form: any }) {
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>First Name **</FormLabel>
                        <FormControl>
                        <Input {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Last Name **</FormLabel>
                        <FormControl>
                        <Input {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="employeeId"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Employee ID</FormLabel>
                        <FormControl>
                        <Input placeholder="EMP-XXXX" {...field} />
                        </FormControl>
                        <FormDescription>
                        Employee ID must follow the format: EMP-XXXX
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField
                    control={form.control}
                    name="mobile"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Mobile</FormLabel>
                        <FormControl>
                        <Input {...field} />
                        </FormControl>
                        <FormDescription>
                        Please provide a valid 10-digit mobile number.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>E-mail</FormLabel>
                        <FormControl>
                        <Input type="email" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="joiningDate"
                    render={({ field }) => (
                    <FormItem className="flex flex-col pt-2">
                        <FormLabel>Joining Date</FormLabel>
                        <Popover>
                        <PopoverTrigger asChild>
                            <FormControl>
                            <Button
                                variant={'outline'}
                                className={cn(
                                'pl-3 text-left font-normal',
                                !field.value && 'text-muted-foreground'
                                )}
                            >
                                {field.value ? (
                                format(field.value, 'dd/MM/yyyy')
                                ) : (
                                <span>dd/mm/yyyy</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                            </FormControl>
                        </PopoverTrigger>
                        <PopoverContent
                            className="w-auto p-0"
                            align="start"
                        >
                            <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                                date > new Date() ||
                                date < new Date('1900-01-01')
                            }
                            initialFocus
                            />
                        </PopoverContent>
                        </Popover>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
        </div>
    )
}

function EmploymentDetailsStep({ form }: { form: any}) {
    return (
        <div className="space-y-8">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                <FormField
                    control={form.control}
                    name="department"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Department</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select department" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="sales">Sales</SelectItem>
                                <SelectItem value="accounts">Accounts</SelectItem>
                                <SelectItem value="management">Management</SelectItem>
                                <SelectItem value="logistics">Logistics</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="designation"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Designation</FormLabel>
                        <FormControl>
                        <Input {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
            <div className="space-y-4 rounded-md border p-4">
                <FormField
                    control={form.control}
                    name="reimbursementClaimsEnabled"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between">
                            <FormLabel className="font-normal">Reimbursement Claims Enabled</FormLabel>
                            <FormControl>
                                <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="isSalesAgent"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between">
                            <FormLabel className="font-normal">Is a Sales Agent</FormLabel>
                            <FormControl>
                                <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="addToPayroll"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between">
                            <FormLabel className="font-normal">Add to Payroll</FormLabel>
                            <FormControl>
                                <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />
            </div>
        </div>
    )
}

export default function NewSalespersonPage() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { title: 'Staff Information', icon: 'user' },
    { title: 'Employment Details', icon: 'briefcase' },
  ];

  const form = useForm<StaffFormValues>({
    resolver: zodResolver(staffFormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      employeeId: '',
      mobile: '',
      email: '',
      department: '',
      designation: '',
      reimbursementClaimsEnabled: false,
      isSalesAgent: true,
      addToPayroll: false,
    },
  });

  function onSubmit(data: StaffFormValues) {
    console.log(data);
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      alert("New staff added!");
    }
  }

  const stepComponents = [
      <StaffInformationStep form={form} />,
      <EmploymentDetailsStep form={form} />
  ]

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6 bg-gray-50/50 min-h-screen">
          <Card className="max-w-4xl mx-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Add New Staff</CardTitle>
              <Button variant="ghost" size="icon" asChild>
                <Link href="/sales-team">
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <Stepper steps={steps} currentStep={currentStep} setCurrentStep={setCurrentStep} />
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>{steps[currentStep].title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                    >
                      {stepComponents[currentStep]}
                      <CardFooter className="px-0 pt-8 flex justify-between">
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => setCurrentStep(currentStep - 1)}
                          disabled={currentStep === 0}
                        >
                          Back
                        </Button>
                        <Button type="submit">{currentStep === steps.length - 1 ? "Save" : "Next"}</Button>
                      </CardFooter>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
