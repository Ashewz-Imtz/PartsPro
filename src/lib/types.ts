export type Salesperson = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  team: string;
  commissionSlab: 'A' | 'B' | 'C';
  role?: 'Admin' | 'Salesperson';
};

export type SalesProcessStage = 'Lead' | 'Quotation' | 'Sales Order' | 'Invoice';

export type Sale = {
  id: string;
  customerName: string;
  salespersonId: string;
  stage: SalesProcessStage;
  amount: number;
  date: Date;
};

export type Customer = {
    id: string;
    name: string;
    email: string;
    phone?: string;
    address?: string;
    avatarUrl: string;
    status: 'Active' | 'Inactive';
}
