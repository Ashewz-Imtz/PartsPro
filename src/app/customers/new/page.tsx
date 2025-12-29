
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
  CardContent,
  CardFooter,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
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
import { Info, User, MapPin, Wallet, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Stepper } from '@/components/sales/stepper';
import { useState } from 'react';

const customerFormSchema = z.object({
    customerType: z.enum(['business', 'individual']),
    typeOfBusiness: z.string().optional(),
    companyName: z.string().optional(),
    displayName: z.string().min(2, 'Display name must be at least 2 characters.'),
    isGstRegistered: z.boolean().default(false),
    gstin: z.string().optional(),
    pan: z.string().optional(),
    primaryContactName: z.string().min(2, 'Contact name is required.'),
    countryCode: z.string(),
    contactNumber: z.string().min(10, 'Enter a 10-digit number.'),
    email: z.string().email('Invalid email address.'),
    website: z.string().url('Invalid URL format.').optional().or(z.literal('')),
  });
  

type CustomerFormValues = z.infer<typeof customerFormSchema>;

function CustomerDetailsStep({ control }: { control: any }) {
    const customerType = useWatch({
        control,
        name: 'customerType',
    });

    const isGstRegistered = useWatch({
        control,
        name: 'isGstRegistered',
    });

    return (
        <div className="space-y-8">
            <FormField
                control={control}
                name="customerType"
                render={({ field }) => (
                    <FormItem className="space-y-3">
                    <FormLabel>Customer Type *</FormLabel>
                    <FormControl>
                        <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex items-center space-x-4"
                        >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                            <RadioGroupItem value="business" />
                            </FormControl>
                            <FormLabel className="font-normal">Business</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                            <RadioGroupItem value="individual" />
                            </FormControl>
                            <FormLabel className="font-normal">Individual</FormLabel>
                        </FormItem>
                        </RadioGroup>
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />

            {customerType === 'business' && (
                <>
                    <FormField
                        control={control}
                        name="typeOfBusiness"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Type of Business</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select business type" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="none">None</SelectItem>
                                    <SelectItem value="private-company">Private Company</SelectItem>
                                    <SelectItem value="public-company">Public Company</SelectItem>
                                    <SelectItem value="opc">One Person Company (OPC)</SelectItem>
                                    <SelectItem value="foreign-company">Foreign Company</SelectItem>
                                    <SelectItem value="partnership-firm">Partnership Firm</SelectItem>
                                    <SelectItem value="llp">Limited Liability Partnership (LLP)</SelectItem>
                                    <SelectItem value="association-of-persons">Association of Persons</SelectItem>
                                    <SelectItem value="body-of-individuals">Body of Individuals</SelectItem>
                                    <SelectItem value="huf">Hindu Undivided Family (HUF)</SelectItem>
                                    <SelectItem value="trusts">Trusts</SelectItem>
                                    <SelectItem value="government">Government</SelectItem>
                                    <SelectItem value="sole-proprietorship">Sole proprietorship</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={control}
                        name="companyName"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Company Name</FormLabel>
                            <FormControl>
                            <Input {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </>
            )}
             <FormField
                control={control}
                name="displayName"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Display Name *</FormLabel>
                    <FormControl>
                    <Input {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
            
            <div className="rounded-md border p-4 space-y-4">
                <FormLabel>Tax Registration</FormLabel>
                <FormField
                    control={control}
                    name="isGstRegistered"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between">
                            <FormLabel className="font-normal">GST Registered</FormLabel>
                            <FormControl>
                                <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                        </FormItem>
                    )}
                />
                {isGstRegistered && (
                    <FormField
                        control={control}
                        name="gstin"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>GSTIN *</FormLabel>
                            <div className="relative">
                                <FormControl>
                                    <Input {...field} placeholder="32" />
                                </FormControl>
                                <Info className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            </div>
                            <FormDescription>State will auto-pick from 1st 2 digits</FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                )}
                <FormField
                    control={control}
                    name="pan"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>PAN</FormLabel>
                        <div className="relative">
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                            <Info className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        </div>
                        <FormDescription>{customerType === 'individual' ? "For a(n) Individual, the 4th character of the PAN must be 'P'." : "Format: ABCDE1234F."}</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <div>
                <h3 className="text-lg font-medium text-primary mb-4">Primary Contact</h3>
                <div className="space-y-4">
                    <FormField
                        control={control}
                        name="primaryContactName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FormField
                            control={control}
                            name="countryCode"
                            render={({ field }) => (
                                <FormItem className="md:col-span-1">
                                <FormLabel>Code</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    <SelectItem value="+91">+91 (India)</SelectItem>
                                    <SelectItem value="+971">+971 (UAE)</SelectItem>
                                    <SelectItem value="+1">+1 (USA)</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                            <FormField
                            control={control}
                            name="contactNumber"
                            render={({ field }) => (
                                <FormItem className="md:col-span-2">
                                <FormLabel>Contact No.</FormLabel>
                                <FormControl>
                                    <Input type="tel" {...field} />
                                </FormControl>
                                <FormDescription>Enter 10-digit number</FormDescription>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <FormField
                        control={control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>E-mail</FormLabel>
                            <FormControl>
                                <Input type="email" {...field} />
                            </FormControl>
                            <FormDescription>Format: contact@example.com</FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name="website"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Website</FormLabel>
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                            <FormDescription>Format: www.example.com</FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
            </div>
        </div>
    );
}

function AddressDetailsStep({ control }: { control: any }) {
    return (
        <div className="space-y-4">
            <p>Address Details Form Fields will go here.</p>
        </div>
    )
}

function FinancialsStep({ control }: { control: any }) {
    return (
        <div className="space-y-4">
            <p>Financials Form Fields will go here.</p>
        </div>
    )
}

const steps = [
    { title: 'Customer Details', icon: 'user' },
    { title: 'Address Details', icon: 'map-pin' },
    { title: 'Financials', icon: 'wallet' },
];

export default function NewCustomerPage() {
    const [currentStep, setCurrentStep] = useState(0);
  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerFormSchema),
    defaultValues: {
        customerType: 'business',
        companyName: '',
        displayName: '',
        isGstRegistered: false,
        primaryContactName: '',
        countryCode: '+91',
        contactNumber: '',
        email: '',
        website: '',
    },
  });

  function onSubmit(data: CustomerFormValues) {
    console.log(data);
    if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
    } else {
        // Handle final submission
        alert("Customer created!");
    }
  }

  const stepComponents = [
      <CustomerDetailsStep control={form.control} />,
      <AddressDetailsStep control={form.control} />,
      <FinancialsStep control={form.control} />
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
                    <CardTitle>Create New Customer</CardTitle>
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/customers">
                        <ArrowLeft className="h-4 w-4" />
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent>
                    <Stepper steps={steps} currentStep={currentStep} />
                    <Card className="mt-8">
                        <CardHeader>
                            <CardTitle>{steps[currentStep].title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)}>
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
                                        <Button type="submit">
                                            {currentStep === steps.length - 1 ? 'Save' : 'Save and Next'}
                                        </Button>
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
