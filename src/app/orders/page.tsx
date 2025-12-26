import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Header } from "@/components/layout/header";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";


export default function OrdersPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <Sidebar>
          <SidebarNav />
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="p-4 lg:p-6">
            <Card>
                <CardHeader>
                    <CardTitle>Sales Orders</CardTitle>
                    <CardDescription>Manage and track all your sales orders.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Sales order management content will be displayed here.</p>
                </CardContent>
            </Card>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
