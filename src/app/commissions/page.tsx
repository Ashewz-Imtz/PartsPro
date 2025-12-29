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
  
  export default function CommissionsPage() {
    return (
      <SidebarProvider>
        <Sidebar>
          <SidebarNav />
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="p-4 lg:p-6">
            <Card>
                <CardHeader>
                    <CardTitle>Commissions</CardTitle>
                    <CardDescription>Manage and track all your sales commissions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Commission management content will be displayed here.</p>
                </CardContent>
            </Card>
          </main>
        </SidebarInset>
      </SidebarProvider>
    );
  }