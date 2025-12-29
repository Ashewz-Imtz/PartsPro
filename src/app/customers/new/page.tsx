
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
import { Info, User, MapPin, Wallet, ArrowLeft, FileText } from 'lucide-react';
import Link from 'next/link';
import { Stepper } from '@/components/sales/stepper';
import { useEffect, useState } from 'react';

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
    billingAddress1: z.string().optional(),
    billingAddress2: z.string().optional(),
    billingCity: z.string().optional(),
    billingCountry: z.string().optional(),
    billingState: z.string().optional(),
    billingZip: z.string().optional(),
    sameAsBilling: z.boolean().default(false),
    deliveryAddress1: z.string().optional(),
    deliveryAddress2: z.string().optional(),
    deliveryCity: z.string().optional(),
    deliveryCountry: z.string().optional(),
    deliveryState: z.string().optional(),
    deliveryZip: z.string().optional(),
    openingBalance: z.number().optional(),
    paymentTerms: z.string().min(1, 'Payment terms are required.'),
    creditLimit: z.number().optional(),
    currency: z.string().optional(),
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

function AddressDetailsStep({ control, setValue }: { control: any, setValue: any }) {
    const sameAsBilling = useWatch({
        control,
        name: 'sameAsBilling',
    });

    const billingAddress = useWatch({
        control,
        name: [ 'billingAddress1', 'billingAddress2', 'billingCity', 'billingCountry', 'billingState', 'billingZip']
    });

    useEffect(() => {
        if (sameAsBilling) {
            setValue('deliveryAddress1', billingAddress[0]);
            setValue('deliveryAddress2', billingAddress[1]);
            setValue('deliveryCity', billingAddress[2]);
            setValue('deliveryCountry', billingAddress[3]);
            setValue('deliveryState', billingAddress[4]);
            setValue('deliveryZip', billingAddress[5]);
        }
    }, [sameAsBilling, billingAddress, setValue]);


    const countries = ['India', 'UAE', 'USA'];
    const states: Record<string, string[]> = {
        'India': ['Kerala', 'Maharashtra', 'Karnataka', 'Tamil Nadu'],
        'UAE': ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman'],
        'USA': ['California', 'New York', 'Texas', 'Florida']
    }

    const billingCountry = useWatch({ control, name: 'billingCountry'});
    const deliveryCountry = useWatch({ control, name: 'deliveryCountry'});

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-medium text-primary mb-4">Billing Address</h3>
                <div className="space-y-4">
                    <FormField control={control} name="billingAddress1" render={({ field }) => ( <FormItem> <FormLabel>Address Line 1</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={control} name="billingAddress2" render={({ field }) => ( <FormItem> <FormLabel>Address Line 2</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={control} name="billingCity" render={({ field }) => ( <FormItem> <FormLabel>City/Town</FormLabel> <FormControl><Input {...field} /></FormControl> <FormMessage /> </FormItem> )} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField control={control} name="billingCountry" render={({ field }) => ( <FormItem> <FormLabel>Billing Country</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl><SelectTrigger><SelectValue placeholder="Select a country" /></SelectTrigger></FormControl> <SelectContent>{countries.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent> </Select> <FormMessage /> </FormItem>)} />
                        <FormField control={control} name="billingState" render={({ field }) => ( <FormItem> <FormLabel>Billing State</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl><SelectTrigger><SelectValue placeholder="Select a state" /></SelectTrigger></FormControl> <SelectContent>{(states[billingCountry] || []).map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent> </Select> <FormMessage /> </FormItem>)} />
                    </div>
                    <FormField control={control} name="billingZip" render={({ field }) => ( <FormItem> <FormLabel>PIN/ZIP Code</FormLabel> <FormControl><Input {...field} /></FormControl> <FormDescription>Format: 123456</FormDescription> <FormMessage /> </FormItem> )} />
                </div>
            </div>
            <div>
                <h3 className="text-lg font-medium text-primary mb-4">Delivery Address</h3>
                <div className="space-y-4">
                    <FormField control={control} name="sameAsBilling" render={({ field }) => ( <FormItem className="flex flex-row items-center space-x-2 space-y-0"> <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl> <FormLabel className="font-normal">Same as billing address</FormLabel> </FormItem> )} />
                    <FormField control={control} name="deliveryAddress1" render={({ field }) => ( <FormItem> <FormLabel>Address Line 1</FormLabel> <FormControl><Input {...field} disabled={sameAsBilling} /></FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={control} name="deliveryAddress2" render={({ field }) => ( <FormItem> <FormLabel>Address Line 2</FormLabel> <FormControl><Input {...field} disabled={sameAsBilling} /></FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={control} name="deliveryCity" render={({ field }) => ( <FormItem> <FormLabel>City/Town</FormLabel> <FormControl><Input {...field} disabled={sameAsBilling} /></FormControl> <FormMessage /> </FormItem> )} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField control={control} name="deliveryCountry" render={({ field }) => ( <FormItem> <FormLabel>Delivery Country</FormLabel> <Select onValueChange={field.onChange} value={field.value} disabled={sameAsBilling}> <FormControl><SelectTrigger><SelectValue placeholder="Select a country" /></SelectTrigger></FormControl> <SelectContent>{countries.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent> </Select> <FormMessage /> </FormItem>)} />
                        <FormField control={control} name="deliveryState" render={({ field }) => ( <FormItem> <FormLabel>Delivery State</FormLabel> <Select onValueChange={field.onChange} value={field.value} disabled={sameAsBilling}> <FormControl><SelectTrigger><SelectValue placeholder="Select a state" /></SelectTrigger></FormControl> <SelectContent>{(states[deliveryCountry] || []).map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent> </Select> <FormMessage /> </FormItem>)} />
                    </div>
                    <FormField control={control} name="deliveryZip" render={({ field }) => ( <FormItem> <FormLabel>PIN/ZIP Code</FormLabel> <FormControl><Input {...field} disabled={sameAsBilling} /></FormControl> <FormDescription>Format: 123456</FormDescription> <FormMessage /> </FormItem> )} />
                </div>
            </div>
        </div>
    )
}

function FinancialsStep({ control }: { control: any }) {
    return (
        <div className="space-y-8">
            <h3 className="text-lg font-medium text-primary mb-4">Financial Details</h3>
            <div className="space-y-4">
                <FormField
                    control={control}
                    name="openingBalance"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Opening Balance</FormLabel>
                            <FormControl>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                                    <Input type="number" className="pl-8" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} />
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name="paymentTerms"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Payment Terms *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select payment terms" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="net-15">Net 15</SelectItem>
                                    <SelectItem value="net-30">Net 30</SelectItem>
                                    <SelectItem value="net-60">Net 60</SelectItem>
                                    <SelectItem value="due-on-receipt">Due on receipt</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name="creditLimit"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Credit limit</FormLabel>
                             <FormControl>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                                    <Input type="number" className="pl-8" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} />
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name="currency"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Currency</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select currency" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="INR">INR (India)</SelectItem>
                                    <SelectItem value="USD">USD (USA)</SelectItem>
                                    <SelectItem value="AED">AED (UAE)</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>
    )
}

function SummaryStep({ control }: { control: any }) {
    const data = useWatch({ control });

    const SummaryItem = ({ label, value }: { label: string, value: any}) => (
        value ? <div className="flex flex-col"><dt className="text-sm font-medium text-muted-foreground">{label}</dt><dd className="mt-1 text-sm text-foreground">{value}</dd></div> : null
    );

    return (
        <div className="space-y-8">
            <div className="space-y-4">
                <h3 className="text-lg font-medium text-primary">Customer Details</h3>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
                    <SummaryItem label="Customer Type" value={data.customerType} />
                    {data.customerType === 'business' && <SummaryItem label="Type of Business" value={data.typeOfBusiness} />}
                    {data.customerType === 'business' && <SummaryItem label="Company Name" value={data.companyName} />}
                    <SummaryItem label="Display Name" value={data.displayName} />
                    <SummaryItem label="GST Registered" value={data.isGstRegistered ? 'Yes' : 'No'} />
                    {data.isGstRegistered && <SummaryItem label="GSTIN" value={data.gstin} />}
                    <SummaryItem label="PAN" value={data.pan} />
                    <SummaryItem label="Primary Contact Name" value={data.primaryContactName} />
                    <SummaryItem label="Contact Number" value={`${data.countryCode} ${data.contactNumber}`} />
                    <SummaryItem label="Email" value={data.email} />
                    <SummaryItem label="Website" value={data.website} />
                </dl>
            </div>
            <div className="space-y-4">
                <h3 className="text-lg font-medium text-primary">Address Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">Billing Address</h4>
                        <address className="not-italic text-sm text-muted-foreground">
                            {data.billingAddress1}<br />
                            {data.billingAddress2 && <>{data.billingAddress2}<br /></>}
                            {data.billingCity}, {data.billingState} {data.billingZip}<br />
                            {data.billingCountry}
                        </address>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">Delivery Address</h4>
                        <address className="not-italic text-sm text-muted-foreground">
                            {data.deliveryAddress1}<br />
                            {data.deliveryAddress2 && <>{data.deliveryAddress2}<br /></>}
                            {data.deliveryCity}, {data.deliveryState} {data.deliveryZip}<br />
                            {data.deliveryCountry}
                        </address>
                    </div>
                </div>
            </div>
             <div className="space-y-4">
                <h3 className="text-lg font-medium text-primary">Financial Details</h3>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
                    <SummaryItem label="Opening Balance" value={data.openingBalance?.toLocaleString(undefined, { style: 'currency', currency: data.currency || 'INR' })} />
                    <SummaryItem label="Payment Terms" value={data.paymentTerms} />
                    <SummaryItem label="Credit Limit" value={data.creditLimit?.toLocaleString(undefined, { style: 'currency', currency: data.currency || 'INR' })} />
                    <SummaryItem label="Currency" value={data.currency} />
                </dl>
            </div>
        </div>
    )
}

const steps = [
    { title: 'Customer Details', icon: 'user' },
    { title: 'Address Details', icon: 'map-pin' },
    { title: 'Financials', icon: 'wallet' },
    { title: 'Summary', icon: 'file-text' },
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
        billingAddress1: '',
        billingAddress2: '',
        billingCity: '',
        billingCountry: 'India',
        billingState: 'Kerala',
        billingZip: '',
        sameAsBilling: false,
        deliveryAddress1: '',
        deliveryAddress2: '',
        deliveryCity: '',
        deliveryCountry: 'India',
        deliveryState: 'Kerala',
        deliveryZip: '',
        openingBalance: 0,
        paymentTerms: 'net-30',
        creditLimit: 0,
        currency: 'INR',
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
      <AddressDetailsStep control={form.control} setValue={form.setValue} />,
      <FinancialsStep control={form.control} />,
      <SummaryStep control={form.control} />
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
                    <Stepper steps={steps} currentStep={currentStep} setCurrentStep={setCurrentStep} />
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
                                            {currentStep === steps.length - 1 ? 'Save Customer' : 'Save and Next'}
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
