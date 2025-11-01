import { Injectable, signal } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Invoice {
  id: string;
  clientName: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  dueDate: string;
  issuedDate: string;
}

export interface Expense {
  id: string;
  date: string;
  category: 'Feeds' | 'Vitamins' | 'Equipment' | 'Utilities' | 'Other';
  description: string;
  amount: number;
}

export interface ProfitabilityData {
  totalRevenue: number;
  totalExpenses: number;
  netProfit: number;
  revenueVsExpenses: { month: string; revenue: number; expenses: number }[];
}

@Injectable({ providedIn: 'root' })
export class BusinessService {
  private mockInvoices = signal<Invoice[]>([
    { id: 'INV-001', clientName: 'Cagayan Valley Hotel', amount: 12500, status: 'Paid', dueDate: '2024-06-30', issuedDate: '2024-06-15' },
    { id: 'INV-002', clientName: 'Tuguegarao Grand Restaurant', amount: 8200, status: 'Pending', dueDate: '2024-07-15', issuedDate: '2024-07-01' },
    { id: 'INV-003', clientName: 'Isabela Local Market Coop', amount: 15300, status: 'Pending', dueDate: '2024-07-20', issuedDate: '2024-07-05' },
    { id: 'INV-004', clientName: 'Local Bake Shop', amount: 4500, status: 'Overdue', dueDate: '2024-06-25', issuedDate: '2024-06-10' },
  ]);

  private mockExpenses = signal<Expense[]>([
    { id: 'EXP-001', date: '2024-07-01', category: 'Feeds', description: '50 bags of grower pellets', amount: 87500 },
    { id: 'EXP-002', date: '2024-07-03', category: 'Vitamins', description: 'Immunity boosters pack', amount: 3000 },
    { id: 'EXP-003', date: '2024-06-28', category: 'Utilities', description: 'Electricity bill for June', amount: 4200 },
    { id: 'EXP-004', date: '2024-06-25', category: 'Equipment', description: 'New automatic drinkers (5 units)', amount: 1250 },
  ]);

  getInvoices() {
    return of(this.mockInvoices()).pipe(delay(500));
  }

  getExpenses() {
    return of(this.mockExpenses()).pipe(delay(500));
  }

  addExpense(expenseData: Omit<Expense, 'id' | 'date'>) {
    const newExpense: Expense = {
        id: `EXP-00${this.mockExpenses().length + 1}`,
        date: new Date().toISOString().split('T')[0], // a YYYY-MM-DD string
        ...expenseData
    };
    this.mockExpenses.update(expenses => [newExpense, ...expenses]);
    return of(newExpense).pipe(delay(300));
  }

  getProfitabilityData() {
    const data: ProfitabilityData = {
      totalRevenue: 350500,
      totalExpenses: 210250,
      netProfit: 140250,
      revenueVsExpenses: [
        { month: 'Jan', revenue: 75000, expenses: 50000 },
        { month: 'Feb', revenue: 82000, expenses: 55000 },
        { month: 'Mar', revenue: 95000, expenses: 60000 },
        { month: 'Apr', revenue: 88000, expenses: 58000 },
        { month: 'May', revenue: 105000, expenses: 62000 },
        { month: 'Jun', revenue: 112000, expenses: 68000 },
      ],
    };
    return of(data).pipe(delay(800));
  }
}