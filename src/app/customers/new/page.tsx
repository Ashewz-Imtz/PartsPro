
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
import { Info } from 'lucide-react';
import Link from 'next/link';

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

function GstSection({ control }: { control: any }) {
    const isGstRegistered = useWatch({
        control,
        name: 'isGstRegistered',
    });

    if (!isGstRegistered) {
        return null;
    }

    return (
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
    )
}

function ConditionalFields({ control }: { control: any }) {
    const customerType = useWatch({
        control,
        name: 'customerType',
    });

    return (
        <>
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
                <GstSection control={control} />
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
        </>
    );
}

export default function NewCustomerPage() {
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
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 lg:p-6">
            <Card className="max-w-3xl mx-auto">
                <CardHeader>
                    <CardTitle>Create New Customer</CardTitle>
                    <CardDescription>Enter the details of the new customer below.</CardDescription>
                </CardHeader>
                <CardContent>
                <Form {...form}>
                    <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-8 p-1"
                    >
                    <FormField
                        control={form.control}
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
                    
                    <ConditionalFields control={form.control} />
                    
                    <div>
                        <h3 className="text-lg font-medium text-primary mb-4">Primary Contact</h3>
                        <div className="space-y-4">
                            <FormField
                                control={form.control}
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
                                    control={form.control}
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
                                    control={form.control}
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
                                control={form.control}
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
                                control={form.control}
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

                    <CardFooter className="pt-8 px-0 flex justify-end gap-2">
                        <Button type="button" variant="ghost" asChild>
                            <Link href="/customers">Back</Link>
                        </Button>
                        <Button type="submit" className="bg-green-600 hover:bg-green-700">Save and Next</Button>
                    </CardFooter>
                    </form>
                </Form>
                </CardContent>
            </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
