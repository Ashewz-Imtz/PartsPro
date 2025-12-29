import type { Salesperson, Sale, SalesProcessStage, Customer } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const salespeople: Salesperson[] = [
  { id: 'SP001', name: 'Alia Khan', email: 'alia.khan@partspro.ae', avatarUrl: PlaceHolderImages[0]?.imageUrl ?? 'https://picsum.photos/seed/1/40/40', team: 'Dubai', commissionSlab: 'A' },
  { id: 'SP002', name: 'Ben Carter', email: 'ben.carter@partspro.ae', avatarUrl: PlaceHolderImages[1]?.imageUrl ?? 'https://picsum.photos/seed/2/40/40', team: 'Abu Dhabi', commissionSlab: 'B' },
  { id: 'SP003', name: 'Fatima Al-Marzouqi', email: 'fatima.almarzouqi@partspro.ae', avatarUrl: PlaceHolderImages[2]?.imageUrl ?? 'https://picsum.photos/seed/3/40/40', team: 'Dubai', commissionSlab: 'A' },
  { id: 'SP004', name: 'David Chen', email: 'david.chen@partspro.ae', avatarUrl: PlaceHolderImages[3]?.imageUrl ?? 'https://picsum.photos/seed/4/40/40', team: 'Sharjah', commissionSlab: 'C' },
  { id: 'SP005', name: 'Sara Jones', email: 'sara.jones@partspro.ae', avatarUrl: PlaceHolderImages[4]?.imageUrl ?? 'https://picsum.photos/seed/5/40/40', team: 'Abu Dhabi', commissionSlab: 'B' },
];

const customerNames = ['Global Auto Parts', 'Desert Motors', 'Oasis Car Repair', 'Speedy Spares', 'Falcon Automotive', 'DXB Garage', 'Emirates Trucking', 'Arabian Car Care'];
const stages: SalesProcessStage[] = ['Lead', 'Quotation', 'Sales Order', 'Invoice'];

const generateSales = (count: number): Sale[] => {
  const sales: Sale[] = [];
  for (let i = 0; i < count; i++) {
    const salesperson = salespeople[Math.floor(Math.random() * salespeople.length)];
    const stage = stages[Math.floor(Math.random() * stages.length)];
    const amount = Math.floor(Math.random() * 4901) + 100; // 100 to 5000
    const date = new Date(new Date().setDate(new Date().getDate() - Math.floor(Math.random() * 90))); // last 90 days

    sales.push({
      id: `SALE-${1000 + i}`,
      customerName: customerNames[Math.floor(Math.random() * customerNames.length)],
      salespersonId: salesperson.id,
      stage,
      amount,
      date,
    });
  }
  return sales.sort((a, b) => b.date.getTime() - a.date.getTime());
};

const allSales = generateSales(150);

const customers: Customer[] = [
    { id: 'CUS-063', name: 'Global Auto Parts', email: 'contact@globalautoparts.com', phone: '+971 4 123 4567', address: 'Al Quoz Industrial Area 3, Dubai', avatarUrl: 'https://picsum.photos/seed/cust1/40/40', status: 'Inactive' },
    { id: 'CUS-054', name: 'Desert Motors', email: 'info@desertmotors.ae', phone: '+971 2 987 6543', address: 'Musaffah M-10, Abu Dhabi', avatarUrl: 'https://picsum.photos/seed/cust2/40/40', status: 'Active' },
    { id: 'CUS-040', name: 'Oasis Car Repair', email: 'service@oasisrepair.com', phone: '+971 6 555 0101', address: 'Industrial Area 11, Sharjah', avatarUrl: 'https://picsum.photos/seed/cust3/40/40', status: 'Inactive' },
    { id: 'CUS-072', name: 'Speedy Spares', email: 'sales@speedyspares.co', phone: '+971 4 222 3333', address: 'Deira, Dubai', avatarUrl: 'https://picsum.photos/seed/cust4/40/40', status: 'Inactive' },
    { id: 'CUS-038', name: 'Falcon Automotive', email: 'admin@falconauto.ae', phone: '+971 50 111 2222', address: 'Ras Al Khor, Dubai', avatarUrl: 'https://picsum.photos/seed/cust5/40/40', status: 'Active' },
    { id: 'CUS-076', name: 'Fisky', email: 'sms777444@gmail.com', phone: '1234567890', address: 'Someplace, Dubai', avatarUrl: 'https://picsum.photos/seed/cust6/40/40', status: 'Inactive' },
    { id: 'CUS-080', name: 'Hollywood', email: 'hollywood@example.com', phone: '+971 50 555 5555', address: 'Hollywood, CA', avatarUrl: 'https://picsum.photos/seed/cust7/40/40', status: 'Inactive' },
    { id: 'CUS-059', name: 'Jacob Pvt Ltd', email: 'jacob@example.com', phone: '+971 50 123 1234', address: 'Business Bay, Dubai', avatarUrl: 'https://picsum.photos/seed/cust8/40/40', status: 'Active' },
];

export const getCustomers = () => customers;
export const getCustomerById = (id: string) => customers.find(c => c.id === id);

export const getSalespeople = () => salespeople;

export const getSalespersonById = (id: string) => salespeople.find(sp => sp.id === id);

export const getDashboardStats = () => {
  const invoices = allSales.filter(s => s.stage === 'Invoice');
  const totalRevenue = invoices.reduce((sum, sale) => sum + sale.amount, 0);
  const leads = allSales.filter(s => s.stage === 'Lead').length;
  const conversionRate = leads > 0 ? (invoices.length / allSales.length) * 100 : 0;

  return {
    totalRevenue,
    revenueChange: 12.5,
    leads,
    leadsChange: -5.2,
    conversionRate,
    conversionRateChange: 2.1,
    activeSalespeople: new Set(allSales.map(s => s.salespersonId)).size,
  };
};

export const getSalesFunnelData = () => {
  const leadCount = allSales.filter(s => s.stage === 'Lead').length;
  const quotationCount = allSales.filter(s => s.stage === 'Quotation').length;
  const orderCount = allSales.filter(s => s.stage === 'Sales Order').length;
  const invoiceCount = allSales.filter(s => s.stage === 'Invoice').length;

  return [
    { name: 'Leads', value: leadCount + quotationCount + orderCount + invoiceCount, fill: 'var(--color-chart-1)' },
    { name: 'Quotations', value: quotationCount + orderCount + invoiceCount, fill: 'var(--color-chart-2)' },
    { name: 'Sales Orders', value: orderCount + invoiceCount, fill: 'var(--color-chart-3)' },
    { name: 'Invoices', value: invoiceCount, fill: 'var(--color-chart-4)' },
  ];
};

export const getTopPerformers = () => {
  const salesByPerson: { [key: string]: number } = {};
  allSales.filter(s => s.stage === 'Invoice').forEach(sale => {
    salesByPerson[sale.salespersonId] = (salesByPerson[sale.salespersonId] || 0) + sale.amount;
  });

  return Object.entries(salesByPerson)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([id, totalSales]) => {
      const salesperson = getSalespersonById(id);
      return {
        ...salesperson!,
        totalSales,
        commission: totalSales * 0.05, // Example 5% commission
      };
    });
};

export const getRecentSales = () => {
  return allSales.slice(0, 5).map(sale => {
    const salesperson = getSalespersonById(sale.salespersonId);
    return {
      ...sale,
      salespersonName: salesperson?.name || 'N/A',
      salespersonAvatar: salesperson?.avatarUrl || '',
    };
  });
};
