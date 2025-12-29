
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
  
  export default function AdminPage() {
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
                    <CardTitle>Admin</CardTitle>
                    <CardDescription>Manage your application settings and users.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Admin controls and settings will be displayed here.</p>
                </CardContent>
            </Card>
          </main>
        </SidebarInset>
      </SidebarProvider>
    );
  }
